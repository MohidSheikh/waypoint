import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Compass,
  Sparkles,
  Calendar,
  Wallet,
  Check,
  ArrowRight,
  Info,
  MapPin,
} from 'lucide-react';
import { useWaypoint } from '../context/WaypointContext';
import { matchDestinations } from '../utils/companionEngines';

export default function DestinationMatchPage() {
  const { dnaProfile, createTrip, markDestinationDiscovered } = useWaypoint();
  const navigate = useNavigate();

  const [prefs, setPrefs] = useState({
    personality: dnaProfile.archetype || 'The Thrill Seeker',
    interest: dnaProfile.answers?.excitement || 'Nature & Outdoors',
    budget: dnaProfile.answers?.budget || 'Moderate',
    climate: 'Mountain',
    duration: 5,
    companions: dnaProfile.answers?.companions || 'Couple',
  });

  const matches = matchDestinations(prefs);

  const handleStartTripHere = (dest) => {
    markDestinationDiscovered();
    createTrip({
      title: `${dest.name} Escape`,
      destination: `${dest.name}, ${dest.region}`,
      dates: '18–22 May 2027',
      travellersCount: prefs.companions === 'Solo' ? 1 : prefs.companions === 'Friends' ? 4 : 2,
      days: prefs.duration,
      budgetLimit: dest.estimatedBudget + 2500,
      baseStayCost: Math.round(dest.estimatedBudget * 0.4),
      baseTransportCost: Math.round(dest.estimatedBudget * 0.2),
      heroImage: dest.image,
      activities: dest.activities.slice(0, 4).map((actTitle, idx) => ({
        id: `dest-act-${Date.now()}-${idx}`,
        day: (idx % Math.max(1, prefs.duration)) + 1,
        title: actTitle,
        zone: dest.name,
        startTime: idx % 2 === 0 ? '09:30' : '14:30',
        durationMins: 120,
        transitFromPrevMins: 30,
        cost: Math.round((dest.estimatedBudget * 0.32) / Math.min(4, dest.activities.length)),
        category: idx === 0 ? 'Thrill' : idx === 1 ? 'Nature' : 'Culture',
        energy: 'Medium',
        indoor: false,
        image: dest.image,
        notes: `Curated highlight for ${dest.name}.`,
      })),
    });
    navigate('/app/dashboard');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-wp-coral">
            Destination Discovery Engine
          </span>
          <h1 className="mt-1 font-heading text-2xl sm:text-3xl text-wp-navy">
            Destination Personality Match
          </h1>
          <p className="mt-1 text-sm text-wp-navy-muted">
            Match your Adventure DNA, climate, budget, and timeline to curated destinations.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-2xl border border-wp-border bg-white px-4 py-2 text-xs font-semibold text-wp-navy">
          <Compass className="h-4 w-4 text-wp-blue" />
          Synced with DNA: <strong className="text-wp-coral">{dnaProfile.archetype}</strong>
        </div>
      </div>

      {/* Interactive Preference Controls */}
      <div className="card-journal p-5 sm:p-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          <div>
            <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-wp-navy-muted">
              Personality
            </label>
            <select
              value={prefs.personality}
              onChange={(e) => setPrefs({ ...prefs, personality: e.target.value })}
              className="w-full rounded-xl border border-wp-border bg-wp-cream/40 px-3 py-2 text-xs font-bold text-wp-navy outline-none focus:border-wp-blue focus:bg-white"
            >
              <option>The Thrill Seeker</option>
              <option>The Alpine Nomad</option>
              <option>The Cultural Storyteller</option>
              <option>The Culinary Wanderer</option>
              <option>The Mindful Explorer</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-wp-navy-muted">
              Travel Interest
            </label>
            <select
              value={prefs.interest}
              onChange={(e) => setPrefs({ ...prefs, interest: e.target.value })}
              className="w-full rounded-xl border border-wp-border bg-wp-cream/40 px-3 py-2 text-xs font-bold text-wp-navy outline-none focus:border-wp-blue focus:bg-white"
            >
              <option>Nature &amp; Outdoors</option>
              <option>Thrill &amp; Adventure</option>
              <option>Culture &amp; Heritage</option>
              <option>Food Exploration</option>
              <option>Relax &amp; Unwind</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-wp-navy-muted">
              Budget Tier
            </label>
            <select
              value={prefs.budget}
              onChange={(e) => setPrefs({ ...prefs, budget: e.target.value })}
              className="w-full rounded-xl border border-wp-border bg-wp-cream/40 px-3 py-2 text-xs font-bold text-wp-navy outline-none focus:border-wp-blue focus:bg-white"
            >
              <option>Budget Friendly</option>
              <option>Moderate</option>
              <option>Premium</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-wp-navy-muted">
              Climate
            </label>
            <select
              value={prefs.climate}
              onChange={(e) => setPrefs({ ...prefs, climate: e.target.value })}
              className="w-full rounded-xl border border-wp-border bg-wp-cream/40 px-3 py-2 text-xs font-bold text-wp-navy outline-none focus:border-wp-blue focus:bg-white"
            >
              <option>Mountain</option>
              <option>Temperate</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-wp-navy-muted">
              Duration ({prefs.duration} Days)
            </label>
            <input
              type="range"
              min="3"
              max="7"
              value={prefs.duration}
              onChange={(e) => setPrefs({ ...prefs, duration: Number(e.target.value) })}
              className="mt-2 w-full accent-wp-coral cursor-pointer"
            />
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-wp-navy-muted">
              Companions
            </label>
            <select
              value={prefs.companions}
              onChange={(e) => setPrefs({ ...prefs, companions: e.target.value })}
              className="w-full rounded-xl border border-wp-border bg-wp-cream/40 px-3 py-2 text-xs font-bold text-wp-navy outline-none focus:border-wp-blue focus:bg-white"
            >
              <option>Solo</option>
              <option>Couple</option>
              <option>Friends</option>
              <option>Family</option>
            </select>
          </div>
        </div>
      </div>

      {/* Illustrative Dataset Disclosure */}
      <div className="flex items-center gap-2 rounded-2xl border border-wp-border bg-wp-blue-soft/60 px-4 py-2.5 text-xs text-wp-navy">
        <Info className="h-4 w-4 text-wp-blue shrink-0" />
        <span>
          Ranked deterministically from WAYPOINT&apos;s curated local destination catalog. Costs and durations are illustrative planning estimates, not live booking availability.
        </span>
      </div>

      {/* Ranked Matches Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {matches.map((dest, idx) => (
          <motion.div
            key={dest.id}
            layout
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: idx * 0.04 }}
            className="card-journal overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="relative h-48">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-wp-navy/85 via-wp-navy/20 to-transparent" />

                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-wp-yellow px-3 py-1 text-xs font-black text-wp-navy shadow-sm">
                    <Sparkles className="h-3.5 w-3.5 text-wp-coral-dark" />
                    {dest.matchPct}% Match
                  </span>
                </div>

                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <span className="inline-flex items-center gap-1 text-[11px] text-white/85">
                    <MapPin className="h-3 w-3 text-wp-yellow" />
                    {dest.region} • {dest.climate}
                  </span>
                  <h2 className="font-heading text-xl leading-tight">{dest.name}</h2>
                </div>
              </div>

              <div className="p-5 space-y-3.5">
                <p className="text-xs leading-relaxed text-wp-navy-muted">{dest.whyMatch}</p>
                <p className="rounded-xl bg-wp-cream/70 px-3 py-2 text-[11px] font-semibold text-wp-blue">
                  {dest.matchSummary}
                </p>

                <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-wp-navy">
                  <div className="flex items-center gap-1.5">
                    <Wallet className="h-3.5 w-3.5 text-wp-coral" />
                    <span>Est. Rs. {dest.estimatedBudget.toLocaleString('en-PK')}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-wp-blue" />
                    <span>Ideal: {dest.idealDays} Days</span>
                  </div>
                </div>

                <div className="space-y-1.5 pt-2 border-t border-wp-border">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-wp-navy-muted">
                    Suggested Activities
                  </p>
                  <ul className="space-y-1">
                    {dest.activities.slice(0, 3).map((act) => (
                      <li
                        key={act}
                        className="flex items-center gap-1.5 text-xs text-wp-navy"
                      >
                        <Check className="h-3 w-3 text-wp-green-dark shrink-0" />
                        <span className="truncate">{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="px-5 pb-5">
              <button
                type="button"
                onClick={() => handleStartTripHere(dest)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-wp-blue py-2.5 text-xs font-extrabold text-white hover:bg-wp-blue-dark transition"
              >
                Start Trip in {dest.name}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
