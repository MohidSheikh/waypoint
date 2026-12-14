import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Circle,
  ArrowRight,
  Flag,
  Sparkles,
} from 'lucide-react';
import { useWaypoint } from '../context/WaypointContext';

export default function TripTimelinePage() {
  const {
    state,
    activeTrip,
    timelineMilestones,
    toggleAdventureStarted,
  } = useWaypoint();

  if (!activeTrip) return null;

  const completedCount = timelineMilestones.filter((m) => m.completed).length;
  const pct = Math.round((completedCount / timelineMilestones.length) * 100);
  const isStarted = Boolean(state.adventureStartedByTrip?.[activeTrip.id]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="font-story text-2xl font-bold text-wp-coral">
            Journey Progression
          </span>
          <h1 className="font-heading text-2xl sm:text-3xl text-wp-navy">
            Trip Evolution Timeline
          </h1>
          <p className="mt-1 text-sm text-wp-navy-muted">
            Watch <strong>{activeTrip.title}</strong> evolve automatically from initial spark to lasting memories.
          </p>
        </div>

        <button
          type="button"
          onClick={toggleAdventureStarted}
          className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-extrabold transition ${
            isStarted
              ? 'bg-wp-green text-wp-navy'
              : 'bg-wp-coral text-white hover:bg-wp-coral-dark'
          }`}
        >
          <Flag className="h-4 w-4" />
          {isStarted ? 'Adventure Marked Started' : 'Start My Adventure Today'}
        </button>
      </div>

      {/* Progress Summary */}
      <div className="card-journal p-5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-sm font-heading text-wp-navy">
            <Sparkles className="h-4 w-4 text-wp-coral" />
            {completedCount} of {timelineMilestones.length} Milestones Reached
          </span>
          <span className="rounded-full bg-wp-blue-soft px-3 py-1 text-xs font-extrabold text-wp-blue">
            {pct}% Complete
          </span>
        </div>
        <div className="h-3 w-full overflow-hidden rounded-full bg-wp-cream border border-wp-border">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-wp-blue via-wp-coral to-wp-green-dark"
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
      </div>

      {/* Vertical Animated Milestone Timeline */}
      <div className="card-journal p-6 sm:p-8">
        <div className="relative space-y-6 before:absolute before:left-[19px] before:top-3 before:bottom-3 before:w-0.5 before:bg-wp-border">
          {timelineMilestones.map((ms, idx) => (
            <motion.div
              key={ms.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25, delay: idx * 0.04 }}
              className="relative flex items-start gap-4 pl-1"
            >
              <div
                className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 ${
                  ms.completed
                    ? 'border-wp-green-dark bg-wp-green text-wp-navy'
                    : 'border-wp-border bg-white text-wp-navy-muted'
                }`}
              >
                {ms.completed ? (
                  <CheckCircle2 className="h-5 w-5 text-wp-green-dark" />
                ) : (
                  <Circle className="h-4 w-4" />
                )}
              </div>

              <div
                className={`flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border p-4 ${
                  ms.completed
                    ? 'border-wp-green/60 bg-wp-green-soft/35'
                    : 'border-wp-border bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-wp-blue">
                      Milestone 0{ms.step}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        ms.completed
                          ? 'bg-wp-green text-wp-navy'
                          : 'bg-wp-cream text-wp-navy-muted'
                      }`}
                    >
                      {ms.completed ? 'Unlocked' : 'In Progress'}
                    </span>
                  </div>
                  <h2 className="mt-1 font-heading text-base text-wp-navy">{ms.title}</h2>
                  <p className="text-xs text-wp-navy-muted">{ms.detail}</p>
                </div>

                <Link
                  to={ms.route}
                  className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-wp-blue-soft px-3.5 py-2 text-xs font-bold text-wp-blue hover:bg-wp-blue hover:text-white transition"
                >
                  Open <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
