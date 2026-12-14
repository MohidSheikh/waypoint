import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Sparkles,
  Compass,
  RotateCcw,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from 'recharts';
import { DNA_QUESTIONS, computeAdventureDNA } from '../data/waypointData';
import { useWaypoint } from '../context/WaypointContext';
import { WaypointLogo } from '../components/Illustrations';

const BAR_COLORS = ['#F47759', '#2D6A3E', '#175A96', '#FFD66B', '#55607A'];

export default function AdventureDnaPage() {
  const { state, saveDnaAnswers } = useWaypoint();
  const navigate = useNavigate();

  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState(state.dnaAnswers);
  const [showResult, setShowResult] = useState(false);

  const currentQuestion = DNA_QUESTIONS[stepIndex];
  const progressPct = showResult
    ? 100
    : Math.round(((stepIndex + 1) / DNA_QUESTIONS.length) * 100);

  const resultProfile = computeAdventureDNA(answers);

  const handleSelectOption = (value) => {
    const next = { ...answers, [currentQuestion.id]: value };
    setAnswers(next);
    saveDnaAnswers(next, false);
  };

  const handleNext = () => {
    if (stepIndex < DNA_QUESTIONS.length - 1) {
      setStepIndex((i) => i + 1);
    } else {
      saveDnaAnswers(answers, true);
      setShowResult(true);
    }
  };

  const handleBack = () => {
    if (showResult) {
      setShowResult(false);
      return;
    }
    if (stepIndex > 0) {
      setStepIndex((i) => i - 1);
    }
  };

  const handleBuildAdventure = () => {
    saveDnaAnswers(answers, true);
    navigate('/app/dashboard');
  };

  return (
    <div className="min-h-screen bg-journal-dots flex flex-col">
      {/* Top Bar */}
      <header className="border-b border-wp-border bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6">
          <Link to="/">
            <WaypointLogo />
          </Link>
          <div className="flex items-center gap-3">
            <Link
              to="/app/dashboard"
              className="text-xs sm:text-sm font-semibold text-wp-navy-muted hover:text-wp-blue transition"
            >
              Skip to Dashboard
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-4xl px-4 py-8 sm:py-12 sm:px-6">
        {/* Heading */}
        <div className="text-center space-y-2 mb-8">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-wp-yellow/60 px-3.5 py-1 text-xs font-extrabold text-wp-navy">
            <Sparkles className="h-3.5 w-3.5 text-wp-coral" />
            Adventure DNA Onboarding
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl text-wp-navy">
            Discover Your Adventure DNA
          </h1>
          <p className="text-sm sm:text-base text-wp-navy-muted max-w-xl mx-auto">
            Every traveller is different. Let&apos;s discover what makes your perfect adventure.
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between text-xs font-bold text-wp-navy-muted mb-2">
            <span>
              {showResult
                ? 'DNA Profile Complete'
                : `Question ${stepIndex + 1} of ${DNA_QUESTIONS.length}`}
            </span>
            <span>{progressPct}%</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-white border border-wp-border">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-wp-blue to-wp-coral"
              initial={{ width: 0 }}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Quiz or Result Card */}
        <AnimatePresence mode="wait">
          {!showResult ? (
            <motion.div
              key={currentQuestion.id}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.22 }}
              className="rounded-3xl border border-wp-border bg-white p-6 sm:p-8 shadow-journal"
            >
              <div className="mb-6">
                <span className="font-story text-xl font-bold text-wp-coral">
                  Step 0{currentQuestion.step}
                </span>
                <h2 className="mt-1 font-heading text-2xl sm:text-3xl text-wp-navy">
                  {currentQuestion.question}
                </h2>
                <p className="mt-1 text-sm text-wp-navy-muted">
                  {currentQuestion.subtitle}
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {currentQuestion.options.map((opt) => {
                  const selected = answers[currentQuestion.id] === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => handleSelectOption(opt.value)}
                      className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition ${
                        selected
                          ? 'border-wp-blue bg-wp-blue-soft/70 ring-2 ring-wp-blue/25'
                          : 'border-wp-border bg-wp-cream/35 hover:border-wp-blue/40 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 w-full">
                        <div>
                          <span
                            className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                              selected
                                ? 'bg-wp-blue text-white'
                                : 'bg-white text-wp-navy-muted border border-wp-border'
                            }`}
                          >
                            {opt.tag}
                          </span>
                          <h3 className="mt-2.5 font-heading text-lg text-wp-navy">
                            {opt.value}
                          </h3>
                        </div>
                        <div
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition ${
                            selected
                              ? 'border-wp-blue bg-wp-blue text-white'
                              : 'border-wp-border bg-white'
                          }`}
                        >
                          {selected && <Check className="h-3.5 w-3.5" />}
                        </div>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-wp-navy-muted">
                        {opt.hint}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Controls */}
              <div className="mt-8 flex items-center justify-between border-t border-wp-border pt-5">
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={stepIndex === 0}
                  className="inline-flex items-center gap-2 rounded-xl border border-wp-border bg-white px-4 py-2.5 text-sm font-bold text-wp-navy disabled:opacity-40 hover:bg-wp-cream transition"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 rounded-xl bg-wp-coral px-6 py-2.5 text-sm font-extrabold text-white shadow-sm hover:bg-wp-coral-dark transition"
                >
                  {stepIndex === DNA_QUESTIONS.length - 1 ? 'Reveal My DNA' : 'Next'}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="dna-result"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              <div className="overflow-hidden rounded-3xl border border-wp-border bg-white shadow-journal">
                <div className="bg-gradient-to-r from-wp-blue to-wp-navy p-6 sm:p-8 text-white">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <span className="font-story text-2xl text-wp-yellow">
                        Your Travel Persona
                      </span>
                      <h2 className="mt-1 font-heading text-3xl sm:text-4xl">
                        {resultProfile.archetype}
                      </h2>
                      <p className="mt-2 max-w-2xl text-sm sm:text-base text-white/85 leading-relaxed">
                        {resultProfile.summary}
                      </p>
                    </div>
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20">
                      <Compass className="h-8 w-8 text-wp-yellow" />
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {resultProfile.traits.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-12">
                  {/* Preference Breakdown Chart */}
                  <div className="lg:col-span-6 space-y-3">
                    <h3 className="font-heading text-lg text-wp-navy">
                      Preference Breakdown
                    </h3>
                    <div className="h-60 w-full rounded-2xl border border-wp-border bg-wp-cream/40 p-3">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={resultProfile.breakdown}
                          layout="vertical"
                          margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
                        >
                          <XAxis type="number" domain={[0, 100]} hide />
                          <YAxis
                            type="category"
                            dataKey="trait"
                            width={88}
                            tick={{ fill: '#29334D', fontSize: 12, fontWeight: 600 }}
                            axisLine={false}
                            tickLine={false}
                          />
                          <Tooltip
                            formatter={(val) => [`${val}%`, 'Affinity']}
                            contentStyle={{
                              borderRadius: '12px',
                              border: '1px solid #E8DFCF',
                              fontSize: '12px',
                            }}
                          />
                          <Bar dataKey="score" radius={[0, 8, 8, 0]} barSize={20}>
                            {resultProfile.breakdown.map((_, idx) => (
                              <Cell key={idx} fill={BAR_COLORS[idx % BAR_COLORS.length]} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Recommended Travel Styles */}
                  <div className="lg:col-span-6 space-y-3">
                    <h3 className="font-heading text-lg text-wp-navy">
                      Recommended Travel Styles
                    </h3>
                    <div className="space-y-3">
                      {resultProfile.recommendedStyles.map((st) => (
                        <div
                          key={st.title}
                          className="rounded-2xl border border-wp-border bg-wp-cream/45 p-4"
                        >
                          <p className="font-heading text-sm text-wp-blue">{st.title}</p>
                          <p className="mt-1 text-xs leading-relaxed text-wp-navy-muted">
                            {st.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-wp-border bg-wp-cream/40 px-6 py-4 sm:px-8">
                  <button
                    type="button"
                    onClick={() => {
                      setShowResult(false);
                      setStepIndex(0);
                    }}
                    className="inline-flex items-center gap-2 rounded-xl border border-wp-border bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-wp-navy hover:bg-wp-cream transition"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Retake Quiz
                  </button>
                  <button
                    type="button"
                    onClick={handleBuildAdventure}
                    className="inline-flex items-center gap-2 rounded-xl bg-wp-coral px-6 py-3 text-sm font-extrabold text-white shadow-sm hover:bg-wp-coral-dark transition"
                  >
                    Build My Adventure
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
