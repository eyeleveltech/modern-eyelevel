import { Router } from "express";
import { PostStatus } from "@prisma/client";
import multer from "multer";
import { z } from "zod";
import { prisma } from "../lib/prisma.js";
import { triggerFrontendRevalidation } from "../lib/revalidate.js";
import { uploadImageBufferToS3 } from "../lib/s3.js";
import { estimateReadTime, slugify } from "../lib/slugify.js";
import { requireAdmin } from "../middleware/auth.js";

const router = Router();
router.use(requireAdmin);

const ALLOWED_IMAGE_MIME = new Set([
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/webp",
]);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_IMAGE_MIME.has(file.mimetype)) {
      cb(new Error("Only PNG, JPG, and WebP images are allowed"));
      return;
    }
    cb(null, true);
  },
});

const postInputSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(220),
  slug: z.string().trim().min(1).max(220).optional(),
  excerpt: z.string().trim().min(1, "Excerpt is required"),
  contentMarkdown: z.string().trim().min(1, "Content is required"),
  imageUrl: z.string().trim().min(1, "Cover image URL is required"),
  imageAlt: z.string().trim().optional(),
  readTime: z.string().trim().optional(),
  status: z.nativeEnum(PostStatus).default(PostStatus.DRAFT),
  publishedAt: z.coerce.date().optional(),
  seoTitle: z.string().trim().optional(),
  seoDescription: z.string().trim().optional(),
  keywords: z.array(z.string().trim().min(1)).default([]),
  tags: z.array(z.string().trim().min(1)).default([]),
  ctaHeading: z.string().trim().default("Ready to Grow Your Brand?"),
  ctaDescription: z
    .string()
    .trim()
    .default("Book a free 30-minute diagnostic with Eyelevel Growth Studio."),
  ctaBtnText: z.string().trim().default("Explore Our Services"),
  ctaBtnLink: z.string().trim().default("/services"),
  authorId: z.string().trim().min(1, "Author is required"),
  categoryId: z.string().trim().min(1, "Category is required"),
});

const categoryInputSchema = z.object({
  name: z.string().trim().min(1, "Category name is required").max(100),
  slug: z.string().trim().optional(),
  seoTitle: z.string().trim().optional(),
  seoDescription: z.string().trim().optional(),
  keywords: z.array(z.string().trim().min(1)).default([]),
});

const authorInputSchema = z.object({
  name: z.string().trim().min(1, "Author name is required").max(120),
  role: z.string().trim().min(1, "Author role is required").max(120),
  imageUrl: z.string().trim().nullable().optional(),
});

router.get("/posts/:id", async (req, res, next) => {
  try {
    const post = await prisma.post.findUnique({
      where: { id: req.params.id },
      include: { author: true, category: true },
    });

    if (!post) {
      res.status(404).json({ error: "Post not found" });
      return;
    }

    res.json({ post });
  } catch (error) {
    next(error);
  }
});

router.post("/posts", async (req, res, next) => {
  try {
    const parsed = postInputSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: "Invalid post payload",
        details: parsed.error.flatten(),
      });
      return;
    }

    const data = parsed.data;
    const resolvedSlug = slugify(data.slug || data.title);
    if (!resolvedSlug) {
      res.status(400).json({ error: "Could not derive a valid slug" });
      return;
    }

    const [author, category] = await Promise.all([
      prisma.author.findUnique({ where: { id: data.authorId } }),
      prisma.category.findUnique({ where: { id: data.categoryId } }),
    ]);

    if (!author) {
      res.status(400).json({ error: "Invalid authorId" });
      return;
    }
    if (!category) {
      res.status(400).json({ error: "Invalid categoryId" });
      return;
    }

    const created = await prisma.post.create({
      data: {
        slug: resolvedSlug,
        title: data.title,
        excerpt: data.excerpt,
        contentMarkdown: data.contentMarkdown,
        imageUrl: data.imageUrl,
        imageAlt: data.imageAlt?.trim() || data.title,
        readTime: data.readTime?.trim() || estimateReadTime(data.contentMarkdown),
        status: data.status,
        publishedAt: data.publishedAt ?? new Date(),
        seoTitle: data.seoTitle?.trim() || `${data.title} | Eyelevel`,
        seoDescription: data.seoDescription?.trim() || data.excerpt,
        keywords: data.keywords,
        tags: data.tags,
        ctaHeading: data.ctaHeading,
        ctaDescription: data.ctaDescription,
        ctaBtnText: data.ctaBtnText,
        ctaBtnLink: data.ctaBtnLink,
        authorId: data.authorId,
        categoryId: data.categoryId,
      },
      include: {
        author: true,
        category: true,
      },
    });

    await triggerFrontendRevalidation({
      slug: created.slug,
      categorySlug: created.category.slug,
      notifyIndexNow: created.status === "PUBLISHED",
    });

    res.status(201).json({ post: created });
  } catch (error) {
    next(error);
  }
});

router.put("/posts/:id", async (req, res, next) => {
  try {
    const existing = await prisma.post.findUnique({
      where: { id: req.params.id },
      include: { category: true },
    });

    if (!existing) {
      res.status(404).json({ error: "Post not found" });
      return;
    }

    const parsed = postInputSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: "Invalid post payload",
        details: parsed.error.flatten(),
      });
      return;
    }

    const data = parsed.data;
    const resolvedSlug = slugify(data.slug || data.title);
    if (!resolvedSlug) {
      res.status(400).json({ error: "Could not derive a valid slug" });
      return;
    }

    const [author, category] = await Promise.all([
      prisma.author.findUnique({ where: { id: data.authorId } }),
      prisma.category.findUnique({ where: { id: data.categoryId } }),
    ]);

    if (!author) {
      res.status(400).json({ error: "Invalid authorId" });
      return;
    }
    if (!category) {
      res.status(400).json({ error: "Invalid categoryId" });
      return;
    }

    const updated = await prisma.post.update({
      where: { id: existing.id },
      data: {
        slug: resolvedSlug,
        title: data.title,
        excerpt: data.excerpt,
        contentMarkdown: data.contentMarkdown,
        imageUrl: data.imageUrl,
        imageAlt: data.imageAlt?.trim() || data.title,
        readTime: data.readTime?.trim() || estimateReadTime(data.contentMarkdown),
        status: data.status,
        publishedAt: data.publishedAt ?? existing.publishedAt,
        seoTitle: data.seoTitle?.trim() || `${data.title} | Eyelevel`,
        seoDescription: data.seoDescription?.trim() || data.excerpt,
        keywords: data.keywords,
        tags: data.tags,
        ctaHeading: data.ctaHeading,
        ctaDescription: data.ctaDescription,
        ctaBtnText: data.ctaBtnText,
        ctaBtnLink: data.ctaBtnLink,
        authorId: data.authorId,
        categoryId: data.categoryId,
      },
      include: {
        author: true,
        category: true,
      },
    });

    await triggerFrontendRevalidation({
      slug: updated.slug,
      categorySlug: updated.category.slug,
      previousSlug: existing.slug !== updated.slug ? existing.slug : undefined,
      previousCategorySlug:
        existing.category.slug !== updated.category.slug
          ? existing.category.slug
          : undefined,
      notifyIndexNow:
        updated.status === "PUBLISHED" || existing.status === "PUBLISHED",
    });

    res.json({ post: updated });
  } catch (error) {
    next(error);
  }
});

router.delete("/posts/:id", async (req, res, next) => {
  try {
    const existing = await prisma.post.findUnique({
      where: { id: req.params.id },
      include: { category: true },
    });

    if (!existing) {
      res.status(404).json({ error: "Post not found" });
      return;
    }

    await prisma.post.delete({ where: { id: existing.id } });

    await triggerFrontendRevalidation({
      slug: existing.slug,
      categorySlug: existing.category.slug,
      notifyIndexNow: existing.status === "PUBLISHED",
    });

    res.json({ success: true });
  } catch (error) {
    next(error);
  }
});

router.post("/categories", async (req, res, next) => {
  try {
    const parsed = categoryInputSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: "Invalid category payload",
        details: parsed.error.flatten(),
      });
      return;
    }

    const data = parsed.data;
    const resolvedSlug = slugify(data.slug || data.name);
    if (!resolvedSlug) {
      res.status(400).json({ error: "Could not derive a valid category slug" });
      return;
    }

    const created = await prisma.category.create({
      data: {
        name: data.name,
        slug: resolvedSlug,
        seoTitle: data.seoTitle?.trim() || `${data.name} Blogs | Eyelevel Growth Studio`,
        seoDescription:
          data.seoDescription?.trim() ||
          `Explore ${data.name.toLowerCase()} insights and articles from Eyelevel Growth Studio.`,
        keywords:
          data.keywords.length > 0
            ? data.keywords
            : [`${data.name} blog`, `${data.name} insights`],
      },
    });

    await triggerFrontendRevalidation({
      categorySlug: created.slug,
      notifyIndexNow: true,
    });

    res.status(201).json({ category: created });
  } catch (error) {
    next(error);
  }
});

router.delete("/categories/:id", async (req, res, next) => {
  try {
    const category = await prisma.category.findUnique({
      where: { id: req.params.id },
      include: { _count: { select: { posts: true } } },
    });

    if (!category) {
      res.status(404).json({ error: "Category not found" });
      return;
    }

    if (category._count.posts > 0) {
      res.status(409).json({
        error: `Cannot delete category "${category.name}" while ${category._count.posts} post(s) reference it.`,
      });
      return;
    }

    await prisma.category.delete({ where: { id: category.id } });
    await triggerFrontendRevalidation({
      categorySlug: category.slug,
      notifyIndexNow: true,
    });

    res.json({ success: true });
  } catch (error) {
    next(error);
  }
});

router.get("/authors", async (_req, res, next) => {
  try {
    const authors = await prisma.author.findMany({
      orderBy: { name: "asc" },
    });
    res.json({ authors });
  } catch (error) {
    next(error);
  }
});

router.post("/authors", async (req, res, next) => {
  try {
    const parsed = authorInputSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: "Invalid author payload",
        details: parsed.error.flatten(),
      });
      return;
    }

    const author = await prisma.author.create({
      data: {
        name: parsed.data.name,
        role: parsed.data.role,
        imageUrl: parsed.data.imageUrl || null,
      },
    });

    res.status(201).json({ author });
  } catch (error) {
    next(error);
  }
});

router.get("/subscribers", async (_req, res, next) => {
  try {
    const subscribers = await prisma.newsletterSubscriber.findMany({
      orderBy: { createdAt: "desc" },
    });
    res.json({ subscribers, total: subscribers.length });
  } catch (error) {
    next(error);
  }
});

router.post("/upload", upload.single("file"), async (req, res, next) => {
  try {
    if (!req.file) {
      res.status(400).json({ error: "No image file provided" });
      return;
    }

    const uploaded = await uploadImageBufferToS3({
      buffer: req.file.buffer,
      mimetype: req.file.mimetype,
      originalName: req.file.originalname,
    });

    res.status(201).json({ url: uploaded.url, key: uploaded.key });
  } catch (error) {
    next(error);
  }
});

export default router;
