import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, UserCheck, Compass } from 'lucide-react';
import { useWaypoint } from '../context/WaypointContext';

export default function AuthModal({ open, onClose }) {
  const { state, updateUser, showToast } = useWaypoint();
  const [name, setName] = useState(state.user.name);
  const [email, setEmail] = useState(state.user.email);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateUser({
      name: name.trim() || 'Explorer',
      email: email.trim() || 'explorer@waypoint.demo',
      isLoggedIn: true,
    });
    showToast(`Signed in locally as ${name.trim() || 'Explorer'}`, 'success');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-wp-navy/45 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl border border-wp-border bg-white p-6 shadow-journal"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-wp-blue-soft text-wp-blue">
                  <Compass className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-heading text-xl text-wp-navy">Traveller Profile</h3>
                  <p className="text-xs text-wp-navy-muted">
                    Local demo workspace — saved in your browser
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl p-1.5 text-wp-navy-muted hover:bg-wp-cream hover:text-wp-navy"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-wp-navy">
                  Traveller Display Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-wp-border bg-wp-cream/40 px-3.5 py-2.5 text-sm text-wp-navy outline-none focus:border-wp-blue focus:bg-white"
                  placeholder="e.g. Aarav & Meera"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-wp-navy">
                  Journal Handle / Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-wp-border bg-wp-cream/40 px-3.5 py-2.5 text-sm text-wp-navy outline-none focus:border-wp-blue focus:bg-white"
                  placeholder="explorers@waypoint.demo"
                />
              </div>

              <div className="rounded-2xl bg-wp-cream p-3 text-xs text-wp-navy-muted">
                All itineraries, Adventure DNA results, group votes, and Memory Lane photos persist automatically in <span className="font-semibold text-wp-navy">localStorage</span>.
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl px-4 py-2.5 text-sm font-semibold text-wp-navy-muted hover:bg-wp-cream"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-wp-blue px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-wp-blue-dark transition"
                >
                  <UserCheck className="h-4 w-4" />
                  Save & Continue
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
