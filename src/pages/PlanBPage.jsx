import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  GitBranch,
  Sun,
  CloudRain,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
  Clock,
  MapPin,
  Info,
} from 'lucide-react';
import { useWaypoint } from '../context/WaypointContext';
import { PLAN_B_SCENARIOS } from '../data/waypointData';

export default function PlanBPage() {
  const { activeTrip, switchToPlanB, restoreOriginalPlan } = useWaypoint();
  const [selectedScenarioId, setSelectedScenarioId] = useState(
    activeTrip?.activePlanBId || PLAN_B_SCENARIOS[0].id
  );

  if (!activeTrip) return null;

  const scenario =
    PLAN_B_SCENARIOS.find((s) => s.id === selectedScenarioId) || PLAN_B_SCENARIOS[0];

  const isThisScenarioActive = activeTrip.activePlanBId === scenario.id;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-wp-coral">
            Scenario Contingency Planner
          </span>
          <h1 className="mt-1 font-heading text-2xl sm:text-3xl text-wp-navy">
            Every Adventure Deserves a Plan B.
          </h1>
          <p className="mt-1 text-sm text-wp-navy-muted">
            Unexpected changes shouldn&apos;t ruin your adventure. Let&apos;s find another way.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {activeTrip.activePlanBId && (
            <button
              type="button"
              onClick={restoreOriginalPlan}
              className="inline-flex items-center gap-2 rounded-xl border border-wp-border bg-white px-4 py-2.5 text-sm font-bold text-wp-navy hover:bg-wp-cream transition"
            >
              <RotateCcw className="h-4 w-4 text-wp-blue" />
              Restore Original Plan
            </button>
          )}
          <button
            type="button"
            onClick={() => switchToPlanB(scenario.id)}
            disabled={isThisScenarioActive}
            className="inline-flex items-center gap-2 rounded-xl bg-wp-coral px-5 py-2.5 text-sm font-extrabold text-white shadow-sm hover:bg-wp-coral-dark disabled:opacity-50 transition"
          >
            <GitBranch className="h-4 w-4" />
            {isThisScenarioActive ? 'Plan B Currently Active' : 'Switch to Plan B'}
          </button>
        </div>
      </div>

      {/* Scenario Selector Tabs */}
      <div className="grid gap-4 md:grid-cols-3">
        {PLAN_B_SCENARIOS.map((sc) => {
          const selected = sc.id === scenario.id;
          const activeOnTrip = activeTrip.activePlanBId === sc.id;
          return (
            <button
              key={sc.id}
              type="button"
              onClick={() => setSelectedScenarioId(sc.id)}
              className={`rounded-3xl border p-5 text-left transition ${
                selected
                  ? 'border-wp-blue bg-white ring-2 ring-wp-blue/20 shadow-card'
                  : 'border-wp-border bg-white/70 hover:bg-white'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-wp-blue-soft px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-wp-blue">
                  {sc.badge}
                </span>
                {activeOnTrip && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-wp-green px-2.5 py-0.5 text-[10px] font-extrabold text-wp-navy">
                    <CheckCircle2 className="h-3 w-3" /> Active
                  </span>
                )}
              </div>
              <h2 className="mt-3 font-heading text-lg text-wp-navy">{sc.name}</h2>
              <p className="mt-1 text-xs leading-relaxed text-wp-navy-muted">{sc.summary}</p>
            </button>
          );
        })}
      </div>

      {/* Clear Disclaimer on Predefined Scenarios */}
      <div className="flex items-center gap-2.5 rounded-2xl border border-wp-border bg-wp-yellow-soft/60 px-4 py-3 text-xs text-wp-navy">
        <Info className="h-4 w-4 text-wp-blue shrink-0" />
        <span>
          <strong>{scenario.triggerLabel}</strong> — Predefined contingency scenario for planning ahead (does not rely on live external weather feeds).
        </span>
      </div>

      {/* Side-by-Side Original vs Alternative Comparison */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Original Plan Column */}
        <div className="card-journal overflow-hidden">
          <div className="flex items-center justify-between border-b border-wp-border bg-wp-cream/60 px-5 py-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-wp-yellow text-wp-navy">
                <Sun className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-heading text-lg text-wp-navy">Original Itinerary</h3>
                <p className="text-[11px] text-wp-navy-muted">{scenario.originalHighlight}</p>
              </div>
            </div>
          </div>

          <div className="p-5 space-y-4">
            {scenario.swaps.map((sw, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-wp-border bg-wp-cream/35 p-4 space-y-1.5"
              >
                <div className="flex items-center justify-between text-xs font-bold text-wp-navy-muted">
                  <span>Day {sw.targetDay}</span>
                  <span>Outdoor / Exposed</span>
                </div>
                <h4 className="font-heading text-base text-wp-navy">{sw.replacesTitle}</h4>
                <p className="text-xs text-wp-navy-muted">
                  Scheduled in primary sunny-day itinerary.
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Alternative Plan B Column */}
        <div className="card-journal border-wp-blue/35 overflow-hidden">
          <div className="flex items-center justify-between border-b border-wp-border bg-wp-blue-soft/65 px-5 py-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-wp-blue text-white">
                <CloudRain className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-heading text-lg text-wp-navy">
                  Plan B: {scenario.name}
                </h3>
                <p className="text-[11px] text-wp-navy-muted">{scenario.alternativeHighlight}</p>
              </div>
            </div>
          </div>

          <div className="p-5 space-y-4">
            {scenario.swaps.map((sw, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3.5 rounded-2xl border border-wp-blue/25 bg-white p-4 shadow-sm"
              >
                <img
                  src={sw.replacement.image}
                  alt={sw.replacement.title}
                  className="h-16 w-20 shrink-0 rounded-xl object-cover"
                />
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-wp-blue">
                    <span>Day {sw.targetDay}</span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {sw.replacement.startTime} ({sw.replacement.durationMins}m)
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-wp-coral" />
                      {sw.replacement.zone}
                    </span>
                  </div>
                  <h4 className="font-heading text-base text-wp-navy">{sw.replacement.title}</h4>
                  <p className="text-xs text-wp-navy-muted">{sw.replacement.notes}</p>
                </div>
                <span className="shrink-0 rounded-lg bg-wp-cream px-2.5 py-1 text-xs font-bold text-wp-navy">
                  Rs. {sw.replacement.cost}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="card-journal p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="font-heading text-base text-wp-navy">
            {activeTrip.activePlanBId
              ? 'Plan B swaps are currently applied to your active Manali itinerary.'
              : 'Ready to test Plan B on your live schedule?'}
          </p>
          <p className="text-xs text-wp-navy-muted">
            Switching preserves your original stops so you can restore anytime with one click.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {activeTrip.activePlanBId ? (
            <>
              <button
                type="button"
                onClick={restoreOriginalPlan}
                className="inline-flex items-center gap-2 rounded-xl border border-wp-border bg-white px-4 py-2.5 text-sm font-bold text-wp-navy hover:bg-wp-cream"
              >
                <RotateCcw className="h-4 w-4" />
                Restore Original Plan
              </button>
              <Link
                to="/app/itinerary"
                className="inline-flex items-center gap-2 rounded-xl bg-wp-blue px-4 py-2.5 text-sm font-bold text-white"
              >
                View Updated Itinerary <ArrowRight className="h-4 w-4" />
              </Link>
            </>
          ) : (
            <button
              type="button"
              onClick={() => switchToPlanB(scenario.id)}
              className="inline-flex items-center gap-2 rounded-xl bg-wp-coral px-5 py-2.5 text-sm font-extrabold text-white hover:bg-wp-coral-dark"
            >
              <GitBranch className="h-4 w-4" />
              Switch to Plan B
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
