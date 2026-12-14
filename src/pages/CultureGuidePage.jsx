import React, { useState, useEffect } from 'react';
import {
  Globe2,
  MessageCircle,
  Utensils,
  Sparkles,
  HeartHandshake,
  Info,
} from 'lucide-react';
import { useWaypoint } from '../context/WaypointContext';
import { CULTURE_GUIDES } from '../data/companionData';

export default function CultureGuidePage() {
  const { activeTrip } = useWaypoint();

  const matchedGuide =
    CULTURE_GUIDES.find((g) =>
      g.matchKeywords.some((kw) =>
        (activeTrip?.destination || '').toLowerCase().includes(kw)
      )
    ) || CULTURE_GUIDES[0];

  const [selectedId, setSelectedId] = useState(matchedGuide.id);

  useEffect(() => {
    setSelectedId(matchedGuide.id);
  }, [matchedGuide.id]);

  const guide = CULTURE_GUIDES.find((g) => g.id === selectedId) || CULTURE_GUIDES[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-wp-blue">
            Destination Context &amp; Etiquette
          </span>
          <h1 className="mt-1 font-heading text-2xl sm:text-3xl text-wp-navy">
            Local Culture Guide
          </h1>
          <p className="mt-1 text-sm text-wp-navy-muted">
            Customs, phrases, dining traditions, and respectful travel tips for your destination.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {CULTURE_GUIDES.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setSelectedId(g.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold border transition ${
                selectedId === g.id
                  ? 'border-wp-blue bg-wp-blue text-white'
                  : 'border-wp-border bg-white text-wp-navy hover:bg-wp-cream'
              }`}
            >
              {g.destination.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Curated Sample Disclosure */}
      <div className="flex items-center gap-2 rounded-2xl border border-wp-border bg-wp-yellow-soft/60 px-4 py-2.5 text-xs text-wp-navy">
        <Info className="h-4 w-4 text-wp-blue shrink-0" />
        <span>
          Curated sample destination guide — clearly separates general travel etiquette from destination-specific notes. Verify local advisories prior to departure.
        </span>
      </div>

      {/* Overview Hero Card */}
      <div className="rounded-3xl border border-wp-border bg-gradient-to-r from-wp-navy to-wp-blue p-6 sm:p-8 text-white shadow-journal">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold text-wp-yellow">
          <Globe2 className="h-3.5 w-3.5" />
          {guide.regionTag}
        </span>
        <h2 className="mt-3 font-heading text-2xl sm:text-3xl">{guide.destination}</h2>
        <p className="mt-2 max-w-3xl text-sm sm:text-base text-white/85 leading-relaxed">
          {guide.overview}
        </p>
      </div>

      {/* Customs & Etiquette */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card-journal p-6 space-y-3.5">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-wp-coral" />
            <h3 className="font-heading text-xl text-wp-navy">Important Customs</h3>
          </div>
          <ul className="space-y-2.5">
            {guide.customs.map((c, i) => (
              <li
                key={i}
                className="rounded-2xl border border-wp-border bg-wp-cream/45 p-3.5 text-xs leading-relaxed text-wp-navy"
              >
                {c}
              </li>
            ))}
          </ul>
        </div>

        <div className="card-journal p-6 space-y-3.5">
          <div className="flex items-center gap-2">
            <HeartHandshake className="h-5 w-5 text-wp-blue" />
            <h3 className="font-heading text-xl text-wp-navy">Cultural Etiquette</h3>
          </div>
          <ul className="space-y-2.5">
            {guide.etiquette.map((e, i) => (
              <li
                key={i}
                className="rounded-2xl border border-wp-border bg-wp-blue-soft/35 p-3.5 text-xs leading-relaxed text-wp-navy"
              >
                {e}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Phrases & Food Recommendations */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 card-journal p-6 space-y-4">
          <div className="flex items-center gap-2">
            <MessageCircle className="h-5 w-5 text-wp-blue" />
            <h3 className="font-heading text-xl text-wp-navy">Basic Local Phrases</h3>
          </div>
          <div className="space-y-2.5">
            {guide.phrases.map((p, i) => (
              <div
                key={i}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 rounded-2xl border border-wp-border bg-white px-4 py-3"
              >
                <span className="font-story text-xl font-bold text-wp-coral">{p.phrase}</span>
                <span className="text-xs font-medium text-wp-navy-muted">{p.meaning}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 card-journal p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Utensils className="h-5 w-5 text-wp-coral" />
            <h3 className="font-heading text-xl text-wp-navy">Local Food Recommendations</h3>
          </div>
          <div className="space-y-2.5">
            {guide.foodPicks.map((f, i) => (
              <div
                key={i}
                className="rounded-2xl border border-wp-border bg-wp-cream/40 p-3.5 space-y-1"
              >
                <p className="font-heading text-sm text-wp-navy">{f.dish}</p>
                <p className="text-xs text-wp-navy-muted">{f.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Travel Considerations */}
      <div className="card-journal p-6 space-y-3">
        <h3 className="font-heading text-lg text-wp-navy">Important Travel Considerations</h3>
        <div className="grid gap-3 md:grid-cols-2">
          {guide.considerations.map((note, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-wp-border bg-wp-cream/55 p-4 text-xs leading-relaxed text-wp-navy"
            >
              {note}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
