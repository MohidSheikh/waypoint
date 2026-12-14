import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Clock,
  MapPin,
  ShieldAlert,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { useWaypoint } from '../context/WaypointContext';
import { parseTimeToMinutes, formatMinutesToTime } from '../utils/chaosEngine';

export default function ItineraryPage() {
  const {
    activeTrip,
    chaosReport,
    addActivity,
    removeActivity,
    updateActivity,
    reorderActivityInDay,
    moveActivityToDay,
  } = useWaypoint();

  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({
    day: 4,
    title: '',
    zone: 'Old Manali',
    startTime: '14:30',
    durationMins: 90,
    cost: 750,
    category: 'Culture',
    notes: '',
  });

  if (!activeTrip) return null;

  const days = Array.from({ length: activeTrip.days }, (_, i) => i + 1);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    addActivity({
      ...form,
      image:
        form.zone === 'Solang Valley'
          ? '/images/solang-valley.jpg'
          : form.zone === 'Old Manali'
          ? '/images/old-manali.jpg'
          : '/images/manali-hero.jpg',
    });
    setForm({
      day: form.day,
      title: '',
      zone: 'Old Manali',
      startTime: '14:30',
      durationMins: 90,
      cost: 750,
      category: 'Culture',
      notes: '',
    });
    setShowAdd(false);
  };

  return (
    <div className="space-y-6">
      {/* Header & Health Status Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl text-wp-navy">
            Smart Itinerary Builder
          </h1>
          <p className="text-sm text-wp-navy-muted">
            Add, remove, reorder, or shift activities across days. Changes update Chaos Detector live.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link
            to="/app/chaos"
            className="inline-flex items-center gap-2 rounded-xl border border-wp-border bg-white px-4 py-2.5 text-sm font-bold text-wp-navy hover:bg-wp-cream transition"
          >
            <ShieldAlert className="h-4 w-4 text-wp-coral" />
            Health: {chaosReport.score}/100
          </Link>
          <button
            type="button"
            onClick={() => setShowAdd((v) => !v)}
            className="inline-flex items-center gap-2 rounded-xl bg-wp-coral px-5 py-2.5 text-sm font-extrabold text-white shadow-sm hover:bg-wp-coral-dark transition"
          >
            <Plus className="h-4 w-4" />
            Add Activity
          </button>
        </div>
      </div>

      {/* Add Activity Drawer */}
      {showAdd && (
        <form
          onSubmit={handleAdd}
          className="rounded-3xl border border-wp-blue/30 bg-white p-6 shadow-card space-y-4"
        >
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-wp-coral" />
            <h2 className="font-heading text-lg text-wp-navy">Add New Itinerary Stop</h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-wp-navy">Activity Title</label>
              <input
                type="text"
                required
                placeholder="e.g. Riverside Sketching & Chai"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full rounded-xl border border-wp-border bg-wp-cream/40 px-3.5 py-2.5 text-sm outline-none focus:border-wp-blue focus:bg-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-wp-navy">Day</label>
              <select
                value={form.day}
                onChange={(e) => setForm({ ...form, day: Number(e.target.value) })}
                className="w-full rounded-xl border border-wp-border bg-wp-cream/40 px-3.5 py-2.5 text-sm outline-none focus:border-wp-blue focus:bg-white"
              >
                {days.map((d) => (
                  <option key={d} value={d}>Day {d}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-wp-navy">Zone</label>
              <select
                value={form.zone}
                onChange={(e) => setForm({ ...form, zone: e.target.value })}
                className="w-full rounded-xl border border-wp-border bg-wp-cream/40 px-3.5 py-2.5 text-sm outline-none focus:border-wp-blue focus:bg-white"
              >
                <option>Old Manali</option>
                <option>Solang Valley</option>
                <option>Dhungri Forest</option>
                <option>Atal Tunnel</option>
                <option>Lahaul Valley</option>
                <option>Vashisht</option>
                <option>Mall Road</option>
                <option>Naggar</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-wp-navy">Start Time</label>
              <input
                type="time"
                value={form.startTime}
                onChange={(e) => setForm({ ...form, startTime: e.target.value })}
                className="w-full rounded-xl border border-wp-border bg-wp-cream/40 px-3.5 py-2.5 text-sm outline-none focus:border-wp-blue focus:bg-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-wp-navy">Duration (mins)</label>
              <input
                type="number"
                min="30"
                max="360"
                step="15"
                value={form.durationMins}
                onChange={(e) => setForm({ ...form, durationMins: Number(e.target.value) })}
                className="w-full rounded-xl border border-wp-border bg-wp-cream/40 px-3.5 py-2.5 text-sm outline-none focus:border-wp-blue focus:bg-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-wp-navy">Est. Cost (Rs.)</label>
              <input
                type="number"
                min="0"
                step="50"
                value={form.cost}
                onChange={(e) => setForm({ ...form, cost: Number(e.target.value) })}
                className="w-full rounded-xl border border-wp-border bg-wp-cream/40 px-3.5 py-2.5 text-sm outline-none focus:border-wp-blue focus:bg-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-wp-navy">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full rounded-xl border border-wp-border bg-wp-cream/40 px-3.5 py-2.5 text-sm outline-none focus:border-wp-blue focus:bg-white"
              >
                <option>Culture</option>
                <option>Thrill</option>
                <option>Nature</option>
                <option>Food</option>
                <option>Relax</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAdd(false)}
              className="rounded-xl px-4 py-2 text-sm font-semibold text-wp-navy-muted hover:bg-wp-cream"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-wp-blue px-5 py-2 text-sm font-bold text-white hover:bg-wp-blue-dark"
            >
              Save to Day {form.day}
            </button>
          </div>
        </form>
      )}

      {/* Day-by-Day Columns / Cards */}
      <div className="space-y-6">
        {days.map((day) => {
          const dayActs = activeTrip.activities
            .filter((a) => Number(a.day) === day)
            .slice()
            .sort((a, b) => parseTimeToMinutes(a.startTime) - parseTimeToMinutes(b.startTime));

          const dayCost = dayActs.reduce((s, a) => s + (Number(a.cost) || 0), 0);
          const dayInfo = chaosReport.dayBreakdown.find((b) => b.day === day);

          return (
            <div key={day} className="card-journal overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-wp-border bg-wp-cream/55 px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-wp-blue text-xs font-extrabold text-white">
                    D{day}
                  </span>
                  <div>
                    <h2 className="font-heading text-lg text-wp-navy">Day {day}</h2>
                    <p className="text-[11px] text-wp-navy-muted">
                      {dayActs.length} activities • {dayInfo?.scheduledHours || 0} hrs scheduled
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                      dayInfo?.status === 'Too Packed'
                        ? 'bg-wp-coral-soft text-wp-coral-dark'
                        : dayInfo?.status === 'Needs Buffer'
                        ? 'bg-wp-yellow-soft text-wp-navy'
                        : 'bg-wp-green-soft text-wp-green-dark'
                    }`}
                  >
                    {dayInfo?.status || 'Balanced'}
                  </span>
                  <span className="rounded-xl bg-white border border-wp-border px-3 py-1 text-xs font-bold text-wp-navy">
                    Rs. {dayCost.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <div className="p-4 sm:p-5 space-y-3">
                {dayActs.length === 0 ? (
                  <p className="py-4 text-center text-sm text-wp-navy-muted">
                    Open day — great for slow exploration or moving an item from a busier day.
                  </p>
                ) : (
                  dayActs.map((act, idx) => {
                    const endTime = formatMinutesToTime(
                      parseTimeToMinutes(act.startTime) + (Number(act.durationMins) || 90)
                    );
                    return (
                      <div
                        key={act.id}
                        className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-wp-border bg-white p-4 hover:border-wp-blue/40 transition"
                      >
                        <div className="flex items-start gap-3.5 min-w-0">
                          <img
                            src={act.image || '/images/manali-hero.jpg'}
                            alt={act.title}
                            className="h-16 w-20 shrink-0 rounded-xl object-cover"
                          />
                          <div className="min-w-0 space-y-1">
                            <div className="flex flex-wrap items-center gap-2 text-xs">
                              <span className="inline-flex items-center gap-1 rounded-md bg-wp-blue-soft px-2 py-0.5 font-bold text-wp-blue">
                                <Clock className="h-3 w-3" />
                                {act.startTime} – {endTime}
                              </span>
                              <span className="inline-flex items-center gap-1 text-wp-navy-muted font-medium">
                                <MapPin className="h-3 w-3 text-wp-coral" />
                                {act.zone}
                              </span>
                              <span className="rounded-md bg-wp-cream px-2 py-0.5 text-[11px] font-semibold text-wp-navy">
                                {act.category}
                              </span>
                            </div>
                            <h3 className="font-heading text-base text-wp-navy">{act.title}</h3>
                            {act.notes && (
                              <p className="text-xs text-wp-navy-muted">{act.notes}</p>
                            )}
                          </div>
                        </div>

                        {/* Interactive Reorder / Day-Shift / Cost / Delete Controls */}
                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <div className="flex items-center rounded-xl border border-wp-border bg-wp-cream/40 px-2.5 py-1 text-xs font-bold text-wp-navy">
                            Rs.
                            <input
                              type="number"
                              min="0"
                              step="50"
                              value={act.cost}
                              onChange={(e) =>
                                updateActivity(act.id, { cost: Number(e.target.value) || 0 })
                              }
                              className="ml-1 w-16 bg-transparent font-bold outline-none"
                              aria-label={`Cost for ${act.title}`}
                            />
                          </div>

                          <select
                            value={act.day}
                            onChange={(e) => moveActivityToDay(act.id, Number(e.target.value))}
                            className="rounded-xl border border-wp-border bg-white px-2.5 py-1.5 text-xs font-semibold text-wp-navy outline-none"
                            aria-label={`Move ${act.title} to day`}
                          >
                            {days.map((d) => (
                              <option key={d} value={d}>Move: Day {d}</option>
                            ))}
                          </select>

                          <div className="inline-flex rounded-xl border border-wp-border bg-white">
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() => reorderActivityInDay(act.id, 'up')}
                              className="p-1.5 text-wp-navy-muted hover:text-wp-blue disabled:opacity-30"
                              title="Move earlier"
                            >
                              <ArrowUp className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              disabled={idx === dayActs.length - 1}
                              onClick={() => reorderActivityInDay(act.id, 'down')}
                              className="p-1.5 text-wp-navy-muted hover:text-wp-blue disabled:opacity-30 border-l border-wp-border"
                              title="Move later"
                            >
                              <ArrowDown className="h-4 w-4" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeActivity(act.id)}
                            className="rounded-xl border border-wp-border p-1.5 text-wp-navy-muted hover:bg-wp-coral-soft hover:text-wp-coral-dark transition"
                            title="Remove activity"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Jump */}
      <div className="flex items-center justify-end">
        <Link
          to="/app/chaos"
          className="inline-flex items-center gap-2 rounded-2xl bg-wp-blue px-5 py-3 text-sm font-bold text-white hover:bg-wp-blue-dark transition"
        >
          Run Chaos Detector Audit
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
