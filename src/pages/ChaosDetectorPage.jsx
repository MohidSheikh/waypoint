import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Wand2,
  ArrowRight,
  Clock,
  Wallet,
  Compass,
  Route,
  Coffee,
  Info,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from 'recharts';
import { useWaypoint } from '../context/WaypointContext';

export default function ChaosDetectorPage() {
  const {
    activeTrip,
    chaosReport,
    realityCheck,
    fixTripChaos,
    moveActivityToDay,
    addActivity,
  } = useWaypoint();

  const [selectedRouteDay, setSelectedRouteDay] = useState(3);

  if (!activeTrip) return null;

  const { score, statusLabel, checks, issues, recommendations, dayBreakdown } = chaosReport;
  const activeDayRoute =
    realityCheck.dayRoutes.find((r) => r.day === selectedRouteDay) ||
    realityCheck.dayRoutes[0];

  const scoreColor =
    score >= 95
      ? '#2D6A3E'
      : score >= 80
      ? '#175A96'
      : score >= 65
      ? '#D99B26'
      : '#F47759';

  const injectDemoConflict = () => {
    addActivity({
      day: 2,
      title: 'Last-Minute River Crossing Detour',
      zone: 'Atal Tunnel',
      startTime: '09:45',
      durationMins: 120,
      transitFromPrevMins: 45,
      cost: 2800,
      category: 'Thrill',
      image: '/images/manali-hero.jpg',
      notes: 'Simulated tight schedule overlap to test Chaos Detector.',
    });
  };

  const handleApplyRecommendation = (rec) => {
    if (rec.actionType === 'move_activity' && rec.activityId && rec.toDay) {
      moveActivityToDay(rec.activityId, rec.toDay);
    } else {
      fixTripChaos();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-wp-coral">
            Rule-Based Diagnostic &amp; Reality Check
          </span>
          <h1 className="mt-1 font-heading text-2xl sm:text-3xl text-wp-navy">
            Is Your Adventure Actually Doable?
          </h1>
          <p className="mt-1 text-sm text-wp-navy-muted">
            We analyze your travel plan and identify problems before they become travel headaches.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={injectDemoConflict}
            className="rounded-xl border border-wp-border bg-white px-4 py-2.5 text-xs font-bold text-wp-navy hover:bg-wp-cream transition"
          >
            + Simulate Schedule Conflict
          </button>
          <button
            type="button"
            onClick={fixTripChaos}
            disabled={issues.length === 0}
            className="inline-flex items-center gap-2 rounded-xl bg-wp-coral px-5 py-2.5 text-sm font-extrabold text-white shadow-sm hover:bg-wp-coral-dark disabled:opacity-45 transition"
          >
            <Wand2 className="h-4 w-4" />
            Fix My Itinerary
          </button>
        </div>
      </div>

      {/* Top Score + Diagnostic Summary */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Trip Health Score Gauge */}
        <div className="lg:col-span-5 card-journal p-6 flex flex-col justify-between items-center text-center">
          <div className="w-full flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-wp-navy-muted">
              Trip Health Score
            </span>
            <span
              className="rounded-full px-3 py-1 text-xs font-extrabold text-white"
              style={{ backgroundColor: scoreColor }}
            >
              {statusLabel}
            </span>
          </div>

          <div className="relative my-6 flex h-44 w-44 items-center justify-center">
            <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
              <circle cx="60" cy="60" r="52" fill="none" stroke="#F0E8D9" strokeWidth="10" />
              <motion.circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke={scoreColor}
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={326.7}
                initial={{ strokeDashoffset: 326.7 }}
                animate={{ strokeDashoffset: 326.7 * (1 - score / 100) }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-heading text-4xl font-black text-wp-navy">{score}</span>
              <span className="text-xs font-bold text-wp-navy-muted">out of 100</span>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-wp-navy-muted max-w-xs">
            Calculated deterministically from {activeTrip.activities.length} scheduled stops across{' '}
            {activeTrip.days} days, transit zone gaps, rest buffers, and budget target.
          </p>
        </div>

        {/* Analysis Checklist */}
        <div className="lg:col-span-7 card-journal p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-xl text-wp-navy">Live Diagnostic Analysis</h2>
            <span className="text-xs font-semibold text-wp-navy-muted">
              6 Rule Dimensions Checked
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {checks.map((chk, idx) => (
              <div
                key={idx}
                className={`flex items-center justify-between rounded-2xl border px-4 py-3 ${
                  chk.tone === 'good'
                    ? 'border-wp-green bg-wp-green-soft/50'
                    : chk.tone === 'warn'
                    ? 'border-wp-yellow bg-wp-yellow-soft/70'
                    : 'border-wp-coral/40 bg-wp-coral-soft'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {chk.tone === 'good' ? (
                    <CheckCircle2 className="h-4 w-4 text-wp-green-dark shrink-0" />
                  ) : chk.tone === 'warn' ? (
                    <AlertTriangle className="h-4 w-4 text-wp-navy shrink-0" />
                  ) : (
                    <XCircle className="h-4 w-4 text-wp-coral-dark shrink-0" />
                  )}
                  <span className="text-xs font-bold text-wp-navy">{chk.label}</span>
                </div>
                <span className="text-xs font-extrabold text-wp-navy">{chk.status}</span>
              </div>
            ))}
          </div>

          {/* Day-by-Day Density Bar Chart */}
          <div className="pt-2">
            <p className="mb-2 text-xs font-bold text-wp-navy-muted">
              Daily Activity Density (Target: 2–3 stops/day)
            </p>
            <div className="h-40 w-full rounded-2xl border border-wp-border bg-wp-cream/35 p-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dayBreakdown}>
                  <XAxis
                    dataKey="day"
                    tickFormatter={(d) => `Day ${d}`}
                    tick={{ fill: '#29334D', fontSize: 11, fontWeight: 700 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis allowDecimals={false} hide />
                  <Tooltip
                    formatter={(val) => [`${val} activities`, 'Load']}
                    labelFormatter={(d) => `Day ${d}`}
                    contentStyle={{
                      borderRadius: '12px',
                      border: '1px solid #E8DFCF',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="activityCount" radius={[8, 8, 0, 0]} barSize={32}>
                    {dayBreakdown.map((entry, idx) => (
                      <Cell
                        key={idx}
                        fill={
                          entry.activityCount >= 5
                            ? '#F47759'
                            : entry.activityCount === 1
                            ? '#FFD66B'
                            : '#175A96'
                        }
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* NEW: Travel Time Reality Check Section */}
      <section className="card-journal p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Route className="h-5 w-5 text-wp-blue" />
              <h2 className="font-heading text-xl text-wp-navy">
                Travel Time Reality Check
              </h2>
            </div>
            <p className="mt-0.5 text-xs text-wp-navy-muted">
              Point-to-point route segments, transit durations, rest buffers, and suggested zone clustering.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {realityCheck.dayRoutes.map((dr) => (
              <button
                key={dr.day}
                type="button"
                onClick={() => setSelectedRouteDay(dr.day)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  selectedRouteDay === dr.day
                    ? 'bg-wp-blue text-white'
                    : 'bg-wp-cream text-wp-navy-muted hover:text-wp-navy'
                }`}
              >
                Day {dr.day} ({dr.activitiesCount})
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-2xl border border-wp-border bg-wp-blue-soft/50 px-4 py-2.5 text-[11px] text-wp-navy">
          <Info className="h-4 w-4 text-wp-blue shrink-0" />
          <span>
            Uses predefined prototype route distances &amp; mountain transit estimates — not live GPS or traffic navigation.
          </span>
        </div>

        {activeDayRoute && (
          <div className="grid gap-5 lg:grid-cols-12">
            {/* Segment List */}
            <div className="lg:col-span-8 space-y-3">
              {activeDayRoute.segments.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-wp-border p-6 text-center text-xs text-wp-navy-muted">
                  Only {activeDayRoute.activitiesCount} stop scheduled on Day {activeDayRoute.day} — zero inter-stop transit stress!
                </div>
              ) : (
                activeDayRoute.segments.map((seg) => (
                  <div
                    key={seg.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-wp-border bg-wp-cream/35 p-4"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-wp-navy">
                        <span>{seg.fromZone}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-wp-coral" />
                        <span>{seg.toZone}</span>
                        <span className="rounded-md bg-white px-2 py-0.5 text-[10px] text-wp-navy-muted border border-wp-border">
                          ~{seg.distanceKm} km • ~{seg.estimatedTransitMins}m transit
                        </span>
                      </div>
                      <p className="text-[11px] text-wp-navy-muted">
                        {seg.fromTitle} → {seg.toTitle}
                      </p>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <span className="text-[11px] font-semibold text-wp-navy-muted">
                        Gap: <strong className="text-wp-navy">{seg.availableGapMins}m</strong>
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-1 text-[10px] font-extrabold ${
                          seg.status === 'Overlap'
                            ? 'bg-wp-coral text-white'
                            : seg.status === 'Tight Transit'
                            ? 'bg-wp-yellow text-wp-navy'
                            : 'bg-wp-green-soft text-wp-green-dark'
                        }`}
                      >
                        {seg.status}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Recommended Breaks & Suggested Order */}
            <div className="lg:col-span-4 space-y-3">
              <div className="rounded-2xl border border-wp-border bg-wp-yellow-soft/60 p-4 space-y-1.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-wp-navy">
                  <Coffee className="h-4 w-4 text-wp-coral" />
                  Recommended Rest Break
                </span>
                <p className="text-xs leading-relaxed text-wp-navy-muted">
                  {activeDayRoute.recommendedBreak}
                </p>
              </div>

              <div className="rounded-2xl border border-wp-border bg-white p-4 space-y-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-wp-blue">
                  Zone-Clustered Order (Day {activeDayRoute.day})
                </span>
                <ol className="space-y-1.5 text-xs text-wp-navy">
                  {activeDayRoute.suggestedOrder.map((title, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-wp-cream text-[10px] font-bold">
                        {i + 1}
                      </span>
                      <span className="truncate">{title}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Detected Issues + Actionable Recommendations */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Detected Issues */}
        <div className="lg:col-span-6 card-journal p-6 space-y-4">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-wp-coral" />
            <h2 className="font-heading text-xl text-wp-navy">
              Detected Friction ({issues.length})
            </h2>
          </div>

          {issues.length === 0 ? (
            <div className="rounded-2xl border border-wp-green bg-wp-green-soft/50 p-6 text-center space-y-2">
              <CheckCircle2 className="h-8 w-8 text-wp-green-dark mx-auto" />
              <h3 className="font-heading text-lg text-wp-navy">Zero Chaos Detected!</h3>
              <p className="text-xs text-wp-navy-muted">
                Every day is balanced with realistic valley transit times, comfortable rest buffers,
                and spending within budget.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {issues.map((issue) => (
                <div
                  key={issue.id}
                  className="rounded-2xl border border-wp-border bg-wp-cream/40 p-4 space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${
                        issue.severity === 'critical'
                          ? 'bg-wp-coral text-white'
                          : issue.severity === 'warning'
                          ? 'bg-wp-yellow text-wp-navy'
                          : 'bg-wp-blue-soft text-wp-blue'
                      }`}
                    >
                      {issue.category}
                    </span>
                    {issue.day && (
                      <span className="text-[11px] font-bold text-wp-navy-muted">
                        Day {issue.day}
                      </span>
                    )}
                  </div>
                  <h3 className="font-heading text-sm text-wp-navy pt-1">{issue.title}</h3>
                  <p className="text-xs text-wp-navy-muted leading-relaxed">{issue.detail}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Actionable Recommendations */}
        <div className="lg:col-span-6 card-journal p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Compass className="h-5 w-5 text-wp-blue" />
              <h2 className="font-heading text-xl text-wp-navy">
                Actionable Recommendations
              </h2>
            </div>
          </div>

          {recommendations.length === 0 ? (
            <div className="rounded-2xl border border-wp-border bg-wp-cream/40 p-6 text-center space-y-3">
              <p className="text-sm font-semibold text-wp-navy">
                Your itinerary passes all 6 feasibility rules!
              </p>
              <Link
                to="/app/simulator"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-wp-blue hover:underline"
              >
                Stress-test budget or weather in What If Simulator →
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {recommendations.map((rec) => (
                <div
                  key={rec.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-wp-border bg-white p-4"
                >
                  <div className="space-y-1">
                    <span className="inline-block rounded-md bg-wp-green-soft px-2 py-0.5 text-[10px] font-extrabold text-wp-green-dark">
                      Est. {rec.impact}
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-wp-navy leading-snug">
                      {rec.text}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleApplyRecommendation(rec)}
                    className="shrink-0 rounded-xl bg-wp-blue-soft px-3.5 py-2 text-xs font-bold text-wp-blue hover:bg-wp-blue hover:text-white transition"
                  >
                    Apply Fix
                  </button>
                </div>
              ))}

              <div className="pt-2">
                <button
                  type="button"
                  onClick={fixTripChaos}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-wp-coral py-3 text-sm font-extrabold text-white shadow-sm hover:bg-wp-coral-dark transition"
                >
                  <Wand2 className="h-4 w-4" />
                  Fix My Itinerary Automatically
                </button>
              </div>
            </div>
          )}

          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-wp-border text-[11px] text-wp-navy-muted">
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-wp-blue" />
              <span>Rest &amp; Transit Gaps</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldAlert className="h-3.5 w-3.5 text-wp-coral" />
              <span>Overlap Guard</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Wallet className="h-3.5 w-3.5 text-wp-green-dark" />
              <span>Budget Ceiling</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
