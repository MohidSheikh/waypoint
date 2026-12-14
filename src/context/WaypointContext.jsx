import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  INITIAL_MANALI_TRIP,
  INITIAL_GROUP_STATE,
  INITIAL_MEMORIES,
  PLAN_B_SCENARIOS,
  computeAdventureDNA,
} from '../data/waypointData';
import {
  INITIAL_COMPATIBILITY_GROUP,
  INITIAL_EXPENSE_DATA,
  DEFAULT_PASSPORT_CONTACTS,
  generatePackingListForTrip,
} from '../data/companionData';
import {
  analyzeItineraryChaos,
  autoFixItinerary,
  calculateEstimatedCost,
  formatMinutesToTime,
  parseTimeToMinutes,
} from '../utils/chaosEngine';
import {
  calculateExpenseSplit,
  calculateGroupCompatibility,
  calculateTravelReadiness,
  buildTravelTimeRealityCheck,
} from '../utils/companionEngines';

const STORAGE_KEY = 'waypoint_app_state_v1';

const defaultDnaAnswers = {
  excitement: 'Thrill & Adventure',
  pace: 'Balanced',
  budget: 'Moderate',
  companions: 'Couple',
  dream: 'Outdoor Adventures',
};

const defaultState = {
  user: {
    name: 'Aarav & Meera',
    email: 'explorers@waypoint.demo',
    isLoggedIn: false,
  },
  dnaAnswers: defaultDnaAnswers,
  dnaCompleted: false,
  destinationDiscovered: false,
  adventureStartedByTrip: {},
  trips: [INITIAL_MANALI_TRIP],
  activeTripId: INITIAL_MANALI_TRIP.id,
  originalTripSnapshots: {},
  groupState: INITIAL_GROUP_STATE,
  compatibilityGroup: INITIAL_COMPATIBILITY_GROUP,
  packingByTrip: {
    [INITIAL_MANALI_TRIP.id]: generatePackingListForTrip(
      INITIAL_MANALI_TRIP,
      defaultDnaAnswers
    ),
  },
  expensesByTrip: {
    [INITIAL_MANALI_TRIP.id]: INITIAL_EXPENSE_DATA,
  },
  readinessByTrip: {
    [INITIAL_MANALI_TRIP.id]: {
      accommodationConfirmed: true,
      transportConfirmed: true,
      documentsVerified: true,
    },
  },
  passportByTrip: {
    [INITIAL_MANALI_TRIP.id]: {
      notes:
        'Atal Tunnel closes briefly for snow clearing on heavy snowfall mornings. Keep cash ready for Solang & Old Manali cafes.',
      contacts: DEFAULT_PASSPORT_CONTACTS.manali,
    },
  },
  memoriesByTrip: {
    [INITIAL_MANALI_TRIP.id]: INITIAL_MEMORIES,
  },
};

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw);
    return {
      ...defaultState,
      ...parsed,
      trips:
        Array.isArray(parsed.trips) && parsed.trips.length > 0
          ? parsed.trips
          : defaultState.trips,
      groupState: parsed.groupState || defaultState.groupState,
      compatibilityGroup: parsed.compatibilityGroup || defaultState.compatibilityGroup,
      packingByTrip: parsed.packingByTrip || defaultState.packingByTrip,
      expensesByTrip: parsed.expensesByTrip || defaultState.expensesByTrip,
      readinessByTrip: parsed.readinessByTrip || defaultState.readinessByTrip,
      passportByTrip: parsed.passportByTrip || defaultState.passportByTrip,
      memoriesByTrip: parsed.memoriesByTrip || defaultState.memoriesByTrip,
      adventureStartedByTrip:
        parsed.adventureStartedByTrip || defaultState.adventureStartedByTrip,
    };
  } catch {
    return defaultState;
  }
}

const WaypointContext = createContext(null);

export function WaypointProvider({ children }) {
  const [state, setState] = useState(loadInitialState);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Handle storage quota gracefully if user uploads large local images
    }
  }, [state]);

  const showToast = (message, tone = 'info') => {
    const id = Date.now();
    setToast({ id, message, tone });
    setTimeout(() => {
      setToast((curr) => (curr?.id === id ? null : curr));
    }, 3200);
  };

  const activeTrip = useMemo(() => {
    return state.trips.find((t) => t.id === state.activeTripId) || state.trips[0];
  }, [state.trips, state.activeTripId]);

  const dnaProfile = useMemo(() => computeAdventureDNA(state.dnaAnswers), [state.dnaAnswers]);

  const chaosReport = useMemo(() => analyzeItineraryChaos(activeTrip), [activeTrip]);

  const realityCheck = useMemo(() => buildTravelTimeRealityCheck(activeTrip), [activeTrip]);

  const estimatedCost = useMemo(() => calculateEstimatedCost(activeTrip), [activeTrip]);

  const activePackingItems = useMemo(() => {
    if (!activeTrip) return [];
    return (
      state.packingByTrip[activeTrip.id] ||
      generatePackingListForTrip(activeTrip, state.dnaAnswers)
    );
  }, [state.packingByTrip, activeTrip, state.dnaAnswers]);

  const activeExpenseData = useMemo(() => {
    if (!activeTrip) return INITIAL_EXPENSE_DATA;
    return (
      state.expensesByTrip[activeTrip.id] || {
        participants: state.groupState.travellers.map((t) => t.name),
        expenses: [],
      }
    );
  }, [state.expensesByTrip, activeTrip, state.groupState.travellers]);

  const activeExpenseSplit = useMemo(
    () =>
      calculateExpenseSplit(
        activeExpenseData.participants,
        activeExpenseData.expenses
      ),
    [activeExpenseData]
  );

  const activeReadinessChecks = useMemo(() => {
    if (!activeTrip) return {};
    return (
      state.readinessByTrip[activeTrip.id] || {
        accommodationConfirmed: true,
        transportConfirmed: false,
        documentsVerified: false,
      }
    );
  }, [state.readinessByTrip, activeTrip]);

  const readinessReport = useMemo(
    () =>
      calculateTravelReadiness({
        trip: activeTrip,
        readinessChecks: activeReadinessChecks,
        packingItems: activePackingItems,
      }),
    [activeTrip, activeReadinessChecks, activePackingItems]
  );

  const compatibilityReport = useMemo(
    () => calculateGroupCompatibility(state.compatibilityGroup),
    [state.compatibilityGroup]
  );

  const activePassport = useMemo(() => {
    if (!activeTrip) return { notes: '', contacts: DEFAULT_PASSPORT_CONTACTS.general };
    return (
      state.passportByTrip[activeTrip.id] || {
        notes: `Saved offline travel brief for ${activeTrip.title} (${activeTrip.destination}).`,
        contacts: /manali/i.test(activeTrip.destination)
          ? DEFAULT_PASSPORT_CONTACTS.manali
          : DEFAULT_PASSPORT_CONTACTS.general,
      }
    );
  }, [state.passportByTrip, activeTrip]);

  const activeMemories = useMemo(() => {
    if (!activeTrip) return INITIAL_MEMORIES;
    return (
      state.memoriesByTrip[activeTrip.id] || {
        coverNote: `Field notes & highlights from ${activeTrip.title}.`,
        highlights: ['Unscheduled mountain mornings', 'Local food & neighborhood walks'],
        stamps: [
          {
            id: `st-${activeTrip.id}`,
            label: activeTrip.destination.toUpperCase().slice(0, 18),
            sub: activeTrip.dates.toUpperCase().slice(0, 16),
            color: '#175A96',
            unlocked: true,
          },
        ],
        journalEntries: [],
        photos: [
          {
            id: `ph-${activeTrip.id}`,
            url: activeTrip.heroImage || '/images/manali-hero.jpg',
            caption: `${activeTrip.destination} — cover memory`,
            date: activeTrip.dates,
          },
        ],
      }
    );
  }, [state.memoriesByTrip, activeTrip]);

  const timelineMilestones = useMemo(() => {
    const hasActivities = (activeTrip?.activities?.length || 0) > 0;
    const isChecked = chaosReport.score >= 85;
    const isReady = readinessReport.score >= 75;
    const isStarted = Boolean(state.adventureStartedByTrip?.[activeTrip?.id]);
    const hasMemories =
      (activeMemories?.photos?.length || 0) > 0 ||
      (activeMemories?.journalEntries?.length || 0) > 0;

    return [
      {
        id: 'ms-1',
        step: 1,
        title: 'Adventure Idea Created',
        detail: `${activeTrip?.title || 'Trip'} workspace initialized`,
        completed: Boolean(activeTrip),
        route: '/app/trips',
      },
      {
        id: 'ms-2',
        step: 2,
        title: 'Destination Discovered',
        detail: `${activeTrip?.destination || 'Destination'} selected`,
        completed: Boolean(state.destinationDiscovered || activeTrip),
        route: '/app/discover',
      },
      {
        id: 'ms-3',
        step: 3,
        title: 'Adventure DNA Completed',
        detail: state.dnaCompleted
          ? `Profile locked: ${dnaProfile.archetype}`
          : 'Complete the 5-step personality quiz',
        completed: Boolean(state.dnaCompleted),
        route: '/dna',
      },
      {
        id: 'ms-4',
        step: 4,
        title: 'Itinerary Created',
        detail: `${activeTrip?.activities?.length || 0} stops mapped across ${activeTrip?.days || 0} days`,
        completed: hasActivities,
        route: '/app/itinerary',
      },
      {
        id: 'ms-5',
        step: 5,
        title: 'Trip Checked',
        detail: `Chaos Detector Health Score: ${chaosReport.score}/100`,
        completed: isChecked,
        route: '/app/chaos',
      },
      {
        id: 'ms-6',
        step: 6,
        title: 'Travel Ready',
        detail: `Readiness Score: ${readinessReport.score}%`,
        completed: isReady,
        route: '/app/readiness',
      },
      {
        id: 'ms-7',
        step: 7,
        title: 'Adventure Started',
        detail: isStarted ? 'On the road — Offline Passport active' : 'Mark departure when you head out',
        completed: isStarted,
        route: '/app/passport',
      },
      {
        id: 'ms-8',
        step: 8,
        title: 'Memories Collected',
        detail: `${activeMemories?.photos?.length || 0} photos & ${(activeMemories?.journalEntries?.length || 0)} journal stories`,
        completed: hasMemories && isStarted,
        route: '/app/memories',
      },
    ];
  }, [
    activeTrip,
    state.destinationDiscovered,
    state.dnaCompleted,
    state.adventureStartedByTrip,
    dnaProfile.archetype,
    chaosReport.score,
    readinessReport.score,
    activeMemories,
  ]);

  // Auth / profile demo modal
  const updateUser = (updates) => {
    setState((prev) => ({
      ...prev,
      user: { ...prev.user, ...updates },
    }));
  };

  // DNA Quiz
  const saveDnaAnswers = (answers, markComplete = true) => {
    setState((prev) => ({
      ...prev,
      dnaAnswers: { ...prev.dnaAnswers, ...answers },
      dnaCompleted: markComplete ? true : prev.dnaCompleted,
    }));
  };

  const markDestinationDiscovered = () => {
    setState((prev) => ({ ...prev, destinationDiscovered: true }));
  };

  // Trip CRUD
  const setActiveTripId = (tripId) => {
    setState((prev) => ({ ...prev, activeTripId: tripId }));
  };

  const updateActiveTrip = (updater) => {
    setState((prev) => ({
      ...prev,
      trips: prev.trips.map((t) => {
        if (t.id !== prev.activeTripId) return t;
        return typeof updater === 'function' ? updater(t) : { ...t, ...updater };
      }),
    }));
  };

  const createTrip = (newTripInput) => {
    const id = `trip-${Date.now()}`;
    const newTrip = {
      id,
      title: newTripInput.title || 'New Adventure',
      destination: newTripInput.destination || 'Himachal Valley',
      dates: newTripInput.dates || '15–19 May 2027',
      travellersLabel: `${newTripInput.travellersCount || 2} Adults`,
      travellersCount: Number(newTripInput.travellersCount) || 2,
      days: Number(newTripInput.days) || 4,
      budgetLimit: Number(newTripInput.budgetLimit) || 25000,
      baseStayCost: Number(newTripInput.baseStayCost) || 8000,
      baseTransportCost: Number(newTripInput.baseTransportCost) || 3500,
      heroImage: newTripInput.heroImage || '/images/manali-hero.jpg',
      activePlanBId: null,
      activities: newTripInput.activities || [
        {
          id: `act-${Date.now()}-1`,
          day: 1,
          title: `${newTripInput.destination || 'City'} Arrival & Local Walk`,
          zone: 'Town Center',
          startTime: '11:00',
          durationMins: 120,
          transitFromPrevMins: 20,
          cost: 600,
          category: 'Culture',
          energy: 'Low',
          indoor: false,
          image: newTripInput.heroImage || '/images/old-manali.jpg',
          notes: 'Settle in and explore the neighborhood slowly.',
        },
        {
          id: `act-${Date.now()}-2`,
          day: 2,
          title: 'Signature Scenic Overlook & Trail',
          zone: 'Ridge',
          startTime: '09:30',
          durationMins: 180,
          transitFromPrevMins: 35,
          cost: 1800,
          category: 'Nature',
          energy: 'Medium',
          indoor: false,
          image: '/images/solang-valley.jpg',
          notes: 'Morning exploration before midday sun.',
        },
      ],
      checklist: newTripInput.checklist || [
        { id: `chk-${Date.now()}-1`, text: 'Confirm stay check-in timings', done: false },
        { id: `chk-${Date.now()}-2`, text: 'Save offline map & emergency contacts', done: false },
      ],
    };

    const generatedPacking = generatePackingListForTrip(newTrip, state.dnaAnswers);

    setState((prev) => ({
      ...prev,
      destinationDiscovered: true,
      trips: [newTrip, ...prev.trips],
      activeTripId: id,
      packingByTrip: {
        ...prev.packingByTrip,
        [id]: generatedPacking,
      },
      expensesByTrip: {
        ...prev.expensesByTrip,
        [id]: {
          participants: prev.groupState.travellers.map((t) => t.name),
          expenses: [],
        },
      },
    }));
    showToast(`Created "${newTrip.title}"`, 'success');
    return newTrip;
  };

  const loadStarterTrip = (starter) => {
    const existing = state.trips.find((t) => t.id === starter.id);
    if (existing) {
      setActiveTripId(existing.id);
      showToast(`Switched to "${existing.title}"`, 'info');
      return existing;
    }
    const cloned = { ...starter, activities: starter.activities.map((a) => ({ ...a })) };
    setState((prev) => ({
      ...prev,
      destinationDiscovered: true,
      trips: [cloned, ...prev.trips],
      activeTripId: cloned.id,
      packingByTrip: {
        ...prev.packingByTrip,
        [cloned.id]: generatePackingListForTrip(cloned, prev.dnaAnswers),
      },
    }));
    showToast(`Loaded "${cloned.title}" into My Trips`, 'success');
    return cloned;
  };

  const deleteTrip = (tripId) => {
    setState((prev) => {
      if (prev.trips.length <= 1) return prev;
      const remaining = prev.trips.filter((t) => t.id !== tripId);
      const nextActive =
        prev.activeTripId === tripId ? remaining[0].id : prev.activeTripId;
      return {
        ...prev,
        trips: remaining,
        activeTripId: nextActive,
      };
    });
    showToast('Trip removed', 'info');
  };

  // Activity operations
  const addActivity = (activity) => {
    const newAct = {
      id: `act-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      day: Number(activity.day) || 1,
      title: activity.title || 'New Experience',
      zone: activity.zone || 'Old Manali',
      startTime: activity.startTime || '11:00',
      durationMins: Number(activity.durationMins) || 90,
      transitFromPrevMins: Number(activity.transitFromPrevMins) || 25,
      cost: Number(activity.cost) || 0,
      category: activity.category || 'Nature',
      energy: activity.energy || 'Medium',
      indoor: Boolean(activity.indoor),
      image: activity.image || '/images/manali-hero.jpg',
      notes: activity.notes || '',
    };
    updateActiveTrip((trip) => ({
      ...trip,
      activities: [...trip.activities, newAct],
    }));
    showToast(`Added "${newAct.title}" to Day ${newAct.day}`, 'success');
  };

  const removeActivity = (activityId) => {
    updateActiveTrip((trip) => ({
      ...trip,
      activities: trip.activities.filter((a) => a.id !== activityId),
    }));
    showToast('Activity removed from itinerary', 'info');
  };

  const updateActivity = (activityId, patch) => {
    updateActiveTrip((trip) => ({
      ...trip,
      activities: trip.activities.map((a) => (a.id === activityId ? { ...a, ...patch } : a)),
    }));
  };

  const reorderActivityInDay = (activityId, direction) => {
    updateActiveTrip((trip) => {
      const target = trip.activities.find((a) => a.id === activityId);
      if (!target) return trip;

      const dayActs = trip.activities
        .filter((a) => Number(a.day) === Number(target.day))
        .sort((a, b) => parseTimeToMinutes(a.startTime) - parseTimeToMinutes(b.startTime));

      const idx = dayActs.findIndex((a) => a.id === activityId);
      const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (swapIdx < 0 || swapIdx >= dayActs.length) return trip;

      const currItem = dayActs[idx];
      const swapItem = dayActs[swapIdx];

      const updated = trip.activities.map((a) => {
        if (a.id === currItem.id) return { ...a, startTime: swapItem.startTime };
        if (a.id === swapItem.id) return { ...a, startTime: currItem.startTime };
        return a;
      });

      return { ...trip, activities: updated };
    });
  };

  const moveActivityToDay = (activityId, newDay) => {
    updateActiveTrip((trip) => {
      const targetDay = Math.max(1, Math.min(Number(trip.days), Number(newDay)));
      const dayItems = trip.activities
        .filter((a) => Number(a.day) === targetDay && a.id !== activityId)
        .sort((a, b) => parseTimeToMinutes(a.startTime) - parseTimeToMinutes(b.startTime));

      let nextStart = '10:00';
      if (dayItems.length > 0) {
        const last = dayItems[dayItems.length - 1];
        const endMins =
          parseTimeToMinutes(last.startTime) + (Number(last.durationMins) || 90) + 40;
        nextStart = formatMinutesToTime(Math.min(18 * 60, endMins));
      }

      return {
        ...trip,
        activities: trip.activities.map((a) =>
          a.id === activityId ? { ...a, day: targetDay, startTime: nextStart } : a
        ),
      };
    });
    showToast(`Moved activity to Day ${newDay}`, 'success');
  };

  // Checklist
  const toggleChecklistItem = (itemId) => {
    updateActiveTrip((trip) => ({
      ...trip,
      checklist: (trip.checklist || []).map((c) =>
        c.id === itemId ? { ...c, done: !c.done } : c
      ),
    }));
  };

  const addChecklistItem = (text) => {
    if (!text.trim()) return;
    updateActiveTrip((trip) => ({
      ...trip,
      checklist: [
        ...(trip.checklist || []),
        { id: `chk-${Date.now()}`, text: text.trim(), done: false },
      ],
    }));
  };

  // Chaos Detector fix
  const fixTripChaos = () => {
    updateActiveTrip((trip) => autoFixItinerary(trip));
    showToast('Itinerary rebalanced — Trip Health Score updated!', 'success');
  };

  // Apply What If Simulation to Active Trip
  const applySimulationToTrip = (simResult) => {
    if (!simResult) return;
    updateActiveTrip((trip) => ({
      ...trip,
      days: simResult.modified.days,
      budgetLimit: simResult.modified.budgetLimit,
      travellersCount: simResult.modified.travellersCount,
      travellersLabel:
        simResult.modified.travellersCount === 1
          ? '1 Solo Traveller'
          : `${simResult.modified.travellersCount} Travellers`,
      baseStayCost: simResult.modified.baseStayCost,
      baseTransportCost: simResult.modified.baseTransportCost,
      activities: simResult.modified.activities,
    }));
    showToast('Simulation applied to your active trip!', 'success');
  };

  // Plan B Switching
  const switchToPlanB = (scenarioId) => {
    const scenario = PLAN_B_SCENARIOS.find((s) => s.id === scenarioId);
    if (!scenario || !activeTrip) return;

    setState((prev) => {
      const currentTrip = prev.trips.find((t) => t.id === prev.activeTripId);
      if (!currentTrip) return prev;

      const snapshot =
        prev.originalTripSnapshots[currentTrip.id] ||
        JSON.parse(JSON.stringify(currentTrip.activities));

      const baseActivities = snapshot.map((a) => ({ ...a }));
      const swappedActivities = baseActivities.map((act) => {
        const match = scenario.swaps.find(
          (sw) =>
            act.title.toLowerCase().includes(sw.replacesTitle.toLowerCase()) ||
            (sw.targetDay === act.day &&
              act.title.toLowerCase().includes(sw.replacesTitle.split(' ')[0].toLowerCase()))
        );
        if (!match) return act;
        return {
          ...act,
          ...match.replacement,
          day: act.day,
          id: act.id,
          isPlanB: true,
        };
      });

      return {
        ...prev,
        originalTripSnapshots: {
          ...prev.originalTripSnapshots,
          [currentTrip.id]: snapshot,
        },
        trips: prev.trips.map((t) =>
          t.id === currentTrip.id
            ? { ...t, activePlanBId: scenario.id, activities: swappedActivities }
            : t
        ),
      };
    });
    showToast(`Switched to Plan B: ${scenario.name}`, 'success');
  };

  const restoreOriginalPlan = () => {
    if (!activeTrip) return;
    setState((prev) => {
      const snapshot = prev.originalTripSnapshots[prev.activeTripId];
      if (!snapshot) {
        return {
          ...prev,
          trips: prev.trips.map((t) =>
            t.id === prev.activeTripId ? { ...t, activePlanBId: null } : t
          ),
        };
      }
      return {
        ...prev,
        trips: prev.trips.map((t) =>
          t.id === prev.activeTripId
            ? { ...t, activePlanBId: null, activities: snapshot.map((a) => ({ ...a })) }
            : t
        ),
      };
    });
    showToast('Original itinerary restored', 'info');
  };

  // Group Decision Arena
  const setActiveVoter = (travellerId) => {
    setState((prev) => ({
      ...prev,
      groupState: { ...prev.groupState, activeVoterId: travellerId },
    }));
  };

  const addTraveller = (name, role = 'Explorer') => {
    if (!name.trim()) return;
    const palette = ['#175A96', '#F47759', '#2D6A3E', '#D99B26', '#7A5AF8'];
    const id = `t-${Date.now()}`;
    setState((prev) => ({
      ...prev,
      groupState: {
        ...prev.groupState,
        travellers: [
          ...prev.groupState.travellers,
          {
            id,
            name: name.trim(),
            role,
            color: palette[prev.groupState.travellers.length % palette.length],
          },
        ],
      },
    }));
    showToast(`Added ${name.trim()} to the group`, 'success');
  };

  const castGroupVote = (suggestionId, travellerId, vote) => {
    setState((prev) => ({
      ...prev,
      groupState: {
        ...prev.groupState,
        suggestions: prev.groupState.suggestions.map((s) =>
          s.id === suggestionId
            ? { ...s, votes: { ...s.votes, [travellerId]: vote } }
            : s
        ),
      },
    }));
  };

  const addGroupSuggestion = (suggestion) => {
    const activeVoter = state.groupState.travellers.find(
      (t) => t.id === state.groupState.activeVoterId
    );
    const newSug = {
      id: `gs-${Date.now()}`,
      title: suggestion.title,
      zone: suggestion.zone || 'Old Manali',
      cost: Number(suggestion.cost) || 800,
      durationMins: Number(suggestion.durationMins) || 120,
      category: suggestion.category || 'Nature',
      proposedBy: activeVoter?.name || 'Traveller',
      votes: activeVoter ? { [activeVoter.id]: 'love' } : {},
    };
    setState((prev) => ({
      ...prev,
      groupState: {
        ...prev.groupState,
        suggestions: [newSug, ...prev.groupState.suggestions],
      },
    }));
    showToast(`Suggested "${newSug.title}" to the group`, 'success');
  };

  // Compatibility Group Actions
  const addCompatibilityMember = (member) => {
    if (!member.name.trim()) return;
    setState((prev) => ({
      ...prev,
      compatibilityGroup: [
        ...prev.compatibilityGroup,
        { id: `comp-${Date.now()}`, ...member, name: member.name.trim() },
      ],
    }));
    showToast(`Added ${member.name.trim()} to compatibility comparison`, 'success');
  };

  const updateCompatibilityMember = (id, patch) => {
    setState((prev) => ({
      ...prev,
      compatibilityGroup: prev.compatibilityGroup.map((m) =>
        m.id === id ? { ...m, ...patch } : m
      ),
    }));
  };

  const removeCompatibilityMember = (id) => {
    setState((prev) => ({
      ...prev,
      compatibilityGroup: prev.compatibilityGroup.filter((m) => m.id !== id),
    }));
    showToast('Traveller removed from compatibility check', 'info');
  };

  // Packing Assistant Actions
  const togglePackingItem = (itemId) => {
    if (!activeTrip) return;
    setState((prev) => {
      const current =
        prev.packingByTrip[activeTrip.id] ||
        generatePackingListForTrip(activeTrip, prev.dnaAnswers);
      return {
        ...prev,
        packingByTrip: {
          ...prev.packingByTrip,
          [activeTrip.id]: current.map((p) =>
            p.id === itemId ? { ...p, packed: !p.packed } : p
          ),
        },
      };
    });
  };

  const addPackingItem = (name, category) => {
    if (!activeTrip || !name.trim()) return;
    setState((prev) => {
      const current =
        prev.packingByTrip[activeTrip.id] ||
        generatePackingListForTrip(activeTrip, prev.dnaAnswers);
      return {
        ...prev,
        packingByTrip: {
          ...prev.packingByTrip,
          [activeTrip.id]: [
            {
              id: `pack-${Date.now()}`,
              name: name.trim(),
              category,
              packed: false,
              autoGenerated: false,
            },
            ...current,
          ],
        },
      };
    });
    showToast(`Added "${name.trim()}" to ${category}`, 'success');
  };

  const deletePackingItem = (itemId) => {
    if (!activeTrip) return;
    setState((prev) => {
      const current = prev.packingByTrip[activeTrip.id] || [];
      return {
        ...prev,
        packingByTrip: {
          ...prev.packingByTrip,
          [activeTrip.id]: current.filter((p) => p.id !== itemId),
        },
      };
    });
    showToast('Removed packing item', 'info');
  };

  const regeneratePackingList = (weatherScenario = 'clear') => {
    if (!activeTrip) return;
    const fresh = generatePackingListForTrip(activeTrip, state.dnaAnswers, weatherScenario);
    setState((prev) => ({
      ...prev,
      packingByTrip: {
        ...prev.packingByTrip,
        [activeTrip.id]: fresh,
      },
    }));
    showToast('Regenerated smart packing list for this trip', 'success');
  };

  // Expense Splitter Actions
  const addExpenseParticipant = (name) => {
    if (!activeTrip || !name.trim()) return;
    const clean = name.trim();
    setState((prev) => {
      const curr = prev.expensesByTrip[activeTrip.id] || {
        participants: [],
        expenses: [],
      };
      if (curr.participants.includes(clean)) return prev;
      return {
        ...prev,
        expensesByTrip: {
          ...prev.expensesByTrip,
          [activeTrip.id]: {
            ...curr,
            participants: [...curr.participants, clean],
          },
        },
      };
    });
    showToast(`Added ${clean} to expense group`, 'success');
  };

  const addExpenseItem = (expense) => {
    if (!activeTrip) return;
    setState((prev) => {
      const curr = prev.expensesByTrip[activeTrip.id] || {
        participants: [],
        expenses: [],
      };
      return {
        ...prev,
        expensesByTrip: {
          ...prev.expensesByTrip,
          [activeTrip.id]: {
            ...curr,
            expenses: [
              {
                id: `exp-${Date.now()}`,
                ...expense,
                amount: Number(expense.amount) || 0,
              },
              ...curr.expenses,
            ],
          },
        },
      };
    });
    showToast(`Logged "${expense.title}" (Rs. ${Number(expense.amount).toLocaleString('en-IN')})`, 'success');
  };

  const deleteExpenseItem = (expenseId) => {
    if (!activeTrip) return;
    setState((prev) => {
      const curr = prev.expensesByTrip[activeTrip.id];
      if (!curr) return prev;
      return {
        ...prev,
        expensesByTrip: {
          ...prev.expensesByTrip,
          [activeTrip.id]: {
            ...curr,
            expenses: curr.expenses.filter((e) => e.id !== expenseId),
          },
        },
      };
    });
    showToast('Deleted expense entry', 'info');
  };

  // Readiness Actions
  const toggleReadinessCheck = (key) => {
    if (!activeTrip) return;
    setState((prev) => {
      const curr = prev.readinessByTrip[activeTrip.id] || {
        accommodationConfirmed: true,
        transportConfirmed: false,
        documentsVerified: false,
      };
      return {
        ...prev,
        readinessByTrip: {
          ...prev.readinessByTrip,
          [activeTrip.id]: {
            ...curr,
            [key]: !curr[key],
          },
        },
      };
    });
  };

  // Passport Actions
  const updatePassport = (patch) => {
    if (!activeTrip) return;
    setState((prev) => ({
      ...prev,
      passportByTrip: {
        ...prev.passportByTrip,
        [activeTrip.id]: {
          ...activePassport,
          ...patch,
        },
      },
    }));
  };

  // Timeline Adventure Started toggle
  const toggleAdventureStarted = () => {
    if (!activeTrip) return;
    setState((prev) => ({
      ...prev,
      adventureStartedByTrip: {
        ...prev.adventureStartedByTrip,
        [activeTrip.id]: !prev.adventureStartedByTrip?.[activeTrip.id],
      },
    }));
    showToast('Updated Trip Evolution milestone', 'success');
  };

  // Memories
  const updateMemories = (updater) => {
    if (!activeTrip) return;
    setState((prev) => {
      const current = prev.memoriesByTrip[activeTrip.id] || activeMemories;
      const next = typeof updater === 'function' ? updater(current) : { ...current, ...updater };
      return {
        ...prev,
        memoriesByTrip: {
          ...prev.memoriesByTrip,
          [activeTrip.id]: next,
        },
      };
    });
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(defaultState);
    showToast('Reset demo workspace to Manali Adventure defaults', 'info');
  };

  return (
    <WaypointContext.Provider
      value={{
        state,
        activeTrip,
        dnaProfile,
        chaosReport,
        realityCheck,
        estimatedCost,
        activePackingItems,
        activeExpenseData,
        activeExpenseSplit,
        activeReadinessChecks,
        readinessReport,
        compatibilityReport,
        activePassport,
        activeMemories,
        timelineMilestones,
        toast,
        showToast,
        updateUser,
        saveDnaAnswers,
        markDestinationDiscovered,
        setActiveTripId,
        updateActiveTrip,
        createTrip,
        loadStarterTrip,
        deleteTrip,
        addActivity,
        removeActivity,
        updateActivity,
        reorderActivityInDay,
        moveActivityToDay,
        toggleChecklistItem,
        addChecklistItem,
        fixTripChaos,
        applySimulationToTrip,
        switchToPlanB,
        restoreOriginalPlan,
        setActiveVoter,
        addTraveller,
        castGroupVote,
        addGroupSuggestion,
        addCompatibilityMember,
        updateCompatibilityMember,
        removeCompatibilityMember,
        togglePackingItem,
        addPackingItem,
        deletePackingItem,
        regeneratePackingList,
        addExpenseParticipant,
        addExpenseItem,
        deleteExpenseItem,
        toggleReadinessCheck,
        updatePassport,
        toggleAdventureStarted,
        updateMemories,
        resetDemoData,
      }}
    >
      {children}
    </WaypointContext.Provider>
  );
}

export function useWaypoint() {
  const ctx = useContext(WaypointContext);
  if (!ctx) throw new Error('useWaypoint must be used inside WaypointProvider');
  return ctx;
}
