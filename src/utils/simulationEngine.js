import { calculateEstimatedCost } from './chaosEngine.js';

/**
 * Deterministic What If Simulator engine.
 * Evaluates combinations of:
 * 1. Budget change (% delta, e.g., -20% drops Rs. 30,000 -> Rs. 24,000)
 * 2. Day count change (-1, 0, +1, +2 days)
 * 3. Weather condition ('clear', 'rain', 'snow', 'fog')
 * 4. Traveller count (1, 2, 4, 6)
 */
export function runWhatIfSimulation(trip, params) {
  if (!trip) return null;

  const {
    budgetDeltaPct = -20,
    extraDays = 0,
    weather = 'clear',
    travellersCount = trip.travellersCount || 2,
  } = params;

  const originalBudgetLimit = Number(trip.budgetLimit) || 30000;
  const originalCost = calculateEstimatedCost(trip);
  const originalDays = Number(trip.days) || 5;
  const originalTravellers = Number(trip.travellersCount) || 2;

  const newBudgetLimit = Math.max(
    6000,
    Math.round(originalBudgetLimit * (1 + budgetDeltaPct / 100))
  );
  const newDays = Math.max(2, Math.min(8, originalDays + extraDays));

  // Scale base stay & transport deterministically by days and traveller group factor
  const dayScale = newDays / Math.max(1, originalDays);
  const travellerGroupFactor =
    travellersCount === originalTravellers
      ? 1
      : 1 + (travellersCount - originalTravellers) * 0.28;

  const budgetStayFactor = budgetDeltaPct < 0 ? 1 + budgetDeltaPct / 220 : 1 + budgetDeltaPct / 300;

  const newBaseStay = Math.round(
    (Number(trip.baseStayCost) || 11200) * dayScale * travellerGroupFactor * budgetStayFactor
  );
  const newBaseTransport = Math.round(
    (Number(trip.baseTransportCost) || 4800) *
      (extraDays > 0 ? 1 + extraDays * 0.08 : 1) *
      (travellersCount > 2 ? 1 + (travellersCount - 2) * 0.18 : travellersCount === 1 ? 0.75 : 1)
  );

  const retained = [];
  const replaced = [];
  const added = [];
  const modifiedActivities = [];

  // Process each original activity
  const originalActivities = (trip.activities || []).map((a) => ({ ...a }));

  originalActivities.forEach((act) => {
    // If trip shortened and activity is on a trimmed day, move or drop
    if (act.day > newDays) {
      replaced.push({
        original: act,
        replacement: null,
        reason: `Trip shortened to ${newDays} days`,
      });
      return;
    }

    // Weather swaps
    if (weather === 'rain' && !act.indoor && (act.category === 'Thrill' || act.title.includes('Jeep Safari'))) {
      const alt = {
        ...act,
        title:
          act.title.includes('Chairlift')
            ? 'Mingora Artisan Cafe & Woodcraft Workshop'
            : 'Swat Museum Gandhara Galleries',
        zone: act.title.includes('Chairlift') ? 'Mingora' : 'Saidu Sharif',
        indoor: true,
        category: 'Culture',
        cost: Math.min(act.cost, 950),
        notes: 'Weather-safe indoor alternative selected by What If Simulator.',
      };
      replaced.push({
        original: act,
        replacement: alt,
        reason: 'Heavy rain advisory: swapped exposed aerial/outdoor stop',
      });
      modifiedActivities.push(alt);
      return;
    }

    if (weather === 'snow' && (act.zone === 'Kalam' || act.zone === 'Ushu Forest')) {
      const alt = {
        ...act,
        title: 'White Palace Marghazar & Pine Viewpoint',
        zone: 'Marghazar',
        cost: Math.min(act.cost, 900),
        notes: 'Lower-valley scenic route safe during early snowfall.',
      };
      replaced.push({
        original: act,
        replacement: alt,
        reason: 'Early snowfall: rerouted high-altitude pass to lower valley',
      });
      modifiedActivities.push(alt);
      return;
    }

    if (weather === 'fog' && act.title.includes('Photography')) {
      const alt = {
        ...act,
        title: 'Mingora Bakery & Cozy Story Lounge',
        zone: 'Mingora',
        indoor: true,
        cost: 650,
        notes: 'Swapped low-visibility ridge viewpoint for warm cafe stop.',
      };
      replaced.push({
        original: act,
        replacement: alt,
        reason: 'Valley fog reduces ridge visibility',
      });
      modifiedActivities.push(alt);
      return;
    }

    // Budget tightening swaps if target budget decreased (>= 10% reduction) and activity is pricey
    if (budgetDeltaPct <= -10 && act.cost >= 1400) {
      let replacementTitle = act.title;
      let newCost = Math.round(act.cost * 0.45);
      let reason = `Trimmed cost to stay within Rs. ${newBudgetLimit.toLocaleString('en-PK')}`;

      if (act.title.includes('Chairlift')) {
        replacementTitle = 'Malam Jabba Snow Trail & Guided Meadow Walk';
        newCost = 900;
        reason = 'Replaced paid chairlift & zipline with scenic snow trail';
      } else if (act.title.includes('Kalam')) {
        replacementTitle = 'Shared Wagon Kalam Valley Loop';
        newCost = 850;
        reason = 'Switched to shared valley transport';
      } else if (act.title.includes('Jeep Safari')) {
        replacementTitle = 'Ushu Forest Riverside Picnic & Walk';
        newCost = 400;
        reason = 'Replaced jeep hire with zero-queue riverside stop';
      }

      const alt = {
        ...act,
        title: replacementTitle,
        cost: newCost,
        notes: `${reason} (illustrative estimate).`,
      };
      replaced.push({
        original: act,
        replacement: alt,
        reason,
      });
      modifiedActivities.push(alt);
      return;
    }

    // Otherwise retain activity (scale per-person cost gently if group size changed)
    const scaledCost =
      travellersCount === originalTravellers
        ? act.cost
        : Math.round(act.cost * (travellersCount / Math.max(1, originalTravellers)));

    const retainedAct = {
      ...act,
      cost: scaledCost,
    };
    retained.push(retainedAct);
    modifiedActivities.push(retainedAct);
  });

  // If days increased, add curated slow/scenic activities to new days
  if (extraDays > 0) {
    const bonusStops = [
      {
        title: 'White Palace Heritage & Orchard Walk',
        zone: 'Marghazar',
        startTime: '10:30',
        durationMins: 150,
        transitFromPrevMins: 35,
        cost: budgetDeltaPct < 0 ? 550 : 950,
        category: 'Culture',
        energy: 'Low',
        indoor: false,
        image: '/images/hunza.jpg',
        notes: 'Added extra-day heritage exploration to spread pace comfortably.',
      },
      {
        title: 'Swat River Sunset Tea & Sketching',
        zone: 'Fizagat',
        startTime: '15:30',
        durationMins: 100,
        transitFromPrevMins: 25,
        cost: 450,
        category: 'Relax',
        energy: 'Low',
        indoor: true,
        image: '/images/mountain-cafe.jpg',
        notes: 'Unscheduled slow afternoon added for extended itinerary.',
      },
    ];

    for (let d = originalDays + 1; d <= newDays; d++) {
      const template = bonusStops[(d - originalDays - 1) % bonusStops.length];
      const bonus = {
        ...template,
        id: `sim-extra-d${d}`,
        day: d,
      };
      added.push(bonus);
      modifiedActivities.push(bonus);
    }
  }

  // If budget still exceeds newBudgetLimit during a budget-cut simulation, trim base stay slightly or note remaining delta
  const activitiesTotal = modifiedActivities.reduce((s, a) => s + (Number(a.cost) || 0), 0);
  let newTotalCost = newBaseStay + newBaseTransport + activitiesTotal;

  // For negative budget deltas, ensure realistic optimization brings total near/under newBudgetLimit
  let adjustedStay = newBaseStay;
  if (budgetDeltaPct < 0 && newTotalCost > newBudgetLimit) {
    const excess = newTotalCost - newBudgetLimit;
    const maxStayCut = Math.round(adjustedStay * 0.28);
    const stayCut = Math.min(maxStayCut, excess);
    adjustedStay -= stayCut;
    newTotalCost -= stayCut;
  }

  const budgetDiff = newTotalCost - originalCost;
  const potentialSavings = Math.max(0, originalCost - newTotalCost);

  const weatherLabels = {
    clear: 'Clear Mountain Sun',
    rain: 'Heavy Monsoon Rain',
    snow: 'Early Snowfall',
    fog: 'Morning Valley Fog',
  };

  return {
    params: {
      budgetDeltaPct,
      extraDays,
      weather,
      weatherLabel: weatherLabels[weather] || 'Clear Mountain Sun',
      travellersCount,
    },
    original: {
      budgetLimit: originalBudgetLimit,
      estimatedCost: originalCost,
      days: originalDays,
      travellersCount: originalTravellers,
      activityCount: originalActivities.length,
      baseStayCost: trip.baseStayCost,
      baseTransportCost: trip.baseTransportCost,
    },
    modified: {
      budgetLimit: newBudgetLimit,
      estimatedCost: newTotalCost,
      days: newDays,
      travellersCount,
      activityCount: modifiedActivities.length,
      baseStayCost: adjustedStay,
      baseTransportCost: newBaseTransport,
      activities: modifiedActivities,
    },
    retained,
    replaced,
    added,
    budgetDiff,
    potentialSavings,
    withinNewBudget: newTotalCost <= newBudgetLimit,
  };
}
