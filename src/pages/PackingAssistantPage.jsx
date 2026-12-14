import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Backpack,
  Plus,
  Check,
  Trash2,
  RefreshCw,
  CloudRain,
  Sun,
} from 'lucide-react';
import { useWaypoint } from '../context/WaypointContext';
import { PACKING_CATEGORIES } from '../data/companionData';
import ConfirmDialog from '../components/ConfirmDialog';

export default function PackingAssistantPage() {
  const {
    activeTrip,
    dnaProfile,
    activePackingItems,
    togglePackingItem,
    addPackingItem,
    deletePackingItem,
    regeneratePackingList,
  } = useWaypoint();

  const [itemName, setItemName] = useState('');
  const [itemCategory, setItemCategory] = useState(PACKING_CATEGORIES[0]);
  const [formError, setFormError] = useState('');
  const [weatherMode, setWeatherMode] = useState(
    activeTrip?.activePlanBId === 'rainy-day' ? 'rainy-day' : 'clear'
  );
  const [pendingRegenerate, setPendingRegenerate] = useState(false);

  if (!activeTrip) return null;

  const packedCount = activePackingItems.filter((p) => p.packed).length;
  const totalCount = activePackingItems.length;
  const progressPct = totalCount > 0 ? Math.round((packedCount / totalCount) * 100) : 0;

  const handleAdd = (e) => {
    e.preventDefault();
    if (!itemName.trim()) {
      setFormError('Enter an item name before adding.');
      return;
    }
    setFormError('');
    addPackingItem(itemName, itemCategory);
    setItemName('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-wp-blue">
            Smart Packing Assistant
          </span>
          <h1 className="mt-1 font-heading text-2xl sm:text-3xl text-wp-navy">
            Pack Smart. Travel Light.
          </h1>
          <p className="mt-1 text-sm text-wp-navy-muted">
            Tailored for <strong>{activeTrip.destination}</strong> ({activeTrip.days} Days •{' '}
            {dnaProfile.answers.companions} • {activeTrip.activities.length} planned activities).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-wp-border bg-white p-1">
            <button
              type="button"
              onClick={() => setWeatherMode('clear')}
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                weatherMode === 'clear' ? 'bg-wp-yellow text-wp-navy' : 'text-wp-navy-muted'
              }`}
            >
              <Sun className="h-3.5 w-3.5" /> Crisp Sun
            </button>
            <button
              type="button"
              onClick={() => setWeatherMode('rainy-day')}
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                weatherMode === 'rainy-day' ? 'bg-wp-blue text-white' : 'text-wp-navy-muted'
              }`}
            >
              <CloudRain className="h-3.5 w-3.5" /> Rainy Shift
            </button>
          </div>

          <button
            type="button"
            onClick={() => setPendingRegenerate(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-wp-border bg-white px-4 py-2.5 text-xs font-bold text-wp-navy hover:bg-wp-cream transition"
          >
            <RefreshCw className="h-3.5 w-3.5 text-wp-blue" />
            Sync List to Trip
          </button>
        </div>
      </div>

      {/* Progress Banner */}
      <div className="card-journal p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-wp-coral-soft text-wp-coral">
              <Backpack className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-heading text-lg text-wp-navy">
                {packedCount} of {totalCount} Items Packed
              </h2>
              <p className="text-xs text-wp-navy-muted">
                Saved automatically in localStorage &amp; synced to Travel Readiness Score.
              </p>
            </div>
          </div>
          <span className="rounded-full bg-wp-blue-soft px-3.5 py-1 text-sm font-extrabold text-wp-blue">
            {progressPct}%
          </span>
        </div>

        <div className="h-3 w-full overflow-hidden rounded-full bg-wp-cream border border-wp-border">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-wp-blue to-wp-green-dark"
            initial={{ width: 0 }}
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.35 }}
          />
        </div>
      </div>

      {/* Add Custom Item */}
      <form onSubmit={handleAdd} className="card-journal p-4 flex flex-col sm:flex-row gap-2.5">
        <input
          type="text"
          value={itemName}
          onChange={(e) => setItemName(e.target.value)}
          placeholder="Add custom packing item (e.g. Action camera mount)..."
          className="flex-1 rounded-xl border border-wp-border bg-wp-cream/40 px-3.5 py-2 text-xs text-wp-navy outline-none focus:border-wp-blue focus:bg-white"
        />
        <select
          value={itemCategory}
          onChange={(e) => setItemCategory(e.target.value)}
          className="rounded-xl border border-wp-border bg-wp-cream/40 px-3 py-2 text-xs font-bold text-wp-navy outline-none"
        >
          {PACKING_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-wp-coral px-4 py-2 text-xs font-extrabold text-white hover:bg-wp-coral-dark transition"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Item
        </button>
      </form>
      {formError && <p className="text-xs font-semibold text-wp-coral-dark">{formError}</p>}

      {/* 7 Categories Grid */}
      <div className="grid gap-5 md:grid-cols-2">
        {PACKING_CATEGORIES.map((category) => {
          const catItems = activePackingItems.filter((i) => i.category === category);
          const catDone = catItems.filter((i) => i.packed).length;

          return (
            <div key={category} className="card-journal p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-wp-border pb-2.5">
                <h3 className="font-heading text-base text-wp-navy">{category}</h3>
                <span className="rounded-full bg-wp-cream px-2.5 py-0.5 text-[11px] font-bold text-wp-navy-muted">
                  {catDone}/{catItems.length}
                </span>
              </div>

              {catItems.length === 0 ? (
                <p className="py-3 text-xs text-wp-navy-muted">
                  No items in {category} yet. Add one above!
                </p>
              ) : (
                <div className="space-y-2">
                  {catItems.map((item) => (
                    <div
                      key={item.id}
                      className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 transition ${
                        item.packed
                          ? 'border-wp-green bg-wp-green-soft/50'
                          : 'border-wp-border bg-white'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => togglePackingItem(item.id)}
                        className="flex flex-1 items-center gap-2.5 text-left"
                      >
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                            item.packed
                              ? 'border-wp-green-dark bg-wp-green-dark text-white'
                              : 'border-wp-border bg-white'
                          }`}
                        >
                          {item.packed && <Check className="h-3.5 w-3.5" />}
                        </span>
                        <span
                          className={`text-xs font-medium ${
                            item.packed ? 'text-wp-navy-muted line-through' : 'text-wp-navy'
                          }`}
                        >
                          {item.name}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => deletePackingItem(item.id)}
                        className="rounded-lg p-1 text-wp-navy-muted hover:bg-wp-coral-soft hover:text-wp-coral-dark transition"
                        title="Delete item"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <ConfirmDialog
        open={pendingRegenerate}
        title="Regenerate Smart Packing List?"
        message="This resets the packing list using your current trip destination, duration, weather mode, and planned activities."
        confirmLabel="Regenerate List"
        tone="info"
        onCancel={() => setPendingRegenerate(false)}
        onConfirm={() => {
          regeneratePackingList(weatherMode);
          setPendingRegenerate(false);
        }}
      />
    </div>
  );
}
