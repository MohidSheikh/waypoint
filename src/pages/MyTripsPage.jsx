import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus,
  MapPin,
  Calendar,
  Users,
  Wallet,
  Trash2,
  CheckCircle2,
  Pencil,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { useWaypoint } from '../context/WaypointContext';
import { EXPLORE_STARTER_TRIPS } from '../data/waypointData';
import { analyzeItineraryChaos, calculateEstimatedCost } from '../utils/chaosEngine';
import ConfirmDialog from '../components/ConfirmDialog';

export default function MyTripsPage() {
  const {
    state,
    activeTrip,
    setActiveTripId,
    createTrip,
    updateActiveTrip,
    loadStarterTrip,
    deleteTrip,
    showToast,
  } = useWaypoint();

  const navigate = useNavigate();
  const [showCreate, setShowCreate] = useState(false);
  const [editingActive, setEditingActive] = useState(false);
  const [pendingDeleteTrip, setPendingDeleteTrip] = useState(null);

  const [newForm, setNewForm] = useState({
    title: '',
    destination: '',
    dates: '20–24 April 2027',
    travellersCount: 2,
    days: 4,
    budgetLimit: 26000,
  });

  const [editForm, setEditForm] = useState({
    title: activeTrip?.title || '',
    destination: activeTrip?.destination || '',
    dates: activeTrip?.dates || '',
    budgetLimit: activeTrip?.budgetLimit || 30000,
    travellersCount: activeTrip?.travellersCount || 2,
  });

  const handleCreate = (e) => {
    e.preventDefault();
    if (!newForm.title.trim() || !newForm.destination.trim()) return;
    createTrip(newForm);
    setShowCreate(false);
    setNewForm({
      title: '',
      destination: '',
      dates: '20–24 April 2027',
      travellersCount: 2,
      days: 4,
      budgetLimit: 26000,
    });
    navigate('/app/dashboard');
  };

  const openEditModal = () => {
    setEditForm({
      title: activeTrip.title,
      destination: activeTrip.destination,
      dates: activeTrip.dates,
      budgetLimit: activeTrip.budgetLimit,
      travellersCount: activeTrip.travellersCount,
    });
    setEditingActive(true);
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    updateActiveTrip({
      title: editForm.title.trim() || activeTrip.title,
      destination: editForm.destination.trim() || activeTrip.destination,
      dates: editForm.dates.trim() || activeTrip.dates,
      budgetLimit: Number(editForm.budgetLimit) || activeTrip.budgetLimit,
      travellersCount: Number(editForm.travellersCount) || activeTrip.travellersCount,
      travellersLabel:
        Number(editForm.travellersCount) === 1
          ? '1 Adult'
          : `${Number(editForm.travellersCount) || 2} Adults`,
    });
    setEditingActive(false);
    showToast('Updated trip details', 'success');
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl text-wp-navy">My Trips</h1>
          <p className="text-sm text-wp-navy-muted">
            Switch between adventures, edit trip parameters, or start a fresh itinerary.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={openEditModal}
            className="inline-flex items-center gap-2 rounded-xl border border-wp-border bg-white px-4 py-2.5 text-sm font-bold text-wp-navy hover:bg-wp-cream transition"
          >
            <Pencil className="h-4 w-4 text-wp-blue" />
            Edit Active Trip
          </button>
          <button
            type="button"
            onClick={() => setShowCreate((v) => !v)}
            className="inline-flex items-center gap-2 rounded-xl bg-wp-coral px-5 py-2.5 text-sm font-extrabold text-white shadow-sm hover:bg-wp-coral-dark transition"
          >
            <Plus className="h-4 w-4" />
            New Adventure
          </button>
        </div>
      </div>

      {/* Create Trip Form */}
      {showCreate && (
        <form
          onSubmit={handleCreate}
          className="rounded-3xl border border-wp-blue/30 bg-white p-6 shadow-card space-y-4"
        >
          <h2 className="font-heading text-lg text-wp-navy">Create a New Trip</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-wp-navy">Trip Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Spiti Summer Loop"
                value={newForm.title}
                onChange={(e) => setNewForm({ ...newForm, title: e.target.value })}
                className="w-full rounded-xl border border-wp-border bg-wp-cream/40 px-3.5 py-2.5 text-sm outline-none focus:border-wp-blue focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-wp-navy">Destination</label>
              <input
                type="text"
                required
                placeholder="e.g. Spiti Valley, HP"
                value={newForm.destination}
                onChange={(e) => setNewForm({ ...newForm, destination: e.target.value })}
                className="w-full rounded-xl border border-wp-border bg-wp-cream/40 px-3.5 py-2.5 text-sm outline-none focus:border-wp-blue focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-wp-navy">Travel Dates</label>
              <input
                type="text"
                value={newForm.dates}
                onChange={(e) => setNewForm({ ...newForm, dates: e.target.value })}
                className="w-full rounded-xl border border-wp-border bg-wp-cream/40 px-3.5 py-2.5 text-sm outline-none focus:border-wp-blue focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-wp-navy">Days</label>
              <input
                type="number"
                min="2"
                max="10"
                value={newForm.days}
                onChange={(e) => setNewForm({ ...newForm, days: Number(e.target.value) })}
                className="w-full rounded-xl border border-wp-border bg-wp-cream/40 px-3.5 py-2.5 text-sm outline-none focus:border-wp-blue focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-wp-navy">Travellers</label>
              <input
                type="number"
                min="1"
                max="12"
                value={newForm.travellersCount}
                onChange={(e) => setNewForm({ ...newForm, travellersCount: Number(e.target.value) })}
                className="w-full rounded-xl border border-wp-border bg-wp-cream/40 px-3.5 py-2.5 text-sm outline-none focus:border-wp-blue focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-wp-navy">Budget Limit (Rs.)</label>
              <input
                type="number"
                min="5000"
                step="500"
                value={newForm.budgetLimit}
                onChange={(e) => setNewForm({ ...newForm, budgetLimit: Number(e.target.value) })}
                className="w-full rounded-xl border border-wp-border bg-wp-cream/40 px-3.5 py-2.5 text-sm outline-none focus:border-wp-blue focus:bg-white"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setShowCreate(false)}
              className="rounded-xl px-4 py-2 text-sm font-semibold text-wp-navy-muted hover:bg-wp-cream"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-wp-blue px-5 py-2 text-sm font-bold text-white hover:bg-wp-blue-dark transition"
            >
              Create &amp; Open
            </button>
          </div>
        </form>
      )}

      {/* Edit Active Trip Form */}
      {editingActive && (
        <form
          onSubmit={handleSaveEdit}
          className="rounded-3xl border border-wp-coral/40 bg-white p-6 shadow-card space-y-4"
        >
          <h2 className="font-heading text-lg text-wp-navy">Edit Active Trip: {activeTrip.title}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-wp-navy">Trip Name</label>
              <input
                type="text"
                value={editForm.title}
                onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                className="w-full rounded-xl border border-wp-border bg-wp-cream/40 px-3 py-2 text-sm outline-none focus:border-wp-blue"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-wp-navy">Destination</label>
              <input
                type="text"
                value={editForm.destination}
                onChange={(e) => setEditForm({ ...editForm, destination: e.target.value })}
                className="w-full rounded-xl border border-wp-border bg-wp-cream/40 px-3 py-2 text-sm outline-none focus:border-wp-blue"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-wp-navy">Dates</label>
              <input
                type="text"
                value={editForm.dates}
                onChange={(e) => setEditForm({ ...editForm, dates: e.target.value })}
                className="w-full rounded-xl border border-wp-border bg-wp-cream/40 px-3 py-2 text-sm outline-none focus:border-wp-blue"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-wp-navy">Budget Limit (Rs.)</label>
              <input
                type="number"
                value={editForm.budgetLimit}
                onChange={(e) => setEditForm({ ...editForm, budgetLimit: Number(e.target.value) })}
                className="w-full rounded-xl border border-wp-border bg-wp-cream/40 px-3 py-2 text-sm outline-none focus:border-wp-blue"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setEditingActive(false)}
              className="rounded-xl px-4 py-2 text-sm font-semibold text-wp-navy-muted hover:bg-wp-cream"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-wp-coral px-5 py-2 text-sm font-bold text-white hover:bg-wp-coral-dark"
            >
              Save Changes
            </button>
          </div>
        </form>
      )}

      {/* User Trips Grid */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {state.trips.map((trip) => {
          const isActive = trip.id === activeTrip?.id;
          const report = analyzeItineraryChaos(trip);
          const estCost = calculateEstimatedCost(trip);

          return (
            <div
              key={trip.id}
              className={`overflow-hidden rounded-3xl border bg-white shadow-card flex flex-col justify-between transition ${
                isActive ? 'border-wp-blue ring-2 ring-wp-blue/20' : 'border-wp-border'
              }`}
            >
              <div>
                <div className="relative h-40">
                  <img
                    src={trip.heroImage}
                    alt={trip.destination}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-wp-navy/75 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    {isActive && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-wp-green px-2.5 py-1 text-[11px] font-extrabold text-wp-navy shadow-sm">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Active
                      </span>
                    )}
                  </div>
                  <div className="absolute top-3 right-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-extrabold text-wp-navy">
                    Health {report.score}/100
                  </div>
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <p className="inline-flex items-center gap-1 text-[11px] opacity-90">
                      <MapPin className="h-3 w-3 text-wp-yellow" />
                      {trip.destination}
                    </p>
                    <h3 className="font-heading text-xl leading-tight">{trip.title}</h3>
                  </div>
                </div>

                <div className="p-5 grid grid-cols-2 gap-3 text-xs">
                  <div className="flex items-center gap-2 text-wp-navy-muted">
                    <Calendar className="h-4 w-4 text-wp-blue shrink-0" />
                    <span className="truncate">{trip.dates}</span>
                  </div>
                  <div className="flex items-center gap-2 text-wp-navy-muted">
                    <Users className="h-4 w-4 text-wp-coral shrink-0" />
                    <span>{trip.travellersLabel}</span>
                  </div>
                  <div className="flex items-center gap-2 text-wp-navy-muted">
                    <Wallet className="h-4 w-4 text-wp-green-dark shrink-0" />
                    <span>Rs. {estCost.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-wp-navy font-semibold">
                    <span>{trip.days} Days • {trip.activities.length} Stops</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-wp-border px-5 py-3.5 bg-wp-cream/35">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTripId(trip.id);
                    navigate('/app/dashboard');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-wp-blue hover:text-wp-coral transition"
                >
                  {isActive ? 'Open Dashboard' : 'Select & Open'}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                {state.trips.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setPendingDeleteTrip(trip)}
                    className="rounded-lg p-1.5 text-wp-navy-muted hover:bg-wp-coral-soft hover:text-wp-coral-dark transition"
                    title="Delete trip"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Curated Starter Templates */}
      <div className="pt-4 border-t border-wp-border space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-wp-coral" />
          <h2 className="font-heading text-xl text-wp-navy">Curated Starter Journeys</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {EXPLORE_STARTER_TRIPS.map((starter) => (
            <div
              key={starter.id}
              className="flex flex-col sm:flex-row items-stretch overflow-hidden rounded-3xl border border-wp-border bg-white shadow-card"
            >
              <img
                src={starter.heroImage}
                alt={starter.destination}
                className="h-36 sm:h-auto sm:w-44 object-cover"
              />
              <div className="flex-1 p-5 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-wp-blue">
                    {starter.destination}
                  </span>
                  <h3 className="font-heading text-lg text-wp-navy">{starter.title}</h3>
                  <p className="mt-1 text-xs text-wp-navy-muted">{starter.tagline}</p>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs font-semibold text-wp-navy-muted">
                    {starter.days} Days • Rs. {starter.budgetLimit.toLocaleString('en-IN')}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      loadStarterTrip(starter);
                      navigate('/app/dashboard');
                    }}
                    className="rounded-xl bg-wp-blue-soft px-3.5 py-2 text-xs font-bold text-wp-blue hover:bg-wp-blue hover:text-white transition"
                  >
                    Load Trip
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <ConfirmDialog
        open={Boolean(pendingDeleteTrip)}
        title="Delete Trip?"
        message={`Permanently remove "${pendingDeleteTrip?.title}" and its itinerary from your workspace?`}
        confirmLabel="Delete Trip"
        onCancel={() => setPendingDeleteTrip(null)}
        onConfirm={() => {
          if (pendingDeleteTrip) deleteTrip(pendingDeleteTrip.id);
          setPendingDeleteTrip(null);
        }}
      />
    </div>
  );
}
