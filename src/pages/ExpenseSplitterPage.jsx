import React, { useState } from 'react';
import {
  Receipt,
  UserPlus,
  Plus,
  Trash2,
  ArrowRight,
  Wallet,
  CheckCircle2,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from 'recharts';
import { useWaypoint } from '../context/WaypointContext';
import ConfirmDialog from '../components/ConfirmDialog';

export default function ExpenseSplitterPage() {
  const {
    activeTrip,
    activeExpenseData,
    activeExpenseSplit,
    addExpenseParticipant,
    addExpenseItem,
    deleteExpenseItem,
  } = useWaypoint();

  const { participants, expenses } = activeExpenseData;

  const [newPerson, setNewPerson] = useState('');
  const [form, setForm] = useState({
    title: '',
    category: 'Food',
    amount: '',
    paidBy: participants[0] || 'Aarav',
    sharedBy: participants,
  });
  const [error, setError] = useState('');
  const [pendingDelete, setPendingDelete] = useState(null);

  if (!activeTrip) return null;

  const handleAddPerson = (e) => {
    e.preventDefault();
    if (!newPerson.trim()) return;
    addExpenseParticipant(newPerson);
    setForm((prev) => ({
      ...prev,
      sharedBy: [...prev.sharedBy, newPerson.trim()],
    }));
    setNewPerson('');
  };

  const toggleParticipantInForm = (name) => {
    setForm((prev) => {
      const exists = prev.sharedBy.includes(name);
      const next = exists
        ? prev.sharedBy.filter((p) => p !== name)
        : [...prev.sharedBy, name];
      return { ...prev, sharedBy: next };
    });
  };

  const handleAddExpense = (e) => {
    e.preventDefault();
    const amt = Number(form.amount);
    if (!form.title.trim()) {
      setError('Enter an expense description.');
      return;
    }
    if (!amt || amt <= 0) {
      setError('Enter an amount greater than 0.');
      return;
    }
    if (form.sharedBy.length === 0) {
      setError('Select at least one participant sharing this cost.');
      return;
    }

    setError('');
    addExpenseItem({
      title: form.title.trim(),
      category: form.category,
      amount: amt,
      paidBy: form.paidBy || participants[0],
      sharedBy: form.sharedBy,
      date: 'Trip Day',
    });
    setForm({
      title: '',
      category: 'Food',
      amount: '',
      paidBy: form.paidBy || participants[0],
      sharedBy: participants,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-wp-blue">
            Group Finance &amp; Settlements
          </span>
          <h1 className="mt-1 font-heading text-2xl sm:text-3xl text-wp-navy">
            Travel Expense Splitter
          </h1>
          <p className="mt-1 text-sm text-wp-navy-muted">
            Split shared stays, transport, and meals fairly across {activeTrip.title}.
          </p>
        </div>

        <form onSubmit={handleAddPerson} className="flex items-center gap-2">
          <input
            type="text"
            value={newPerson}
            onChange={(e) => setNewPerson(e.target.value)}
            placeholder="Add traveller..."
            className="rounded-xl border border-wp-border bg-white px-3 py-2 text-xs outline-none focus:border-wp-blue"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-wp-navy px-3.5 py-2 text-xs font-bold text-white hover:bg-wp-blue transition"
          >
            <UserPlus className="h-3.5 w-3.5" />
            Add Person
          </button>
        </form>
      </div>

      {/* Summary KPIs */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card-journal p-5">
          <p className="text-xs font-semibold text-wp-navy-muted">Total Group Spend</p>
          <p className="mt-1 font-heading text-2xl text-wp-navy">
            Rs. {activeExpenseSplit.totalSpend.toLocaleString('en-IN')}
          </p>
          <p className="mt-0.5 text-[11px] text-wp-navy-muted">
            Across {expenses.length} shared expenses
          </p>
        </div>
        <div className="card-journal p-5">
          <p className="text-xs font-semibold text-wp-navy-muted">Average Per Traveller</p>
          <p className="mt-1 font-heading text-2xl text-wp-blue">
            Rs. {activeExpenseSplit.perPersonAverage.toLocaleString('en-IN')}
          </p>
          <p className="mt-0.5 text-[11px] text-wp-navy-muted">
            Split among {participants.length} participants
          </p>
        </div>
        <div className="card-journal p-5">
          <p className="text-xs font-semibold text-wp-navy-muted">Transfers Needed</p>
          <p className="mt-1 font-heading text-2xl text-wp-coral">
            {activeExpenseSplit.settlements.length} Settlement{activeExpenseSplit.settlements.length === 1 ? '' : 's'}
          </p>
          <p className="mt-0.5 text-[11px] text-wp-navy-muted">
            Minimal debt-clearing plan
          </p>
        </div>
      </div>

      {/* Add Expense Form */}
      <form onSubmit={handleAddExpense} className="card-journal p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Receipt className="h-4 w-4 text-wp-coral" />
          <h2 className="font-heading text-lg text-wp-navy">Log Shared Expense</h2>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Expense title (e.g. Solang Cab)"
            className="rounded-xl border border-wp-border bg-wp-cream/40 px-3 py-2 text-xs font-semibold outline-none focus:border-wp-blue focus:bg-white"
          />
          <input
            type="number"
            min="1"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            placeholder="Amount (Rs.)"
            className="rounded-xl border border-wp-border bg-wp-cream/40 px-3 py-2 text-xs font-semibold outline-none focus:border-wp-blue focus:bg-white"
          />
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="rounded-xl border border-wp-border bg-wp-cream/40 px-3 py-2 text-xs font-bold text-wp-navy outline-none"
          >
            <option>Stay</option>
            <option>Food</option>
            <option>Transport</option>
            <option>Activities</option>
          </select>
          <select
            value={form.paidBy}
            onChange={(e) => setForm({ ...form, paidBy: e.target.value })}
            className="rounded-xl border border-wp-border bg-wp-cream/40 px-3 py-2 text-xs font-bold text-wp-navy outline-none"
          >
            {participants.map((p) => (
              <option key={p} value={p}>
                Paid by: {p}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-wp-navy-muted">Split equally among:</span>
            {participants.map((p) => {
              const checked = form.sharedBy.includes(p);
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => toggleParticipantInForm(p)}
                  className={`rounded-full px-3 py-1 text-xs font-bold border transition ${
                    checked
                      ? 'border-wp-blue bg-wp-blue text-white'
                      : 'border-wp-border bg-white text-wp-navy-muted'
                  }`}
                >
                  {p}
                </button>
              );
            })}
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-wp-coral px-5 py-2.5 text-xs font-extrabold text-white hover:bg-wp-coral-dark transition"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Expense
          </button>
        </div>
        {error && <p className="text-xs font-semibold text-wp-coral-dark">{error}</p>}
      </form>

      {/* Main Split View: Settlements + Contributions Chart */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Who Owes Whom */}
        <div className="lg:col-span-5 card-journal p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Wallet className="h-5 w-5 text-wp-blue" />
            <h2 className="font-heading text-xl text-wp-navy">Settlement Summary</h2>
          </div>

          {activeExpenseSplit.settlements.length === 0 ? (
            <div className="rounded-2xl border border-wp-green bg-wp-green-soft/50 p-5 text-center space-y-1">
              <CheckCircle2 className="h-6 w-6 text-wp-green-dark mx-auto" />
              <p className="text-xs font-bold text-wp-navy">All Settled Up!</p>
              <p className="text-[11px] text-wp-navy-muted">
                Every traveller&apos;s contributions match their fair share.
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {activeExpenseSplit.settlements.map((s, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between rounded-2xl border border-wp-border bg-wp-cream/55 px-4 py-3"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-wp-navy">
                    <span className="rounded-lg bg-wp-coral-soft px-2.5 py-1 text-wp-coral-dark">
                      {s.from}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-wp-navy-muted" />
                    <span className="rounded-lg bg-wp-green-soft px-2.5 py-1 text-wp-green-dark">
                      {s.to}
                    </span>
                  </div>
                  <span className="font-heading text-base text-wp-navy">
                    Rs. {s.amount.toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Individual Net Balances */}
          <div className="pt-3 border-t border-wp-border space-y-2">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-wp-navy-muted">
              Individual Contributions
            </p>
            {activeExpenseSplit.summary.map((row) => (
              <div
                key={row.name}
                className="flex items-center justify-between text-xs py-1"
              >
                <span className="font-bold text-wp-navy">{row.name}</span>
                <div className="flex items-center gap-3">
                  <span className="text-wp-navy-muted">
                    Paid Rs. {row.paid.toLocaleString('en-IN')}
                  </span>
                  <span
                    className={`font-extrabold ${
                      row.net > 0
                        ? 'text-wp-green-dark'
                        : row.net < 0
                        ? 'text-wp-coral-dark'
                        : 'text-wp-navy'
                    }`}
                  >
                    {row.net >= 0
                      ? `+Rs. ${row.net.toLocaleString('en-IN')}`
                      : `-Rs. ${Math.abs(row.net).toLocaleString('en-IN')}`}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chart + Expense Ledger */}
        <div className="lg:col-span-7 space-y-6">
          <div className="card-journal p-6 space-y-3">
            <h2 className="font-heading text-lg text-wp-navy">Paid vs Fair Share</h2>
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={activeExpenseSplit.summary}>
                  <XAxis
                    dataKey="name"
                    tick={{ fill: '#29334D', fontSize: 11, fontWeight: 700 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis hide />
                  <Tooltip
                    formatter={(v) => `Rs. ${Number(v).toLocaleString('en-IN')}`}
                    contentStyle={{
                      borderRadius: '12px',
                      border: '1px solid #E8DFCF',
                      fontSize: '12px',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="paid" name="Paid" fill="#175A96" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="fairShare" name="Fair Share" fill="#FFD66B" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card-journal p-6 space-y-3">
            <h2 className="font-heading text-lg text-wp-navy">Expense Ledger</h2>
            {expenses.length === 0 ? (
              <p className="py-4 text-center text-xs text-wp-navy-muted">
                No expenses logged yet. Add a shared expense above!
              </p>
            ) : (
              <div className="space-y-2.5">
                {expenses.map((exp) => (
                  <div
                    key={exp.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-wp-border bg-white p-3.5"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-[10px] font-bold uppercase text-wp-blue">
                        <span>{exp.category}</span>
                        <span>•</span>
                        <span>Paid by {exp.paidBy}</span>
                      </div>
                      <p className="truncate font-heading text-sm text-wp-navy">{exp.title}</p>
                      <p className="text-[11px] text-wp-navy-muted">
                        Split among {exp.sharedBy.join(', ')}
                      </p>
                    </div>
                    <div className="flex items-center gap-2.5 shrink-0">
                      <span className="font-heading text-sm text-wp-navy">
                        Rs. {Number(exp.amount).toLocaleString('en-IN')}
                      </span>
                      <button
                        type="button"
                        onClick={() => setPendingDelete(exp)}
                        className="rounded-lg p-1.5 text-wp-navy-muted hover:bg-wp-coral-soft hover:text-wp-coral-dark"
                        title="Delete expense"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete Expense Entry?"
        message={`Remove "${pendingDelete?.title}" (Rs. ${Number(pendingDelete?.amount || 0).toLocaleString('en-IN')}) from the shared ledger?`}
        confirmLabel="Delete"
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          if (pendingDelete) deleteExpenseItem(pendingDelete.id);
          setPendingDelete(null);
        }}
      />
    </div>
  );
}
