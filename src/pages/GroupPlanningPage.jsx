import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  Heart,
  HelpCircle,
  XCircle,
  Plus,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  UserPlus,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import { useWaypoint } from '../context/WaypointContext';

function computeSuggestionScore(sug, travellers) {
  let love = 0;
  let maybe = 0;
  let skip = 0;
  travellers.forEach((t) => {
    const v = sug.votes?.[t.id];
    if (v === 'love') love += 1;
    else if (v === 'maybe') maybe += 1;
    else if (v === 'skip') skip += 1;
  });
  const totalPoints = love * 2 + maybe * 1 - skip * 1;
  const maxPoints = Math.max(1, travellers.length * 2);
  const consensusPct = Math.max(0, Math.min(100, Math.round((totalPoints / maxPoints) * 100)));
  return { love, maybe, skip, consensusPct };
}

export default function GroupPlanningPage() {
  const {
    state,
    activeTrip,
    setActiveVoter,
    addTraveller,
    castGroupVote,
    addGroupSuggestion,
    updateActiveTrip,
    showToast,
  } = useWaypoint();

  const navigate = useNavigate();
  const { travellers, activeVoterId, suggestions } = state.groupState;

  const [newMember, setNewMember] = useState('');
  const [newSuggestion, setNewSuggestion] = useState({
    title: '',
    zone: 'Old Manali',
    cost: 800,
    category: 'Culture',
  });
  const [generatedPreview, setGeneratedPreview] = useState(null);

  const activeVoter = travellers.find((t) => t.id === activeVoterId) || travellers[0];

  const scoredSuggestions = suggestions
    .map((s) => ({
      ...s,
      metrics: computeSuggestionScore(s, travellers),
    }))
    .sort((a, b) => b.metrics.consensusPct - a.metrics.consensusPct);

  const selectedWinners = scoredSuggestions.filter((s) => s.metrics.consensusPct >= 55);

  const chartData = scoredSuggestions.slice(0, 6).map((s) => ({
    name: s.title.length > 18 ? `${s.title.slice(0, 17)}…` : s.title,
    Consensus: s.metrics.consensusPct,
  }));

  const handleAddTraveller = (e) => {
    e.preventDefault();
    if (!newMember.trim()) return;
    addTraveller(newMember);
    setNewMember('');
  };

  const handleAddSuggestion = (e) => {
    e.preventDefault();
    if (!newSuggestion.title.trim()) return;
    addGroupSuggestion(newSuggestion);
    setNewSuggestion({ title: '', zone: 'Old Manali', cost: 800, category: 'Culture' });
  };

  const handleGenerateGroupItinerary = () => {
    if (selectedWinners.length === 0) {
      showToast('Vote Love It or Maybe on activities first to build consensus!', 'info');
      return;
    }
    const schedule = selectedWinners.map((item, idx) => ({
      id: `grp-${item.id}-${idx}`,
      day: (idx % Math.max(1, activeTrip?.days || 5)) + 1,
      title: item.title,
      zone: item.zone,
      startTime: idx % 2 === 0 ? '09:30' : '14:30',
      durationMins: item.durationMins || 120,
      transitFromPrevMins: 30,
      cost: item.cost,
      category: item.category,
      energy: 'Medium',
      indoor: false,
      image:
        item.zone === 'Solang Valley'
          ? '/images/solang-valley.jpg'
          : item.zone === 'Old Manali'
          ? '/images/old-manali.jpg'
          : '/images/manali-hero.jpg',
      notes: `Group consensus pick (${item.metrics.consensusPct}% match) proposed by ${item.proposedBy}.`,
    }));

    setGeneratedPreview(schedule);
    showToast(`Generated ${schedule.length}-stop consensus itinerary!`, 'success');
  };

  const applyGroupToActiveTrip = () => {
    if (!generatedPreview) return;
    updateActiveTrip((trip) => ({
      ...trip,
      travellersCount: travellers.length,
      travellersLabel: `${travellers.length} Friends`,
      activities: generatedPreview,
    }));
    showToast('Group itinerary saved to your active trip!', 'success');
    navigate('/app/itinerary');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-wp-blue">
            Collaborative Trip Alignment
          </span>
          <h1 className="mt-1 font-heading text-2xl sm:text-3xl text-wp-navy">
            One Trip. Everyone&apos;s Adventure.
          </h1>
          <p className="mt-1 text-sm text-wp-navy-muted">
            Bring your friends together and decide what makes the perfect trip for everyone.
          </p>
        </div>

        <button
          type="button"
          onClick={handleGenerateGroupItinerary}
          className="inline-flex items-center gap-2 rounded-xl bg-wp-coral px-5 py-2.5 text-sm font-extrabold text-white shadow-sm hover:bg-wp-coral-dark transition"
        >
          <Sparkles className="h-4 w-4" />
          Generate Group Itinerary
        </button>
      </div>

      {/* Travellers Strip + Add Traveller */}
      <div className="card-journal p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-wp-blue" />
            <h2 className="font-heading text-lg text-wp-navy">
              Voting As: <span className="text-wp-coral">{activeVoter?.name}</span>
            </h2>
            <span className="text-xs text-wp-navy-muted">
              (Click any traveller to cast their votes)
            </span>
          </div>

          <form onSubmit={handleAddTraveller} className="flex items-center gap-2">
            <input
              type="text"
              value={newMember}
              onChange={(e) => setNewMember(e.target.value)}
              placeholder="Add traveller name..."
              className="rounded-xl border border-wp-border bg-wp-cream/40 px-3 py-1.5 text-xs outline-none focus:border-wp-blue focus:bg-white"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-xl bg-wp-navy px-3 py-1.5 text-xs font-bold text-white hover:bg-wp-blue transition"
            >
              <UserPlus className="h-3.5 w-3.5" />
              Add
            </button>
          </form>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {travellers.map((t) => {
            const isSelected = t.id === activeVoter?.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveVoter(t.id)}
                className={`flex items-center gap-2.5 rounded-2xl border px-3.5 py-2 text-left transition ${
                  isSelected
                    ? 'border-wp-blue bg-wp-blue text-white shadow-sm'
                    : 'border-wp-border bg-wp-cream/40 text-wp-navy hover:bg-white'
                }`}
              >
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-extrabold text-white"
                  style={{ backgroundColor: isSelected ? '#F47759' : t.color }}
                >
                  {t.name.slice(0, 1).toUpperCase()}
                </span>
                <div>
                  <p className="text-xs font-bold leading-tight">{t.name}</p>
                  <p className={`text-[10px] ${isSelected ? 'text-white/80' : 'text-wp-navy-muted'}`}>
                    {t.role}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Arena: Activity Voting + Live Consensus Chart */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Suggestions & Voting Cards */}
        <div className="lg:col-span-7 space-y-4">
          {/* Add Suggestion Form */}
          <form
            onSubmit={handleAddSuggestion}
            className="card-journal p-4 flex flex-col sm:flex-row gap-2.5"
          >
            <input
              type="text"
              value={newSuggestion.title}
              onChange={(e) => setNewSuggestion({ ...newSuggestion, title: e.target.value })}
              placeholder="Suggest an activity (e.g. River Rafting at Babeli)..."
              className="flex-1 rounded-xl border border-wp-border bg-wp-cream/40 px-3.5 py-2 text-xs text-wp-navy outline-none focus:border-wp-blue focus:bg-white"
            />
            <input
              type="number"
              min="0"
              step="100"
              value={newSuggestion.cost}
              onChange={(e) =>
                setNewSuggestion({ ...newSuggestion, cost: Number(e.target.value) })
              }
              className="w-24 rounded-xl border border-wp-border bg-wp-cream/40 px-3 py-2 text-xs text-wp-navy outline-none focus:border-wp-blue"
              title="Estimated cost (Rs.)"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-wp-blue px-4 py-2 text-xs font-bold text-white hover:bg-wp-blue-dark transition"
            >
              <Plus className="h-3.5 w-3.5" />
              Suggest
            </button>
          </form>

          {/* Activity Cards */}
          <div className="space-y-3">
            {scoredSuggestions.map((sug) => {
              const myVote = sug.votes?.[activeVoter?.id];
              return (
                <div key={sug.id} className="card-journal p-4 sm:p-5 space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-wp-navy-muted">
                        <span className="rounded-md bg-wp-blue-soft px-2 py-0.5 font-bold text-wp-blue">
                          {sug.category}
                        </span>
                        <span>{sug.zone}</span>
                        <span>•</span>
                        <span>Rs. {sug.cost.toLocaleString('en-IN')}</span>
                        <span>•</span>
                        <span>by {sug.proposedBy}</span>
                      </div>
                      <h3 className="mt-1 font-heading text-lg text-wp-navy">{sug.title}</h3>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                        sug.metrics.consensusPct >= 75
                          ? 'bg-wp-green text-wp-navy'
                          : sug.metrics.consensusPct >= 55
                          ? 'bg-wp-yellow text-wp-navy'
                          : 'bg-wp-coral-soft text-wp-coral-dark'
                      }`}
                    >
                      {sug.metrics.consensusPct}% Match
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-wp-border">
                    {/* Voter Avatar Chips */}
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                      {travellers.map((t) => {
                        const v = sug.votes?.[t.id];
                        return (
                          <span
                            key={t.id}
                            className={`rounded-full px-2 py-0.5 font-semibold border ${
                              v === 'love'
                                ? 'border-wp-green-dark/25 bg-wp-green-soft text-wp-green-dark'
                                : v === 'maybe'
                                ? 'border-wp-yellow bg-wp-yellow-soft text-wp-navy'
                                : v === 'skip'
                                ? 'border-wp-coral/30 bg-wp-coral-soft text-wp-coral-dark'
                                : 'border-wp-border bg-white text-wp-navy-muted'
                            }`}
                          >
                            {t.name}: {v ? v : '—'}
                          </span>
                        );
                      })}
                    </div>

                    {/* Vote Buttons for Active Voter */}
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => castGroupVote(sug.id, activeVoter.id, 'love')}
                        className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-bold border transition ${
                          myVote === 'love'
                            ? 'border-wp-green-dark bg-wp-green-dark text-white'
                            : 'border-wp-border bg-white text-wp-navy hover:bg-wp-green-soft'
                        }`}
                      >
                        <Heart className="h-3.5 w-3.5" />
                        Love It
                      </button>
                      <button
                        type="button"
                        onClick={() => castGroupVote(sug.id, activeVoter.id, 'maybe')}
                        className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-bold border transition ${
                          myVote === 'maybe'
                            ? 'border-wp-yellow bg-wp-yellow text-wp-navy'
                            : 'border-wp-border bg-white text-wp-navy hover:bg-wp-yellow-soft'
                        }`}
                      >
                        <HelpCircle className="h-3.5 w-3.5" />
                        Maybe
                      </button>
                      <button
                        type="button"
                        onClick={() => castGroupVote(sug.id, activeVoter.id, 'skip')}
                        className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-bold border transition ${
                          myVote === 'skip'
                            ? 'border-wp-coral bg-wp-coral text-white'
                            : 'border-wp-border bg-white text-wp-navy hover:bg-wp-coral-soft'
                        }`}
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        Skip
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Group Preference Analytics + Selected Picks */}
        <div className="lg:col-span-5 space-y-6">
          <div className="card-journal p-6 space-y-4">
            <h2 className="font-heading text-xl text-wp-navy">Group Preference Scores</h2>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} layout="vertical" margin={{ left: 10, right: 16 }}>
                  <XAxis type="number" domain={[0, 100]} hide />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={118}
                    tick={{ fill: '#29334D', fontSize: 11, fontWeight: 600 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    formatter={(v) => [`${v}%`, 'Group Match']}
                    contentStyle={{
                      borderRadius: '12px',
                      border: '1px solid #E8DFCF',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="Consensus" fill="#175A96" radius={[0, 8, 8, 0]} barSize={18} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card-journal p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-xl text-wp-navy">
                Selected Activities ({selectedWinners.length})
              </h2>
              <span className="text-[11px] font-semibold text-wp-green-dark">
                ≥ 55% consensus
              </span>
            </div>

            <div className="space-y-2">
              {selectedWinners.map((w) => (
                <div
                  key={w.id}
                  className="flex items-center justify-between rounded-xl border border-wp-green bg-wp-green-soft/45 px-3.5 py-2.5 text-xs"
                >
                  <span className="inline-flex items-center gap-2 font-bold text-wp-navy">
                    <CheckCircle2 className="h-4 w-4 text-wp-green-dark shrink-0" />
                    {w.title}
                  </span>
                  <span className="font-extrabold text-wp-green-dark">
                    {w.metrics.consensusPct}%
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleGenerateGroupItinerary}
              className="w-full rounded-xl bg-wp-blue py-2.5 text-xs font-extrabold text-white hover:bg-wp-blue-dark transition"
            >
              Generate Group Itinerary
            </button>

            {generatedPreview && (
              <div className="rounded-2xl border border-wp-blue/30 bg-wp-blue-soft/50 p-4 space-y-3">
                <p className="font-heading text-sm text-wp-navy">
                  Generated Group Schedule ({generatedPreview.length} Stops)
                </p>
                <div className="space-y-1.5 text-xs text-wp-navy-muted">
                  {generatedPreview.map((item) => (
                    <div key={item.id} className="flex justify-between">
                      <span>
                        <strong className="text-wp-navy">Day {item.day}</strong> ({item.startTime}) — {item.title}
                      </span>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={applyGroupToActiveTrip}
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-wp-coral py-2 text-xs font-extrabold text-white hover:bg-wp-coral-dark transition"
                >
                  Apply to Active Trip
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
