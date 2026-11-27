import { Router } from "express";
import { PostStatus, type Prisma } from "@prisma/client";
import { prisma } from "../lib/prisma.js";
import { resolveAdminFromRequest } from "../middleware/auth.js";

const router = Router();

export function getPublicVisibilityFilter(now = new Date()): Prisma.PostWhereInput {
  return {
    OR: [
      { status: PostStatus.PUBLISHED },
      {
        status: PostStatus.SCHEDULED,
        publishedAt: { lte: now },
      },
    ],
  };
}

const postSummarySelect = {
  id: true,
  slug: true,
  title: true,
  excerpt: true,
  imageUrl: true,
  imageAlt: true,
  readTime: true,
  status: true,
  publishedAt: true,
  updatedAt: true,
  createdAt: true,
  seoTitle: true,
  seoDescription: true,
  keywords: true,
  tags: true,
  author: {
    select: {
      id: true,
      name: true,
      role: true,
      imageUrl: true,
    },
  },
  category: {
    select: {
      id: true,
      name: true,
      slug: true,
      seoTitle: true,
      seoDescription: true,
      keywords: true,
    },
  },
} satisfies Prisma.PostSelect;

router.get("/", async (req, res, next) => {
  try {
    const categorySlug =
      typeof req.query.category === "string" ? req.query.category.trim() : "";
    const search =
      typeof req.query.search === "string" ? req.query.search.trim() : "";
    const includeAll = req.query.includeAll === "true";
    const statusParam =
      typeof req.query.status === "string"
        ? req.query.status.trim().toUpperCase()
        : "";

    const page = Math.max(1, Number.parseInt(String(req.query.page ?? "1"), 10) || 1);
    const limitRaw = Number.parseInt(String(req.query.limit ?? "9"), 10) || 9;
    const limit = Math.min(100, Math.max(1, limitRaw));
    const skip = (page - 1) * limit;

    if (includeAll) {
      const admin = await resolveAdminFromRequest(req);
      if (!admin) {
        res.status(401).json({ error: "Unauthorized" });
        return;
      }
    }

    const andFilters: Prisma.PostWhereInput[] = [];

    if (!includeAll) {
      andFilters.push(getPublicVisibilityFilter());
    } else if (
      statusParam === PostStatus.DRAFT ||
      statusParam === PostStatus.SCHEDULED ||
      statusParam === PostStatus.PUBLISHED
    ) {
      andFilters.push({ status: statusParam });
    }

    let activeCategory = null;
    if (categorySlug) {
      activeCategory = await prisma.category.findUnique({
        where: { slug: categorySlug },
        select: {
          id: true,
          name: true,
          slug: true,
          seoTitle: true,
          seoDescription: true,
          keywords: true,
        },
      });

      if (!activeCategory) {
        res.json({
          items: [],
          total: 0,
          page,
          limit,
          totalPages: 0,
          activeCategory: null,
        });
        return;
      }

      andFilters.push({ categoryId: activeCategory.id });
    }

    if (search) {
      andFilters.push({
        OR: [
          { title: { contains: search, mode: "insensitive" } },
          { excerpt: { contains: search, mode: "insensitive" } },
          { seoTitle: { contains: search, mode: "insensitive" } },
          { contentMarkdown: { contains: search, mode: "insensitive" } },
          { tags: { has: search } },
        ],
      });
    }

    const where: Prisma.PostWhereInput =
      andFilters.length > 0 ? { AND: andFilters } : {};

    const [total, items] = await Promise.all([
      prisma.post.count({ where }),
      prisma.post.findMany({
        where,
        select: postSummarySelect,
        orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
        skip,
        take: limit,
      }),
    ]);

    res.json({
      items,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      activeCategory,
    });
  } catch (error) {
    next(error);
  }
});

router.get("/:slug", async (req, res, next) => {
  try {
    const { slug } = req.params;
    const now = new Date();
    const preview = req.query.preview === "true";

    let isAdmin = false;
    if (preview) {
      isAdmin = Boolean(await resolveAdminFromRequest(req));
    }

    const post = await prisma.post.findUnique({
      where: { slug },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            role: true,
            imageUrl: true,
          },
        },
        category: {
          select: {
            id: true,
            name: true,
            slug: true,
            seoTitle: true,
            seoDescription: true,
            keywords: true,
          },
        },
      },
    });

    if (!post) {
      res.status(404).json({ error: "Post not found" });
      return;
    }

    const isPubliclyVisible =
      post.status === PostStatus.PUBLISHED ||
      (post.status === PostStatus.SCHEDULED && post.publishedAt <= now);

    if (!isPubliclyVisible && !isAdmin) {
      res.status(404).json({ error: "Post not found" });
      return;
    }

    const visibility = getPublicVisibilityFilter(now);

    const sameCategoryRelated = await prisma.post.findMany({
      where: {
        AND: [
          visibility,
          { id: { not: post.id } },
          { categoryId: post.categoryId },
        ],
      },
      select: postSummarySelect,
      orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
      take: 3,
    });

    let relatedPosts = [...sameCategoryRelated];

    if (relatedPosts.length < 3) {
      const excludeIds = [post.id, ...relatedPosts.map((item) => item.id)];
      const fallbackRelated = await prisma.post.findMany({
        where: {
          AND: [visibility, { id: { notIn: excludeIds } }],
        },
        select: postSummarySelect,
        orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
        take: 3 - relatedPosts.length,
      });
      relatedPosts = [...relatedPosts, ...fallbackRelated];
    }

    res.json({
      post,
      relatedPosts,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
