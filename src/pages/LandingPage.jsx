import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Dna,
  CalendarRange,
  ShieldCheck,
  SlidersHorizontal,
  GitBranch,
  Users,
  ArrowRight,
  Compass,
  Sparkles,
  Check,
  MapPin,
  Menu,
  X,
} from 'lucide-react';
import { WaypointLogo, HeroAdventureIllustration } from '../components/Illustrations';
import { EXPLORE_STARTER_TRIPS, INITIAL_DEMO_TRIP } from '../data/waypointData';
import { useWaypoint } from '../context/WaypointContext';
import AuthModal from '../components/AuthModal';

const EMOTIONAL_STAGES = [
  {
    step: '01',
    mood: 'EXCITED!',
    quote: '"I really want to travel!"',
    caption: 'A spark of wanderlust and a blank weekend on the calendar.',
    accent: 'bg-wp-yellow/70 text-wp-navy border-wp-yellow',
    badge: 'bg-wp-yellow text-wp-navy',
  },
  {
    step: '02',
    mood: 'CONFUSED',
    quote: '"But where do I even start?"',
    caption: 'Forty open browser tabs, contradictory blogs, zero clarity.',
    accent: 'bg-wp-blue-soft text-wp-blue border-wp-blue/20',
    badge: 'bg-wp-blue text-white',
  },
  {
    step: '03',
    mood: 'OVERWHELMED',
    quote: '"Too many places, too many options!"',
    caption: 'Packed routes, hidden transit gaps, and group indecision.',
    accent: 'bg-wp-coral-soft text-wp-coral-dark border-wp-coral/30',
    badge: 'bg-wp-coral text-white',
  },
  {
    step: '04',
    mood: 'SATISFIED',
    quote: '"Finally, a plan that makes sense!"',
    caption: 'Balanced days, realistic buffers, and a tested Plan B.',
    accent: 'bg-wp-green-soft text-wp-green-dark border-wp-green',
    badge: 'bg-wp-green text-wp-navy',
  },
  {
    step: '05',
    mood: 'EXCITED AGAIN',
    quote: '"Now I can\'t wait to go!"',
    caption: 'Bags packed, chaos cleared, ready to collect real stories.',
    accent: 'bg-wp-yellow-soft text-wp-navy border-wp-coral/40',
    badge: 'bg-wp-navy text-white',
  },
];

const FEATURE_CARDS = [
  {
    title: 'Adventure DNA',
    desc: 'A 5-step personality quiz that calibrates travel pace, budget tier, and experience style.',
    icon: Dna,
    color: 'bg-wp-coral-soft text-wp-coral-dark',
    to: '/dna',
  },
  {
    title: 'Smart Itinerary',
    desc: 'Interactive day-by-day timeline with activity reordering, zone clarity, and live budget tracking.',
    icon: CalendarRange,
    color: 'bg-wp-blue-soft text-wp-blue',
    to: '/app/itinerary',
  },
  {
    title: 'Chaos Detector',
    desc: 'Rule-based diagnostic engine that spots overpacked days, tight transits, and budget overruns.',
    icon: ShieldCheck,
    color: 'bg-wp-green-soft text-wp-green-dark',
    to: '/app/chaos',
  },
  {
    title: 'What If Simulator',
    desc: 'Test -20% budget cuts, extra days, weather shifts, or larger groups before committing.',
    icon: SlidersHorizontal,
    color: 'bg-wp-yellow-soft text-wp-navy',
    to: '/app/simulator',
  },
  {
    title: 'Plan B Generator',
    desc: 'One-click contingency plans that swap exposed treks for cozy indoor cafes and cultural gems.',
    icon: GitBranch,
    color: 'bg-wp-coral-soft text-wp-coral-dark',
    to: '/app/plan-b',
  },
  {
    title: 'Group Decision Arena',
    desc: 'Let everyone vote Love It, Maybe, or Skip to turn group debates into a shared itinerary.',
    icon: Users,
    color: 'bg-wp-blue-soft text-wp-blue',
    to: '/app/group',
  },
];

export default function LandingPage() {
  const { state, loadStarterTrip, setActiveTripId } = useWaypoint();
  const [authOpen, setAuthOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const navigate = useNavigate();

  const handleOpenDestination = (trip) => {
    if (trip.id === INITIAL_DEMO_TRIP.id) {
      setActiveTripId(INITIAL_DEMO_TRIP.id);
    } else {
      loadStarterTrip(trip);
    }
    navigate('/app/dashboard');
  };

  return (
    <div id="home" className="min-h-screen bg-wp-cream text-wp-navy">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-wp-border/80 bg-wp-cream/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="#home">
            <WaypointLogo />
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-wp-navy-muted">
            <a href="#home" className="hover:text-wp-blue transition">Home</a>
            <a href="#how-it-works" className="hover:text-wp-blue transition">How It Works</a>
            <a href="#features" className="hover:text-wp-blue transition">Features</a>
            <a href="#explore" className="hover:text-wp-blue transition">Explore</a>
            <a href="#about" className="hover:text-wp-blue transition">About</a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <button
              type="button"
              onClick={() => setAuthOpen(true)}
              className="rounded-xl px-4 py-2 text-sm font-semibold text-wp-navy hover:bg-white transition"
            >
              {state.user.isLoggedIn ? state.user.name : 'Log In'}
            </button>
            <Link
              to="/app/dashboard"
              className="inline-flex items-center gap-2 rounded-xl bg-wp-blue px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-wp-blue-dark transition"
            >
              Plan a Trip
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenu(!mobileMenu)}
            className="md:hidden rounded-xl border border-wp-border bg-white p-2 text-wp-navy"
            aria-label="Toggle menu"
          >
            {mobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenu && (
          <div className="md:hidden border-t border-wp-border bg-white px-4 py-4 space-y-3">
            <div className="grid grid-cols-2 gap-2 text-sm font-semibold text-wp-navy">
              <a href="#home" onClick={() => setMobileMenu(false)} className="rounded-lg p-2 hover:bg-wp-cream">Home</a>
              <a href="#how-it-works" onClick={() => setMobileMenu(false)} className="rounded-lg p-2 hover:bg-wp-cream">How It Works</a>
              <a href="#features" onClick={() => setMobileMenu(false)} className="rounded-lg p-2 hover:bg-wp-cream">Features</a>
              <a href="#explore" onClick={() => setMobileMenu(false)} className="rounded-lg p-2 hover:bg-wp-cream">Explore</a>
              <a href="#about" onClick={() => setMobileMenu(false)} className="rounded-lg p-2 hover:bg-wp-cream">About</a>
            </div>
            <div className="flex gap-2 pt-2 border-t border-wp-border">
              <button
                type="button"
                onClick={() => {
                  setMobileMenu(false);
                  setAuthOpen(true);
                }}
                className="flex-1 rounded-xl border border-wp-border py-2.5 text-sm font-semibold text-wp-navy"
              >
                Log In
              </button>
              <Link
                to="/app/dashboard"
                className="flex-1 rounded-xl bg-wp-blue py-2.5 text-center text-sm font-bold text-white"
              >
                Plan a Trip
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-journal-dots pt-10 pb-16 sm:pt-14 sm:pb-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-wp-coral/30 bg-white px-3.5 py-1.5 shadow-sm">
              <Compass className="h-3.5 w-3.5 text-wp-coral" />
              <span className="text-[11px] font-extrabold tracking-widest text-wp-blue uppercase">
                YOUR NEXT ADVENTURE STARTS HERE
              </span>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[54px] font-black leading-[1.08] text-wp-navy">
              From Travel Ideas to{' '}
              <span className="relative inline-block text-wp-blue">
                Real Adventures.
                <svg
                  viewBox="0 0 260 14"
                  className="absolute -bottom-2 left-0 w-full h-3"
                  fill="none"
                >
                  <path
                    d="M3 10C75 2 180 2 257 9"
                    stroke="#F47759"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-wp-navy-muted">
              Stop getting lost in endless travel research. Discover your travel personality,
              build smarter itineraries, and create adventures that feel truly yours.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                to="/dna"
                className="inline-flex items-center gap-2.5 rounded-2xl bg-wp-coral px-6 py-3.5 text-sm sm:text-base font-extrabold text-white shadow-card hover:bg-wp-coral-dark hover:-translate-y-0.5 transition"
              >
                Discover Your Adventure DNA
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 rounded-2xl border border-wp-border bg-white px-6 py-3.5 text-sm sm:text-base font-bold text-wp-navy shadow-sm hover:border-wp-blue/40 hover:text-wp-blue transition"
              >
                See How It Works
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-3 text-xs font-semibold text-wp-navy-muted">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-wp-green-dark" />
                Rule-based Chaos Detector
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-wp-green-dark" />
                Live What-If Budget &amp; Weather Simulator
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-wp-green-dark" />
                1-Click Plan B Switching
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <HeroAdventureIllustration />
          </motion.div>
        </div>
      </section>

      {/* Emotional Journey Section */}
      <section className="border-y border-wp-border bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center space-y-3">
            <span className="font-story text-2xl font-bold text-wp-coral">
              Every traveller knows this rollercoaster...
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl text-wp-navy">
              From Open-Tab Chaos to Quiet Confidence
            </h2>
            <p className="text-sm sm:text-base text-wp-navy-muted">
              WAYPOINT transforms travel confusion into personalized, realistic and unforgettable adventures.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {EMOTIONAL_STAGES.map((stage, idx) => (
              <motion.div
                key={stage.step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className={`relative flex flex-col justify-between rounded-3xl border p-5 ${stage.accent}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider ${stage.badge}`}>
                      {stage.step}
                    </span>
                    <span className="font-story text-lg font-bold opacity-75">
                      Stage {idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-black tracking-tight text-wp-navy">
                    {stage.mood}
                  </h3>
                  <p className="mt-1.5 font-story text-xl font-bold leading-snug text-wp-navy">
                    {stage.quote}
                  </p>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-wp-navy-muted">
                  {stage.caption}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 sm:py-24 bg-wp-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div className="max-w-2xl space-y-2.5">
              <span className="text-xs font-extrabold uppercase tracking-widest text-wp-blue">
                Intelligent Travel Workspace
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl text-wp-navy">
                Everything Your Adventure Needs.
              </h2>
            </div>
            <Link
              to="/app/dashboard"
              className="inline-flex items-center gap-2 text-sm font-bold text-wp-blue hover:text-wp-coral transition"
            >
              Open Live Swat Demo
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURE_CARDS.map((card, i) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                >
                  <Link
                    to={card.to}
                    className="group flex h-full flex-col justify-between rounded-3xl border border-wp-border bg-white p-6 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition"
                  >
                    <div>
                      <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${card.color}`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="mt-5 font-heading text-xl text-wp-navy group-hover:text-wp-blue transition">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-wp-navy-muted">
                        {card.desc}
                      </p>
                    </div>
                    <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-wp-blue">
                      Launch module
                      <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition" />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="border-y border-wp-border bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="font-story text-2xl font-bold text-wp-blue">
              Simple, calm, and purposeful
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl text-wp-navy">
              How It Works
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                num: '1',
                title: 'Discover yourself.',
                desc: 'Answer 5 quick questions in Adventure DNA to map your ideal pace, budget tier, and travel spark.',
                color: 'bg-wp-coral text-white',
              },
              {
                num: '2',
                title: 'Design your adventure.',
                desc: 'Shape your timeline, stress-test it with Chaos Detector, simulate "What If" shifts, and prepare Plan B.',
                color: 'bg-wp-blue text-white',
              },
              {
                num: '3',
                title: 'Experience the journey.',
                desc: 'Align friends in Group Decision Arena, pack with your checklist, and preserve highlights in Memory Lane.',
                color: 'bg-wp-green text-wp-navy',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="rounded-3xl border border-wp-border bg-wp-cream/55 p-7"
              >
                <div className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl font-heading text-lg font-black ${step.color}`}>
                  {step.num}
                </div>
                <h3 className="mt-5 font-heading text-2xl text-wp-navy">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-wp-navy-muted">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Curated Trips */}
      <section id="explore" className="py-16 sm:py-20 bg-wp-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-wp-coral">
                Explore Sample Journeys
              </span>
              <h2 className="mt-1 font-heading text-3xl text-wp-navy">
                Jump Straight Into a Live Itinerary
              </h2>
            </div>
            <p className="text-xs text-wp-navy-muted">
              Illustrative cost estimates • Editable in your workspace
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                ...INITIAL_DEMO_TRIP,
                tagline: 'Snowy chairlifts, Gandhara stupas, Kalam pine forests & Mingora bazaar cafes.',
              },
              ...EXPLORE_STARTER_TRIPS,
            ].map((trip) => (
              <div
                key={trip.id}
                className="overflow-hidden rounded-3xl border border-wp-border bg-white shadow-card flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={trip.heroImage}
                      alt={trip.destination}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-wp-navy/70 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white">
                      <div>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold opacity-90">
                          <MapPin className="h-3 w-3 text-wp-yellow" />
                          {trip.destination}
                        </span>
                        <h3 className="font-heading text-lg leading-tight">{trip.title}</h3>
                      </div>
                      <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold backdrop-blur-sm">
                        {trip.days} Days
                      </span>
                    </div>
                  </div>
                  <div className="p-5 space-y-3">
                    <p className="text-sm text-wp-navy-muted">{trip.tagline}</p>
                    <div className="flex items-center justify-between text-xs font-semibold text-wp-navy border-t border-wp-border pt-3">
                      <span>{trip.dates}</span>
                      <span>Est. Budget: Rs. {trip.budgetLimit.toLocaleString('en-PK')}</span>
                    </div>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <button
                    type="button"
                    onClick={() => handleOpenDestination(trip)}
                    className="w-full rounded-xl bg-wp-blue-soft py-2.5 text-sm font-bold text-wp-blue hover:bg-wp-blue hover:text-white transition"
                  >
                    Open in Planner
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About & Final CTA */}
      <section id="about" className="bg-wp-navy py-16 sm:py-24 text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 text-center space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold text-wp-yellow">
            <Sparkles className="h-3.5 w-3.5" />
            Built for Modern Explorers
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl leading-tight">
            Your next great story starts with a plan.
          </h2>
          <p className="mx-auto max-w-2xl text-base sm:text-lg text-white/80 leading-relaxed">
            A travel planner that understands you, adapts to situations and turns plans into
            unforgettable journeys.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/dna"
              className="inline-flex items-center gap-2.5 rounded-2xl bg-wp-coral px-7 py-4 text-base font-extrabold text-white shadow-lg hover:bg-wp-coral-dark transition"
            >
              Start Your Adventure
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              to="/app/dashboard"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-6 py-4 text-base font-bold text-white hover:bg-white/20 transition"
            >
              Explore Swat Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-wp-border bg-wp-cream py-8">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 text-xs text-wp-navy-muted">
          <WaypointLogo />
          <p>
            WAYPOINT — From Travel Ideas to Real Adventures. Illustrative demo data stored locally.
          </p>
        </div>
      </footer>

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  );
}
