'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { formatCurrency } from '@/utils/formatCurrency';
import {
  Plus,
  Trash2,
  ArrowRight,
  ArrowLeftRight,
  Lock,
  RotateCcw,
  TrendingUp,
  TrendingDown,
  Wallet,
  BarChart3,
  Target,
} from 'lucide-react';

// Reference rates relative to 1 INR for client-side sandbox preview & converter
const EXCHANGE_RATES = {
  INR: 1,
  USD: 0.0119,
  EUR: 0.011,
  GBP: 0.0094,
};

const CURRENCY_LABELS = {
  INR: '₹ INR',
  USD: '$ USD',
  EUR: '€ EUR',
  GBP: '£ GBP',
};

const CATEGORIES = {
  expense: [
    { name: 'Food & Dining', icon: '🛒', color: 'bg-orange-500' },
    { name: 'Housing', icon: '🏠', color: 'bg-neutral-900' },
    { name: 'Shopping', icon: '🛍️', color: 'bg-emerald-600' },
    { name: 'Transport', icon: '🚗', color: 'bg-amber-500' },
    { name: 'Utilities', icon: '💡', color: 'bg-neutral-500' },
  ],
  income: [
    { name: 'Salary', icon: '💼', color: 'bg-emerald-600' },
    { name: 'Freelance', icon: '💻', color: 'bg-emerald-500' },
    { name: 'Investments', icon: '📈', color: 'bg-neutral-900' },
  ],
};

const INITIAL_TRANSACTIONS = [
  {
    id: 'demo-1',
    description: 'Monthly Tech Retainer',
    amountInr: 45000,
    type: 'income',
    category: 'Freelance',
    icon: '💻',
    dateLabel: 'Today',
  },
  {
    id: 'demo-2',
    description: 'Product Design Salary',
    amountInr: 65000,
    type: 'income',
    category: 'Salary',
    icon: '💼',
    dateLabel: '2 days ago',
  },
  {
    id: 'demo-3',
    description: 'Apartment Rent & Utilities',
    amountInr: 22000,
    type: 'expense',
    category: 'Housing',
    icon: '🏠',
    dateLabel: 'Yesterday',
  },
  {
    id: 'demo-4',
    description: 'Organic Grocery Market',
    amountInr: 4850,
    type: 'expense',
    category: 'Food & Dining',
    icon: '🛒',
    dateLabel: '3 days ago',
  },
  {
    id: 'demo-5',
    description: 'Workstation Accessories',
    amountInr: 6400,
    type: 'expense',
    category: 'Shopping',
    icon: '🛍️',
    dateLabel: '5 days ago',
  },
];

export default function InteractiveSandbox() {
  const [activeTab, setActiveTab] = useState('ledger'); // 'ledger' | 'budgets' | 'reports'
  const [currency, setCurrency] = useState('INR');
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [filterType, setFilterType] = useState('all');

  // Quick Add state
  const [form, setForm] = useState({
    type: 'expense',
    description: '',
    amount: '',
    category: CATEGORIES.expense[0].name,
  });
  const [formError, setFormError] = useState('');

  // Currency Converter state
  const [convAmount, setConvAmount] = useState('10000');
  const [fromCurr, setFromCurr] = useState('INR');
  const [toCurr, setToCurr] = useState('USD');

  const rate = EXCHANGE_RATES[currency] || 1;
  const convertFromInr = (inr) => inr * rate;

  const totals = useMemo(() => {
    const incomeInr = transactions
      .filter((t) => t.type === 'income')
      .reduce((acc, t) => acc + t.amountInr, 0);
    const expenseInr = transactions
      .filter((t) => t.type === 'expense')
      .reduce((acc, t) => acc + t.amountInr, 0);
    const balanceInr = incomeInr - expenseInr;
    const savingsRate = incomeInr > 0 ? Math.max(0, Math.round((balanceInr / incomeInr) * 100)) : 0;

    return {
      balance: balanceInr * rate,
      income: incomeInr * rate,
      expense: expenseInr * rate,
      savingsRate,
    };
  }, [transactions, rate]);

  const categoryBreakdown = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === 'expense');
    const totalExpenseInr = expenses.reduce((sum, t) => sum + t.amountInr, 0);
    const map = {};

    expenses.forEach((t) => {
      if (!map[t.category]) {
        const meta = CATEGORIES.expense.find((c) => c.name === t.category);
        map[t.category] = {
          name: t.category,
          icon: t.icon,
          color: meta?.color || 'bg-neutral-900',
          amountInr: 0,
        };
      }
      map[t.category].amountInr += t.amountInr;
    });

    return Object.values(map)
      .sort((a, b) => b.amountInr - a.amountInr)
      .map((item) => ({
        ...item,
        displayAmount: item.amountInr * rate,
        percent: totalExpenseInr > 0 ? Math.round((item.amountInr / totalExpenseInr) * 100) : 0,
      }));
  }, [transactions, rate]);

  const filteredTransactions = useMemo(() => {
    if (filterType === 'all') return transactions;
    return transactions.filter((t) => t.type === filterType);
  }, [transactions, filterType]);

  const handleTypeSwitch = (nextType) => {
    setForm({
      ...form,
      type: nextType,
      category: CATEGORIES[nextType][0].name,
    });
    setFormError('');
  };

  const handleAddTransaction = (e) => {
    e.preventDefault();
    const numericAmt = parseFloat(form.amount);
    if (!form.description.trim()) {
      setFormError('Enter a short description.');
      return;
    }
    if (isNaN(numericAmt) || numericAmt <= 0) {
      setFormError('Enter an amount greater than 0.');
      return;
    }

    const catMeta = CATEGORIES[form.type].find((c) => c.name === form.category) || CATEGORIES[form.type][0];
    const amountInr = numericAmt / rate;

    const newTx = {
      id: `demo-${Date.now()}`,
      description: form.description.trim(),
      amountInr,
      type: form.type,
      category: catMeta.name,
      icon: catMeta.icon,
      dateLabel: 'Just now',
    };

    setTransactions((prev) => [newTx, ...prev]);
    setForm((prev) => ({ ...prev, description: '', amount: '' }));
    setFormError('');
  };

  const handleDelete = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const handleReset = () => {
    setTransactions(INITIAL_TRANSACTIONS);
    setFilterType('all');
    setFormError('');
  };

  // Converter math
  const numericConv = parseFloat(convAmount) || 0;
  const convertedResult =
    (numericConv / (EXCHANGE_RATES[fromCurr] || 1)) * (EXCHANGE_RATES[toCurr] || 1);
  const unitRate = (EXCHANGE_RATES[toCurr] || 1) / (EXCHANGE_RATES[fromCurr] || 1);

  return (
    <div className="bg-white border border-neutral-200 rounded-2xl shadow-sm overflow-hidden">
      {/* Top Sandbox Controls */}
      <div className="px-4 sm:px-6 py-4 bg-neutral-50 border-b border-neutral-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('ledger')}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'ledger'
                ? 'bg-neutral-950 text-white'
                : 'bg-white text-neutral-700 border border-neutral-200 hover:bg-neutral-100'
            }`}
          >
            Live Ledger
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('budgets')}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'budgets'
                ? 'bg-neutral-950 text-white'
                : 'bg-white text-neutral-700 border border-neutral-200 hover:bg-neutral-100'
            }`}
          >
            <Lock size={13} className="text-orange-500" /> Budgets
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('reports')}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'reports'
                ? 'bg-neutral-950 text-white'
                : 'bg-white text-neutral-700 border border-neutral-200 hover:bg-neutral-100'
            }`}
          >
            <Lock size={13} className="text-orange-500" /> 6-Month Reports
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-xs font-semibold text-neutral-500">Display Currency:</span>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            aria-label="Sandbox Display Currency"
            className="px-3 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs sm:text-sm font-bold text-neutral-900 focus:outline-none focus:border-orange-500 cursor-pointer"
          >
            {Object.entries(CURRENCY_LABELS).map(([code, label]) => (
              <option key={code} value={code}>
                {label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleReset}
            className="px-3 py-1.5 rounded-lg bg-white border border-neutral-300 text-xs font-semibold text-neutral-700 hover:bg-neutral-100 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            title="Reset demo entries"
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      </div>

      {/* Main Content */}
      {activeTab === 'ledger' ? (
        <div className="p-4 sm:p-6 lg:p-8 space-y-6">
          {/* 3 KPI Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-xl bg-white border border-neutral-200 border-t-4 border-t-neutral-950">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                  Net Balance
                </span>
                <Wallet size={16} className="text-neutral-900" />
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-neutral-950 tracking-tight">
                {formatCurrency(totals.balance, currency)}
              </p>
              <span className="inline-flex items-center gap-1 mt-2 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                Savings Rate: {totals.savingsRate}%
              </span>
            </div>

            <div className="p-5 rounded-xl bg-white border border-neutral-200 border-t-4 border-t-emerald-600">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                  Total Income
                </span>
                <TrendingUp size={16} className="text-emerald-600" />
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-emerald-600 tracking-tight">
                {formatCurrency(totals.income, currency)}
              </p>
              <span className="text-xs text-neutral-500 mt-2 block">
                {transactions.filter((t) => t.type === 'income').length} inflow entries
              </span>
            </div>

            <div className="p-5 rounded-xl bg-white border border-neutral-200 border-t-4 border-t-orange-500">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                  Total Expenses
                </span>
                <TrendingDown size={16} className="text-orange-600" />
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-neutral-950 tracking-tight">
                {formatCurrency(totals.expense, currency)}
              </p>
              <span className="text-xs text-neutral-500 mt-2 block">
                {transactions.filter((t) => t.type === 'expense').length} expense entries
              </span>
            </div>
          </div>

          {/* 2-Column Workspace */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Quick Add + Currency Converter */}
            <div className="lg:col-span-5 space-y-5">
              {/* Quick Add Card */}
              <div className="p-5 rounded-xl bg-neutral-50 border border-neutral-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-extrabold text-neutral-950 text-base">Quick Add (Beta)</h3>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-orange-100 text-orange-700 border border-orange-200">
                    Try Live
                  </span>
                </div>

                <form onSubmit={handleAddTransaction} className="space-y-3.5">
                  <div className="grid grid-cols-2 gap-2 p-1 rounded-lg bg-white border border-neutral-200">
                    <button
                      type="button"
                      onClick={() => handleTypeSwitch('expense')}
                      className={`py-2 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                        form.type === 'expense'
                          ? 'bg-neutral-950 text-white'
                          : 'text-neutral-600 hover:text-neutral-950'
                      }`}
                    >
                      Expense
                    </button>
                    <button
                      type="button"
                      onClick={() => handleTypeSwitch('income')}
                      className={`py-2 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                        form.type === 'income'
                          ? 'bg-emerald-600 text-white'
                          : 'text-neutral-600 hover:text-neutral-950'
                      }`}
                    >
                      Income
                    </button>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1">
                      Description
                    </label>
                    <input
                      type="text"
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      placeholder="e.g. Coffee, Client Milestone"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-neutral-300 text-sm text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1">
                        Amount ({currency})
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        min="0.01"
                        value={form.amount}
                        onChange={(e) => setForm({ ...form, amount: e.target.value })}
                        placeholder="0.00"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-neutral-300 text-sm font-semibold text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:border-orange-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-1">
                        Category
                      </label>
                      <select
                        value={form.category}
                        onChange={(e) => setForm({ ...form, category: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-lg bg-white border border-neutral-300 text-sm text-neutral-950 focus:outline-none focus:border-orange-500"
                      >
                        {CATEGORIES[form.type].map((c) => (
                          <option key={c.name} value={c.name}>
                            {c.icon} {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {formError && (
                    <p className="text-xs font-semibold text-rose-600">{formError}</p>
                  )}

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-lg font-bold text-sm text-white bg-orange-500 hover:bg-orange-600 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Plus size={16} /> Add to Sandbox
                  </button>
                </form>
              </div>

              {/* Quick Currency Converter */}
              <div className="p-5 rounded-xl bg-white border border-neutral-200">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-bold text-neutral-950 text-sm">Currency Converter</h4>
                  <span className="text-[11px] font-medium text-neutral-500">
                    1 {fromCurr} ≈ {unitRate.toFixed(4)} {toCurr}
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="grid grid-cols-12 gap-2 items-center">
                    <input
                      type="number"
                      min="0"
                      value={convAmount}
                      onChange={(e) => setConvAmount(e.target.value)}
                      aria-label="Converter amount"
                      className="col-span-5 px-3 py-2 rounded-lg bg-neutral-50 border border-neutral-300 text-sm font-bold text-neutral-950 focus:outline-none focus:border-orange-500"
                    />
                    <select
                      value={fromCurr}
                      onChange={(e) => setFromCurr(e.target.value)}
                      aria-label="From currency"
                      className="col-span-3 px-2 py-2 rounded-lg bg-white border border-neutral-300 text-xs font-bold text-neutral-900"
                    >
                      {Object.keys(EXCHANGE_RATES).map((code) => (
                        <option key={code} value={code}>
                          {code}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => {
                        setFromCurr(toCurr);
                        setToCurr(fromCurr);
                      }}
                      aria-label="Swap currencies"
                      className="col-span-1 flex items-center justify-center p-2 rounded-lg border border-neutral-200 text-neutral-700 hover:bg-neutral-100 cursor-pointer"
                    >
                      <ArrowLeftRight size={14} />
                    </button>
                    <select
                      value={toCurr}
                      onChange={(e) => setToCurr(e.target.value)}
                      aria-label="To currency"
                      className="col-span-3 px-2 py-2 rounded-lg bg-white border border-neutral-300 text-xs font-bold text-neutral-900"
                    >
                      {Object.keys(EXCHANGE_RATES).map((code) => (
                        <option key={code} value={code}>
                          {code}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="px-3.5 py-2.5 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-between">
                    <span className="text-xs font-semibold text-emerald-800">Converted Total</span>
                    <span className="text-base font-extrabold text-emerald-700">
                      {formatCurrency(convertedResult, toCurr)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Live Feed + Category Spending Breakdown */}
            <div className="lg:col-span-7 space-y-5">
              {/* Feed */}
              <div className="p-5 rounded-xl bg-white border border-neutral-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <h3 className="font-extrabold text-neutral-950 text-base">Live Transaction Feed</h3>
                  <div className="flex items-center gap-1.5">
                    {['all', 'income', 'expense'].map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setFilterType(type)}
                        className={`px-3 py-1 rounded-md text-xs font-bold capitalize transition-colors cursor-pointer ${
                          filterType === type
                            ? 'bg-neutral-950 text-white'
                            : 'bg-neutral-100 text-neutral-600 hover:text-neutral-950'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {filteredTransactions.length === 0 ? (
                  <div className="py-10 text-center border border-dashed border-neutral-200 rounded-xl">
                    <p className="text-sm font-semibold text-neutral-800">No entries match this filter</p>
                    <p className="text-xs text-neutral-500 mt-1">
                      Add a new entry on the left or reset the sandbox.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                    {filteredTransactions.map((tx) => {
                      const isIncome = tx.type === 'income';
                      return (
                        <div
                          key={tx.id}
                          className="flex items-center justify-between p-3 rounded-xl bg-neutral-50 border border-neutral-200 hover:border-neutral-300 transition-colors"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className={`w-9 h-9 rounded-lg flex items-center justify-center text-base shrink-0 border ${
                                isIncome
                                  ? 'bg-emerald-50 border-emerald-200'
                                  : 'bg-white border-neutral-200'
                              }`}
                            >
                              {tx.icon}
                            </span>
                            <div className="min-w-0">
                              <p className="font-bold text-neutral-950 text-sm truncate">
                                {tx.description}
                              </p>
                              <p className="text-xs text-neutral-500">
                                {tx.category} • {tx.dateLabel}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2.5 shrink-0 ml-3">
                            <span
                              className={`text-sm font-extrabold ${
                                isIncome ? 'text-emerald-600' : 'text-neutral-950'
                              }`}
                            >
                              {isIncome ? '+' : '-'}
                              {formatCurrency(convertFromInr(tx.amountInr), currency)}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleDelete(tx.id)}
                              aria-label={`Delete ${tx.description}`}
                              className="p-1.5 rounded-md text-neutral-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Live Category Breakdown */}
              <div className="p-5 rounded-xl bg-white border border-neutral-200">
                <div className="flex items-center justify-between mb-3.5">
                  <h3 className="font-extrabold text-neutral-950 text-sm">Category Spending Breakdown</h3>
                  <span className="text-xs font-semibold text-neutral-500">Updates live</span>
                </div>

                {categoryBreakdown.length === 0 ? (
                  <p className="text-xs text-neutral-500 py-3">Add an expense to see category share.</p>
                ) : (
                  <div className="space-y-3">
                    {categoryBreakdown.slice(0, 4).map((cat) => (
                      <div key={cat.name} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-neutral-800">
                            {cat.icon} {cat.name}
                          </span>
                          <span className="font-bold text-neutral-950">
                            {formatCurrency(cat.displayAmount, currency)} ({cat.percent}%)
                          </span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-neutral-100 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${cat.color} transition-all duration-300`}
                            style={{ width: `${cat.percent}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Locked Full-App Feature Previews (Budgets & 6-Month Reports) */
        <div className="p-6 sm:p-10 text-center max-w-2xl mx-auto">
          <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-200 text-orange-600 flex items-center justify-center mx-auto mb-4">
            {activeTab === 'budgets' ? <Target size={22} /> : <BarChart3 size={22} />}
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-neutral-950">
            {activeTab === 'budgets'
              ? 'Monthly Category Budgets Live in the Full Dashboard'
              : '6-Month Trend Analytics & CSV Export Live in the Full Dashboard'}
          </h3>
          <p className="text-sm text-neutral-600 mt-2 leading-relaxed">
            {activeTab === 'budgets'
              ? 'Set monthly ceilings per expense category, monitor remaining buffers in real time, and get visual alerts before overspending.'
              : 'Compare 6-month income vs. expense cash flow, explore interactive category breakdowns, and export your full ledger to CSV anytime.'}
          </p>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/login?mode=signup"
              className="px-6 py-3 rounded-lg text-sm font-bold text-white bg-orange-500 hover:bg-orange-600 transition-colors inline-flex items-center gap-2"
            >
              Create Free Account to Unlock <ArrowRight size={16} />
            </Link>
            <button
              type="button"
              onClick={() => setActiveTab('ledger')}
              className="px-5 py-3 rounded-lg text-sm font-semibold text-neutral-800 border border-neutral-300 hover:bg-neutral-50 transition-colors cursor-pointer"
            >
              Back to Live Ledger
            </button>
          </div>
        </div>
      )}

      {/* Persistent Sandbox Footer Strip */}
      <div className="px-5 py-4 bg-neutral-950 text-white flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs sm:text-sm text-neutral-300 text-center sm:text-left">
          <span className="font-bold text-white">Beta Sandbox:</span> Entries stay in your browser only. Sign up free to save your ledger and unlock budgets & reports.
        </p>
        <Link
          href="/login?mode=signup"
          className="px-4 py-2 rounded-lg text-xs sm:text-sm font-bold bg-orange-500 hover:bg-orange-600 text-white transition-colors shrink-0 inline-flex items-center gap-1.5"
        >
          Unlock Full Dashboard <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
