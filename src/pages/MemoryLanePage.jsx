import React, { useState } from 'react';
import {
  Camera,
  Share2,
  Plus,
  Sparkles,
  BookOpen,
  Copy,
  Check,
  X,
  Trash2,
  MapPin,
} from 'lucide-react';
import { useWaypoint } from '../context/WaypointContext';

export default function MemoryLanePage() {
  const { activeTrip, activeMemories, estimatedCost, updateMemories, showToast } =
    useWaypoint();

  const [newHighlight, setNewHighlight] = useState('');
  const [newEntry, setNewEntry] = useState({ day: 'Day 3', title: '', text: '' });
  const [photoCaption, setPhotoCaption] = useState('');
  const [shareOpen, setShareOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!activeTrip) return null;

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      updateMemories((curr) => ({
        ...curr,
        photos: [
          {
            id: `ph-${Date.now()}`,
            url: dataUrl,
            caption: photoCaption.trim() || file.name.replace(/\.[^.]+$/, ''),
            date: activeTrip.dates,
          },
          ...(curr.photos || []),
        ],
      }));
      setPhotoCaption('');
      showToast('Added photo to Memory Lane journal!', 'success');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleAddHighlight = (e) => {
    e.preventDefault();
    if (!newHighlight.trim()) return;
    updateMemories((curr) => ({
      ...curr,
      highlights: [...(curr.highlights || []), newHighlight.trim()],
    }));
    setNewHighlight('');
    showToast('Travel highlight saved', 'success');
  };

  const handleAddEntry = (e) => {
    e.preventDefault();
    if (!newEntry.title.trim() || !newEntry.text.trim()) return;
    updateMemories((curr) => ({
      ...curr,
      journalEntries: [
        {
          id: `je-${Date.now()}`,
          day: newEntry.day,
          title: newEntry.title.trim(),
          text: newEntry.text.trim(),
        },
        ...(curr.journalEntries || []),
      ],
    }));
    setNewEntry({ day: 'Day 3', title: '', text: '' });
    showToast('Journal note saved locally', 'success');
  };

  const removePhoto = (photoId) => {
    updateMemories((curr) => ({
      ...curr,
      photos: (curr.photos || []).filter((p) => p.id !== photoId),
    }));
  };

  const shareableSummaryText = [
    `WAYPOINT TRAVEL STORY: ${activeTrip.title}`,
    `Destination: ${activeTrip.destination}`,
    `Dates: ${activeTrip.dates} | Travellers: ${activeTrip.travellersLabel}`,
    `Planned Stops: ${activeTrip.activities.length} | Est. Budget: Rs. ${estimatedCost.toLocaleString('en-IN')}`,
    '',
    `Journal Note: "${activeMemories.coverNote}"`,
    '',
    'Highlights:',
    ...(activeMemories.highlights || []).map((h) => `• ${h}`),
  ].join('\n');

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(shareableSummaryText);
      setCopied(true);
      showToast('Trip summary copied to clipboard!', 'success');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast('Summary ready in preview below', 'info');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="font-story text-2xl font-bold text-wp-coral">
            Illustrated Travel Scrapbook
          </span>
          <h1 className="font-heading text-2xl sm:text-3xl text-wp-navy">
            Your Adventure. Your Story.
          </h1>
          <p className="mt-1 text-sm text-wp-navy-muted">
            Turn your travel plans and memories into something worth keeping.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShareOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-wp-blue px-5 py-2.5 text-sm font-extrabold text-white shadow-sm hover:bg-wp-blue-dark transition"
        >
          <Share2 className="h-4 w-4" />
          Shareable Trip Summary
        </button>
      </div>

      {/* Scrapbook Destination Cover + Vintage Stamps */}
      <div className="overflow-hidden rounded-3xl border border-wp-border bg-white shadow-journal">
        <div className="grid lg:grid-cols-12">
          <div className="relative h-64 lg:col-span-5 lg:h-auto">
            <img
              src={activeTrip.heroImage}
              alt={activeTrip.destination}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-wp-navy/80 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 text-white">
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-wp-yellow">
                <MapPin className="h-3.5 w-3.5" />
                {activeTrip.destination}
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl">{activeTrip.title}</h2>
              <p className="text-xs text-white/85">
                {activeTrip.dates} • {activeTrip.travellersLabel}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-7 space-y-5 bg-gradient-to-br from-white to-wp-cream/65">
            <div>
              <label className="font-story text-xl font-bold text-wp-blue">
                Trip Cover Reflection
              </label>
              <textarea
                rows={2}
                value={activeMemories.coverNote}
                onChange={(e) => updateMemories({ coverNote: e.target.value })}
                className="mt-1.5 w-full rounded-2xl border border-wp-border bg-white/80 p-3.5 text-sm text-wp-navy outline-none focus:border-wp-blue"
              />
            </div>

            {/* Destination Passport Stamps */}
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-wp-navy-muted mb-2.5">
                Collected Destination Stamps
              </p>
              <div className="flex flex-wrap gap-3">
                {(activeMemories.stamps || []).map((st, idx) => (
                  <div
                    key={st.id}
                    style={{ borderColor: st.color, color: st.color }}
                    className={`rounded-2xl border-2 border-dashed bg-white px-3.5 py-2 text-center shadow-sm ${
                      idx % 2 === 0 ? '-rotate-2' : 'rotate-2'
                    }`}
                  >
                    <p className="text-[11px] font-black tracking-widest">{st.label}</p>
                    <p className="font-story text-sm font-bold text-wp-navy leading-none mt-0.5">
                      {st.sub}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Photo Scrapbook + Upload */}
      <section className="card-journal p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-heading text-xl text-wp-navy">Scrapbook Photo Wall</h2>
            <p className="text-xs text-wp-navy-muted">
              Upload real photos from your device — saved locally in your travel journal.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={photoCaption}
              onChange={(e) => setPhotoCaption(e.target.value)}
              placeholder="Optional photo caption..."
              className="rounded-xl border border-wp-border bg-wp-cream/40 px-3 py-2 text-xs outline-none focus:border-wp-blue focus:bg-white"
            />
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-wp-coral px-4 py-2 text-xs font-extrabold text-white shadow-sm hover:bg-wp-coral-dark transition">
              <Camera className="h-4 w-4" />
              Add Photo
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
            </label>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {(activeMemories.photos || []).map((photo, idx) => (
            <div
              key={photo.id}
              className={`group relative rounded-2xl border border-wp-border bg-white p-3 pb-4 shadow-card transition hover:shadow-card-hover ${
                idx % 2 === 0 ? 'hover:-rotate-1' : 'hover:rotate-1'
              }`}
            >
              <div className="relative h-44 overflow-hidden rounded-xl bg-wp-cream">
                <img
                  src={photo.url}
                  alt={photo.caption}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => removePhoto(photo.id)}
                  className="absolute top-2 right-2 rounded-full bg-wp-navy/75 p-1.5 text-white opacity-0 group-hover:opacity-100 transition"
                  title="Remove photo"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="mt-3 font-story text-lg font-bold leading-snug text-wp-navy">
                {photo.caption}
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-wp-navy-muted">
                {photo.date}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Highlights + Journal Notes */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Favourite Experiences / Highlights */}
        <div className="lg:col-span-5 card-journal p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-wp-coral" />
            <h2 className="font-heading text-xl text-wp-navy">Favourite Experiences</h2>
          </div>

          <ul className="space-y-2.5">
            {(activeMemories.highlights || []).map((h, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 rounded-2xl border border-wp-border bg-wp-cream/45 p-3 text-xs font-medium text-wp-navy"
              >
                <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-wp-coral" />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <form onSubmit={handleAddHighlight} className="flex gap-2 pt-1">
            <input
              type="text"
              value={newHighlight}
              onChange={(e) => setNewHighlight(e.target.value)}
              placeholder="Add a favourite memory..."
              className="flex-1 rounded-xl border border-wp-border bg-wp-cream/40 px-3 py-2 text-xs outline-none focus:border-wp-blue focus:bg-white"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-xl bg-wp-blue px-3.5 py-2 text-xs font-bold text-white"
            >
              <Plus className="h-3.5 w-3.5" />
              Save
            </button>
          </form>
        </div>

        {/* Field Journal Entries */}
        <div className="lg:col-span-7 card-journal p-6 space-y-4">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-wp-blue" />
            <h2 className="font-heading text-xl text-wp-navy">Field Journal Notes</h2>
          </div>

          <form onSubmit={handleAddEntry} className="rounded-2xl border border-wp-border bg-wp-cream/40 p-4 space-y-3">
            <div className="grid gap-2.5 sm:grid-cols-3">
              <select
                value={newEntry.day}
                onChange={(e) => setNewEntry({ ...newEntry, day: e.target.value })}
                className="rounded-xl border border-wp-border bg-white px-3 py-2 text-xs font-bold text-wp-navy outline-none"
              >
                {Array.from({ length: activeTrip.days }, (_, i) => `Day ${i + 1}`).map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
              <input
                type="text"
                value={newEntry.title}
                onChange={(e) => setNewEntry({ ...newEntry, title: e.target.value })}
                placeholder="Entry headline..."
                className="sm:col-span-2 rounded-xl border border-wp-border bg-white px-3 py-2 text-xs outline-none focus:border-wp-blue"
              />
            </div>
            <textarea
              rows={2}
              value={newEntry.text}
              onChange={(e) => setNewEntry({ ...newEntry, text: e.target.value })}
              placeholder="Write a quick moment, flavor, or unexpected detour..."
              className="w-full rounded-xl border border-wp-border bg-white px-3 py-2 text-xs outline-none focus:border-wp-blue"
            />
            <div className="flex justify-end">
              <button
                type="submit"
                className="rounded-xl bg-wp-navy px-4 py-2 text-xs font-bold text-white hover:bg-wp-blue transition"
              >
                Save Journal Entry
              </button>
            </div>
          </form>

          <div className="space-y-3">
            {(activeMemories.journalEntries || []).map((je) => (
              <div
                key={je.id}
                className="rounded-2xl border border-wp-border bg-white p-4 space-y-1"
              >
                <span className="font-story text-lg font-bold text-wp-coral">{je.day}</span>
                <h3 className="font-heading text-base text-wp-navy">{je.title}</h3>
                <p className="text-xs leading-relaxed text-wp-navy-muted">{je.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Shareable Trip Summary Modal */}
      {shareOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-wp-navy/50 p-4 backdrop-blur-sm"
          onClick={() => setShareOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl border border-wp-border bg-white p-6 shadow-journal space-y-4"
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="font-story text-xl font-bold text-wp-coral">
                  WAYPOINT Postcard
                </span>
                <h3 className="font-heading text-xl text-wp-navy">Shareable Trip Summary</h3>
              </div>
              <button
                type="button"
                onClick={() => setShareOpen(false)}
                className="rounded-xl p-1.5 text-wp-navy-muted hover:bg-wp-cream"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <pre className="max-h-64 overflow-y-auto whitespace-pre-wrap rounded-2xl border border-wp-border bg-wp-cream/55 p-4 font-sans text-xs leading-relaxed text-wp-navy">
              {shareableSummaryText}
            </pre>

            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShareOpen(false)}
                className="rounded-xl px-4 py-2 text-xs font-bold text-wp-navy-muted hover:bg-wp-cream"
              >
                Close
              </button>
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center gap-2 rounded-xl bg-wp-blue px-5 py-2.5 text-xs font-extrabold text-white hover:bg-wp-blue-dark transition"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Copied!' : 'Copy Summary'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
