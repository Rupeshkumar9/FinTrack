import Link from 'next/link';
import LandingHeader from '@/components/landing/LandingHeader';
import InteractiveSandbox from '@/components/landing/InteractiveSandbox';
import FooterAuthLink from '@/components/landing/FooterAuthLink';
import {
  TrendingUp,
  Target,
  BarChart3,
  ShieldCheck,
  Zap,
  ArrowRight,
  Globe2,
  CheckCircle2,
  Wallet,
} from 'lucide-react';

export const metadata = {
  title: 'FinTrack — Clean Personal Finance, Budgets & Expense Tracker',
  description:
    'Track daily expenses, set monthly category budgets, convert currencies, and monitor 6-month cash flow trends in a fast, private personal ledger.',
};

const TRUST_METRICS = [
  { value: '100% Free', label: 'Zero Ads & No Hidden Tiers', accent: 'text-neutral-950' },
  { value: 'Private Ledger', label: 'Your Data Stays Strictly Yours', accent: 'text-emerald-600' },
  { value: 'Multi-Currency', label: 'INR, USD, EUR & GBP Ready', accent: 'text-orange-600' },
  { value: 'Real-Time', label: 'Budgets & 6-Month Trends', accent: 'text-neutral-950' },
];

const FEATURES = [
  {
    title: 'Smart Transaction Ledger',
    description:
      'Filter by income, expense, category, or date range. Search instantly and browse records cleanly with fast pagination.',
    icon: TrendingUp,
    badgeClass: 'bg-emerald-50 text-emerald-600 border-emerald-200',
  },
  {
    title: 'Monthly Category Budgets',
    description:
      'Set monthly spending limits for each category. Visual progress meters alert you before you cross your target ceiling.',
    icon: Target,
    badgeClass: 'bg-orange-50 text-orange-600 border-orange-200',
  },
  {
    title: '6-Month Trends & CSV Export',
    description:
      'Compare monthly income against expenses, review spending mix charts, and download your full ledger as a CSV anytime.',
    icon: BarChart3,
    badgeClass: 'bg-neutral-100 text-neutral-900 border-neutral-200',
  },
  {
    title: 'Multi-Currency Support',
    description:
      'Choose INR (₹), USD ($), EUR (€), or GBP (£) for your account so every dashboard card, chart, and report matches your currency.',
    icon: Globe2,
    badgeClass: 'bg-orange-50 text-orange-600 border-orange-200',
  },
  {
    title: 'Custom Categories & Tags',
    description:
      'Organize spending around your real life with custom category icons, color markers, and dedicated income or expense types.',
    icon: Zap,
    badgeClass: 'bg-emerald-50 text-emerald-600 border-emerald-200',
  },
  {
    title: 'Private & Yours by Design',
    description:
      'Your financial records remain isolated to your account with hashed credentials, protected sessions, and zero third-party ad tracking.',
    icon: ShieldCheck,
    badgeClass: 'bg-neutral-100 text-neutral-900 border-neutral-200',
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Create Your Free Ledger',
    description:
      'Sign up in seconds, pick your home currency, and start with ready-made income and expense categories.',
  },
  {
    step: '02',
    title: 'Log Expenses & Set Ceilings',
    description:
      'Record daily transactions from Quick Add and set monthly category budgets to keep spending on track.',
  },
  {
    step: '03',
    title: 'Review Trends & Export Anytime',
    description:
      'Monitor your savings rate, compare 6-month cash flow, and export clean CSV backups whenever you need them.',
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-neutral-950 flex flex-col selection:bg-orange-500 selection:text-white">
      {/* Header */}
      <LandingHeader />

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <section className="pt-14 pb-16 sm:pt-20 sm:pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs sm:text-sm font-semibold text-emerald-800 mb-7">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Clarity-First Personal Finance Tracker</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-neutral-950 leading-[1.1] max-w-4xl mx-auto">
            Take Complete Control of{' '}
            <span className="text-orange-500">Your Everyday Money</span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-neutral-600 mt-6 mb-9 leading-relaxed">
            Log income and expenses in seconds, set smart monthly budgets, convert currencies on the fly, and see exactly where your cash flow goes — without clutter or ads.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              href="/login?mode=signup"
              className="w-full sm:w-auto px-7 py-3.5 rounded-lg text-sm sm:text-base font-bold text-white bg-orange-500 hover:bg-orange-600 transition-colors inline-flex items-center justify-center gap-2"
            >
              Start Tracking Free <ArrowRight size={18} />
            </Link>
            <a
              href="#sandbox"
              className="w-full sm:w-auto px-7 py-3.5 rounded-lg text-sm sm:text-base font-bold text-neutral-950 bg-white hover:bg-neutral-50 border border-neutral-950 transition-colors inline-flex items-center justify-center gap-2"
            >
              Try Live Sandbox (Beta)
            </a>
          </div>

          {/* Trust Metrics Bar */}
          <div className="mt-14 pt-10 border-t border-neutral-200 grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto text-center">
            {TRUST_METRICS.map((metric) => (
              <div key={metric.value} className="px-2">
                <p className={`text-xl sm:text-2xl font-extrabold tracking-tight ${metric.accent}`}>
                  {metric.value}
                </p>
                <p className="text-xs font-medium text-neutral-500 mt-1">{metric.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Beta Sandbox Section */}
        <section id="sandbox" className="py-16 px-4 sm:px-6 lg:px-8 bg-neutral-50 border-y border-neutral-200">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-orange-600">
                  Interactive Sandbox • Beta
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-950 mt-1.5 tracking-tight">
                  Test the FinTrack Workspace Live
                </h2>
                <p className="text-sm sm:text-base text-neutral-600 mt-1.5 max-w-2xl">
                  Add or remove sample entries, convert currencies, and watch balances update instantly. Sign up free to save your ledger and unlock budgets & 6-month reports.
                </p>
              </div>

              <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg self-start md:self-auto">
                <CheckCircle2 size={14} /> No sign-up required to test
              </div>
            </div>

            <InteractiveSandbox />
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-extrabold uppercase tracking-widest text-orange-600">
              Built for Everyday Clarity
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-950 mt-2 tracking-tight">
              Everything You Need to Manage Money Well
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 mt-3">
              Clean structure, fast entry, and practical insights designed to help you spend intentionally and grow savings.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="p-6 rounded-2xl bg-white border border-neutral-200 hover:border-neutral-950 transition-colors flex flex-col"
                >
                  <div
                    className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-5 ${feature.badgeClass}`}
                  >
                    <Icon size={21} />
                  </div>
                  <h3 className="text-lg font-extrabold text-neutral-950 mb-2">{feature.title}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-16 px-4 sm:px-6 lg:px-8 bg-neutral-50 border-y border-neutral-200">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-xl mx-auto mb-12">
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
                Simple Workflow
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-950 mt-2 tracking-tight">
                From First Expense to Full Clarity in 3 Steps
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {WORKFLOW_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="p-6 rounded-2xl bg-white border border-neutral-200 flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-block text-xs font-extrabold tracking-widest text-orange-600 bg-orange-50 border border-orange-200 px-2.5 py-1 rounded-md mb-4">
                      STEP {item.step}
                    </span>
                    <h3 className="text-lg font-extrabold text-neutral-950 mb-2">{item.title}</h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA Banner */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto rounded-2xl bg-neutral-950 text-white p-8 sm:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-emerald-400 mb-3">
                Free Personal Account
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                Ready for the Full FinTrack Dashboard?
              </h2>
              <p className="text-sm sm:text-base text-neutral-300 mt-3 leading-relaxed">
                Move beyond the beta sandbox — save unlimited transactions, set category budgets, view 6-month charts, and export CSV reports anytime.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
              <Link
                href="/login?mode=signup"
                className="px-6 py-3.5 rounded-lg text-sm font-bold text-white bg-orange-500 hover:bg-orange-600 transition-colors inline-flex items-center justify-center gap-2"
              >
                Create Free Account <ArrowRight size={16} />
              </Link>
              <Link
                href="/login"
                className="px-6 py-3.5 rounded-lg text-sm font-bold text-white border border-neutral-700 hover:border-white transition-colors text-center"
              >
                Sign In
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-neutral-200 bg-white py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-5 text-sm text-neutral-600">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-md bg-neutral-950 text-white flex items-center justify-center">
              <Wallet size={14} />
            </div>
            <span className="font-extrabold text-neutral-950">FinTrack</span>
            <span className="text-xs text-neutral-400">
              © {new Date().getFullYear()} All rights reserved.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm font-medium">
            <a href="#sandbox" className="hover:text-neutral-950 transition-colors">
              Live Sandbox
            </a>
            <a href="#features" className="hover:text-neutral-950 transition-colors">
              Features
            </a>
            <Link href="/blog" className="hover:text-neutral-950 transition-colors">
              Blog
            </Link>
            <FooterAuthLink />
          </div>
        </div>
      </footer>
    </div>
  );
}
