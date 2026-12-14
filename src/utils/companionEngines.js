import { CURATED_DESTINATIONS } from '../data/companionData.js';
import {
  analyzeItineraryChaos,
  calculateEstimatedCost,
  formatMinutesToTime,
  parseTimeToMinutes,
} from './chaosEngine.js';

/**
 * 1. Destination Personality Match Engine (deterministic)
 */
export function matchDestinations(prefs) {
  const {
    personality = 'The Thrill Seeker',
    interest = 'Nature & Outdoors',
    budget = 'Moderate',
    climate = 'Mountain',
    duration = 5,
    companions = 'Couple',
  } = prefs || {};

  const scored = CURATED_DESTINATIONS.map((dest) => {
    let score = 48;
    const reasons = [];

    if (dest.climate.toLowerCase() === climate.toLowerCase()) {
      score += 16;
      reasons.push(`${dest.climate} setting`);
    }
    if (dest.personalities.includes(personality)) {
      score += 14;
      reasons.push(`fits ${personality}`);
    }
    if (dest.interests.includes(interest)) {
      score += 12;
      reasons.push(`strong ${interest.toLowerCase()}`);
    }
    if (dest.budgetTier === budget) {
      score += 10;
      reasons.push(`${budget.toLowerCase()} budget fit`);
    } else if (
      (budget === 'Moderate' && dest.budgetTier === 'Budget Friendly') ||
      (budget === 'Premium' && dest.budgetTier === 'Moderate')
    ) {
      score += 5;
    }

    const dayDiff = Math.abs(dest.idealDays - Number(duration || 5));
    if (dayDiff === 0) {
      score += 6;
      reasons.push(`ideal for ${duration} days`);
    } else if (dayDiff === 1) {
      score += 3;
    } else {
      score -= Math.min(8, dayDiff * 2);
    }

    if (dest.companionsFit.includes(companions)) {
      score += 4;
    }

    const matchPct = Math.max(52, Math.min(98, Math.round(score)));
    return {
      ...dest,
      matchPct,
      matchSummary:
        reasons.length > 0
          ? `Strong alignment via ${reasons.slice(0, 3).join(', ')}.`
          : dest.whyMatch,
    };
  });

  return scored.sort((a, b) => b.matchPct - a.matchPct);
}

/**
 * 2. Group Travel Compatibility Engine (deterministic)
 * Evaluates pair-wise harmony across interests, budget, pace, food, and experience.
 */
export function calculateGroupCompatibility(travellers) {
  if (!Array.isArray(travellers) || travellers.length < 2) {
    return {
      score: travellers?.length === 1 ? 100 : 0,
      sharedInterests: [],
      conflicts: [],
      compromises: ['Add at least two travellers to compare group preferences.'],
    };
  }

  let pairCount = 0;
  let totalPairScore = 0;

  for (let i = 0; i < travellers.length; i++) {
    for (let j = i + 1; j < travellers.length; j++) {
      const a = travellers[i];
      const b = travellers[j];
      pairCount += 1;

      let pair = 58; // Baseline shared excitement for travelling together
      if (a.budget === b.budget) pair += 16;
      else pair += 6;

      if (a.pace === b.pace) pair += 14;
      else if (
        (a.pace === 'Balanced' && b.pace !== 'Balanced') ||
        (b.pace === 'Balanced' && a.pace !== 'Balanced')
      ) {
        pair += 9;
      } else {
        pair += 1;
      }

      if (a.food === b.food) pair += 8;
      else pair += 3;

      if (a.experience === b.experience) pair += 8;
      else pair += 3;

      if (a.interest === b.interest) pair += 6;
      else if (
        (a.interest === 'Adventure' && b.interest === 'Nature') ||
        (a.interest === 'Nature' && b.interest === 'Adventure')
      ) {
        pair += 5;
      }

      totalPairScore += Math.min(100, pair);
    }
  }

  const score = Math.round(totalPairScore / Math.max(1, pairCount));

  // Count shared attributes
  const countMap = (key) => {
    const map = {};
    travellers.forEach((t) => {
      const v = t[key];
      if (!v) return;
      map[v] = (map[v] || 0) + 1;
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  };

  const sharedInterests = [];
  const budgetCounts = countMap('budget');
  if (budgetCounts[0]?.[1] >= 2) {
    sharedInterests.push(`${budgetCounts[0][1]}/${travellers.length} prefer ${budgetCounts[0][0]} spending`);
  }
  const foodCounts = countMap('food');
  if (foodCounts[0]?.[1] >= 2) {
    sharedInterests.push(`Shared love for ${foodCounts[0][0]} dining`);
  }
  const expCounts = countMap('experience');
  if (expCounts[0]?.[1] >= 2) {
    sharedInterests.push(`Aligned on ${expCounts[0][0]}`);
  }
  const paceCounts = countMap('pace');
  if (paceCounts[0]?.[1] >= 2) {
    sharedInterests.push(`${paceCounts[0][1]} members prefer ${paceCounts[0][0]} pacing`);
  }

  // Identify real conflicts & generate compromises
  const conflicts = [];
  const compromises = [];

  const paces = new Set(travellers.map((t) => t.pace));
  if (paces.has('Packed') && paces.has('Slow')) {
    const fastOnes = travellers.filter((t) => t.pace === 'Packed').map((t) => t.name).join(' & ');
    const slowOnes = travellers.filter((t) => t.pace === 'Slow').map((t) => t.name).join(' & ');
    conflicts.push(`Pace gap: ${fastOnes} (Packed) vs ${slowOnes} (Slow)`);
    compromises.push(
      'Anchor mornings together with 1 key excursion, then split afternoons into optional treks vs cafe downtime.'
    );
  }

  const interests = new Set(travellers.map((t) => t.interest));
  if (interests.has('Adventure') && interests.has('Relaxation')) {
    conflicts.push('Energy split: High-adrenaline stops vs Restorative slow mornings');
    compromises.push(
      'Pair scenic spots where thrill-seekers can paraglide/hike while relaxed travellers enjoy lakeside viewpoints nearby.'
    );
  }

  const budgets = new Set(travellers.map((t) => t.budget));
  if (budgets.has('Budget Friendly') && budgets.has('Premium')) {
    conflicts.push('Budget spread: Budget Friendly vs Premium comfort expectations');
    compromises.push(
      'Choose a moderate-tier shared boutique stay and keep optional luxury add-ons per person.'
    );
  } else if (budgets.size > 1) {
    conflicts.push(`Slight budget variance (${Array.from(budgets).join(' vs ')})`);
    compromises.push(
      'Set a shared base cap for stays/transport and use Expense Splitter for individual add-ons.'
    );
  }

  if (interests.has('Food Exploration')) {
    compromises.push(
      'Schedule one signature local food stop daily so culinary explorers anchor group dinners.'
    );
  }

  if (conflicts.length === 0) {
    compromises.push('Your group already aligns closely—lock in top consensus picks in Group Arena.');
  }

  return {
    score,
    sharedInterests,
    conflicts,
    compromises,
  };
}

/**
 * 3. Travel Time Reality Check (Predefined Prototype Zone Matrix)
 */
const ZONE_DISTANCE_MAP = {
  'Old Manali|Dhungri Forest': { km: 3.2, mins: 18 },
  'Old Manali|Solang Valley': { km: 14.0, mins: 40 },
  'Old Manali|Mall Road': { km: 2.5, mins: 15 },
  'Old Manali|Vashisht': { km: 4.5, mins: 22 },
  'Old Manali|Atal Tunnel': { km: 26.0, mins: 55 },
  'Old Manali|Naggar': { km: 22.0, mins: 50 },
  'Solang Valley|Atal Tunnel': { km: 12.5, mins: 30 },
  'Solang Valley|Lahaul Valley': { km: 24.0, mins: 50 },
  'Solang Valley|Gulaba Ridge': { km: 11.0, mins: 30 },
  'Atal Tunnel|Lahaul Valley': { km: 12.0, mins: 28 },
  'Lahaul Valley|Solang Valley': { km: 24.0, mins: 45 },
  'Gulaba Ridge|Mall Road': { km: 19.0, mins: 45 },
  'Dhungri Forest|Vashisht': { km: 5.5, mins: 25 },
  'Vashisht|Old Manali': { km: 4.5, mins: 22 },
  'Naggar|Mall Road': { km: 21.0, mins: 48 },
};

export function lookupRouteEstimate(zoneA, zoneB) {
  if (!zoneA || !zoneB || zoneA === zoneB) {
    return { km: 1.0, mins: 10 };
  }
  const forward = ZONE_DISTANCE_MAP[`${zoneA}|${zoneB}`];
  if (forward) return forward;
  const reverse = ZONE_DISTANCE_MAP[`${zoneB}|${zoneA}`];
  if (reverse) return reverse;
  return { km: 10.5, mins: 30 };
}

export function buildTravelTimeRealityCheck(trip) {
  const chaos = analyzeItineraryChaos(trip);
  if (!trip) return { chaos, dayRoutes: [] };

  const daysCount = Math.max(1, Number(trip.days) || 5);
  const dayRoutes = [];

  for (let d = 1; d <= daysCount; d++) {
    const acts = (trip.activities || [])
      .filter((a) => Number(a.day) === d)
      .slice()
      .sort((a, b) => parseTimeToMinutes(a.startTime) - parseTimeToMinutes(b.startTime));

    const segments = [];
    for (let i = 1; i < acts.length; i++) {
      const prev = acts[i - 1];
      const curr = acts[i];
      const prevEnd = parseTimeToMinutes(prev.startTime) + (Number(prev.durationMins) || 90);
      const currStart = parseTimeToMinutes(curr.startTime);
      const availableGap = currStart - prevEnd;
      const route = lookupRouteEstimate(prev.zone, curr.zone);

      let status = 'Realistic';
      if (availableGap < 0) status = 'Overlap';
      else if (availableGap < route.mins) status = 'Tight Transit';
      else if (availableGap >= route.mins + 25) status = 'Comfortable + Rest';

      segments.push({
        id: `seg-${d}-${i}`,
        fromTitle: prev.title,
        fromZone: prev.zone,
        toTitle: curr.title,
        toZone: curr.zone,
        distanceKm: route.km,
        estimatedTransitMins: route.mins,
        availableGapMins: availableGap,
        restAfterTransitMins: Math.max(0, availableGap - route.mins),
        status,
      });
    }

    // Suggest clustered order by grouping identical zones together when helpful
    const clusteredOrder = acts
      .slice()
      .sort((a, b) => (a.zone || '').localeCompare(b.zone || ''))
      .map((a) => a.title);

    const needsBreak = acts.length >= 4 || segments.some((s) => s.restAfterTransitMins < 15);
    const recommendedBreak =
      acts.length === 0
        ? 'Open recovery day — no schedule stress.'
        : needsBreak
        ? `Insert a 45-min mid-afternoon cafe/rest pause around ${formatMinutesToTime(
            parseTimeToMinutes(acts[Math.floor(acts.length / 2)]?.startTime || '13:00')
          )}.`
        : 'Rest intervals look healthy between stops.';

    dayRoutes.push({
      day: d,
      activitiesCount: acts.length,
      segments,
      suggestedOrder: clusteredOrder,
      recommendedBreak,
    });
  }

  return {
    chaos,
    dayRoutes,
  };
}

/**
 * 4. Travel Expense Splitter Engine (accurate minimal-transfer settlement)
 */
export function calculateExpenseSplit(participants, expenses) {
  const people = Array.isArray(participants) ? participants : [];
  const items = Array.isArray(expenses) ? expenses : [];

  const paidMap = {};
  const owedMap = {};
  people.forEach((p) => {
    paidMap[p] = 0;
    owedMap[p] = 0;
  });

  let totalSpend = 0;

  items.forEach((exp) => {
    const amt = Math.max(0, Number(exp.amount) || 0);
    totalSpend += amt;

    if (exp.paidBy && paidMap[exp.paidBy] !== undefined) {
      paidMap[exp.paidBy] += amt;
    }

    const sharers = (exp.sharedBy || []).filter((p) => owedMap[p] !== undefined);
    const activeSharers = sharers.length > 0 ? sharers : people;
    if (activeSharers.length > 0) {
      const share = amt / activeSharers.length;
      activeSharers.forEach((p) => {
        owedMap[p] += share;
      });
    }
  });

  const summary = people.map((name) => {
    const paid = Math.round(paidMap[name] || 0);
    const fairShare = Math.round(owedMap[name] || 0);
    const net = Math.round((paidMap[name] || 0) - (owedMap[name] || 0));
    return { name, paid, fairShare, net };
  });

  // Greedy minimal settlement between debtors (net < 0) and creditors (net > 0)
  const debtors = summary
    .filter((s) => s.net < -1)
    .map((s) => ({ name: s.name, amount: -s.net }))
    .sort((a, b) => b.amount - a.amount);

  const creditors = summary
    .filter((s) => s.net > 1)
    .map((s) => ({ name: s.name, amount: s.net }))
    .sort((a, b) => b.amount - a.amount);

  const settlements = [];
  let i = 0;
  let j = 0;
  while (i < debtors.length && j < creditors.length) {
    const d = debtors[i];
    const c = creditors[j];
    const transfer = Math.round(Math.min(d.amount, c.amount));
    if (transfer > 0) {
      settlements.push({
        from: d.name,
        to: c.name,
        amount: transfer,
      });
    }
    d.amount -= transfer;
    c.amount -= transfer;
    if (d.amount <= 1) i++;
    if (c.amount <= 1) j++;
  }

  return {
    totalSpend: Math.round(totalSpend),
    perPersonAverage: people.length > 0 ? Math.round(totalSpend / people.length) : 0,
    summary,
    settlements,
  };
}

/**
 * 5. Travel Readiness Score Engine (out of 100, derived from actual state)
 */
export function calculateTravelReadiness({ trip, readinessChecks, packingItems }) {
  const r = readinessChecks || {
    accommodationConfirmed: true,
    transportConfirmed: true,
    documentsVerified: false,
  };

  const estCost = calculateEstimatedCost(trip);
  const budgetLimit = Number(trip?.budgetLimit) || 30000;
  const budgetReady = estCost <= budgetLimit;

  const totalPack = packingItems?.length || 0;
  const packedCount = packingItems?.filter((p) => p.packed).length || 0;
  const packingRatio = totalPack > 0 ? packedCount / totalPack : 0;

  const chaos = analyzeItineraryChaos(trip);
  const itineraryDone = (trip?.activities?.length || 0) >= 3 && chaos.score >= 80;

  const categories = [
    {
      id: 'accommodation',
      label: 'Accommodation Arrangements',
      weight: 20,
      done: Boolean(r.accommodationConfirmed),
      score: r.accommodationConfirmed ? 20 : 0,
      actionText: 'Confirm mountain stay check-in details',
      link: '/app/readiness',
      toggleKey: 'accommodationConfirmed',
    },
    {
      id: 'transport',
      label: 'Transport Arrangements',
      weight: 20,
      done: Boolean(r.transportConfirmed),
      score: r.transportConfirmed ? 20 : 0,
      actionText: 'Verify overnight Volvo & valley cab pickup',
      link: '/app/readiness',
      toggleKey: 'transportConfirmed',
    },
    {
      id: 'documents',
      label: 'Travel Documents',
      weight: 15,
      done: Boolean(r.documentsVerified),
      score: r.documentsVerified ? 15 : 0,
      actionText: 'Save photo ID & offline Adventure Passport',
      link: '/app/passport',
      toggleKey: 'documentsVerified',
    },
    {
      id: 'budget',
      label: 'Budget Preparation',
      weight: 15,
      done: budgetReady,
      score: budgetReady ? 15 : 6,
      actionText: budgetReady
        ? `Estimated Rs. ${estCost.toLocaleString('en-IN')} is within your Rs. ${budgetLimit.toLocaleString('en-IN')} cap`
        : `Trim Rs. ${(estCost - budgetLimit).toLocaleString('en-IN')} in What If Simulator`,
      link: '/app/simulator',
    },
    {
      id: 'packing',
      label: 'Packing Checklist',
      weight: 15,
      done: packingRatio >= 0.85,
      score: Math.round(packingRatio * 15),
      actionText: `${packedCount}/${totalPack} packing essentials ticked off`,
      link: '/app/packing',
    },
    {
      id: 'itinerary',
      label: 'Itinerary & Reality Check',
      weight: 15,
      done: itineraryDone,
      score: itineraryDone ? 15 : Math.round((chaos.score / 100) * 12),
      actionText:
        chaos.score >= 95
          ? `Itinerary verified (${chaos.score}/100 Health Score)`
          : `Run Chaos Detector fix (${chaos.score}/100 Health Score)`,
      link: '/app/chaos',
    },
  ];

  const totalScore = Math.max(
    0,
    Math.min(100, categories.reduce((sum, c) => sum + c.score, 0))
  );

  const incomplete = categories.filter((c) => !c.done);

  return {
    score: totalScore,
    categories,
    incomplete,
    packingProgress: Math.round(packingRatio * 100),
  };
}
