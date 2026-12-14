import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  MapPin,
  Users,
  Wallet,
  ShieldAlert,
  Sparkles,
  Plus,
  Check,
  Clock,
  ArrowRight,
  Compass,
  SlidersHorizontal,
  GitBranch,
  Backpack,
  ShieldCheck,
  Shuffle,
} from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from 'recharts';
import { useWaypoint } from '../context/WaypointContext';
import { RECOMMENDED_POOL } from '../data/waypointData';
import { parseTimeToMinutes } from '../utils/chaosEngine';
import { ManaliValleyMap } from '../components/Illustrations';

const BUDGET_COLORS = ['#175A96', '#F47759', '#FFD66B'];

export default function TripDashboardPage() {
  const {
    activeTrip,
    dnaProfile,
    chaosReport,
    estimatedCost,
    readinessReport,
    activePackingItems,
    addActivity,
    toggleChecklistItem,
    addChecklistItem,
  } = useWaypoint();

  const [activeTab, setActiveTab] = useState('schedule');
  const [selectedDay, setSelectedDay] = useState(1);
  const [selectedZone, setSelectedZone] = useState(null);
  const [newCheckText, setNewCheckText] = useState('');

  if (!activeTrip) return null;

  const activitiesCost = activeTrip.activities.reduce((s, a) => s + (Number(a.cost) || 0), 0);
  const budgetPieData = [
    { name: 'Stays', value: Number(activeTrip.baseStayCost) || 0 },
    { name: 'Activities', value: activitiesCost },
    { name: 'Transport', value: Number(activeTrip.baseTransportCost) || 0 },
  ];

  const dayNumbers = Array.from({ length: activeTrip.days }, (_, i) => i + 1);
  const visibleActivities = activeTrip.activities
    .filter((a) => (selectedZone ? a.zone === selectedZone : Number(a.day) === selectedDay))
    .slice()
    .sort((a, b) => parseTimeToMinutes(a.startTime) - parseTimeToMinutes(b.startTime));

  const remainingBudget = (Number(activeTrip.budgetLimit) || 30000) - estimatedCost;
  const packedCount = activePackingItems.filter((p) => p.packed).length;

  const handleAddChecklist = (e) => {
    e.preventDefault();
    if (!newCheckText.trim()) return;
    addChecklistItem(newCheckText);
    setNewCheckText('');
  };

  return (
    <div className="space-y-8">
      {/* 1. Destination Hero Banner + DNA Persona Pill */}
      <section className="overflow-hidden rounded-3xl border border-wp-border bg-white shadow-card">
        <div className="grid lg:grid-cols-12">
          <div className="relative h-56 lg:col-span-7 lg:h-64">
            <img
              src={activeTrip.heroImage}
              alt={activeTrip.destination}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-wp-navy/85 via-wp-navy/25 to-transparent" />
            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-wp-navy">
                {activeTrip.dates}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-wp-coral px-3 py-1 text-xs font-bold text-white">
                <Users className="h-3.5 w-3.5" />
                {activeTrip.travellersLabel}
              </span>
            </div>
            <div className="absolute bottom-5 left-5 right-5 text-white">
              <p className="font-story text-xl text-wp-yellow">Your Active Expedition</p>
              <h1 className="font-heading text-2xl sm:text-3xl">{activeTrip.title}</h1>
              <p className="text-xs sm:text-sm text-white/85">{activeTrip.destination}</p>
            </div>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between bg-gradient-to-br from-white to-wp-cream/65 space-y-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-wp-coral">
                  <Compass className="h-3.5 w-3.5 text-wp-blue" />
                  Adventure DNA
                </span>
                <Link to="/dna" className="text-xs font-bold text-wp-blue hover:underline">
                  Refine
                </Link>
              </div>
              <h2 className="mt-1.5 font-heading text-xl text-wp-navy">{dnaProfile.archetype}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-wp-navy-muted">
                {dnaProfile.summary}
              </p>
            </div>

            <div className="space-y-2.5">
              <Link
                to="/app/itinerary"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-wp-blue py-3 text-sm font-extrabold text-white shadow-sm hover:bg-wp-blue-dark transition"
              >
                Open Itinerary Builder
                <ArrowRight className="h-4 w-4" />
              </Link>
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/app/simulator"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-wp-border bg-white py-2 text-xs font-bold text-wp-navy hover:bg-wp-cream transition"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5 text-wp-blue" />
                  What If
                </Link>
                <Link
                  to="/app/plan-b"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-wp-border bg-white py-2 text-xs font-bold text-wp-navy hover:bg-wp-cream transition"
                >
                  <GitBranch className="h-3.5 w-3.5 text-wp-coral" />
                  Plan B
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Four Clean Trip Overview Metrics */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="card-journal p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-wp-navy-muted">Trip Length</p>
            <p className="mt-1 font-heading text-2xl text-wp-navy">{activeTrip.days} Days</p>
            <p className="mt-0.5 text-[11px] text-wp-navy-muted">{activeTrip.activities.length} planned stops</p>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-wp-blue-soft text-wp-blue">
            <Calendar className="h-5 w-5" />
          </div>
        </div>

        <div className="card-journal p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-wp-navy-muted">Estimated Budget</p>
            <p className="mt-1 font-heading text-2xl text-wp-navy">
              Rs. {estimatedCost.toLocaleString('en-IN')}
            </p>
            <p
              className={`mt-0.5 text-[11px] font-semibold ${
                remainingBudget >= 0 ? 'text-wp-green-dark' : 'text-wp-coral-dark'
              }`}
            >
              {remainingBudget >= 0
                ? `Rs. ${remainingBudget.toLocaleString('en-IN')} buffer left`
                : `Rs. ${Math.abs(remainingBudget).toLocaleString('en-IN')} over cap`}
            </p>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-wp-yellow-soft text-wp-navy">
            <Wallet className="h-5 w-5" />
          </div>
        </div>

        <Link
          to="/app/chaos"
          className="card-journal p-5 flex items-center justify-between hover:border-wp-blue/40 transition group"
        >
          <div>
            <p className="text-xs font-semibold text-wp-navy-muted">Trip Health Score</p>
            <p className="mt-1 font-heading text-2xl text-wp-navy">{chaosReport.score}/100</p>
            <p className="mt-0.5 text-[11px] font-semibold text-wp-blue group-hover:underline">
              {chaosReport.statusLabel} →
            </p>
          </div>
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
              chaosReport.score >= 90
                ? 'bg-wp-green-soft text-wp-green-dark'
                : 'bg-wp-coral-soft text-wp-coral-dark'
            }`}
          >
            <ShieldAlert className="h-5 w-5" />
          </div>
        </Link>

        <Link
          to="/app/readiness"
          className="card-journal p-5 flex items-center justify-between hover:border-wp-blue/40 transition group"
        >
          <div>
            <p className="text-xs font-semibold text-wp-navy-muted">Travel Readiness</p>
            <p className="mt-1 font-heading text-2xl text-wp-navy">{readinessReport.score}%</p>
            <p className="mt-0.5 text-[11px] font-semibold text-wp-green-dark group-hover:underline">
              {packedCount}/{activePackingItems.length} packed →
            </p>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-wp-green-soft text-wp-green-dark">
            <ShieldCheck className="h-5 w-5" />
          </div>
        </Link>
      </section>

      {/* 3. Unified Trip Workspace (Progressive Disclosure Tabs) */}
      <section className="card-journal p-6 sm:p-7 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-wp-border pb-4">
          <div className="inline-flex flex-wrap gap-1.5 rounded-2xl bg-wp-cream p-1.5">
            {[
              { id: 'schedule', label: 'Schedule & Valley Map', icon: MapPin },
              { id: 'budget', label: 'Budget & Checklist', icon: Wallet },
              { id: 'ideas', label: 'Recommended Picks', icon: Sparkles },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
                    active
                      ? 'bg-white text-wp-blue shadow-sm'
                      : 'text-wp-navy-muted hover:text-wp-navy'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/app/packing"
              className="inline-flex items-center gap-1.5 rounded-xl border border-wp-border bg-white px-3 py-2 text-xs font-bold text-wp-navy hover:bg-wp-cream transition"
            >
              <Backpack className="h-3.5 w-3.5 text-wp-coral" />
              Packing
            </Link>
            <Link
              to="/app/surprise"
              className="inline-flex items-center gap-1.5 rounded-xl bg-wp-blue-soft px-3 py-2 text-xs font-bold text-wp-blue hover:bg-wp-blue hover:text-white transition"
            >
              <Shuffle className="h-3.5 w-3.5" />
              Surprise Me!
            </Link>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'schedule' && (
            <motion.div
              key="tab-schedule"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="grid gap-6 lg:grid-cols-12"
            >
              {/* Visual Itinerary */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {!selectedZone &&
                      dayNumbers.map((d) => {
                        const count = activeTrip.activities.filter(
                          (a) => Number(a.day) === d
                        ).length;
                        return (
                          <button
                            key={d}
                            type="button"
                            onClick={() => setSelectedDay(d)}
                            className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
                              selectedDay === d
                                ? 'bg-wp-blue text-white'
                                : 'bg-wp-cream text-wp-navy-muted hover:text-wp-navy'
                            }`}
                          >
                            Day {d} ({count})
                          </button>
                        );
                      })}
                  </div>
                  {selectedZone && (
                    <button
                      type="button"
                      onClick={() => setSelectedZone(null)}
                      className="rounded-lg bg-wp-coral-soft px-3 py-1 text-xs font-bold text-wp-coral-dark"
                    >
                      Showing {selectedZone} • Clear
                    </button>
                  )}
                </div>

                <div className="space-y-3">
                  {visibleActivities.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-wp-border p-8 text-center text-sm text-wp-navy-muted">
                      Open day! Switch to &ldquo;Recommended Picks&rdquo; to add an experience.
                    </div>
                  ) : (
                    visibleActivities.map((act) => (
                      <div
                        key={act.id}
                        className="flex items-center gap-3.5 rounded-2xl border border-wp-border bg-wp-cream/30 p-3.5 hover:bg-white transition"
                      >
                        <img
                          src={act.image || '/images/manali-hero.jpg'}
                          alt={act.title}
                          className="h-14 w-18 sm:w-20 shrink-0 rounded-xl object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-wp-navy-muted">
                            <span className="inline-flex items-center gap-1 text-wp-blue font-bold">
                              <Clock className="h-3 w-3" />
                              {act.startTime}
                            </span>
                            <span>•</span>
                            <span>{act.zone}</span>
                            <span>•</span>
                            <span>{act.durationMins}m</span>
                          </div>
                          <h3 className="truncate font-heading text-base text-wp-navy">
                            {act.title}
                          </h3>
                        </div>
                        <span className="shrink-0 rounded-lg bg-white border border-wp-border px-2.5 py-1 text-xs font-bold text-wp-navy">
                          Rs. {Number(act.cost).toLocaleString('en-IN')}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Interactive Valley Map */}
              <div className="lg:col-span-5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-base text-wp-navy">Interactive Valley Map</h3>
                  <span className="text-[11px] text-wp-navy-muted">Tap a pin to filter</span>
                </div>
                <ManaliValleyMap
                  activities={activeTrip.activities}
                  selectedZone={selectedZone}
                  onSelectZone={setSelectedZone}
                />
              </div>
            </motion.div>
          )}

          {activeTab === 'budget' && (
            <motion.div
              key="tab-budget"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="grid gap-8 lg:grid-cols-12"
            >
              {/* Budget Breakdown */}
              <div className="lg:col-span-6 space-y-4">
                <div>
                  <h3 className="font-heading text-lg text-wp-navy">Illustrative Budget Split</h3>
                  <p className="text-xs text-wp-navy-muted">
                    Total Rs. {estimatedCost.toLocaleString('en-IN')} vs Rs.{' '}
                    {activeTrip.budgetLimit.toLocaleString('en-IN')} limit
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 items-center gap-4">
                  <div className="h-48 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={budgetPieData}
                          dataKey="value"
                          nameKey="name"
                          innerRadius={48}
                          outerRadius={74}
                          paddingAngle={4}
                        >
                          {budgetPieData.map((_, idx) => (
                            <Cell key={idx} fill={BUDGET_COLORS[idx % BUDGET_COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip
                          formatter={(value) => [
                            `Rs. ${Number(value).toLocaleString('en-IN')}`,
                            'Estimate',
                          ]}
                          contentStyle={{
                            borderRadius: '12px',
                            border: '1px solid #E8DFCF',
                            fontSize: '12px',
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="space-y-2.5">
                    {budgetPieData.map((item, idx) => (
                      <div
                        key={item.name}
                        className="flex items-center justify-between rounded-xl border border-wp-border bg-wp-cream/40 px-3.5 py-2.5 text-xs"
                      >
                        <span className="flex items-center gap-2 font-semibold text-wp-navy">
                          <span
                            className="h-3 w-3 rounded-full"
                            style={{ backgroundColor: BUDGET_COLORS[idx] }}
                          />
                          {item.name}
                        </span>
                        <span className="font-bold text-wp-navy">
                          Rs. {item.value.toLocaleString('en-IN')}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Travel Checklist */}
              <div className="lg:col-span-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-heading text-lg text-wp-navy">Quick Travel Checklist</h3>
                    <p className="text-xs text-wp-navy-muted">
                      {(activeTrip.checklist || []).filter((c) => c.done).length} of{' '}
                      {(activeTrip.checklist || []).length} ready
                    </p>
                  </div>
                  <Link
                    to="/app/packing"
                    className="text-xs font-bold text-wp-blue hover:underline"
                  >
                    Full Packing Assistant →
                  </Link>
                </div>

                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {(activeTrip.checklist || []).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleChecklistItem(item.id)}
                      className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition ${
                        item.done
                          ? 'border-wp-green bg-wp-green-soft/60 text-wp-navy-muted line-through'
                          : 'border-wp-border bg-white text-wp-navy hover:bg-wp-cream/50'
                      }`}
                    >
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                          item.done
                            ? 'border-wp-green-dark bg-wp-green-dark text-white'
                            : 'border-wp-border bg-white'
                        }`}
                      >
                        {item.done && <Check className="h-3.5 w-3.5" />}
                      </span>
                      <span>{item.text}</span>
                    </button>
                  ))}
                </div>

                <form onSubmit={handleAddChecklist} className="flex gap-2">
                  <input
                    type="text"
                    value={newCheckText}
                    onChange={(e) => setNewCheckText(e.target.value)}
                    placeholder="Add a reminder..."
                    className="flex-1 rounded-xl border border-wp-border bg-wp-cream/40 px-3.5 py-2 text-xs outline-none focus:border-wp-blue focus:bg-white"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1 rounded-xl bg-wp-navy px-4 py-2 text-xs font-bold text-white hover:bg-wp-blue transition"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add
                  </button>
                </form>
              </div>
            </motion.div>
          )}

          {activeTab === 'ideas' && (
            <motion.div
              key="tab-ideas"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs text-wp-navy-muted">
                  Curated for <strong>{dnaProfile.archetype}</strong> — add directly to Day {selectedDay}.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {RECOMMENDED_POOL.map((rec) => (
                  <div
                    key={rec.id}
                    className="flex flex-col justify-between overflow-hidden rounded-2xl border border-wp-border bg-wp-cream/35"
                  >
                    <div>
                      <img
                        src={rec.image}
                        alt={rec.title}
                        className="h-28 w-full object-cover"
                      />
                      <div className="p-3.5 space-y-1">
                        <div className="flex items-center justify-between text-[10px] font-bold uppercase text-wp-blue">
                          <span>{rec.category}</span>
                          <span>Rs. {rec.cost}</span>
                        </div>
                        <h4 className="font-heading text-sm text-wp-navy leading-snug">
                          {rec.title}
                        </h4>
                        <p className="text-[11px] text-wp-navy-muted line-clamp-2">{rec.notes}</p>
                      </div>
                    </div>
                    <div className="p-3.5 pt-0">
                      <button
                        type="button"
                        onClick={() =>
                          addActivity({
                            ...rec,
                            day: selectedDay,
                            startTime: '16:30',
                            transitFromPrevMins: 30,
                          })
                        }
                        className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-white border border-wp-border py-2 text-xs font-bold text-wp-navy hover:border-wp-blue hover:text-wp-blue transition"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Add to Day {selectedDay}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
}
