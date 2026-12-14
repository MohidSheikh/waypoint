import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SlidersHorizontal,
  Wallet,
  CalendarPlus,
  CloudRain,
  Users,
  ArrowRight,
  Check,
  RefreshCw,
  Sparkles,
  TrendingDown,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from 'recharts';
import { useWaypoint } from '../context/WaypointContext';
import { runWhatIfSimulation } from '../utils/simulationEngine';

const WEATHER_OPTIONS = [
  { id: 'clear', label: 'Clear Mountain Sun' },
  { id: 'rain', label: 'Heavy Himalayan Rain' },
  { id: 'snow', label: 'Early Snowfall' },
  { id: 'fog', label: 'Morning Valley Fog' },
];

export default function WhatIfSimulatorPage() {
  const { activeTrip, applySimulationToTrip } = useWaypoint();

  const [draftParams, setDraftParams] = useState({
    budgetDeltaPct: -20,
    extraDays: 0,
    weather: 'clear',
    travellersCount: activeTrip?.travellersCount || 2,
  });

  const [appliedParams, setAppliedParams] = useState({
    budgetDeltaPct: -20,
    extraDays: 0,
    weather: 'clear',
    travellersCount: activeTrip?.travellersCount || 2,
  });

  if (!activeTrip) return null;

  const sim = runWhatIfSimulation(activeTrip, appliedParams);

  const handleRunSimulation = () => {
    setAppliedParams({ ...draftParams });
  };

  const handleQuickScenario = (preset) => {
    setDraftParams(preset);
    setAppliedParams(preset);
  };

  const chartData = [
    {
      category: 'Stays',
      Original: sim.original.baseStayCost,
      Simulated: sim.modified.baseStayCost,
    },
    {
      category: 'Transport',
      Original: sim.original.baseTransportCost,
      Simulated: sim.modified.baseTransportCost,
    },
    {
      category: 'Activities',
      Original:
        sim.original.estimatedCost -
        sim.original.baseStayCost -
        sim.original.baseTransportCost,
      Simulated:
        sim.modified.estimatedCost -
        sim.modified.baseStayCost -
        sim.modified.baseTransportCost,
    },
    {
      category: 'Total Cost',
      Original: sim.original.estimatedCost,
      Simulated: sim.modified.estimatedCost,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-wp-blue">
            Interactive Scenario Engine
          </span>
          <h1 className="mt-1 font-heading text-2xl sm:text-3xl text-wp-navy">
            What If Plans Change?
          </h1>
          <p className="mt-1 text-sm text-wp-navy-muted">
            Explore different possibilities before making your next move.
          </p>
        </div>

        {/* Quick Preset Pills */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() =>
              handleQuickScenario({
                budgetDeltaPct: -20,
                extraDays: 0,
                weather: 'clear',
                travellersCount: 2,
              })
            }
            className="rounded-xl border border-wp-coral/40 bg-wp-coral-soft px-3 py-2 text-xs font-bold text-wp-coral-dark hover:bg-wp-coral hover:text-white transition"
          >
            Budget -20% (Rs. 24,000)
          </button>
          <button
            type="button"
            onClick={() =>
              handleQuickScenario({
                budgetDeltaPct: 0,
                extraDays: 1,
                weather: 'clear',
                travellersCount: 2,
              })
            }
            className="rounded-xl border border-wp-border bg-white px-3 py-2 text-xs font-bold text-wp-navy hover:bg-wp-cream transition"
          >
            +1 Extra Day
          </button>
          <button
            type="button"
            onClick={() =>
              handleQuickScenario({
                budgetDeltaPct: 0,
                extraDays: 0,
                weather: 'rain',
                travellersCount: 4,
              })
            }
            className="rounded-xl border border-wp-border bg-white px-3 py-2 text-xs font-bold text-wp-navy hover:bg-wp-cream transition"
          >
            Rainy Day + 4 Friends
          </button>
        </div>
      </div>

      {/* 4 Interactive Simulation Levers */}
      <div className="card-journal p-6 space-y-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* 1. Change My Budget */}
          <div className="rounded-2xl border border-wp-border bg-wp-cream/40 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-wp-navy">
                <Wallet className="h-4 w-4 text-wp-coral" />
                1. Change My Budget
              </span>
              <span className="rounded-lg bg-white px-2 py-0.5 text-xs font-bold text-wp-blue">
                {draftParams.budgetDeltaPct > 0
                  ? `+${draftParams.budgetDeltaPct}%`
                  : `${draftParams.budgetDeltaPct}%`}
              </span>
            </div>
            <input
              type="range"
              min="-30"
              max="30"
              step="5"
              value={draftParams.budgetDeltaPct}
              onChange={(e) =>
                setDraftParams({ ...draftParams, budgetDeltaPct: Number(e.target.value) })
              }
              className="w-full accent-wp-coral cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-semibold text-wp-navy-muted">
              <span>-30%</span>
              <span>
                Target: Rs.{' '}
                {Math.round(
                  activeTrip.budgetLimit * (1 + draftParams.budgetDeltaPct / 100)
                ).toLocaleString('en-IN')}
              </span>
              <span>+30%</span>
            </div>
          </div>

          {/* 2. Add Another Day */}
          <div className="rounded-2xl border border-wp-border bg-wp-cream/40 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-wp-navy">
                <CalendarPlus className="h-4 w-4 text-wp-blue" />
                2. Add Another Day
              </span>
              <span className="rounded-lg bg-white px-2 py-0.5 text-xs font-bold text-wp-blue">
                {activeTrip.days + draftParams.extraDays} Days
              </span>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {[-1, 0, 1, 2].map((delta) => (
                <button
                  key={delta}
                  type="button"
                  onClick={() => setDraftParams({ ...draftParams, extraDays: delta })}
                  className={`rounded-xl py-2 text-xs font-bold border transition ${
                    draftParams.extraDays === delta
                      ? 'border-wp-blue bg-wp-blue text-white'
                      : 'border-wp-border bg-white text-wp-navy hover:bg-wp-cream'
                  }`}
                >
                  {delta === 0 ? 'Base' : delta > 0 ? `+${delta}d` : `${delta}d`}
                </button>
              ))}
            </div>
            <p className="text-[11px] text-wp-navy-muted">
              Spreads pace &amp; adjusts stay nights automatically.
            </p>
          </div>

          {/* 3. Change the Weather */}
          <div className="rounded-2xl border border-wp-border bg-wp-cream/40 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-wp-navy">
                <CloudRain className="h-4 w-4 text-wp-blue" />
                3. Change the Weather
              </span>
            </div>
            <select
              value={draftParams.weather}
              onChange={(e) => setDraftParams({ ...draftParams, weather: e.target.value })}
              className="w-full rounded-xl border border-wp-border bg-white px-3 py-2 text-xs font-bold text-wp-navy outline-none focus:border-wp-blue"
            >
              {WEATHER_OPTIONS.map((w) => (
                <option key={w.id} value={w.id}>
                  {w.label}
                </option>
              ))}
            </select>
            <p className="text-[11px] text-wp-navy-muted">
              Simulates weather-resilient activity swaps.
            </p>
          </div>

          {/* 4. Add More Travellers */}
          <div className="rounded-2xl border border-wp-border bg-wp-cream/40 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-wp-navy">
                <Users className="h-4 w-4 text-wp-green-dark" />
                4. Add More Travellers
              </span>
              <span className="rounded-lg bg-white px-2 py-0.5 text-xs font-bold text-wp-navy">
                {draftParams.travellersCount} People
              </span>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {[1, 2, 4, 6].map((cnt) => (
                <button
                  key={cnt}
                  type="button"
                  onClick={() => setDraftParams({ ...draftParams, travellersCount: cnt })}
                  className={`rounded-xl py-2 text-xs font-bold border transition ${
                    draftParams.travellersCount === cnt
                      ? 'border-wp-coral bg-wp-coral text-white'
                      : 'border-wp-border bg-white text-wp-navy hover:bg-wp-cream'
                  }`}
                >
                  {cnt}
                </button>
              ))}
            </div>
            <p className="text-[11px] text-wp-navy-muted">
              Recalculates shared cab, room, and ticket scaling.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-wp-border pt-4">
          <div className="flex items-center gap-2 text-xs text-wp-navy-muted">
            <SlidersHorizontal className="h-4 w-4 text-wp-blue" />
            <span>
              Scenario:{' '}
              <strong className="text-wp-navy">
                Budget {draftParams.budgetDeltaPct >= 0 ? `+${draftParams.budgetDeltaPct}` : draftParams.budgetDeltaPct}%,{' '}
                {activeTrip.days + draftParams.extraDays} Days,{' '}
                {WEATHER_OPTIONS.find((w) => w.id === draftParams.weather)?.label},{' '}
                {draftParams.travellersCount} Travellers
              </strong>
            </span>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleRunSimulation}
              className="inline-flex items-center gap-2 rounded-xl bg-wp-blue px-5 py-2.5 text-sm font-extrabold text-white shadow-sm hover:bg-wp-blue-dark transition"
            >
              <RefreshCw className="h-4 w-4" />
              Run Simulation
            </button>
            <button
              type="button"
              onClick={() => applySimulationToTrip(sim)}
              className="inline-flex items-center gap-2 rounded-xl bg-wp-coral px-5 py-2.5 text-sm font-extrabold text-white shadow-sm hover:bg-wp-coral-dark transition"
            >
              <Check className="h-4 w-4" />
              Apply to My Trip
            </button>
          </div>
        </div>
      </div>

      {/* Animated Comparison View */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${appliedParams.budgetDeltaPct}-${appliedParams.extraDays}-${appliedParams.weather}-${appliedParams.travellersCount}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="space-y-6"
        >
          {/* Comparison Summary Cards */}
          <div className="grid gap-4 md:grid-cols-3">
            {/* Original Plan */}
            <div className="card-journal p-5 space-y-3">
              <span className="rounded-full bg-wp-cream px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-wp-navy-muted">
                Original Plan
              </span>
              <div className="space-y-1">
                <p className="font-heading text-2xl text-wp-navy">
                  Rs. {sim.original.estimatedCost.toLocaleString('en-IN')}
                </p>
                <p className="text-xs text-wp-navy-muted">
                  Budget Ceiling: Rs. {sim.original.budgetLimit.toLocaleString('en-IN')}
                </p>
              </div>
              <div className="pt-2 border-t border-wp-border text-xs text-wp-navy flex justify-between">
                <span>{sim.original.days} Days</span>
                <span>{sim.original.activityCount} Activities</span>
                <span>{sim.original.travellersCount} Travellers</span>
              </div>
            </div>

            {/* Modified Plan */}
            <div className="card-journal border-wp-blue/40 bg-gradient-to-br from-white to-wp-blue-soft/45 p-5 space-y-3">
              <span className="rounded-full bg-wp-blue px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white">
                Modified Simulation
              </span>
              <div className="space-y-1">
                <p className="font-heading text-2xl text-wp-blue">
                  Rs. {sim.modified.estimatedCost.toLocaleString('en-IN')}
                </p>
                <p className="text-xs text-wp-navy-muted">
                  New Budget Target: Rs. {sim.modified.budgetLimit.toLocaleString('en-IN')}
                </p>
              </div>
              <div className="pt-2 border-t border-wp-border text-xs text-wp-navy flex justify-between font-semibold">
                <span>{sim.modified.days} Days</span>
                <span>{sim.modified.activityCount} Activities</span>
                <span>{sim.modified.travellersCount} Travellers</span>
              </div>
            </div>

            {/* Savings & Impact */}
            <div className="card-journal p-5 space-y-3 bg-gradient-to-br from-white to-wp-yellow-soft/60">
              <span className="inline-flex items-center gap-1 rounded-full bg-wp-green/60 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-wp-green-dark">
                <TrendingDown className="h-3 w-3" />
                Budget Impact
              </span>
              <div className="space-y-1">
                <p className="font-heading text-2xl text-wp-navy">
                  {sim.potentialSavings > 0
                    ? `Save Rs. ${sim.potentialSavings.toLocaleString('en-IN')}`
                    : sim.budgetDiff === 0
                    ? 'No Cost Change'
                    : `+Rs. ${sim.budgetDiff.toLocaleString('en-IN')} Delta`}
                </p>
                <p className="text-xs text-wp-navy-muted">
                  {sim.withinNewBudget
                    ? 'Fits cleanly inside your simulated budget target.'
                    : 'Exceeds simulated target — reduce extra days or pricey stops.'}
                </p>
              </div>
              <div className="pt-2 border-t border-wp-border text-xs font-semibold text-wp-navy flex justify-between">
                <span>Retained: {sim.retained.length}</span>
                <span>Adjusted: {sim.replaced.length}</span>
                <span>Added: {sim.added.length}</span>
              </div>
            </div>
          </div>

          {/* Chart + Activity Diff */}
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Recharts Side-by-Side Comparison */}
            <div className="lg:col-span-5 card-journal p-6 space-y-4">
              <h2 className="font-heading text-xl text-wp-navy">
                Cost Comparison (Illustrative)
              </h2>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <XAxis
                      dataKey="category"
                      tick={{ fill: '#29334D', fontSize: 11, fontWeight: 700 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis hide />
                    <Tooltip
                      formatter={(v) => `Rs. ${Number(v).toLocaleString('en-IN')}`}
                      contentStyle={{
                        borderRadius: '12px',
                        border: '1px solid #E8DFCF',
                        fontSize: '12px',
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    <Bar dataKey="Original" fill="#29334D" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="Simulated" fill="#F47759" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Retained vs Replaced Breakdown */}
            <div className="lg:col-span-7 card-journal p-6 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-heading text-xl text-wp-navy">
                  Itinerary Adjustments
                </h2>
                <span className="text-xs font-semibold text-wp-navy-muted">
                  Weather: {sim.params.weatherLabel}
                </span>
              </div>

              {sim.replaced.length > 0 && (
                <div className="space-y-2.5">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-wp-coral">
                    Activities Replaced or Reshaped ({sim.replaced.length})
                  </h3>
                  {sim.replaced.map((item, i) => (
                    <div
                      key={i}
                      className="rounded-2xl border border-wp-coral/30 bg-wp-coral-soft/45 p-3.5 space-y-1.5"
                    >
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="line-through text-wp-navy-muted">
                          {item.original.title} (Rs. {item.original.cost})
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 text-wp-coral shrink-0" />
                        <span className="font-bold text-wp-navy">
                          {item.replacement
                            ? `${item.replacement.title} (Rs. ${item.replacement.cost})`
                            : 'Removed due to shorter trip'}
                        </span>
                      </div>
                      <p className="text-[11px] text-wp-navy-muted">{item.reason}</p>
                    </div>
                  ))}
                </div>
              )}

              {sim.added.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-wp-blue">
                    New Extra-Day Experiences ({sim.added.length})
                  </h3>
                  {sim.added.map((a) => (
                    <div
                      key={a.id}
                      className="flex items-center justify-between rounded-2xl border border-wp-blue/25 bg-wp-blue-soft/50 px-4 py-2.5 text-xs"
                    >
                      <span className="inline-flex items-center gap-1.5 font-bold text-wp-navy">
                        <Sparkles className="h-3.5 w-3.5 text-wp-blue" />
                        Day {a.day}: {a.title}
                      </span>
                      <span className="font-bold text-wp-blue">Rs. {a.cost}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="space-y-2">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-wp-green-dark">
                  Activities Retained ({sim.retained.length})
                </h3>
                <div className="flex flex-wrap gap-2">
                  {sim.retained.map((r) => (
                    <span
                      key={r.id}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-wp-border bg-wp-cream/50 px-3 py-1.5 text-xs font-semibold text-wp-navy"
                    >
                      <Check className="h-3 w-3 text-wp-green-dark" />
                      D{r.day}: {r.title}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
