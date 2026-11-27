import "dotenv/config";
import bcrypt from "bcryptjs";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { PostStatus, PrismaClient } from "@prisma/client";
import ts from "typescript";

const prisma = new PrismaClient();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type LegacyBlogPost = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  date: string;
  readTime: string;
  author: {
    name: string;
    role: string;
    image?: string;
  };
  keywords: string[];
  seoTitle: string;
  seoDescription: string;
  content: string[];
  tags: string[];
  cta: {
    heading: string;
    description: string;
    btnText: string;
    btnLink: string;
  };
};

const TEXT_REPLACEMENTS: Array<[string, string]> = [
  ["ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â ", " - "],
  ["Ã¢â‚¬â€ ", " - "],
  ["â€”", " - "],
  ["â€“", " - "],
  ["â€™", "'"],
  ["â€˜", "'"],
  ['â€œ', '"'],
  ['â€\u009d', '"'],
  ["â€¦", "..."],
  ["Â ", " "],
];

function normalizeMisencodedText(text: string): string {
  return TEXT_REPLACEMENTS.reduce(
    (value, [search, replacement]) => value.split(search).join(replacement),
    text,
  ).trim();
}

function normalizeTextDeep<T>(value: T): T {
  if (typeof value === "string") {
    return normalizeMisencodedText(value) as T;
  }
  if (Array.isArray(value)) {
    return value.map((item) => normalizeTextDeep(item)) as T;
  }
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, normalizeTextDeep(v)]),
    ) as T;
  }
  return value;
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function contentArrayToMarkdown(lines: string[]): string {
  const blocks: string[] = [];
  let pendingList: string[] = [];

  const flushList = () => {
    if (pendingList.length === 0) return;
    blocks.push(pendingList.map((item) => `- ${item}`).join("\n"));
    pendingList = [];
  };

  for (const raw of lines) {
    const trimmed = raw.trim();
    if (!trimmed) continue;

    if (trimmed.startsWith("## ") || trimmed.startsWith("### ")) {
      flushList();
      blocks.push(trimmed);
      continue;
    }

    const bulletMatch = trimmed.match(/^(-|•)\s+(.*)$/);
    if (bulletMatch) {
      pendingList.push(bulletMatch[2]);
      continue;
    }

    flushList();
    blocks.push(trimmed);
  }

  flushList();
  return blocks.join("\n\n");
}

function parseDisplayDateToUtc(dateStr: string): Date {
  const parsed = new Date(`${dateStr} UTC`);
  if (!Number.isNaN(parsed.getTime())) {
    return parsed;
  }
  const fallback = new Date(dateStr);
  return Number.isNaN(fallback.getTime()) ? new Date() : fallback;
}

export function loadLegacyBlogPosts(): LegacyBlogPost[] {
  const repoRoot = path.resolve(__dirname, "../..");
  const blogsFilePath = path.join(repoRoot, "frontend/src/data/blogs.ts");
  const rawSource = fs.readFileSync(blogsFilePath, "utf8");

  const imageBaseUrl = (
    process.env.SEED_IMAGE_BASE_URL ||
    process.env.S3_PUBLIC_BASE_URL ||
    "/images"
  ).replace(/\/$/, "");

  const compiled = ts.transpileModule(rawSource, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
  }).outputText;

  const moduleExports: Record<string, unknown> = {};
  const customRequire = (specifier: string) => {
    if (specifier.startsWith("@/assets/content/people/")) {
      const file = path.basename(specifier);
      return `${imageBaseUrl}/people/${file}`;
    }
    if (specifier.startsWith("@/assets/content/blog/")) {
      const file = path.basename(specifier);
      return `${imageBaseUrl}/blog/${file}`;
    }
    if (specifier === "@/hooks/schemas") {
      return { ORG_ID: "https://theeyelevelstudio.com/#organization" };
    }
    if (specifier === "@/lib/text") {
      return { normalizeTextDeep };
    }
    throw new Error(`Unexpected import in blogs.ts: ${specifier}`);
  };

  const sandbox = {
    exports: moduleExports,
    module: { exports: moduleExports },
    require: customRequire,
    console,
  };

  vm.runInNewContext(compiled, sandbox, { filename: "blogs.ts" });
  const posts = (sandbox.module.exports as { blogPosts: LegacyBlogPost[] }).blogPosts;

  if (!Array.isArray(posts) || posts.length === 0) {
    throw new Error("Failed to extract blogPosts from src/data/blogs.ts");
  }

  return posts;
}

async function seed() {
  const adminEmail = (
    process.env.ADMIN_EMAIL || "admin@theeyelevelstudio.com"
  ).toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || "change-me-strong-password";
  const adminName = process.env.ADMIN_NAME || "Eyelevel Admin";

  const passwordHash = await bcrypt.hash(adminPassword, 12);

  await prisma.adminUser.upsert({
    where: { email: adminEmail },
    update: { name: adminName, passwordHash },
    create: {
      email: adminEmail,
      name: adminName,
      passwordHash,
    },
  });

  const legacyPosts = loadLegacyBlogPosts();

  // Normalize overlapping "AI" category into "AI Marketing"
  const normalizedPosts = legacyPosts.map((post) => ({
    ...post,
    category: post.category === "AI" ? "AI Marketing" : post.category,
  }));

  // 1. Upsert Authors
  const authorMap = new Map<string, string>();
  for (const post of normalizedPosts) {
    if (authorMap.has(post.author.name)) continue;
    const author = await prisma.author.upsert({
      where: { name: post.author.name },
      update: {
        role: post.author.role,
        imageUrl: post.author.image ?? null,
      },
      create: {
        name: post.author.name,
        role: post.author.role,
        imageUrl: post.author.image ?? null,
      },
    });
    authorMap.set(author.name, author.id);
  }

  // 2. Upsert Categories (merging tags from posts in each category for SEO defaults)
  const categoryPostsMap = new Map<string, typeof normalizedPosts>();
  for (const post of normalizedPosts) {
    const existing = categoryPostsMap.get(post.category) ?? [];
    existing.push(post);
    categoryPostsMap.set(post.category, existing);
  }

  const categoryIdMap = new Map<string, string>();
  for (const [categoryName, postsInCategory] of categoryPostsMap.entries()) {
    const previewTopics = Array.from(
      new Set(postsInCategory.flatMap((p) => p.tags).slice(0, 4)),
    );
    const seoTitle = `${categoryName} Blogs | Eyelevel Growth Studio`;
    const seoDescription =
      previewTopics.length > 0
        ? `Explore ${categoryName.toLowerCase()} insights from Eyelevel Growth Studio covering ${previewTopics.join(", ")}.`
        : `Explore ${categoryName.toLowerCase()} insights and articles from Eyelevel Growth Studio.`;
    const keywords = [
      `${categoryName} blog`,
      `${categoryName} insights`,
      ...previewTopics,
    ];

    const category = await prisma.category.upsert({
      where: { slug: slugify(categoryName) },
      update: {
        name: categoryName,
        seoTitle,
        seoDescription,
        keywords,
      },
      create: {
        name: categoryName,
        slug: slugify(categoryName),
        seoTitle,
        seoDescription,
        keywords,
      },
    });
    categoryIdMap.set(categoryName, category.id);
  }

  // 3. Upsert all 36 Posts
  for (const post of normalizedPosts) {
    const authorId = authorMap.get(post.author.name);
    const categoryId = categoryIdMap.get(post.category);
    if (!authorId || !categoryId) {
      throw new Error(`Missing author/category mapping for post "${post.slug}"`);
    }

    const contentMarkdown = contentArrayToMarkdown(post.content);
    const publishedAt = parseDisplayDateToUtc(post.date);

    await prisma.post.upsert({
      where: { slug: post.slug },
      update: {
        title: post.title,
        excerpt: post.excerpt,
        contentMarkdown,
        imageUrl: post.image,
        imageAlt: post.title,
        readTime: post.readTime,
        status: PostStatus.PUBLISHED,
        publishedAt,
        seoTitle: post.seoTitle,
        seoDescription: post.seoDescription,
        keywords: post.keywords,
        tags: post.tags,
        ctaHeading: post.cta.heading,
        ctaDescription: post.cta.description,
        ctaBtnText: post.cta.btnText,
        ctaBtnLink: post.cta.btnLink,
        authorId,
        categoryId,
      },
      create: {
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt,
        contentMarkdown,
        imageUrl: post.image,
        imageAlt: post.title,
        readTime: post.readTime,
        status: PostStatus.PUBLISHED,
        publishedAt,
        seoTitle: post.seoTitle,
        seoDescription: post.seoDescription,
        keywords: post.keywords,
        tags: post.tags,
        ctaHeading: post.cta.heading,
        ctaDescription: post.cta.description,
        ctaBtnText: post.cta.btnText,
        ctaBtnLink: post.cta.btnLink,
        authorId,
        categoryId,
      },
    });
  }

  console.log(
    `Seeded 1 admin (${adminEmail}), ${authorMap.size} authors, ${categoryIdMap.size} categories, and ${normalizedPosts.length} posts.`,
  );
}

const isDirectExecution =
  process.argv[1] && path.resolve(process.argv[1]) === __filename;

if (isDirectExecution) {
  seed()
    .catch((error) => {
      console.error("Seed failed:", error);
      process.exit(1);
    })
    .finally(async () => {
      await prisma.$disconnect();
    });
}
