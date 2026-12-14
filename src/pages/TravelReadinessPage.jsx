import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Circle,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import { useWaypoint } from '../context/WaypointContext';

export default function TravelReadinessPage() {
  const { activeTrip, readinessReport, toggleReadinessCheck } = useWaypoint();

  if (!activeTrip) return null;

  const { score, categories, incomplete, packingProgress } = readinessReport;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-wp-blue">
            Pre-Departure Control Center
          </span>
          <h1 className="mt-1 font-heading text-2xl sm:text-3xl text-wp-navy">
            Travel Readiness Score
          </h1>
          <p className="mt-1 text-sm text-wp-navy-muted">
            Calculated live from your packing progress, itinerary health, budget, and trip bookings.
          </p>
        </div>

        <Link
          to="/app/passport"
          className="inline-flex items-center gap-2 rounded-xl bg-wp-blue px-4 py-2.5 text-xs font-extrabold text-white hover:bg-wp-blue-dark transition"
        >
          Open Offline Passport
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Hero Readiness Gauge */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 card-journal p-6 flex flex-col justify-between items-center text-center bg-gradient-to-br from-white to-wp-green-soft/45">
          <div className="w-full flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-wp-green-dark">
              Readiness Gauge
            </span>
            <ShieldCheck className="h-5 w-5 text-wp-blue" />
          </div>

          <div className="relative my-5 flex h-44 w-44 items-center justify-center">
            <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
              <circle cx="60" cy="60" r="52" fill="none" stroke="#E8DFCF" strokeWidth="10" />
              <motion.circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke={score >= 85 ? '#2D6A3E' : score >= 65 ? '#175A96' : '#F47759'}
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={326.7}
                initial={{ strokeDashoffset: 326.7 }}
                animate={{ strokeDashoffset: 326.7 * (1 - score / 100) }}
                transition={{ duration: 0.55 }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-heading text-4xl font-black text-wp-navy">{score}%</span>
              <span className="text-[11px] font-bold text-wp-navy-muted">out of 100</span>
            </div>
          </div>

          <h2 className="font-heading text-xl text-wp-navy">
            Your Adventure is {score}% Ready!
          </h2>
          <p className="mt-1 text-xs text-wp-navy-muted">
            Packing checklist: <strong>{packingProgress}% complete</strong> •{' '}
            {incomplete.length} area{incomplete.length === 1 ? '' : 's'} remaining
          </p>
        </div>

        {/* 6 Preparation Dimensions */}
        <div className="lg:col-span-7 card-journal p-6 space-y-3.5">
          <h2 className="font-heading text-xl text-wp-navy">Preparation Breakdown</h2>

          <div className="space-y-3">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border p-4 transition ${
                  cat.done
                    ? 'border-wp-green bg-wp-green-soft/45'
                    : 'border-wp-border bg-white'
                }`}
              >
                <div className="flex items-start gap-3">
                  {cat.toggleKey ? (
                    <button
                      type="button"
                      onClick={() => toggleReadinessCheck(cat.toggleKey)}
                      className="mt-0.5 text-wp-blue hover:scale-105 transition"
                      title="Toggle confirmation"
                    >
                      {cat.done ? (
                        <CheckCircle2 className="h-5 w-5 text-wp-green-dark" />
                      ) : (
                        <Circle className="h-5 w-5 text-wp-navy-muted" />
                      )}
                    </button>
                  ) : cat.done ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-wp-green-dark shrink-0" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-5 w-5 text-wp-coral shrink-0" />
                  )}

                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-heading text-sm text-wp-navy">{cat.label}</h3>
                      <span className="rounded-full bg-wp-cream px-2 py-0.5 text-[10px] font-bold text-wp-navy-muted">
                        {cat.score}/{cat.weight} pts
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-wp-navy-muted">{cat.actionText}</p>
                  </div>
                </div>

                {cat.toggleKey ? (
                  <button
                    type="button"
                    onClick={() => toggleReadinessCheck(cat.toggleKey)}
                    className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-bold border transition ${
                      cat.done
                        ? 'border-wp-green-dark/25 bg-white text-wp-green-dark'
                        : 'border-wp-blue bg-wp-blue text-white'
                    }`}
                  >
                    {cat.done ? 'Confirmed' : 'Mark Ready'}
                  </button>
                ) : (
                  <Link
                    to={cat.link}
                    className="shrink-0 inline-flex items-center gap-1 rounded-xl bg-wp-blue-soft px-3 py-1.5 text-xs font-bold text-wp-blue hover:bg-wp-blue hover:text-white transition"
                  >
                    Review <ArrowRight className="h-3 w-3" />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
