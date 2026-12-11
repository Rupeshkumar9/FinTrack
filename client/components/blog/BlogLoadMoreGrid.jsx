'use client';

import { useState } from 'react';
import Link from 'next/link';
import api from '@/services/api';
import { formatBlogDate } from '@/utils/blogApi';
import { ArrowRight, Clock } from 'lucide-react';

const LOAD_MORE_LIMIT = 9;

export default function BlogLoadMoreGrid({
  initialGridPosts,
  initialOffset,
  initialHasMore,
  total,
  activeCategory,
  searchQuery,
}) {
  const [gridPosts, setGridPosts] = useState(initialGridPosts);
  const [offset, setOffset] = useState(initialOffset);
  const [hasMore, setHasMore] = useState(initialHasMore);
  const [loadingMore, setLoadingMore] = useState(false);
  const [loadError, setLoadError] = useState('');

  const handleLoadMore = async () => {
    if (loadingMore || !hasMore) return;
    setLoadingMore(true);
    setLoadError('');

    try {
      const params = {
        offset,
        limit: LOAD_MORE_LIMIT,
      };
      if (activeCategory && activeCategory !== 'All') {
        params.category = activeCategory;
      }
      if (searchQuery && searchQuery.trim()) {
        params.q = searchQuery.trim();
      }

      const { data } = await api.get('/blogs', { params });
      const nextPosts = Array.isArray(data?.posts) ? data.posts : [];

      setGridPosts((prev) => {
        const seen = new Set(prev.map((p) => p.id));
        const uniqueNext = nextPosts.filter((p) => !seen.has(p.id));
        return [...prev, ...uniqueNext];
      });
      setOffset((prev) => prev + nextPosts.length);
      setHasMore(Boolean(data?.hasMore));
    } catch {
      setLoadError('Could not load more articles. Please try again.');
    } finally {
      setLoadingMore(false);
    }
  };

  const leadCount = initialOffset - initialGridPosts.length;
  const shownCount = leadCount + gridPosts.length;

  return (
    <div className="space-y-10">
      {(gridPosts.length > 0 || loadingMore) && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gridPosts.map((post) => (
            <article
              key={post.id}
              className="p-6 rounded-2xl bg-white border border-neutral-200 hover:border-neutral-950 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-neutral-500">
                    <Clock size={12} /> {post.readTime} min
                  </span>
                </div>

                <Link href={`/blog/${post.slug}`} className="group block">
                  <h2 className="text-lg font-extrabold text-neutral-950 leading-snug group-hover:text-orange-600 transition-colors">
                    {post.title}
                  </h2>
                </Link>

                <p className="text-sm text-neutral-600 mt-2.5 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center justify-between text-xs">
                <span className="font-medium text-neutral-500">
                  {formatBlogDate(post.publishedAt)}
                </span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="font-bold text-orange-600 hover:text-orange-700 inline-flex items-center gap-1"
                >
                  Read guide <ArrowRight size={13} />
                </Link>
              </div>
            </article>
          ))}

          {loadingMore &&
            Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={`skeleton-${idx}`}
                className="p-6 rounded-2xl bg-white border border-neutral-200 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="h-6 w-24 rounded-md skeleton-light" />
                    <div className="h-4 w-14 rounded skeleton-light" />
                  </div>
                  <div className="space-y-2">
                    <div className="h-6 w-full rounded-lg skeleton-light" />
                    <div className="h-6 w-4/5 rounded-lg skeleton-light" />
                  </div>
                  <div className="space-y-2 pt-1">
                    <div className="h-3.5 w-full rounded skeleton-light" />
                    <div className="h-3.5 w-11/12 rounded skeleton-light" />
                    <div className="h-3.5 w-3/4 rounded skeleton-light" />
                  </div>
                </div>

                <div className="pt-4 border-t border-neutral-100 flex items-center justify-between">
                  <div className="h-3.5 w-24 rounded skeleton-light" />
                  <div className="h-3.5 w-20 rounded skeleton-light" />
                </div>
              </div>
            ))}
        </div>
      )}

      {/* Load More Controls */}
      <div className="flex flex-col items-center justify-center gap-3 pt-2">
        <p className="text-xs font-semibold text-neutral-500">
          Showing <span className="text-neutral-950 font-bold">{shownCount}</span> of{' '}
          <span className="text-neutral-950 font-bold">{total}</span> articles
        </p>

        {loadError && (
          <p className="text-xs font-semibold text-rose-600">{loadError}</p>
        )}

        {hasMore && (
          <button
            type="button"
            onClick={handleLoadMore}
            disabled={loadingMore}
            className="px-6 py-3 rounded-lg text-sm font-bold text-white bg-orange-500 hover:bg-orange-600 transition-colors inline-flex items-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loadingMore ? 'Loading more...' : 'Load More Articles'}
            {!loadingMore && <ArrowRight size={16} />}
          </button>
        )}
      </div>
    </div>
  );
}
