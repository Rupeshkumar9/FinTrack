import Link from 'next/link';
import { notFound } from 'next/navigation';
import LandingHeader from '@/components/landing/LandingHeader';
import FooterAuthLink from '@/components/landing/FooterAuthLink';
import { fetchBlogPostBySlug, formatBlogDate } from '@/utils/blogApi';
import { ArrowLeft, ArrowRight, Calendar, Clock, Wallet } from 'lucide-react';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { post } = await fetchBlogPostBySlug(slug);

  if (!post) {
    return {
      title: 'Article Not Found',
      description: 'The requested FinTrack Journal article could not be found.',
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
  };
}

function ArticleContentBlocks({ content }) {
  const blocks = (content || '')
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);

  return (
    <div className="space-y-5 text-neutral-800 text-base sm:text-[17px] leading-relaxed">
      {blocks.map((block, index) => {
        if (block.startsWith('## ')) {
          return (
            <h2
              key={index}
              className="text-xl sm:text-2xl font-extrabold text-neutral-950 tracking-tight pt-4"
            >
              {block.replace(/^##\s+/, '')}
            </h2>
          );
        }
        if (block.startsWith('### ')) {
          return (
            <h3
              key={index}
              className="text-lg font-extrabold text-neutral-950 pt-2"
            >
              {block.replace(/^###\s+/, '')}
            </h3>
          );
        }
        return <p key={index}>{block}</p>;
      })}
    </div>
  );
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const { post, related, notFound: isMissing, error } = await fetchBlogPostBySlug(slug);

  if (isMissing) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white text-neutral-950 flex flex-col selection:bg-orange-500 selection:text-white">
      <LandingHeader />

      <main className="flex-1 py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-bold text-neutral-600 hover:text-neutral-950 transition-colors mb-8"
          >
            <ArrowLeft size={16} /> Back to Journal
          </Link>

          {error || !post ? (
            <div className="p-8 rounded-2xl border border-neutral-200 bg-neutral-50 text-center">
              <h1 className="text-xl font-extrabold text-neutral-950">
                Unable to load this article right now
              </h1>
              <p className="text-sm text-neutral-600 mt-2">
                Please verify the API server is running and try again.
              </p>
              <Link
                href="/blog"
                className="mt-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-orange-500 text-white text-xs font-bold"
              >
                Return to Journal
              </Link>
            </div>
          ) : (
            <article>
              <header className="pb-8 border-b border-neutral-200 mb-8">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-500">
                    <Clock size={13} /> {post.readTime} min read
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-500">
                    <Calendar size={13} /> {formatBlogDate(post.publishedAt)}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-950 tracking-tight leading-[1.12]">
                  {post.title}
                </h1>

                <p className="text-base sm:text-lg text-neutral-600 mt-4 leading-relaxed">
                  {post.excerpt}
                </p>
              </header>

              <ArticleContentBlocks content={post.content} />

              {/* Product CTA Box */}
              <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-neutral-950 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                    Try FinTrack Free
                  </span>
                  <h2 className="text-lg sm:text-xl font-extrabold mt-1">
                    Track expenses & budgets in one clean ledger
                  </h2>
                </div>
                <Link
                  href="/login?mode=signup"
                  className="px-5 py-2.5 rounded-lg text-sm font-bold text-white bg-orange-500 hover:bg-orange-600 transition-colors inline-flex items-center gap-2 shrink-0"
                >
                  Start Tracking <ArrowRight size={15} />
                </Link>
              </div>
            </article>
          )}
        </div>

        {/* Related Posts */}
        {related.length > 0 && (
          <section className="max-w-5xl mx-auto mt-16 pt-12 border-t border-neutral-200">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-extrabold text-neutral-950">More from FinTrack Journal</h2>
              <Link
                href="/blog"
                className="text-xs sm:text-sm font-bold text-orange-600 hover:text-orange-700 inline-flex items-center gap-1"
              >
                All guides <ArrowRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/blog/${item.slug}`}
                  className="p-5 rounded-2xl bg-white border border-neutral-200 hover:border-neutral-950 transition-colors flex flex-col justify-between group"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                      {item.category}
                    </span>
                    <h3 className="text-base font-extrabold text-neutral-950 mt-3 group-hover:text-orange-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 mt-2 line-clamp-2">
                      {item.excerpt}
                    </p>
                  </div>
                  <span className="mt-4 text-xs font-semibold text-neutral-500">
                    {item.readTime} min read • {formatBlogDate(item.publishedAt)}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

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
            <Link href="/blog" className="hover:text-neutral-950">Blog</Link>
            <FooterAuthLink />
          </div>
        </div>
      </footer>
    </div>
  );
}
