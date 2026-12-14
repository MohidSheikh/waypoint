import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shuffle,
  Sparkles,
  Clock,
  MapPin,
  Wallet,
  Plus,
  Compass,
} from 'lucide-react';
import { SURPRISE_ME_POOL } from '../data/companionData';
import { useWaypoint } from '../context/WaypointContext';

const EXPERIENCE_TYPES = [
  'All',
  'Hidden Gems',
  'Local Food Experiences',
  'Scenic Viewpoints',
  'Photography Spots',
  'Outdoor Activities',
];

export default function SurpriseMePage() {
  const { activeTrip, addActivity } = useWaypoint();

  const defaultDest = useMemo(() => {
    const d = (activeTrip?.destination || '').toLowerCase();
    if (d.includes('hunza')) return 'Hunza';
    if (d.includes('skardu')) return 'Skardu';
    if (d.includes('naran')) return 'Naran';
    if (d.includes('kyoto')) return 'Kyoto';
    return 'Manali';
  }, [activeTrip?.destination]);

  const [filters, setFilters] = useState({
    maxTime: 180,
    destination: defaultDest,
    budget: 'Any',
    experience: 'All',
  });
  const [cursor, setCursor] = useState(0);

  const matchingPool = useMemo(() => {
    const exact = SURPRISE_ME_POOL.filter((item) => {
      const destOk = filters.destination === 'All' || item.destination === filters.destination;
      const timeOk = item.timeMins <= filters.maxTime;
      const budgetOk = filters.budget === 'Any' || item.budgetTier === filters.budget;
      const expOk = filters.experience === 'All' || item.category === filters.experience;
      return destOk && timeOk && budgetOk && expOk;
    });
    if (exact.length > 0) return exact;

    // Graceful fallback within destination or time if strict filter combo is empty
    const relaxed = SURPRISE_ME_POOL.filter(
      (item) => filters.destination === 'All' || item.destination === filters.destination
    );
    return relaxed.length > 0 ? relaxed : SURPRISE_ME_POOL;
  }, [filters]);

  const activeSuggestion = matchingPool[cursor % matchingPool.length];
  const isFallback = !SURPRISE_ME_POOL.some(
    (item) =>
      item.id === activeSuggestion?.id &&
      (filters.destination === 'All' || item.destination === filters.destination) &&
      item.timeMins <= filters.maxTime &&
      (filters.budget === 'Any' || item.budgetTier === filters.budget) &&
      (filters.experience === 'All' || item.category === filters.experience)
  );

  const handleShuffle = () => {
    setCursor((c) => (c + 1) % matchingPool.length);
  };

  const handleAddToTrip = () => {
    if (!activeSuggestion) return;
    addActivity({
      day: 4,
      title: activeSuggestion.title,
      zone: activeSuggestion.zone,
      startTime: '15:30',
      durationMins: activeSuggestion.timeMins,
      transitFromPrevMins: 25,
      cost: activeSuggestion.cost,
      category:
        activeSuggestion.category === 'Local Food Experiences'
          ? 'Food'
          : activeSuggestion.category === 'Outdoor Activities'
          ? 'Thrill'
          : 'Nature',
      image: '/images/old-manali.jpg',
      notes: `Surprise Me! pick — ${activeSuggestion.description}`,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="font-story text-2xl font-bold text-wp-coral">
            Spontaneous Discovery
          </span>
          <h1 className="font-heading text-2xl sm:text-3xl text-wp-navy">Surprise Me!</h1>
          <p className="mt-1 text-sm text-wp-navy-muted">
            Have some free time? Let&apos;s discover something unexpected.
          </p>
        </div>

        <button
          type="button"
          onClick={handleShuffle}
          className="inline-flex items-center gap-2 rounded-2xl bg-wp-coral px-5 py-3 text-sm font-extrabold text-white shadow-sm hover:bg-wp-coral-dark transition"
        >
          <Shuffle className="h-4 w-4" />
          Shuffle Surprise
        </button>
      </div>

      {/* Filters */}
      <div className="card-journal p-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-wp-navy-muted">
            Available Time
          </label>
          <select
            value={filters.maxTime}
            onChange={(e) => {
              setFilters({ ...filters, maxTime: Number(e.target.value) });
              setCursor(0);
            }}
            className="w-full rounded-xl border border-wp-border bg-wp-cream/40 px-3 py-2.5 text-xs font-bold text-wp-navy outline-none focus:border-wp-blue"
          >
            <option value={60}>Up to 60 mins</option>
            <option value={90}>Up to 90 mins</option>
            <option value={120}>Up to 2 hours</option>
            <option value={180}>Up to 3 hours</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-wp-navy-muted">
            Current Destination
          </label>
          <select
            value={filters.destination}
            onChange={(e) => {
              setFilters({ ...filters, destination: e.target.value });
              setCursor(0);
            }}
            className="w-full rounded-xl border border-wp-border bg-wp-cream/40 px-3 py-2.5 text-xs font-bold text-wp-navy outline-none focus:border-wp-blue"
          >
            <option value="Manali">Manali</option>
            <option value="Hunza">Hunza</option>
            <option value="Skardu">Skardu</option>
            <option value="Naran">Naran</option>
            <option value="Kyoto">Kyoto</option>
            <option value="All">All Destinations</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-wp-navy-muted">
            Budget
          </label>
          <select
            value={filters.budget}
            onChange={(e) => {
              setFilters({ ...filters, budget: e.target.value });
              setCursor(0);
            }}
            className="w-full rounded-xl border border-wp-border bg-wp-cream/40 px-3 py-2.5 text-xs font-bold text-wp-navy outline-none focus:border-wp-blue"
          >
            <option value="Any">Any Budget</option>
            <option value="Budget Friendly">Budget Friendly</option>
            <option value="Moderate">Moderate</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-wp-navy-muted">
            Preferred Experience
          </label>
          <select
            value={filters.experience}
            onChange={(e) => {
              setFilters({ ...filters, experience: e.target.value });
              setCursor(0);
            }}
            className="w-full rounded-xl border border-wp-border bg-wp-cream/40 px-3 py-2.5 text-xs font-bold text-wp-navy outline-none focus:border-wp-blue"
          >
            {EXPERIENCE_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Spotlight Card */}
      <AnimatePresence mode="wait">
        {activeSuggestion && (
          <motion.div
            key={activeSuggestion.id}
            initial={{ opacity: 0, scale: 0.98, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -8 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden rounded-3xl border border-wp-border bg-white shadow-journal"
          >
            <div className="bg-gradient-to-r from-wp-blue via-[#1E6BB0] to-wp-navy p-6 sm:p-8 text-white">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-wp-yellow px-3.5 py-1 text-xs font-black text-wp-navy">
                  <Sparkles className="h-3.5 w-3.5 text-wp-coral-dark" />
                  {activeSuggestion.category}
                </span>
                <span className="text-xs font-semibold text-white/80">
                  Idea {(cursor % matchingPool.length) + 1} of {matchingPool.length} (Curated Sample)
                </span>
              </div>

              <h2 className="mt-4 font-heading text-2xl sm:text-3xl">
                {activeSuggestion.title}
              </h2>
              <p className="mt-2 max-w-2xl text-sm sm:text-base text-white/85 leading-relaxed">
                {activeSuggestion.description}
              </p>

              {isFallback && (
                <p className="mt-3 inline-block rounded-lg bg-white/15 px-3 py-1 text-[11px] text-wp-yellow">
                  Closest destination match shown — try expanding time or budget for more options.
                </p>
              )}
            </div>

            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-wp-cream/40">
              <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-wp-navy">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-wp-coral" />
                  {activeSuggestion.destination} • {activeSuggestion.zone}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-wp-blue" />
                  {activeSuggestion.timeMins} mins ({activeSuggestion.bestTime})
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Wallet className="h-4 w-4 text-wp-green-dark" />
                  Est. Rs. {activeSuggestion.cost}
                </span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleShuffle}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-wp-border bg-white px-4 py-2.5 text-xs font-bold text-wp-navy hover:bg-wp-cream transition"
                >
                  <Shuffle className="h-3.5 w-3.5" />
                  Another Idea
                </button>
                <button
                  type="button"
                  onClick={handleAddToTrip}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-wp-blue px-4 py-2.5 text-xs font-extrabold text-white hover:bg-wp-blue-dark transition"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add to {activeTrip?.title}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Secondary Quick Cards */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Compass className="h-4 w-4 text-wp-blue" />
          <h3 className="font-heading text-lg text-wp-navy">More Curated Picks in Pool</h3>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {matchingPool.slice(0, 6).map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCursor(idx)}
              className={`rounded-2xl border p-4 text-left transition ${
                item.id === activeSuggestion?.id
                  ? 'border-wp-blue bg-wp-blue-soft/45'
                  : 'border-wp-border bg-white hover:bg-wp-cream/40'
              }`}
            >
              <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-wider text-wp-coral">
                <span>{item.category}</span>
                <span>{item.timeMins}m • Rs. {item.cost}</span>
              </div>
              <h4 className="mt-1.5 font-heading text-sm text-wp-navy">{item.title}</h4>
              <p className="mt-1 text-xs text-wp-navy-muted line-clamp-2">{item.description}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
