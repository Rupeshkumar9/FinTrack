import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';
import promptSync from 'prompt-sync';

const prompt = promptSync({ sigint: true });
const env = process.env.NODE_ENV || 'development';
dotenv.config({ path: `.env.${env}` });
dotenv.config();

const prisma = new PrismaClient();

const SAMPLE_POSTS = [
  {
    title: 'How the 50/30/20 Budget Rule Works in Real Life',
    slug: '50-30-20-budget-rule-in-real-life',
    category: 'Budgeting',
    readTime: 5,
    publishedAt: new Date('2026-12-08T09:00:00Z'),
    excerpt:
      'A practical breakdown of dividing take-home income into needs, wants, and savings without tracking every single coffee.',
    content: `Most budgets fail because they feel like punishment. When every small purchase triggers guilt, people abandon their spreadsheet within two weeks.

The 50/30/20 framework stays popular for a simple reason: it gives your money three clear jobs instead of thirty micro-rules.

## 1. 50% for Essential Needs
Rent, groceries, utilities, transit, insurance, and minimum debt payments belong here. If your essentials currently exceed 50% of net income, treat that number as a diagnostic signal rather than a failure — it shows exactly where fixed-cost adjustments have the highest impact.

## 2. 30% for Flexible Wants
Dining out, streaming subscriptions, weekend travel, and hobbies live in this bucket. Giving wants an explicit ceiling removes guilt when you spend inside that boundary.

## 3. 20% for Savings & Debt Paydown
Emergency reserves, long-term investments, and extra principal payments go here first. Automate this slice on payday so saving happens before lifestyle inflation absorbs the surplus.

## Putting It Into Practice with FinTrack
Create category ceilings for your top five variable expenses inside Monthly Budgets. Watching those meters cross 60% and 80% mid-month helps you adjust before overspending happens.`,
  },
  {
    title: '6-Month Cash Flow Reviews: What Your Trends Actually Tell You',
    slug: 'six-month-cash-flow-reviews',
    category: 'Cash Flow',
    readTime: 4,
    publishedAt: new Date('2026-12-04T09:00:00Z'),
    excerpt:
      'Single-month snapshots hide seasonal spikes. Looking across six months reveals your true savings velocity and baseline burn rate.',
    content: `Checking your bank balance daily tells you what you have today, but it rarely explains why some months feel effortless while others feel tight.

A rolling 6-month view smooths out one-off events like annual insurance renewals, festival gifts, or irregular freelance invoices.

## Spot Your True Baseline Spend
Compare your lowest-spend month against your highest-spend month over the last two quarters. The average between them is far more realistic for planning than an idealized "no-spend" week.

## Track Savings Rate Alongside Balance
Absolute balance rises and falls with pay cycles. Savings rate — the percentage of monthly inflow you keep after expenses — measures financial momentum cleanly regardless of income size.

## Export and Audit Quarterly
Every quarter, export your transaction ledger to CSV and sort expenses from largest to smallest. Usually three recurring items account for half of avoidable drift.`,
  },
  {
    title: 'Debt Avalanche vs. Snowball: Choosing the Right Payoff Engine',
    slug: 'debt-avalanche-vs-snowball-strategy',
    category: 'Debt Strategy',
    readTime: 6,
    publishedAt: new Date('2026-11-28T09:00:00Z'),
    excerpt:
      'Compare mathematical interest savings against fast psychological wins so you can pick a payoff plan you will actually finish.',
    content: `When juggling multiple credit cards or loans, deciding which balance gets your extra monthly rupee or dollar matters almost as much as the payment itself.

## The Debt Avalanche (Lowest Total Interest)
Pay minimums on every account, then direct every extra rupee toward the debt with the highest APR. Once that balance hits zero, roll its payment into the next-highest rate. Mathematically, this minimizes total interest paid and shortens total payoff time.

## The Debt Snowball (Fastest Momentum)
Pay minimums on all accounts, then attack the smallest balance first regardless of interest rate. Closing an entire account in month two or three builds real momentum when multiple due dates feel overwhelming.

## Which One Wins?
If the APR spread between your debts is large (for example, a 36% card vs. an 8% loan), Avalanche saves meaningful money. If several balances share similar rates, Snowball keeps motivation high.`,
  },
  {
    title: 'Building a 6-Month Emergency Buffer Without Freezing Your Life',
    slug: 'building-six-month-emergency-buffer',
    category: 'Saving',
    readTime: 5,
    publishedAt: new Date('2026-11-20T09:00:00Z'),
    excerpt:
      'How to calculate your lean monthly survival number and fund a resilient safety net in realistic milestones.',
    content: `Advice to "save six months of expenses" sounds intimidating if you multiply your full current lifestyle by six. Start smaller and measure against essential expenses instead.

## Step 1: Calculate Lean Monthly Survival Cost
Add only non-negotiable obligations: housing, basic food, utilities, healthcare, and debt minimums. That number is often 25–35% lower than your total monthly spend.

## Step 2: Hit Milestone One (One Month)
One month of lean essentials eliminates paycheck-to-paycheck fragility. Treat this first target as high-priority before optimizing minor investment yields.

## Step 3: Automate Until Six Months
Keep the reserve in a separate high-liquidity account so everyday spending never blurs into your safety net.`,
  },
  {
    title: 'Designing FinTrack for Clarity: Why Calm Ledgers Beat Clutter',
    slug: 'designing-fintrack-for-clarity',
    category: 'Product Updates',
    readTime: 3,
    publishedAt: new Date('2026-11-12T09:00:00Z'),
    excerpt:
      'Why we focus on fast transaction logging, clear category limits, and portable CSV data instead of noisy upsells.',
    content: `Most personal finance apps drown users in promotional banners, credit-card offers, and bloated menus before showing a single useful number.

FinTrack is built around three core jobs:

## 1. Fast Entry
Logging an expense should take seconds, not five screens. Quick Add lets you record an inflow or outflow and immediately see your updated balance and spending mix.

## 2. Intentional Ceilings
Monthly category budgets translate abstract goals into simple visual progress bars so you always know how much buffer remains.

## 3. Clean Data Ownership
Your transactions belong to you. Filter across dates and categories anytime, or export your full history as CSV in one click.`,
  },
  {
    title: 'Zero-Based Budgeting for Irregular and Freelance Incomes',
    slug: 'zero-based-budgeting-irregular-income',
    category: 'Budgeting',
    readTime: 5,
    publishedAt: new Date('2026-11-05T09:00:00Z'),
    excerpt:
      'Give every rupee or dollar a clear assignment when your paychecks arrive on unpredictable client schedules.',
    content: `Traditional monthly budgets assume a fixed paycheck on the first of the month. Freelancers, consultants, and commission earners rarely enjoy that predictability.

Zero-based budgeting works better because you only allocate money that is already sitting in your account today.

## Build a Buffer Month First
Hold one baseline month of living expenses in checking so next month's bills are paid from last month's invoices rather than waiting on a client transfer.

## Separate Tax Reserves Immediately
Every time an invoice lands, move your estimated tax percentage out before assigning anything to rent or discretionary categories.`,
  },
  {
    title: 'Subscription Audits: Reclaiming Quiet Monthly Cash Leaks',
    slug: 'subscription-audits-reclaiming-cash-leaks',
    category: 'Budgeting',
    readTime: 4,
    publishedAt: new Date('2026-10-29T09:00:00Z'),
    excerpt:
      'A 20-minute quarterly checklist for spotting forgotten trials, duplicate cloud plans, and unused memberships.',
    content: `Small recurring charges rarely hurt individually, which is why three or four unused plans can quietly drain thousands over a year.

## Filter by Recurring Vendors
Pull the last 90 days of transactions in your ledger and tag anything that bills automatically. Seeing annual equivalents next to monthly fees makes trade-offs obvious.

## Keep Only High-Utility Plans
Pause services you have not opened in 30 days. You can always reactivate a streaming app for a single month later without paying year-round.`,
  },
  {
    title: 'Sinking Funds: How to Pay for Annual Bills Without Stress',
    slug: 'sinking-funds-annual-bills',
    category: 'Saving',
    readTime: 4,
    publishedAt: new Date('2026-10-22T09:00:00Z'),
    excerpt:
      'Turn predictable yearly expenses like insurance, travel, and device upgrades into calm monthly micro-transfers.',
    content: `Annual car insurance, holiday travel, and laptop replacements are not emergencies — they are predictable expenses on a slower calendar.

## Divide Yearly Costs by Twelve
If you expect to spend ₹24,000 on annual renewals and gifts, setting aside ₹2,000 each month prevents December or renewal month from wrecking your cash flow.

## Track Them Alongside Monthly Budgets
Label sinking-fund contributions clearly so you distinguish true savings growth from money earmarked for upcoming known bills.`,
  },
  {
    title: 'Why Savings Rate Matters More Than Income Alone',
    slug: 'why-savings-rate-matters-more-than-income',
    category: 'Cash Flow',
    readTime: 5,
    publishedAt: new Date('2026-10-15T09:00:00Z'),
    excerpt:
      'High earners still live paycheck to paycheck when lifestyle costs scale alongside raises. Here is how to lock in surplus.',
    content: `Doubling your salary does not automatically build wealth if fixed housing, vehicle, and dining commitments expand at the exact same pace.

## Aim for a 20%+ Benchmark
FinTrack highlights your savings rate right next to your net balance so you can watch how much of each month's inflow actually stays with you.

## Bank Half of Every Raise
Whenever income jumps, direct at least 50% of the increase toward savings or debt payoff before adjusting your monthly category limits.`,
  },
  {
    title: 'Handling Multi-Currency Expenses When Traveling or Working Remote',
    slug: 'handling-multi-currency-expenses',
    category: 'Cash Flow',
    readTime: 4,
    publishedAt: new Date('2026-10-08T09:00:00Z'),
    excerpt:
      'Practical habits for keeping clean books when you earn in USD or EUR and spend locally in INR or GBP.',
    content: `Cross-border freelancers and frequent travelers often lose track of true spending when exchange rates shift every week.

## Pick One Home Reporting Currency
Choose the currency where most of your fixed living obligations live, and log converted settlement amounts once card transactions post.

## Watch FX Spreads on Subscriptions
Billing software tools in foreign currencies adds silent conversion markups unless you review statements monthly.`,
  },
  {
    title: 'Credit Card Utilization and Due-Date Timing Explained',
    slug: 'credit-card-utilization-due-date-timing',
    category: 'Debt Strategy',
    readTime: 5,
    publishedAt: new Date('2026-10-01T09:00:00Z'),
    excerpt:
      'Keep revolving balances at zero, protect your credit score, and prevent interest charges from compounding silently.',
    content: `Credit cards work best as a convenient payment rail backed by money already accounted for in your monthly budget.

## Statement Date vs. Due Date
Paying your full statement balance before the due date avoids interest completely, while keeping utilization low before the statement closes supports healthier credit profiles.

## Log Card Swipes as Real-Time Expenses
Record card purchases on the day you swipe rather than waiting for the monthly bill so your category budgets stay accurate all month.`,
  },
  {
    title: 'How to Refinance High-Interest Debt Without Extending Your Timeline',
    slug: 'refinance-high-interest-debt-smartly',
    category: 'Debt Strategy',
    readTime: 6,
    publishedAt: new Date('2026-09-24T09:00:00Z'),
    excerpt:
      'Lower interest rates only help if you keep your monthly payoff commitment intact instead of stretching the loan.',
    content: `Consolidating multiple high-APR cards into a lower-rate installment loan can slash interest costs — provided you do not run the cleared cards back up.

## Compare Total Repayment, Not Just Monthly EMI
A lower monthly payment stretched across five years can cost more in total interest than an aggressive two-year payoff plan.

## Lock Cards While Paying Down Principal
Switch everyday spending to debit or a single budgeted card until the consolidated loan hits zero.`,
  },
  {
    title: 'The Sunday 10-Minute Money Reset Routine',
    slug: 'sunday-ten-minute-money-reset',
    category: 'Budgeting',
    readTime: 3,
    publishedAt: new Date('2026-09-17T09:00:00Z'),
    excerpt:
      'A lightweight weekly check-in that keeps your ledger accurate and eliminates end-of-month surprises.',
    content: `Waiting until the 30th to review thirty days of receipts turns bookkeeping into a chore. Ten minutes every Sunday evening keeps everything effortless.

## Check Three Things Only
1. Reconcile any cash or UPI spends not yet logged.
2. Glance at your top three variable budget bars.
3. Preview upcoming fixed bills for the coming week.

Small weekly corrections beat painful monthly overhauls every single time.`,
  },
  {
    title: 'Pay-Yourself-First Automation: Setting Up Your Payday Flow',
    slug: 'pay-yourself-first-automation',
    category: 'Saving',
    readTime: 4,
    publishedAt: new Date('2026-09-10T09:00:00Z'),
    excerpt:
      'Reverse the classic spending equation by moving savings out on payday morning instead of hoping leftovers remain.',
    content: `If you try to save whatever remains at the end of the month, leftover money mysteriously shrinks to zero.

## Automate Transfers on Day One
Schedule automatic transfers to your emergency reserve and investment accounts for the morning after salary hits.

## Budget What Remains
Everything left in your main checking account is genuinely safe to allocate across rent, groceries, and guilt-free discretionary categories.`,
  },
  {
    title: 'How FinTrack Category Warnings Help Prevent Mid-Month Overspending',
    slug: 'fintrack-category-warnings-mid-month',
    category: 'Product Updates',
    readTime: 3,
    publishedAt: new Date('2026-09-03T09:00:00Z'),
    excerpt:
      'See how visual progress thresholds at 80% and 100% turn static budget targets into actionable early signals.',
    content: `A budget number buried in a spreadsheet does nothing while you are standing at a checkout counter.

## Visual Color Signals
In FinTrack's Monthly Budgets view, healthy categories stay emerald green, categories crossing 80% shift to amber warning state, and exceeded ceilings highlight in red with exact overage amounts.

## Adjust Early, Not Late
Seeing Dining Out hit 82% on the 18th gives you twelve days to pivot naturally without blowing your monthly savings goal.`,
  },
  {
    title: 'Separating Business and Personal Expenses for Solo Founders',
    slug: 'separating-business-and-personal-expenses',
    category: 'Cash Flow',
    readTime: 5,
    publishedAt: new Date('2026-08-27T09:00:00Z'),
    excerpt:
      'Stop mixing software invoices with grocery runs so tax season and profit tracking stay clean year-round.',
    content: `Mixing personal coffee runs with hosting bills makes it impossible to tell whether your freelance practice is actually profitable.

## Dedicated Categories or Accounts
Route client payments into a dedicated business account and pay yourself a predictable owner draw into your personal ledger.

## Clean CSV Exports at Tax Time
Keeping personal and project categories cleanly separated means your quarterly export is ready for your accountant in seconds.`,
  },
  {
    title: 'Micro-Goals for Saving Your First ₹1,00,000 (or $1,000)',
    slug: 'micro-goals-saving-first-milestone',
    category: 'Saving',
    readTime: 4,
    publishedAt: new Date('2026-08-19T09:00:00Z'),
    excerpt:
      'Break intimidating long-term savings targets into 10% checkpoints that keep momentum alive every month.',
    content: `Big savings numbers feel abstract until you break them into visible weekly and monthly milestones.

## Chunk Targets Into Ten Steps
Saving ₹10,000 ten times feels dramatically more achievable than staring at ₹1,00,000 from zero.

## Pair Cuts With Wins
Redirecting two canceled subscriptions plus one skipped weekend impulse order often funds your first checkpoint faster than expected.`,
  },
  {
    title: 'Escaping Lifestyle Creep After a Promotion or Bonus',
    slug: 'escaping-lifestyle-creep-after-raise',
    category: 'Saving',
    readTime: 5,
    publishedAt: new Date('2026-08-12T09:00:00Z'),
    excerpt:
      'Enjoy part of your hard-earned raise today while ensuring your long-term savings rate keeps climbing.',
    content: `Every promotion brings subtle upgrades — nicer apartments, faster deliveries, pricier vacations — that quietly lock in higher monthly fixed costs.

## Use the 50/50 Raise Split
Commit half of every net raise to recurring investments or emergency reserves immediately, and enjoy the other half guilt-free.

## Audit Fixed Costs Annually
Once fixed commitments stay lean, temporary income dips never trigger panic.`,
  },
  {
    title: 'How to Read Your Category Spending Mix Doughnut Like a CFO',
    slug: 'read-category-spending-mix-doughnut',
    category: 'Cash Flow',
    readTime: 4,
    publishedAt: new Date('2026-08-05T09:00:00Z'),
    excerpt:
      'Spot concentration risk in housing, dining, or impulse shopping by reviewing percentage share instead of raw totals.',
    content: `Raw rupee or dollar totals lack context until you compare them as slices of total monthly outflow.

## Watch the Top Three Slices
In almost every household, three categories drive 70%+ of total spending. Improving efficiency inside your biggest slice beats obsessing over a 2% miscellaneous category.

## Compare Month Over Month
When one category expands unexpectedly for two consecutive months, set a temporary budget cap to bring it back into balance.`,
  },
  {
    title: 'Paying Off Student Loans While Still Building Savings',
    slug: 'paying-student-loans-while-saving',
    category: 'Debt Strategy',
    readTime: 6,
    publishedAt: new Date('2026-07-29T09:00:00Z'),
    excerpt:
      'Balance minimum emergency liquidity with accelerated loan principal payments so one surprise bill does not push you back into debt.',
    content: `Throwing every spare rupee at student loans with zero cash reserve backfires the moment a medical bill or laptop repair forces you onto a high-APR credit card.

## Seed a Starter Reserve First
Build at least one month of essential expenses before accelerating low-to-moderate interest education loans.

## Target Extra Principal Specifically
Confirm extra payments reduce principal balance directly rather than simply advancing next month's due date.`,
  },
  {
    title: 'How to Deal With Unexpected Debt Relapses Without Quitting',
    slug: 'dealing-with-debt-relapses',
    category: 'Debt Strategy',
    readTime: 4,
    publishedAt: new Date('2026-07-21T09:00:00Z'),
    excerpt:
      'One unplanned emergency swipe does not erase six months of progress. Here is how to reset your plan calmly.',
    content: `Perfectionism derails more debt-free journeys than math ever does. When an unexpected car repair or family expense forces a setback, self-blame often leads people to stop tracking altogether.

## Treat It Like Data, Not Drama
Log the unplanned expense accurately, pause extra discretionary wants for 30 days, and resume your scheduled payoff order next cycle.

## Strengthen the Matching Sinking Fund
Once the spike clears, add a small monthly buffer for that category so next year's surprise turns into a routine line item.`,
  },
  {
    title: 'Envelope Budgeting in a Digital World: Category Caps Made Easy',
    slug: 'digital-envelope-budgeting-category-caps',
    category: 'Budgeting',
    readTime: 4,
    publishedAt: new Date('2026-07-14T09:00:00Z'),
    excerpt:
      'Bring the clarity of physical cash envelopes into digital UPI and card payments without carrying paper bills.',
    content: `Cash envelopes worked because an empty envelope gave immediate physical feedback. Digital payments remove that friction — which is why digital category limits matter.

## Cap Your High-Drift Categories
You rarely need strict envelopes for fixed rent. Apply tight monthly caps to dining, shopping, entertainment, and ride-shares where impulse drift happens fastest.

## Check Remaining Buffer Before Spending
A quick glance at how much remains in a category takes two seconds and keeps the whole month aligned.`,
  },
  {
    title: 'Introducing the Interactive FinTrack Beta Sandbox & Converter',
    slug: 'introducing-fintrack-beta-sandbox',
    category: 'Product Updates',
    readTime: 3,
    publishedAt: new Date('2026-07-07T09:00:00Z'),
    excerpt:
      'Test Quick Add transactions, live category breakdowns, and multi-currency conversion right on our homepage before signing up.',
    content: `We believe you should experience how a personal finance workspace feels before creating an account.

## Try Everything Live in Your Browser
Our homepage Live Sandbox lets you log sample income and expenses, filter your feed, watch savings rate update live, and convert across INR, USD, EUR, and GBP.

## Upgrade to Persistent Tracking Anytime
When you are ready to save history across devices, unlock Monthly Budgets, and inspect 6-month trend charts, your free FinTrack account takes seconds to set up.`,
  },
  {
    title: 'Exporting Your Ledger to CSV: Why Data Portability Is Non-Negotiable',
    slug: 'exporting-ledger-csv-data-portability',
    category: 'Product Updates',
    readTime: 3,
    publishedAt: new Date('2026-06-30T09:00:00Z'),
    excerpt:
      'Your financial history should never be trapped inside a proprietary app. Learn how one-click CSV exports keep you in charge.',
    content: `Many budgeting apps make importing bank feeds easy and exporting your own records nearly impossible.

## Portable by Default
Inside FinTrack Reports, one click exports your transactions into standard CSV format ready for Excel, Google Sheets, tax prep, or personal archival backups.

## Combine Ledger Discipline With Custom Modeling
Use FinTrack for fast daily capture and monthly budget alerts, then pull quarterly CSV snapshots whenever you run long-term net-worth projections.`,
  },
  {
    title: 'How Custom Emoji Categories Make Financial Tracking Stick',
    slug: 'custom-emoji-categories-make-tracking-stick',
    category: 'Product Updates',
    readTime: 3,
    publishedAt: new Date('2026-06-22T09:00:00Z'),
    excerpt:
      'Visual cues speed up transaction scanning and help tailor your ledger around hobbies, pets, travel, or side projects.',
    content: `Generic accounting labels like "Miscellaneous Operating Expense" make reviewing your own money feel like filing corporate paperwork.

## Tailor Categories to Your Life
Customize icons, colors, and category names in FinTrack Settings so coffee runs, pet care, books, or gym memberships stand out visually in seconds.

## Faster Scanning, Higher Consistency
When your feed is easy to scan at a glance, keeping up with your Sunday reset becomes second nature.`,
  },
];

async function seedBlogs() {
  try {
    for (const post of SAMPLE_POSTS) {
      await prisma.blogPost.upsert({
        where: { slug: post.slug },
        update: post,
        create: post,
      });
    }
    console.log(`✅ Seeded ${SAMPLE_POSTS.length} blog posts.`);
  } catch (err) {
    console.error('❌ Failed to seed blog posts:', err);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

async function deleteBlogs() {
  try {
    const choice = (
      prompt(`
  Delete option:
  1. Delete ALL blog posts
  2. Delete a single blog post by slug
  3. Delete only seeded sample posts (${SAMPLE_POSTS.length} posts)
  Enter choice: `) || ''
    ).trim();

    if (choice === '1') {
      const result = await prisma.blogPost.deleteMany({});
      console.log(`🗑️ Deleted ${result.count} blog post(s) from database.`);
    } else if (choice === '2') {
      const slug = (prompt('Enter blog slug to delete: ') || '').trim();
      if (!slug) {
        console.log('⚠️ Slug cannot be empty.');
        return;
      }
      const deleted = await prisma.blogPost.delete({ where: { slug } });
      console.log(`🗑️ Deleted blog post: "${deleted.title}" (${deleted.slug}).`);
    } else if (choice === '3') {
      const slugs = SAMPLE_POSTS.map((post) => post.slug);
      const result = await prisma.blogPost.deleteMany({
        where: { slug: { in: slugs } },
      });
      console.log(`🗑️ Deleted ${result.count} seeded blog post(s).`);
    } else {
      console.log('⚠️ Invalid option. Please choose 1, 2, or 3.');
    }
  } catch (err) {
    if (err?.code === 'P2025') {
      console.log('⚠️ No blog post found with that slug.');
    } else {
      console.error('❌ Failed to delete blog posts:', err);
      process.exitCode = 1;
    }
  } finally {
    await prisma.$disconnect();
  }
}

const input = (
  prompt(`
  1. add blog
  2. delete blog  \n`) || ''
).trim();

if (input === '1') {
  seedBlogs();
} else if (input === '2') {
  deleteBlogs();
} else {
  console.log('please choose a input 1 or 2 - Try Again');
  await prisma.$disconnect();
}
