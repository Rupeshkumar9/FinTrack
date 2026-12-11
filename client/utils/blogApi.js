const getApiBaseUrl = () => {
  const base =
    process.env.API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    'http://localhost:5000';
  return base.replace(/\/$/, '');
};

export async function fetchBlogPosts({
  category = '',
  q = '',
  offset = 0,
  limit = 10,
} = {}) {
  const params = new URLSearchParams();
  if (category && category !== 'All') params.set('category', category);
  if (q && q.trim()) params.set('q', q.trim());
  params.set('offset', String(offset));
  params.set('limit', String(limit));

  const query = params.toString();
  const url = `${getApiBaseUrl()}/api/blogs${query ? `?${query}` : ''}`;

  try {
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) {
      return {
        posts: [],
        categories: [],
        total: 0,
        hasMore: false,
        error: `API returned ${res.status}`,
      };
    }
    const data = await res.json();
    const posts = Array.isArray(data?.posts) ? data.posts : [];
    const total = typeof data?.total === 'number' ? data.total : posts.length;
    return {
      posts,
      categories: Array.isArray(data?.categories) ? data.categories : [],
      total,
      hasMore: Boolean(data?.hasMore),
      error: null,
    };
  } catch (err) {
    return {
      posts: [],
      categories: [],
      total: 0,
      hasMore: false,
      error: err?.message || 'Unable to reach blog API',
    };
  }
}

export async function fetchBlogPostBySlug(slug) {
  const url = `${getApiBaseUrl()}/api/blogs/${encodeURIComponent(slug)}`;

  try {
    const res = await fetch(url, { cache: 'no-store' });
    if (res.status === 404) {
      return { post: null, related: [], notFound: true, error: null };
    }
    if (!res.ok) {
      return { post: null, related: [], notFound: false, error: `API returned ${res.status}` };
    }
    const data = await res.json();
    return {
      post: data?.post || null,
      related: Array.isArray(data?.related) ? data.related : [],
      notFound: !data?.post,
      error: null,
    };
  } catch (err) {
    return {
      post: null,
      related: [],
      notFound: false,
      error: err?.message || 'Unable to reach blog API',
    };
  }
}

export function formatBlogDate(dateValue) {
  if (!dateValue) return '';
  return new Date(dateValue).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}
