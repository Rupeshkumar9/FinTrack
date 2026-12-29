import Link from 'next/link';
import LandingHeader from '@/components/landing/LandingHeader';
import FooterAuthLink from '@/components/landing/FooterAuthLink';
import ScrollReveal from '@/components/landing/ScrollReveal';
import TaglineReveal from '@/components/landing/TaglineReveal';
import FaqSection from '@/components/landing/FaqSection';
import {
  TrendingUp,
  Target,
  BarChart3,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Wallet,
  Eye,
  Download,
} from 'lucide-react';

export const metadata = {
  title: 'FinTrack | Personal Finance, Budgets & Expense Tracker',
  description:
    'Track daily expenses, set monthly category budgets, and monitor six month cash flow trends in a private personal ledger. Try guest mode with zero signup.',
};

const PROOF_ITEMS = [
  { value: 'Free', label: 'No ads or hidden plans', colorClass: 'text-neutral-950' },
  { value: '4 currencies', label: 'INR, USD, EUR, and GBP', colorClass: 'text-emerald-700' },
  { value: 'CSV export', label: 'Take your ledger anywhere', colorClass: 'text-orange-600' },
  { value: 'Private', label: 'Scoped to your account', colorClass: 'text-neutral-950' },
];

const PREVIEW_BUDGETS = [
  { name: 'Transport', spent: '₹2,150', limit: '₹3,800', pct: 57, status: 'On pace', bar: 'bg-emerald-600' },
  { name: 'Food and dining', spent: '₹8,895', limit: '₹10,000', pct: 89, status: 'Near limit', bar: 'bg-orange-500' },
  { name: 'Shopping', spent: '₹11,410', limit: '₹10,000', pct: 100, status: 'Over limit', bar: 'bg-rose-600' },
];

const PREVIEW_BARS = [
  { month: 'Jul', inc: 78, exp: 38 },
  { month: 'Aug', inc: 66, exp: 40 },
  { month: 'Sep', inc: 72, exp: 36 },
  { month: 'Oct', inc: 88, exp: 42 },
  { month: 'Nov', inc: 80, exp: 68 },
  { month: 'Dec', inc: 92, exp: 52 },
];

const PROBLEMS = [
  'Scattered receipts and notes across banking apps and spreadsheets',
  'Discovering you overspent in a category only after the month ends',
  'Unclear savings rate because income and expenses live in different places',
  'Manual formulas that break whenever you add a new category or currency',
];

const SOLUTIONS = [
  'One searchable ledger filtered by type, category, and date range',
  'Monthly budget ceilings that warn at 80 percent before you cross your limit',
  'Live balance, income, expenses, and savings rate updated on every entry',
  'Built in support for INR, USD, EUR, and GBP plus clean CSV backup',
];

const BENEFITS = [
  {
    title: 'Catch overspending before the month closes',
    description:
      'Set monthly spending limits per category and see remaining buffers move with every logged expense.',
    icon: Target,
    badgeClass: 'bg-orange-50 text-orange-600 border-orange-200',
  },
  {
    title: 'Find any past payment in seconds',
    description:
      'Search by description and filter by income, expense, category, or exact dates across your full paginated ledger.',
    icon: TrendingUp,
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    title: 'Spot six month cash flow patterns fast',
    description:
      'Compare monthly income against expenses, track net savings bars, and see your top spending categories ranked clearly.',
    icon: BarChart3,
    badgeClass: 'bg-neutral-100 text-neutral-900 border-neutral-200',
  },
  {
    title: 'Own your financial history outright',
    description:
      'Keep records isolated to your signed in account with hashed passwords and export a full CSV copy whenever you want.',
    icon: ShieldCheck,
    badgeClass: 'bg-neutral-100 text-neutral-900 border-neutral-200',
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Preview or create your ledger',
    description:
      'Explore guest mode right away or sign up in under a minute and choose INR, USD, EUR, or GBP.',
  },
  {
    step: '02',
    title: 'Log transactions and set limits',
    description:
      'Add daily income or expenses from Quick Add, tag custom categories, and assign monthly budget ceilings.',
  },
  {
    step: '03',
    title: 'Review trends and export backups',
    description:
      'Check your savings rate, compare six months of cash flow, and download clean CSV spreadsheets anytime.',
  },
];

const FAQ_ITEMS = [
  {
    id: 'faq-guest-mode',
    question: 'How does guest mode work?',
    answer:
      'Open guest mode from any button on this page to enter the full FinTrack dashboard with sample transactions, budgets, categories, and six month reports. You do not need an account or password to explore every screen.',
  },
  {
    id: 'faq-guest-storage',
    question: 'Are edits I make in guest mode saved?',
    answer:
      'Yes. Any sample entries, budgets, or categories you add or edit in guest mode are saved locally in your own browser so they stay across page reloads. You can wipe those edits and restore the original demo data anytime with the Reset data button in the top guest banner.',
  },
  {
    id: 'faq-pricing',
    question: 'Is FinTrack free to use?',
    answer:
      'Yes. You can create a personal account and track unlimited transactions, monthly category budgets, custom categories, and six month trend reports without ads or hidden fees.',
  },
  {
    id: 'faq-currencies',
    question: 'Which currencies are supported?',
    answer:
      'FinTrack supports INR, USD, EUR, and GBP. Pick your preferred currency when creating your account so every dashboard card, budget bar, and chart displays the right symbol and formatting.',
  },
  {
    id: 'faq-privacy',
    question: 'Who can see my financial data?',
    answer:
      'Only your signed in account can view or modify your personal ledger. Passwords are stored hashed, API routes require authenticated session tokens, and your data is never shared with third party ad networks.',
  },
  {
    id: 'faq-export',
    question: 'Can I export my transactions?',
    answer:
      'Yes. Open the Reports page in either your account or guest mode and select Export CSV Ledger to download a clean spreadsheet copy of your transactions anytime.',
  },
  {
    id: 'faq-start',
    question: 'How fast can I switch from guest mode to a real account?',
    answer:
      'Click Sign in or Create account in the guest banner whenever you are ready. Setting up your private ledger takes under a minute and starts clean with your chosen currency.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-neutral-950 flex flex-col selection:bg-orange-500 selection:text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-3 focus:py-2 focus:rounded-lg focus:bg-neutral-950 focus:text-white button-sm"
      >
        Skip to content
      </a>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <LandingHeader />

      <main id="main-content" className="flex-1">
        {/* 1. Hero Section */}
        <section className="pt-12 pb-12 sm:pt-16 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 caption-3 text-emerald-800 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-600" />
            <span>Personal expense tracking and budgets</span>
          </div>

          <h1 className="heading-2 max-w-[680px] mx-auto leading-[1.18]">
            <span className="block hero-heading-gradient hero-line-animate">
              See where your money goes
            </span>
            <span className="block hero-heading-gradient hero-line-animate hero-line-delay-1">
              without spreadsheet clutter
            </span>
          </h1>

          <p className="body-3 max-w-[680px] mx-auto text-neutral-600 mt-6 mb-8 leading-relaxed">
            Log daily income and expenses, set monthly category budgets, and review six month cash flow in one private ledger built for calm decisions.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/login?mode=signup"
              className="w-full sm:w-auto px-4 py-2 rounded-lg button-md text-white bg-orange-500 hover:bg-orange-600 active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 inline-flex items-center justify-center gap-2"
            >
              <span>Start tracking free</span>
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/dashboard?mode=guest"
              className="w-full sm:w-auto px-4 py-2 rounded-lg button-md text-neutral-900 bg-white hover:bg-neutral-100 border border-neutral-300 active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 inline-flex items-center justify-center gap-2"
            >
              <Eye size={17} />
              <span>Open guest mode</span>
            </Link>
          </div>

          <p className="caption-2 text-neutral-500 mt-4">
            Free personal account. No sign up needed to explore guest mode.
          </p>

          {/* Factual Proof Strip */}
          <div className="mt-10 pt-6 border-t border-neutral-200 grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto text-center">
            {PROOF_ITEMS.map((item) => (
              <div key={item.value} className="px-2">
                <p className={`text-xl font-bold tracking-tight ${item.colorClass}`}>
                  {item.value}
                </p>
                <p className="caption-2 text-neutral-500 mt-1">{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Full App Preview Section */}
        <section
          id="preview"
          aria-labelledby="preview-heading"
          className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-neutral-50 border-y border-neutral-200"
        >
          <ScrollReveal className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
              <div className="max-w-[680px]">
                <span className="caption-3 uppercase tracking-widest text-orange-600">
                  Interactive guest demo
                </span>
                <h2 id="preview-heading" className="heading-3 text-neutral-950 mt-2">
                  Explore the real dashboard before you sign up
                </h2>
                <p className="body-3 text-neutral-600 mt-3">
                  Guest mode opens every screen with sample data so you can try budgets, filters, charts, and CSV exports before creating an account.
                </p>
              </div>

              <Link
                href="/dashboard?mode=guest"
                className="px-4 py-2 rounded-lg button-sm text-white bg-neutral-950 hover:bg-neutral-800 active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 inline-flex items-center justify-center gap-2 self-start md:self-auto shrink-0"
              >
                <Eye size={16} />
                <span>Launch guest dashboard</span>
                <ArrowRight size={15} />
              </Link>
            </div>

            {/* Layered Dashboard Snapshot */}
            <div className="rounded-3xl bg-white border border-neutral-200 p-4 sm:p-6 space-y-6">
              {/* Top Window Strip */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-neutral-200">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-neutral-950 text-white flex items-center justify-center">
                    <Wallet size={15} />
                  </div>
                  <div>
                    <p className="title-4 text-neutral-950">FinTrack Overview</p>
                    <p className="caption-5 text-neutral-500">Sample INR ledger loaded in guest mode</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-lg bg-orange-50 border border-orange-200 caption-3 text-orange-700">
                    Guest preview
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-neutral-100 border border-neutral-200 caption-4 text-neutral-700">
                    <Download size={12} /> CSV ready
                  </span>
                </div>
              </div>

              {/* 4 KPI Cards (flat, all-around borders) */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200">
                  <p className="caption-4 text-neutral-500">Total balance</p>
                  <p className="heading-5 text-neutral-950 mt-1">₹41,457</p>
                  <p className="caption-5 text-neutral-500 mt-1">Net this month</p>
                </div>
                <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200">
                  <p className="caption-4 text-neutral-500">Total income</p>
                  <p className="heading-5 text-emerald-700 mt-1">₹91,550</p>
                  <p className="caption-5 text-neutral-500 mt-1">4 recorded inflows</p>
                </div>
                <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200">
                  <p className="caption-4 text-neutral-500">Total expenses</p>
                  <p className="heading-5 text-rose-600 mt-1">₹50,093</p>
                  <p className="caption-5 text-neutral-500 mt-1">12 recorded outflows</p>
                </div>
                <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200">
                  <p className="caption-4 text-neutral-500">Savings rate</p>
                  <p className="heading-5 text-orange-600 mt-1">45.3%</p>
                  <p className="caption-5 text-neutral-500 mt-1">Target above 20%</p>
                </div>
              </div>

              {/* Preview Charts + Budgets */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* 6 Month Cash Flow Visual */}
                <div className="lg:col-span-7 p-4 sm:p-6 rounded-xl bg-neutral-50 border border-neutral-200 flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="title-3 text-neutral-950">Six month cash flow</h3>
                      <p className="caption-5 text-neutral-500">Income compared with monthly expenses</p>
                    </div>
                    <div className="flex items-center gap-4 caption-5 text-neutral-600">
                      <span className="inline-flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-emerald-600" /> Income
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-rose-500" /> Expense
                      </span>
                    </div>
                  </div>

                  <div className="h-48 flex items-end justify-between gap-3 pt-4 border-b border-neutral-200 pb-3">
                    {PREVIEW_BARS.map((bar) => (
                      <div key={bar.month} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                        <div className="w-full flex items-end justify-center gap-1 h-full">
                          <div
                            className="w-3 sm:w-4 rounded-t-md bg-emerald-600"
                            style={{ height: `${bar.inc}%` }}
                          />
                          <div
                            className="w-3 sm:w-4 rounded-t-md bg-rose-500"
                            style={{ height: `${bar.exp}%` }}
                          />
                        </div>
                        <span className="caption-5 text-neutral-500">{bar.month}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Budget Alerts Visual */}
                <div className="lg:col-span-5 p-4 sm:p-6 rounded-xl bg-neutral-50 border border-neutral-200 flex flex-col justify-between">
                  <div>
                    <h3 className="title-3 text-neutral-950">Category budget meters</h3>
                    <p className="caption-5 text-neutral-500 mb-6">Live safe, warning, and over limit states</p>

                    <div className="space-y-4">
                      {PREVIEW_BUDGETS.map((item) => (
                        <div key={item.name} className="space-y-1">
                          <div className="flex items-center justify-between caption-2">
                            <span className="body-4 text-neutral-900">{item.name}</span>
                            <span className="caption-4 text-neutral-600">
                              {item.spent} of {item.limit}
                            </span>
                          </div>
                          <div className="w-full h-2 rounded-full bg-neutral-200 overflow-hidden">
                            <div
                              className={`h-full rounded-full ${item.bar}`}
                              style={{ width: `${item.pct}%` }}
                            />
                          </div>
                          <p className="caption-5 text-neutral-500">{item.status}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-neutral-200 flex items-center justify-between">
                    <span className="caption-5 text-neutral-500">All 5 pages live in guest mode</span>
                    <Link
                      href="/dashboard?mode=guest"
                      className="caption-3 text-orange-600 hover:text-orange-700 inline-flex items-center gap-1"
                    >
                      Try it now <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* 3. Problem to Solution Section */}
        <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <ScrollReveal>
            <div className="text-center max-w-[680px] mx-auto mb-12">
              <span className="caption-3 uppercase tracking-widest text-orange-600">
                Why people switch
              </span>
              <h2 className="heading-3 text-neutral-950 mt-2">
                Stop guessing where your monthly budget went
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 sm:p-8 rounded-2xl bg-neutral-50 border border-neutral-200">
                <p className="caption-3 uppercase tracking-wider text-neutral-500 mb-4">
                  Without FinTrack
                </p>
                <ul className="space-y-4">
                  {PROBLEMS.map((text) => (
                    <li key={text} className="flex items-start gap-3">
                      <XCircle size={18} className="text-rose-500 shrink-0 mt-0.5" />
                      <span className="body-6 text-neutral-700">{text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-white border border-neutral-950">
                <p className="caption-3 uppercase tracking-wider text-emerald-700 mb-4">
                  With FinTrack
                </p>
                <ul className="space-y-4">
                  {SOLUTIONS.map((text) => (
                    <li key={text} className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                      <span className="body-6 text-neutral-900">{text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* 4. Mandatory Tagline Reveal Section (SKILL.md B11) */}
        <TaglineReveal />

        {/* 5. Benefits Section (Outcome Driven) */}
        <section id="features" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <ScrollReveal>
            <div className="text-center max-w-[680px] mx-auto mb-12">
              <span className="caption-3 uppercase tracking-widest text-orange-600">
                Built for daily clarity
              </span>
              <h2 className="heading-3 text-neutral-950 mt-2">
                Practical outcomes on every page
              </h2>
              <p className="body-3 text-neutral-600 mt-3">
                Fast entry, honest numbers, and simple controls designed to help you keep more of what you earn.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {BENEFITS.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div
                    key={benefit.title}
                    className="p-6 sm:p-8 rounded-2xl bg-white border border-neutral-200 hover:border-neutral-950 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col"
                  >
                    <div
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-6 ${benefit.badgeClass}`}
                    >
                      <Icon size={20} />
                    </div>
                    <h3 className="heading-6 text-neutral-950 mb-2">{benefit.title}</h3>
                    <p className="body-6 text-neutral-600 leading-relaxed">{benefit.description}</p>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </section>

        {/* 6. How It Works Section */}
        <section
          id="how-it-works"
          className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white border-t border-neutral-200"
        >
          <ScrollReveal className="max-w-6xl mx-auto">
            <div className="text-center max-w-[680px] mx-auto mb-12">
              <span className="caption-3 uppercase tracking-widest text-emerald-700">
                Three simple steps
              </span>
              <h2 className="heading-3 text-neutral-950 mt-2">
                From first entry to monthly clarity
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {WORKFLOW_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="p-6 rounded-2xl bg-neutral-50 border border-neutral-200 flex flex-col"
                >
                  <span className="inline-block self-start caption-3 tracking-widest text-orange-700 bg-orange-50 border border-orange-200 px-2 py-1 rounded-md mb-4">
                    Step {item.step}
                  </span>
                  <h3 className="heading-6 text-neutral-950 mb-2">{item.title}</h3>
                  <p className="body-6 text-neutral-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </section>

        {/* 7. FAQ Section */}
        <FaqSection items={FAQ_ITEMS} />

        {/* 8. Final CTA and Risk Reversal */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <ScrollReveal>
            <div className="max-w-5xl mx-auto rounded-2xl bg-[#181818] text-white p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="max-w-xl">
                <span className="caption-3 uppercase tracking-wider text-emerald-400">
                  Free personal ledger
                </span>
                <h2 className="heading-3 text-white mt-2">
                  Ready to track every rupee cleanly?
                </h2>
                <p className="body-3 text-neutral-300 mt-3 leading-relaxed">
                  Create your free account in under a minute, or open guest mode first to inspect the full dashboard with zero commitment.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
                <Link
                  href="/login?mode=signup"
                  className="px-4 py-2 rounded-lg button-md text-white bg-orange-500 hover:bg-orange-600 active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] inline-flex items-center justify-center gap-2"
                >
                  <span>Start tracking free</span>
                  <ArrowRight size={16} />
                </Link>
                <Link
                  href="/dashboard?mode=guest"
                  className="px-4 py-2 rounded-lg button-md text-white border border-neutral-600 hover:border-white active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] text-center"
                >
                  Open guest mode
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-neutral-200 bg-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 caption-2 text-neutral-600">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-neutral-950 text-white flex items-center justify-center">
              <Wallet size={14} />
            </div>
            <span className="body-4 text-neutral-950">FinTrack</span>
            <span className="caption-5 text-neutral-500">
              {new Date().getFullYear()} All rights reserved.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 caption-1">
            <a href="#preview" className="hover:text-neutral-950 transition-colors">
              Preview
            </a>
            <Link href="/dashboard?mode=guest" className="hover:text-neutral-950 transition-colors">
              Guest mode
            </Link>
            <a href="#faq" className="hover:text-neutral-950 transition-colors">
              FAQ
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
