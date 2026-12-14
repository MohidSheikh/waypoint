// Deterministic Rule-Based Itinerary Analysis Engine (Chaos Detector)

export function parseTimeToMinutes(timeStr) {
  if (!timeStr || typeof timeStr !== 'string') return 9 * 60;
  const [h, m] = timeStr.split(':').map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return 9 * 60;
  return h * 60 + m;
}

export function formatMinutesToTime(totalMins) {
  const clamped = Math.max(0, Math.min(23 * 60 + 59, Math.round(totalMins)));
  const h = Math.floor(clamped / 60);
  const m = clamped % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function calculateEstimatedCost(trip) {
  if (!trip) return 0;
  const activitiesCost = (trip.activities || []).reduce(
    (sum, act) => sum + (Number(act.cost) || 0),
    0
  );
  const baseStayCost = Number(trip.baseStayCost) || 0;
  const transportCost = Number(trip.baseTransportCost) || 0;
  return activitiesCost + baseStayCost + transportCost;
}

/**
 * Deterministic Chaos Detector analysis.
 * Evaluates:
 * 1. Too many activities in one day (>= 5 activities)
 * 2. Overlapping schedules
 * 3. Unrealistic travel durations between distant zones
 * 4. Insufficient rest time (< 60 mins total buffer or < 20 min breaks on packed days)
 * 5. Budget exceeding
 * 6. Missing travel gaps between different zones
 */
export function analyzeItineraryChaos(trip) {
  if (!trip) {
    return {
      score: 100,
      checks: [],
      issues: [],
      recommendations: [],
      dayBreakdown: [],
      estimatedCost: 0,
      statusLabel: 'Ready',
    };
  }

  const daysCount = Math.max(1, Number(trip.days) || 5);
  const activities = Array.isArray(trip.activities) ? trip.activities : [];
  const budgetLimit = Number(trip.budgetLimit) || 30000;
  const estimatedCost = calculateEstimatedCost(trip);

  let score = 100;
  const issues = [];
  const recommendations = [];

  let overlapCount = 0;
  let packedDays = [];
  let tightRestDays = [];
  let missingGapCount = 0;
  let unrealisticTransitCount = 0;

  const dayBreakdown = [];

  for (let d = 1; d <= daysCount; d++) {
    const dayActs = activities
      .filter((a) => Number(a.day) === d)
      .slice()
      .sort((a, b) => parseTimeToMinutes(a.startTime) - parseTimeToMinutes(b.startTime));

    let dayIssues = 0;
    let totalScheduledMinutes = 0;
    let totalGapMinutes = 0;
    let gapCount = 0;

    if (dayActs.length >= 5) {
      packedDays.push({ day: d, count: dayActs.length, acts: dayActs });
      score -= 5 + (dayActs.length - 5) * 3;
      dayIssues += 1;
      issues.push({
        id: `packed-day-${d}`,
        severity: 'warning',
        category: 'Daily Density',
        day: d,
        title: `Day ${d} is overpacked (${dayActs.length} activities)`,
        detail: `Scheduling ${dayActs.length} activities in a single day increases fatigue and leaves little room for spontaneous detours.`,
      });
    }

    for (let i = 0; i < dayActs.length; i++) {
      const curr = dayActs[i];
      const currStart = parseTimeToMinutes(curr.startTime);
      const currDuration = Math.max(30, Number(curr.durationMins) || 90);
      const currEnd = currStart + currDuration;
      totalScheduledMinutes += currDuration;

      if (i > 0) {
        const prev = dayActs[i - 1];
        const prevStart = parseTimeToMinutes(prev.startTime);
        const prevEnd = prevStart + Math.max(30, Number(prev.durationMins) || 90);
        const gap = currStart - prevEnd;

        if (gap < 0) {
          overlapCount += 1;
          score -= 10;
          dayIssues += 1;
          issues.push({
            id: `overlap-d${d}-${i}`,
            severity: 'critical',
            category: 'Schedule Overlap',
            day: d,
            title: `Day ${d}: "${prev.title}" overlaps with "${curr.title}"`,
            detail: `${prev.title} ends at ${formatMinutesToTime(prevEnd)}, while ${curr.title} starts at ${curr.startTime}.`,
          });
          recommendations.push({
            id: `fix-overlap-d${d}-${i}`,
            actionType: 'resolve_overlap',
            day: d,
            activityId: curr.id,
            text: `Shift "${curr.title}" on Day ${d} to ${formatMinutesToTime(prevEnd + 30)} to clear the overlap.`,
            impact: '+10 pts',
          });
        } else {
          totalGapMinutes += gap;
          gapCount += 1;

          const differentZones = prev.zone && curr.zone && prev.zone !== curr.zone;
          const requiredTransit = differentZones
            ? Math.max(25, Number(curr.transitFromPrevMins) || 30)
            : 10;

          if (differentZones && gap === 0) {
            missingGapCount += 1;
            score -= 6;
            dayIssues += 1;
            issues.push({
              id: `nogap-d${d}-${i}`,
              severity: 'critical',
              category: 'Missing Travel Gap',
              day: d,
              title: `Day ${d}: Zero transit time between ${prev.zone} and ${curr.zone}`,
              detail: `"${prev.title}" ends right as "${curr.title}" starts across different valley zones.`,
            });
            recommendations.push({
              id: `fix-gap-d${d}-${i}`,
              actionType: 'add_buffer',
              day: d,
              activityId: curr.id,
              neededMins: requiredTransit,
              text: `Add a ${requiredTransit}-minute travel buffer before "${curr.title}" on Day ${d}.`,
              impact: '+6 pts',
            });
          } else if (differentZones && gap < requiredTransit) {
            unrealisticTransitCount += 1;
            score -= 6;
            dayIssues += 1;
            issues.push({
              id: `transit-d${d}-${i}`,
              severity: 'warning',
              category: 'Unrealistic Travel Duration',
              day: d,
              title: `Day ${d}: Tight ${gap}m transit from ${prev.zone} to ${curr.zone}`,
              detail: `Mountain road transit between ${prev.zone} and ${curr.zone} typically requires at least ${requiredTransit} minutes.`,
            });
            recommendations.push({
              id: `fix-transit-d${d}-${i}`,
              actionType: 'add_buffer',
              day: d,
              activityId: curr.id,
              neededMins: requiredTransit - gap,
              text: `Allow ${requiredTransit} mins between "${prev.title}" and "${curr.title}" on Day ${d}.`,
              impact: '+6 pts',
            });
          }
        }
      }
    }

    // Rest & free-time check: if >= 4 activities and average gap < 35 mins OR total scheduled > 8.5 hrs
    const avgGap = gapCount > 0 ? totalGapMinutes / gapCount : 90;
    if ((dayActs.length >= 4 && avgGap < 35) || totalScheduledMinutes > 510) {
      tightRestDays.push(d);
      score -= 3;
      dayIssues += 1;
      issues.push({
        id: `rest-d${d}`,
        severity: 'info',
        category: 'Insufficient Rest Time',
        day: d,
        title: `Day ${d} leaves minimal downtime (${Math.round(totalScheduledMinutes / 60 * 10) / 10}h active)`,
        detail: `Average pause between experiences is ${Math.round(avgGap)} minutes. Adding breathing room prevents mid-trip burnout.`,
      });
    }

    dayBreakdown.push({
      day: d,
      activityCount: dayActs.length,
      scheduledHours: Number((totalScheduledMinutes / 60).toFixed(1)),
      avgBreakMins: gapCount > 0 ? Math.round(avgGap) : 90,
      status: dayIssues === 0 ? 'Balanced' : dayActs.length >= 5 ? 'Too Packed' : 'Needs Buffer',
    });
  }

  // Generate smart rebalancing recommendation for packed days
  const lightestDay = dayBreakdown
    .slice()
    .sort((a, b) => a.activityCount - b.activityCount)[0];

  packedDays.forEach((pd) => {
    const candidate = pd.acts[pd.acts.length - 1];
    const targetDay = lightestDay && lightestDay.day !== pd.day ? lightestDay.day : Math.min(daysCount, pd.day + 1);
    recommendations.push({
      id: `rebalance-d${pd.day}`,
      actionType: 'move_activity',
      fromDay: pd.day,
      toDay: targetDay,
      activityId: candidate?.id,
      text: `Day ${pd.day} includes ${pd.count} activities. Consider moving "${candidate?.title || 'one activity'}" to Day ${targetDay}.`,
      impact: '+8 pts',
    });
  });

  // Budget check
  const budgetDiff = estimatedCost - budgetLimit;
  const isOverBudget = budgetDiff > 0;
  if (isOverBudget) {
    const overPct = budgetDiff / Math.max(1, budgetLimit);
    const penalty = Math.min(18, Math.max(5, Math.round(overPct * 40)));
    score -= penalty;
    issues.push({
      id: 'budget-exceeded',
      severity: 'critical',
      category: 'Budget Exceeding',
      title: `Estimated spend exceeds budget by Rs. ${budgetDiff.toLocaleString('en-PK')}`,
      detail: `Current total is Rs. ${estimatedCost.toLocaleString('en-PK')} against your Rs. ${budgetLimit.toLocaleString('en-PK')} limit.`,
    });
    recommendations.push({
      id: 'fix-budget',
      actionType: 'trim_budget',
      text: `Trim Rs. ${budgetDiff.toLocaleString('en-PK')} or test a -20% budget optimization in the What If Simulator.`,
      impact: `+${penalty} pts`,
    });
  }

  const finalScore = Math.max(12, Math.min(100, Math.round(score)));

  // Build concise summary checks matching Screen 04 spec
  const checks = [
    {
      label: 'Daily schedule',
      status: overlapCount > 0 ? 'Has overlaps' : packedDays.length > 0 ? 'Balanced (1 spike)' : 'Balanced',
      ok: overlapCount === 0,
      tone: overlapCount > 0 ? 'bad' : packedDays.length > 0 ? 'good' : 'good',
    },
    {
      label: 'Travel distances',
      status:
        unrealisticTransitCount > 0 || missingGapCount > 0
          ? `${unrealisticTransitCount + missingGapCount} tight transit(s)`
          : 'Realistic',
      ok: unrealisticTransitCount === 0 && missingGapCount === 0,
      tone: unrealisticTransitCount + missingGapCount > 0 ? 'warn' : 'good',
    },
    ...(packedDays.length > 0
      ? packedDays.map((pd) => ({
          label: `Day ${pd.day} activities`,
          status: 'Too packed',
          ok: false,
          tone: 'warn',
        }))
      : [
          {
            label: 'Pacing load',
            status: 'Well distributed',
            ok: true,
            tone: 'good',
          },
        ]),
    {
      label: 'Budget',
      status: isOverBudget
        ? `Over by Rs. ${budgetDiff.toLocaleString('en-PK')}`
        : 'Within limit',
      ok: !isOverBudget,
      tone: isOverBudget ? 'bad' : 'good',
    },
    {
      label: 'Free time',
      status: tightRestDays.length > 0 ? 'Needs improvement' : 'Comfortable',
      ok: tightRestDays.length === 0,
      tone: tightRestDays.length > 0 ? 'warn' : 'good',
    },
  ];

  let statusLabel = 'Adventure Ready';
  if (finalScore < 65) statusLabel = 'High Chaos Risk';
  else if (finalScore < 85) statusLabel = 'Needs Tuning';
  else if (finalScore < 96) statusLabel = 'Minor Friction';

  return {
    score: finalScore,
    statusLabel,
    checks,
    issues,
    recommendations,
    dayBreakdown,
    estimatedCost,
    budgetLimit,
  };
}

/**
 * Applies automatic deterministic fixes for Chaos Detector ("Fix My Itinerary")
 */
export function autoFixItinerary(trip) {
  if (!trip) return trip;
  const daysCount = Math.max(1, Number(trip.days) || 5);
  let activities = (trip.activities || []).map((a) => ({ ...a }));

  // 1. Rebalance any day with >= 5 activities by moving the last afternoon item to the lightest day
  for (let pass = 0; pass < 3; pass++) {
    const counts = Array.from({ length: daysCount }, (_, i) => ({
      day: i + 1,
      items: activities
        .filter((a) => Number(a.day) === i + 1)
        .sort((a, b) => parseTimeToMinutes(a.startTime) - parseTimeToMinutes(b.startTime)),
    }));
    const packed = counts.find((c) => c.items.length >= 5);
    if (!packed) break;

    const lightest = counts
      .filter((c) => c.day !== packed.day)
      .sort((a, b) => a.items.length - b.items.length)[0];

    if (!lightest) break;
    const itemToMove = packed.items[packed.items.length - 1];
    const lastLightTime =
      lightest.items.length > 0
        ? parseTimeToMinutes(lightest.items[lightest.items.length - 1].startTime) +
          (Number(lightest.items[lightest.items.length - 1].durationMins) || 90) +
          45
        : 11 * 60;

    activities = activities.map((a) =>
      a.id === itemToMove.id
        ? {
            ...a,
            day: lightest.day,
            startTime: formatMinutesToTime(Math.min(17 * 60, Math.max(10 * 60, lastLightTime))),
          }
        : a
    );
  }

  // 2. Resolve overlaps & tight gaps on each day sequentially
  const fixedActivities = [];
  for (let d = 1; d <= daysCount; d++) {
    const dayItems = activities
      .filter((a) => Number(a.day) === d)
      .sort((a, b) => parseTimeToMinutes(a.startTime) - parseTimeToMinutes(b.startTime));

    let prevEnd = null;
    let prevZone = null;
    dayItems.forEach((item) => {
      let startMins = parseTimeToMinutes(item.startTime);
      const duration = Math.max(30, Number(item.durationMins) || 90);

      if (prevEnd !== null) {
        const minGap = prevZone && item.zone && prevZone !== item.zone
          ? Math.max(35, Number(item.transitFromPrevMins) || 35)
          : 40;
        if (startMins < prevEnd + minGap) {
          startMins = prevEnd + minGap;
        }
      }

      fixedActivities.push({
        ...item,
        startTime: formatMinutesToTime(startMins),
      });
      prevEnd = startMins + duration;
      prevZone = item.zone;
    });
  }

  return {
    ...trip,
    activities: fixedActivities,
  };
}
