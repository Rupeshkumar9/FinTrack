import Link from 'next/link';
import LandingHeader from '@/components/landing/LandingHeader';
import FooterAuthLink from '@/components/landing/FooterAuthLink';
import BlogLoadMoreGrid from '@/components/blog/BlogLoadMoreGrid';
import { fetchBlogPosts, formatBlogDate } from '@/utils/blogApi';
import {
  ArrowRight,
  Clock,
  Search,
  BookOpen,
  Wallet,
  Calendar,
} from 'lucide-react';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Journal & Financial Guides',
  description:
    'Actionable guides on personal budgeting, cash flow reviews, debt payoff strategies, and FinTrack product insights.',
};

const INITIAL_BLOG_LIMIT = 10;

export default async function BlogPage({ searchParams }) {
  const resolvedParams = await searchParams;
  const activeCategory = resolvedParams?.category || 'All';
  const searchQuery = resolvedParams?.q || '';

  const { posts, categories, total, hasMore, error } = await fetchBlogPosts({
    category: activeCategory,
    q: searchQuery,
    offset: 0,
    limit: INITIAL_BLOG_LIMIT,
  });

  const filterList = ['All', ...categories];
  const isFiltered = activeCategory !== 'All' || Boolean(searchQuery.trim());
  const leadPost = !isFiltered && posts.length > 0 ? posts[0] : null;
  const initialGridPosts = leadPost ? posts.slice(1) : posts;

  return (
    <div className="min-h-screen bg-white text-neutral-950 flex flex-col selection:bg-orange-500 selection:text-white">
      <LandingHeader />

      <main className="flex-1">
        {/* Editorial Masthead */}
        <section className="pt-12 pb-10 px-4 sm:px-6 lg:px-8 border-b border-neutral-200 bg-neutral-50">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-orange-600 bg-orange-50 border border-orange-200 px-3 py-1 rounded-full mb-4">
                  <BookOpen size={13} /> FinTrack Journal
                </span>
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-neutral-950 leading-[1.12]">
                  Practical Guides for{' '}
                  <span className="text-orange-500">Calmer Money</span>
                </h1>
                <p className="text-sm sm:text-base text-neutral-600 mt-3 leading-relaxed">
                  Clear frameworks on budgeting, 6-month cash flow analysis, debt payoff math, and intentional saving.
                </p>
              </div>

              {/* Server-rendered Search Form */}
              <form method="GET" action="/blog" className="w-full lg:w-80 shrink-0">
                {activeCategory !== 'All' && (
                  <input type="hidden" name="category" value={activeCategory} />
                )}
                <div className="relative flex items-center">
                  <Search size={16} className="absolute left-3.5 text-neutral-400 pointer-events-none" />
                  <input
                    type="text"
                    name="q"
                    defaultValue={searchQuery}
                    placeholder="Search articles..."
                    aria-label="Search blog articles"
                    className="w-full pl-10 pr-20 py-2.5 rounded-lg bg-white border border-neutral-300 text-sm text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:border-orange-500"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 px-3 py-1.5 rounded-md bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    Search
                  </button>
                </div>
              </form>
            </div>

            {/* Category Filter Pills */}
            <div className="mt-7 flex flex-wrap items-center gap-2">
              {filterList.map((cat) => {
                const isActive = activeCategory === cat;
                const params = new URLSearchParams();
                if (cat !== 'All') params.set('category', cat);
                if (searchQuery.trim()) params.set('q', searchQuery.trim());
                const href = params.toString() ? `/blog?${params.toString()}` : '/blog';

                return (
                  <Link
                    key={cat}
                    href={href}
                    className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-colors ${
                      isActive
                        ? 'bg-neutral-950 text-white'
                        : 'bg-white text-neutral-700 border border-neutral-200 hover:border-neutral-950 hover:text-neutral-950'
                    }`}
                  >
                    {cat}
                  </Link>
                );
              })}

              {isFiltered && (
                <Link
                  href="/blog"
                  className="ml-1 text-xs font-bold text-orange-600 hover:underline px-2 py-1"
                >
                  Reset filters
                </Link>
              )}
            </div>
          </div>
        </section>

        {/* Articles Content */}
        <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-10">
          {error ? (
            <div className="p-8 rounded-2xl border border-neutral-200 bg-neutral-50 text-center max-w-xl mx-auto">
              <h2 className="text-lg font-extrabold text-neutral-950">
                Unable to load articles right now
              </h2>
              <p className="text-sm text-neutral-600 mt-2">
                Please ensure the FinTrack API server is running and connected to PostgreSQL.
              </p>
              <Link
                href="/blog"
                className="mt-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold transition-colors"
              >
                Retry
              </Link>
            </div>
          ) : posts.length === 0 ? (
            <div className="p-10 rounded-2xl border border-dashed border-neutral-300 text-center max-w-xl mx-auto">
              <h2 className="text-lg font-extrabold text-neutral-950">
                No articles found
              </h2>
              <p className="text-sm text-neutral-600 mt-2">
                {isFiltered
                  ? 'No posts matched your current category or search query.'
                  : 'New financial guides will appear here as soon as they are published.'}
              </p>
              {isFiltered && (
                <Link
                  href="/blog"
                  className="mt-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-neutral-950 text-white text-xs font-bold"
                >
                  View all articles
                </Link>
              )}
            </div>
          ) : (
            <>
              {/* Lead Spotlight Article */}
              {leadPost && (
                <article className="rounded-2xl border border-neutral-950 bg-white overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-8 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 mb-4">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                          Latest • {leadPost.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-500">
                          <Clock size={13} /> {leadPost.readTime} min read
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-500">
                          <Calendar size={13} /> {formatBlogDate(leadPost.publishedAt)}
                        </span>
                      </div>

                      <Link href={`/blog/${leadPost.slug}`} className="group block">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-950 tracking-tight group-hover:text-orange-600 transition-colors">
                          {leadPost.title}
                        </h2>
                      </Link>

                      <p className="text-sm sm:text-base text-neutral-600 mt-3 leading-relaxed">
                        {leadPost.excerpt}
                      </p>
                    </div>

                    <div className="mt-7">
                      <Link
                        href={`/blog/${leadPost.slug}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold text-white bg-orange-500 hover:bg-orange-600 transition-colors"
                      >
                        Read Full Guide <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>

                  {/* Editorial Side Panel */}
                  <div className="lg:col-span-4 bg-neutral-950 text-white p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-400">
                        Why It Matters
                      </span>
                      <p className="text-sm text-neutral-300 mt-3 leading-relaxed">
                        Every guide in FinTrack Journal pairs directly with tools inside your ledger — from monthly category ceilings to 6-month trend views.
                      </p>
                    </div>

                    <div className="pt-6 mt-6 border-t border-neutral-800">
                      <Link
                        href="/dashboard?mode=guest"
                        className="text-xs font-bold text-orange-400 hover:text-orange-300 inline-flex items-center gap-1.5"
                      >
                        Open guest mode <ArrowRight size={13} />
                      </Link>
                    </div>
                  </div>
                </article>
              )}

              {/* Article Cards Grid + Load More */}
              <BlogLoadMoreGrid
                key={`${activeCategory}-${searchQuery}`}
                initialGridPosts={initialGridPosts}
                initialOffset={posts.length}
                initialHasMore={hasMore}
                total={total}
                activeCategory={activeCategory}
                searchQuery={searchQuery}
              />
            </>
          )}
        </section>

        {/* Bottom SaaS CTA */}
        <section className="pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto rounded-2xl bg-neutral-950 text-white p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                FinTrack Personal Ledger
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold mt-1">
                Put these frameworks to work in your own dashboard
              </h2>
              <p className="text-sm text-neutral-300 mt-1.5">
                Track expenses, set monthly category budgets, and monitor 6-month trends free.
              </p>
            </div>

            <Link
              href="/login?mode=signup"
              className="px-6 py-3 rounded-lg text-sm font-bold text-white bg-orange-500 hover:bg-orange-600 transition-colors inline-flex items-center gap-2 shrink-0"
            >
              Get Started Free <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-neutral-200 bg-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-neutral-600">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-neutral-950 text-white flex items-center justify-center">
              <Wallet size={14} />
            </div>
            <span className="font-extrabold text-neutral-950">FinTrack</span>
            <span className="text-neutral-400">© {new Date().getFullYear()}</span>
          </div>

          <div className="flex items-center gap-5 font-medium">
            <Link href="/" className="hover:text-neutral-950">Home</Link>
            <Link href="/dashboard?mode=guest" className="hover:text-neutral-950">Guest mode</Link>
            <FooterAuthLink />
          </div>
        </div>
      </footer>
    </div>
  );
}
