import prisma from '../config/db.js';

const getBlogs = async (req, res, next) => {
  try {
    const { category, q } = req.query;

    const rawLimit = parseInt(req.query.limit, 10);
    const limit = Number.isFinite(rawLimit) && rawLimit > 0 ? Math.min(rawLimit, 50) : 10;

    const rawOffset = parseInt(req.query.offset, 10);
    const rawPage = parseInt(req.query.page, 10);
    const page = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1;
    const skip = Number.isFinite(rawOffset) && rawOffset >= 0 ? rawOffset : (page - 1) * limit;

    const where = {};
    if (category && category !== 'All') {
      where.category = category;
    }
    if (q && q.trim()) {
      where.OR = [
        { title: { contains: q.trim(), mode: 'insensitive' } },
        { excerpt: { contains: q.trim(), mode: 'insensitive' } },
      ];
    }

    const [posts, total, allCategories] = await Promise.all([
      prisma.blogPost.findMany({
        where,
        orderBy: { publishedAt: 'desc' },
        skip,
        take: limit,
        select: {
          id: true,
          title: true,
          slug: true,
          excerpt: true,
          category: true,
          readTime: true,
          publishedAt: true,
        },
      }),
      prisma.blogPost.count({ where }),
      prisma.blogPost.findMany({
        distinct: ['category'],
        orderBy: { category: 'asc' },
        select: { category: true },
      }),
    ]);

    res.json({
      posts,
      total,
      offset: skip,
      limit,
      hasMore: skip + posts.length < total,
      categories: allCategories.map((c) => c.category),
    });
  } catch (error) {
    next(error);
  }
};

const getBlogBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const post = await prisma.blogPost.findUnique({
      where: { slug },
    });

    if (!post) {
      return res.status(404).json({ message: 'Blog post not found' });
    }

    const related = await prisma.blogPost.findMany({
      where: { slug: { not: slug } },
      orderBy: { publishedAt: 'desc' },
      take: 3,
      select: {
        id: true,
        title: true,
        slug: true,
        excerpt: true,
        category: true,
        readTime: true,
        publishedAt: true,
      },
    });

    res.json({ post, related });
  } catch (error) {
    next(error);
  }
};

export default { getBlogs, getBlogBySlug };
