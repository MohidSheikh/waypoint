import React, { useState } from 'react';
import {
  Stamp,
  Phone,
  FileText,
  CalendarDays,
  CheckCircle2,
  Printer,
  Plus,
  Compass,
  WifiOff,
} from 'lucide-react';
import { useWaypoint } from '../context/WaypointContext';
import { parseTimeToMinutes } from '../utils/chaosEngine';

export default function AdventurePassportPage() {
  const {
    state,
    activeTrip,
    dnaProfile,
    activePackingItems,
    activePassport,
    updatePassport,
    toggleAdventureStarted,
    showToast,
  } = useWaypoint();

  const [newContact, setNewContact] = useState({ label: '', value: '' });

  if (!activeTrip) return null;

  const isStarted = Boolean(state.adventureStartedByTrip?.[activeTrip.id]);
  const packedCount = activePackingItems.filter((p) => p.packed).length;
  const days = Array.from({ length: activeTrip.days }, (_, i) => i + 1);

  const handleAddContact = (e) => {
    e.preventDefault();
    if (!newContact.label.trim() || !newContact.value.trim()) return;
    updatePassport({
      contacts: [
        ...(activePassport.contacts || []),
        { label: newContact.label.trim(), value: newContact.value.trim() },
      ],
    });
    setNewContact({ label: '', value: '' });
    showToast('Saved offline contact to Adventure Passport', 'success');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-wp-blue">
            <WifiOff className="h-3.5 w-3.5 text-wp-coral" />
            Cached in LocalStorage • Offline Friendly
          </span>
          <h1 className="mt-1 font-heading text-2xl sm:text-3xl text-wp-navy">
            Offline Adventure Passport
          </h1>
          <p className="mt-1 text-sm text-wp-navy-muted">
            Your illustrated field booklet with saved itinerary, checklist, contacts, and travel notes.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={toggleAdventureStarted}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold transition ${
              isStarted
                ? 'bg-wp-green text-wp-navy'
                : 'bg-wp-coral text-white hover:bg-wp-coral-dark'
            }`}
          >
            <Compass className="h-4 w-4" />
            {isStarted ? 'Adventure Active!' : 'Mark Adventure Started'}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl border border-wp-border bg-white px-4 py-2.5 text-xs font-bold text-wp-navy hover:bg-wp-cream transition"
          >
            <Printer className="h-4 w-4 text-wp-blue" />
            Print / Save PDF
          </button>
        </div>
      </div>

      {/* Illustrated Passport Booklet */}
      <div className="overflow-hidden rounded-3xl border-2 border-wp-navy/20 bg-white shadow-journal">
        {/* Passport Cover Header */}
        <div className="bg-wp-navy p-6 sm:p-8 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b-4 border-wp-yellow">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-wp-yellow">
              <Stamp className="h-4 w-4" />
              WAYPOINT PASSPORT • {activeTrip.id.toUpperCase().slice(0, 12)}
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl">{activeTrip.title}</h2>
            <p className="text-xs sm:text-sm text-white/80">
              {activeTrip.destination} • {activeTrip.dates} • {activeTrip.travellersLabel}
            </p>
          </div>

          <div className="rounded-2xl border-2 border-dashed border-wp-yellow/70 px-4 py-2.5 text-center -rotate-2">
            <p className="text-[10px] font-black tracking-widest text-wp-yellow uppercase">
              TRAVELLER ARCHETYPE
            </p>
            <p className="font-story text-xl font-bold text-white">{dnaProfile.archetype}</p>
          </div>
        </div>

        {/* Two-Page Spread */}
        <div className="grid lg:grid-cols-12 bg-journal-dots">
          {/* Left Page: Saved Itinerary & Destination Info */}
          <div className="lg:col-span-7 p-6 space-y-5 border-b lg:border-b-0 lg:border-r border-wp-border">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 font-heading text-lg text-wp-navy">
                <CalendarDays className="h-5 w-5 text-wp-blue" />
                Saved Offline Itinerary ({activeTrip.activities.length} Stops)
              </h3>
              <span className="text-xs font-bold text-wp-navy-muted">{activeTrip.days} Days</span>
            </div>

            <div className="space-y-3">
              {days.map((d) => {
                const acts = activeTrip.activities
                  .filter((a) => Number(a.day) === d)
                  .sort((a, b) => parseTimeToMinutes(a.startTime) - parseTimeToMinutes(b.startTime));
                return (
                  <div
                    key={d}
                    className="rounded-2xl border border-wp-border bg-white/95 p-3.5 space-y-2"
                  >
                    <p className="text-xs font-extrabold uppercase tracking-wider text-wp-blue">
                      Day {d}
                    </p>
                    {acts.length === 0 ? (
                      <p className="text-xs text-wp-navy-muted">Free / Rest Day</p>
                    ) : (
                      <ul className="space-y-1.5">
                        {acts.map((a) => (
                          <li
                            key={a.id}
                            className="flex items-center justify-between text-xs text-wp-navy"
                          >
                            <span>
                              <strong className="text-wp-coral">{a.startTime}</strong> — {a.title}{' '}
                              <span className="text-wp-navy-muted">({a.zone})</span>
                            </span>
                            <span className="font-semibold text-wp-navy-muted">
                              {a.durationMins}m
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Page: Contacts, Checklist Snapshot, Travel Notes */}
          <div className="lg:col-span-5 p-6 space-y-5">
            {/* Packing & Checklist Snapshot */}
            <div className="rounded-2xl border border-wp-border bg-white/95 p-4 space-y-2">
              <h3 className="flex items-center gap-2 font-heading text-base text-wp-navy">
                <CheckCircle2 className="h-4 w-4 text-wp-green-dark" />
                Checklist Snapshot
              </h3>
              <p className="text-xs text-wp-navy-muted">
                Packing List: <strong className="text-wp-navy">{packedCount}/{activePackingItems.length}</strong> packed • Trip Checklist:{' '}
                <strong className="text-wp-navy">
                  {(activeTrip.checklist || []).filter((c) => c.done).length}/
                  {(activeTrip.checklist || []).length}
                </strong>{' '}
                done
              </p>
            </div>

            {/* Important Contacts */}
            <div className="rounded-2xl border border-wp-border bg-white/95 p-4 space-y-3">
              <h3 className="flex items-center gap-2 font-heading text-base text-wp-navy">
                <Phone className="h-4 w-4 text-wp-coral" />
                Important Contacts
              </h3>
              <div className="space-y-2">
                {(activePassport.contacts || []).map((c, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col rounded-xl bg-wp-cream/60 px-3 py-2 text-xs"
                  >
                    <span className="font-bold text-wp-navy">{c.label}</span>
                    <span className="text-wp-navy-muted">{c.value}</span>
                  </div>
                ))}
              </div>
              <form onSubmit={handleAddContact} className="grid grid-cols-5 gap-1.5 pt-1">
                <input
                  type="text"
                  value={newContact.label}
                  onChange={(e) => setNewContact({ ...newContact, label: e.target.value })}
                  placeholder="Label"
                  className="col-span-2 rounded-lg border border-wp-border bg-white px-2.5 py-1.5 text-xs outline-none"
                />
                <input
                  type="text"
                  value={newContact.value}
                  onChange={(e) => setNewContact({ ...newContact, value: e.target.value })}
                  placeholder="Phone / Address"
                  className="col-span-2 rounded-lg border border-wp-border bg-white px-2.5 py-1.5 text-xs outline-none"
                />
                <button
                  type="submit"
                  className="flex items-center justify-center rounded-lg bg-wp-blue text-white"
                  title="Add contact"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </form>
            </div>

            {/* Saved Travel Notes */}
            <div className="rounded-2xl border border-wp-border bg-white/95 p-4 space-y-2">
              <h3 className="flex items-center gap-2 font-heading text-base text-wp-navy">
                <FileText className="h-4 w-4 text-wp-blue" />
                Offline Travel Notes
              </h3>
              <textarea
                rows={4}
                value={activePassport.notes}
                onChange={(e) => updatePassport({ notes: e.target.value })}
                placeholder="Write gate codes, pickup instructions, or permit reminders..."
                className="w-full rounded-xl border border-wp-border bg-wp-cream/40 p-3 text-xs text-wp-navy outline-none focus:border-wp-blue focus:bg-white"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
