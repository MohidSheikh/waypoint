import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  UserPlus,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  HeartHandshake,
} from 'lucide-react';
import { useWaypoint } from '../context/WaypointContext';
import ConfirmDialog from '../components/ConfirmDialog';

const INTEREST_OPTS = ['Adventure', 'Relaxation', 'Food Exploration', 'Nature', 'Culture'];
const BUDGET_OPTS = ['Budget Friendly', 'Moderate', 'Premium'];
const PACE_OPTS = ['Slow', 'Balanced', 'Packed'];
const FOOD_OPTS = ['Street & Local', 'Cozy Cafes', 'Fine Dining'];
const EXP_OPTS = ['Outdoor Adventures', 'Hidden Gems', 'Local Experiences', 'Famous Landmarks'];

export default function TravelCompatibilityPage() {
  const {
    state,
    compatibilityReport,
    addCompatibilityMember,
    updateCompatibilityMember,
    removeCompatibilityMember,
  } = useWaypoint();

  const [form, setForm] = useState({
    name: '',
    interest: 'Adventure',
    budget: 'Moderate',
    pace: 'Balanced',
    food: 'Street & Local',
    experience: 'Outdoor Adventures',
  });
  const [formError, setFormError] = useState('');
  const [pendingDelete, setPendingDelete] = useState(null);

  const members = state.compatibilityGroup || [];

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setFormError('Please enter a traveller name.');
      return;
    }
    setFormError('');
    addCompatibilityMember(form);
    setForm({ ...form, name: '' });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-wp-coral">
            Group Harmony Analyzer
          </span>
          <h1 className="mt-1 font-heading text-2xl sm:text-3xl text-wp-navy">
            Travel Compatibility
          </h1>
          <p className="mt-1 text-sm text-wp-navy-muted">
            Compare adventure styles, budget tiers, pacing, and food tastes before booking together.
          </p>
        </div>
      </div>

      {/* Compatibility Hero Score + Insights */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Score Card */}
        <div className="lg:col-span-5 card-journal p-6 flex flex-col justify-between items-center text-center bg-gradient-to-br from-white to-wp-blue-soft/45">
          <div className="w-full flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-wp-blue">
              Group Compatibility Score
            </span>
            <HeartHandshake className="h-5 w-5 text-wp-coral" />
          </div>

          <div className="my-5 relative flex h-40 w-40 items-center justify-center">
            <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
              <circle cx="60" cy="60" r="52" fill="none" stroke="#E8DFCF" strokeWidth="10" />
              <motion.circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke={compatibilityReport.score >= 75 ? '#175A96' : '#F47759'}
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={326.7}
                initial={{ strokeDashoffset: 326.7 }}
                animate={{
                  strokeDashoffset: 326.7 * (1 - compatibilityReport.score / 100),
                }}
                transition={{ duration: 0.5 }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-heading text-4xl font-black text-wp-navy">
                {compatibilityReport.score}%
              </span>
              <span className="text-[11px] font-bold text-wp-navy-muted">
                {members.length} Travellers
              </span>
            </div>
          </div>

          <p className="font-heading text-lg text-wp-navy">
            Your group has {compatibilityReport.score}% travel compatibility.
          </p>
          <p className="mt-1 text-xs text-wp-navy-muted">
            Calculated deterministically from pair-wise overlap across all 5 preference axes.
          </p>
        </div>

        {/* Shared Interests, Conflicts, Compromises */}
        <div className="lg:col-span-7 card-journal p-6 space-y-5">
          <div>
            <h2 className="flex items-center gap-2 font-heading text-base text-wp-navy">
              <CheckCircle2 className="h-4 w-4 text-wp-green-dark" />
              Shared Interests
            </h2>
            <div className="mt-2 flex flex-wrap gap-2">
              {compatibilityReport.sharedInterests.length === 0 ? (
                <span className="text-xs text-wp-navy-muted">
                  Diverse group — check compromises below for smooth daily balance.
                </span>
              ) : (
                compatibilityReport.sharedInterests.map((s, idx) => (
                  <span
                    key={idx}
                    className="rounded-full border border-wp-green bg-wp-green-soft px-3 py-1 text-xs font-bold text-wp-green-dark"
                  >
                    {s}
                  </span>
                ))
              )}
            </div>
          </div>

          <div>
            <h2 className="flex items-center gap-2 font-heading text-base text-wp-navy">
              <AlertTriangle className="h-4 w-4 text-wp-coral" />
              Conflicting Preferences
            </h2>
            <div className="mt-2 space-y-2">
              {compatibilityReport.conflicts.length === 0 ? (
                <p className="text-xs text-wp-green-dark font-semibold">
                  No major friction detected across pace, budget, or interests!
                </p>
              ) : (
                compatibilityReport.conflicts.map((c, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-wp-coral/30 bg-wp-coral-soft/50 px-3.5 py-2 text-xs font-semibold text-wp-navy"
                  >
                    {c}
                  </div>
                ))
              )}
            </div>
          </div>

          <div>
            <h2 className="flex items-center gap-2 font-heading text-base text-wp-navy">
              <Sparkles className="h-4 w-4 text-wp-blue" />
              Recommended Compromises
            </h2>
            <ul className="mt-2 space-y-2">
              {compatibilityReport.compromises.map((comp, idx) => (
                <li
                  key={idx}
                  className="rounded-xl border border-wp-border bg-wp-cream/55 px-3.5 py-2.5 text-xs leading-relaxed text-wp-navy"
                >
                  {comp}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Add Traveller Form */}
      <form onSubmit={handleAdd} className="card-journal p-5 space-y-3">
        <div className="flex items-center gap-2">
          <UserPlus className="h-4 w-4 text-wp-blue" />
          <h2 className="font-heading text-lg text-wp-navy">Add Traveller to Compare</h2>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Name (e.g. Sana)"
            className="rounded-xl border border-wp-border bg-wp-cream/40 px-3 py-2 text-xs font-semibold outline-none focus:border-wp-blue focus:bg-white"
          />
          <select
            value={form.interest}
            onChange={(e) => setForm({ ...form, interest: e.target.value })}
            className="rounded-xl border border-wp-border bg-wp-cream/40 px-3 py-2 text-xs font-semibold outline-none"
          >
            {INTEREST_OPTS.map((o) => <option key={o}>{o}</option>)}
          </select>
          <select
            value={form.budget}
            onChange={(e) => setForm({ ...form, budget: e.target.value })}
            className="rounded-xl border border-wp-border bg-wp-cream/40 px-3 py-2 text-xs font-semibold outline-none"
          >
            {BUDGET_OPTS.map((o) => <option key={o}>{o}</option>)}
          </select>
          <select
            value={form.pace}
            onChange={(e) => setForm({ ...form, pace: e.target.value })}
            className="rounded-xl border border-wp-border bg-wp-cream/40 px-3 py-2 text-xs font-semibold outline-none"
          >
            {PACE_OPTS.map((o) => <option key={o}>{o}</option>)}
          </select>
          <select
            value={form.food}
            onChange={(e) => setForm({ ...form, food: e.target.value })}
            className="rounded-xl border border-wp-border bg-wp-cream/40 px-3 py-2 text-xs font-semibold outline-none"
          >
            {FOOD_OPTS.map((o) => <option key={o}>{o}</option>)}
          </select>
          <button
            type="submit"
            className="rounded-xl bg-wp-blue px-4 py-2 text-xs font-extrabold text-white hover:bg-wp-blue-dark transition"
          >
            + Add Traveller
          </button>
        </div>
        {formError && <p className="text-xs font-semibold text-wp-coral-dark">{formError}</p>}
      </form>

      {/* Traveller Matrix Table / Cards */}
      <div className="grid gap-4 sm:grid-cols-2">
        {members.map((m) => (
          <div key={m.id} className="card-journal p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-wp-blue text-sm font-extrabold text-white">
                  {m.name.slice(0, 1).toUpperCase()}
                </span>
                <div>
                  <h3 className="font-heading text-base text-wp-navy">{m.name}</h3>
                  <p className="text-[11px] font-semibold text-wp-coral">{m.interest} Lover</p>
                </div>
              </div>
              {members.length > 2 && (
                <button
                  type="button"
                  onClick={() => setPendingDelete(m)}
                  className="rounded-lg p-1.5 text-wp-navy-muted hover:bg-wp-coral-soft hover:text-wp-coral-dark"
                  title={`Remove ${m.name}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div>
                <label className="text-[10px] font-bold uppercase text-wp-navy-muted">
                  Interest
                </label>
                <select
                  value={m.interest}
                  onChange={(e) => updateCompatibilityMember(m.id, { interest: e.target.value })}
                  className="mt-0.5 w-full rounded-lg border border-wp-border bg-wp-cream/40 px-2.5 py-1.5 text-xs font-semibold text-wp-navy"
                >
                  {INTEREST_OPTS.map((o) => <option key={o}>{o}</option>)}
                </select>
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase text-wp-navy-muted">
                  Budget
                </label>
                <select
                  value={m.budget}
                  onChange={(e) => updateCompatibilityMember(m.id, { budget: e.target.value })}
                  className="mt-0.5 w-full rounded-lg border border-wp-border bg-wp-cream/40 px-2.5 py-1.5 text-xs font-semibold text-wp-navy"
                >
                  {BUDGET_OPTS.map((o) => <option key={o}>{o}</option>)}
                </select>
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase text-wp-navy-muted">
                  Pace
                </label>
                <select
                  value={m.pace}
                  onChange={(e) => updateCompatibilityMember(m.id, { pace: e.target.value })}
                  className="mt-0.5 w-full rounded-lg border border-wp-border bg-wp-cream/40 px-2.5 py-1.5 text-xs font-semibold text-wp-navy"
                >
                  {PACE_OPTS.map((o) => <option key={o}>{o}</option>)}
                </select>
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase text-wp-navy-muted">
                  Experience
                </label>
                <select
                  value={m.experience}
                  onChange={(e) => updateCompatibilityMember(m.id, { experience: e.target.value })}
                  className="mt-0.5 w-full rounded-lg border border-wp-border bg-wp-cream/40 px-2.5 py-1.5 text-xs font-semibold text-wp-navy"
                >
                  {EXP_OPTS.map((o) => <option key={o}>{o}</option>)}
                </select>
              </div>
            </div>
          </div>
        ))}
      </div>

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Remove Traveller?"
        message={`Remove ${pendingDelete?.name} from the group compatibility check?`}
        confirmLabel="Remove"
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          if (pendingDelete) removeCompatibilityMember(pendingDelete.id);
          setPendingDelete(null);
        }}
      />
    </div>
  );
}
