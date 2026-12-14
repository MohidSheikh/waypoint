import React, { useState, useEffect } from 'react';
import { NavLink, Link, Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Map,
  CalendarDays,
  SlidersHorizontal,
  ShieldAlert,
  GitBranch,
  Users,
  BookHeart,
  Dna,
  Compass,
  HeartHandshake,
  Receipt,
  Backpack,
  ShieldCheck,
  Globe2,
  Shuffle,
  Stamp,
  Flag,
  Menu,
  X,
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  RotateCcw,
  CheckCircle2,
  Info,
} from 'lucide-react';
import { useWaypoint } from '../context/WaypointContext';
import { WaypointLogo } from './Illustrations';
import AuthModal from './AuthModal';
import ConfirmDialog from './ConfirmDialog';

const NAV_GROUPS = [
  {
    id: 'adventures',
    title: 'My Adventures',
    items: [
      { to: '/app/dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { to: '/app/trips', label: 'My Trips', icon: Map },
      { to: '/app/itinerary', label: 'Itinerary', icon: CalendarDays },
    ],
  },
  {
    id: 'planning',
    title: 'Smart Planning',
    items: [
      { to: '/dna', label: 'Adventure DNA', icon: Dna },
      { to: '/app/discover', label: 'Destination Match', icon: Compass },
      { to: '/app/chaos', label: 'Chaos Detector', icon: ShieldAlert },
      { to: '/app/simulator', label: 'What If Simulator', icon: SlidersHorizontal },
      { to: '/app/plan-b', label: 'Plan B Generator', icon: GitBranch },
    ],
  },
  {
    id: 'group',
    title: 'Group Travel',
    items: [
      { to: '/app/group', label: 'Group Decision Arena', icon: Users },
      { to: '/app/compatibility', label: 'Travel Compatibility', icon: HeartHandshake },
      { to: '/app/expenses', label: 'Expense Splitter', icon: Receipt },
    ],
  },
  {
    id: 'essentials',
    title: 'Travel Essentials',
    items: [
      { to: '/app/packing', label: 'Packing Assistant', icon: Backpack },
      { to: '/app/readiness', label: 'Travel Readiness', icon: ShieldCheck },
      { to: '/app/culture', label: 'Culture Guide', icon: Globe2 },
      { to: '/app/surprise', label: 'Surprise Me!', icon: Shuffle },
    ],
  },
  {
    id: 'memories',
    title: 'Memories',
    items: [
      { to: '/app/memories', label: 'Memory Lane', icon: BookHeart },
      { to: '/app/passport', label: 'Adventure Passport', icon: Stamp },
      { to: '/app/timeline', label: 'Trip Timeline', icon: Flag },
    ],
  },
];

const ALL_ITEMS = NAV_GROUPS.flatMap((g) => g.items);

export default function AppShell() {
  const {
    state,
    activeTrip,
    setActiveTripId,
    chaosReport,
    toast,
    resetDemoData,
  } = useWaypoint();

  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);

  // Progressive disclosure: expand the active group + My Adventures cleanly
  const activeGroupId =
    NAV_GROUPS.find((g) => g.items.some((item) => item.to === location.pathname))?.id ||
    'adventures';

  const [openGroups, setOpenGroups] = useState({
    adventures: true,
    planning: activeGroupId === 'planning',
    group: activeGroupId === 'group',
    essentials: activeGroupId === 'essentials',
    memories: activeGroupId === 'memories',
  });

  useEffect(() => {
    setOpenGroups((prev) => ({ ...prev, [activeGroupId]: true }));
  }, [activeGroupId]);

  const toggleGroup = (id) => {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const SidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white border-r border-wp-border px-4 py-5 overflow-y-auto">
      <div className="space-y-5">
        {/* Brand + Mobile Close */}
        <div className="flex items-center justify-between px-1">
          <Link to="/" onClick={() => setMobileOpen(false)}>
            <WaypointLogo />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden rounded-lg p-1.5 text-wp-navy-muted hover:bg-wp-cream"
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Active Trip Switcher */}
        <div className="rounded-2xl border border-wp-border bg-wp-cream/65 p-3 space-y-1.5">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-wp-navy-muted">
            Current Trip
          </span>
          <div className="relative">
            <select
              value={activeTrip?.id || ''}
              onChange={(e) => setActiveTripId(e.target.value)}
              className="w-full appearance-none rounded-xl border border-wp-border bg-white py-2 pl-3 pr-8 text-xs font-bold text-wp-navy outline-none focus:border-wp-blue cursor-pointer"
              aria-label="Select active trip"
            >
              {state.trips.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title} ({t.days}d)
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-2.5 h-3.5 w-3.5 text-wp-navy-muted" />
          </div>
          <p className="truncate text-[11px] text-wp-navy-muted">
            {activeTrip?.dates} • {activeTrip?.travellersLabel}
          </p>
        </div>

        {/* 5 Clean Collapsible Categories */}
        <nav className="space-y-2" aria-label="Workspace navigation">
          {NAV_GROUPS.map((group) => {
            const isOpen = openGroups[group.id];
            const hasActive = group.items.some((i) => i.to === location.pathname);
            return (
              <div key={group.id} className="space-y-1">
                <button
                  type="button"
                  onClick={() => toggleGroup(group.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-xs font-extrabold tracking-wide transition ${
                    hasActive
                      ? 'text-wp-blue bg-wp-blue-soft/45'
                      : 'text-wp-navy-muted hover:text-wp-navy hover:bg-wp-cream/50'
                  }`}
                >
                  <span>{group.title}</span>
                  {isOpen ? (
                    <ChevronDown className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronRight className="h-3.5 w-3.5" />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.16 }}
                      className="overflow-hidden space-y-0.5 pl-1"
                    >
                      {group.items.map((item) => {
                        const Icon = item.icon;
                        return (
                          <NavLink
                            key={item.to}
                            to={item.to}
                            onClick={() => setMobileOpen(false)}
                            className={({ isActive }) =>
                              `flex items-center justify-between rounded-xl px-3 py-2 text-[13px] font-medium transition ${
                                isActive
                                  ? 'bg-wp-blue text-white shadow-sm'
                                  : 'text-wp-navy-muted hover:bg-wp-cream hover:text-wp-navy'
                              }`
                            }
                          >
                            {({ isActive }) => (
                              <>
                                <span className="flex items-center gap-2.5 min-w-0">
                                  <Icon
                                    className={`h-4 w-4 shrink-0 ${
                                      isActive ? 'text-wp-yellow' : ''
                                    }`}
                                  />
                                  <span className="truncate">{item.label}</span>
                                </span>
                                {item.to === '/app/chaos' && chaosReport.issues.length > 0 && (
                                  <span
                                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                                      isActive
                                        ? 'bg-white/20 text-white'
                                        : 'bg-wp-coral-soft text-wp-coral-dark'
                                    }`}
                                  >
                                    {chaosReport.issues.length}
                                  </span>
                                )}
                              </>
                            )}
                          </NavLink>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>
      </div>

      {/* Bottom Profile + Reset + Home */}
      <div className="mt-6 space-y-2 pt-3 border-t border-wp-border">
        <div className="flex items-center justify-between px-1">
          <button
            type="button"
            onClick={() => setAuthOpen(true)}
            className="text-xs font-semibold text-wp-navy hover:text-wp-blue truncate max-w-[140px]"
          >
            {state.user.name}
          </button>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setResetConfirmOpen(true)}
              title="Reset demo data"
              className="rounded-lg p-1.5 text-wp-navy-muted hover:bg-wp-cream hover:text-wp-navy transition"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
            <Link
              to="/"
              title="Back to Landing Page"
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-wp-navy-muted hover:bg-wp-cream hover:text-wp-navy"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-wp-cream flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-72 shrink-0 sticky top-0 h-screen">
        {SidebarContent}
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-wp-navy/40 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: -290 }}
              animate={{ x: 0 }}
              exit={{ x: -290 }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              className="h-full w-72"
            >
              {SidebarContent}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col pb-16 lg:pb-0">
        {/* Clean Top Context Header */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-wp-border bg-white/90 px-4 py-3.5 backdrop-blur-md lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden rounded-xl border border-wp-border bg-white p-2 text-wp-navy hover:bg-wp-cream"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-wp-navy-muted">
                  {activeTrip?.title} • {activeTrip?.destination}
                </span>
                {activeTrip?.activePlanBId && (
                  <span className="rounded-full bg-wp-yellow px-2 py-0.5 text-[10px] font-bold text-wp-navy">
                    Plan B Active
                  </span>
                )}
              </div>
              <h2 className="font-heading text-lg text-wp-navy leading-tight">
                {ALL_ITEMS.find((n) => n.to === location.pathname)?.label || activeTrip?.title}
              </h2>
            </div>
          </div>

          <Link
            to={location.pathname === '/app/itinerary' ? '/app/chaos' : '/app/itinerary'}
            className="rounded-xl bg-wp-coral px-4 py-2 text-xs font-extrabold text-white shadow-sm hover:bg-wp-coral-dark transition"
          >
            {location.pathname === '/app/itinerary' ? 'Check Trip Health' : 'Edit Itinerary'}
          </Link>
        </header>

        {/* Generous Whitespace Main Container */}
        <main className="flex-1 p-5 sm:p-7 lg:p-10 max-w-6xl w-full mx-auto">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18 }}
          >
            <Outlet />
          </motion.div>
        </main>
      </div>

      {/* Touch-Friendly Mobile Quick Bar */}
      <nav
        aria-label="Quick mobile navigation"
        className="fixed bottom-0 inset-x-0 z-30 flex items-center justify-around border-t border-wp-border bg-white/95 py-2 backdrop-blur-md lg:hidden"
      >
        {[
          { to: '/app/dashboard', label: 'Home', icon: LayoutDashboard },
          { to: '/app/itinerary', label: 'Plan', icon: CalendarDays },
          { to: '/app/chaos', label: 'Health', icon: ShieldAlert },
          { to: '/app/packing', label: 'Pack', icon: Backpack },
          { to: '/app/passport', label: 'Passport', icon: Stamp },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 px-3 py-1 text-[10px] font-bold ${
                  isActive ? 'text-wp-blue' : 'text-wp-navy-muted'
                }`
              }
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Toast Feedback */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-20 lg:bottom-6 right-5 z-50 flex items-center gap-2.5 rounded-2xl border border-wp-border bg-wp-navy px-4 py-3 text-sm font-medium text-white shadow-journal"
          >
            {toast.tone === 'success' ? (
              <CheckCircle2 className="h-4 w-4 text-wp-green shrink-0" />
            ) : (
              <Info className="h-4 w-4 text-wp-yellow shrink-0" />
            )}
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
      <ConfirmDialog
        open={resetConfirmOpen}
        title="Reset Demo Workspace?"
        message="This will restore Swat Valley Adventure, Adventure DNA, packing lists, expenses, and memories back to initial demo defaults."
        confirmLabel="Reset Workspace"
        onCancel={() => setResetConfirmOpen(false)}
        onConfirm={() => {
          resetDemoData();
          setResetConfirmOpen(false);
        }}
      />
    </div>
  );
}
