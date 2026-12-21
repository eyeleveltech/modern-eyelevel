import type { Metadata } from "next";
import BlogArchive from "@/components/sections/blog/BlogArchive";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { buildMetadata } from "@/lib/seo";
import {
  fetchCategories,
  fetchPosts,
  resolveMediaUrl,
} from "@/lib/blogApi";
import { buildBlogArchiveSchemasFromApi } from "@/lib/blogSchema";
import { breadcrumbSchema } from "@/hooks/schemas";

export const revalidate = 3600;

const BASE_URL = "https://theeyelevelstudio.com";

const BLOG_SEO = {
  title: "Marketing and Tech Blog | EyeLevel Growth Studio",
  description:
    "Articles from EyeLevel Growth Studio on AI search and SEO, ads, social media, AI video, websites, apps, AI agents, events and growth strategy.",
  keywords: [
    "marketing blog India",
    "AI search and SEO articles",
    "performance marketing articles",
    "digital marketing strategy articles",
    "growth marketing resources",
  ],
  canonical: `${BASE_URL}/blog`,
  url: `${BASE_URL}/blog`,
  heroLabel: "Blog",
  heroTitle: "The EyeLevel Blog",
};

type PageProps = {
  searchParams: Promise<{ page?: string; search?: string }>;
};

export async function generateMetadata(): Promise<Metadata> {
  const postsRes = await fetchPosts({ page: 1, limit: 1 });
  const firstPost = postsRes.items[0];

  return buildMetadata({
    title: BLOG_SEO.title,
    description: BLOG_SEO.description,
    keywords: BLOG_SEO.keywords,
    image: resolveMediaUrl(firstPost?.imageUrl),
    imageAlt: firstPost?.title ?? BLOG_SEO.title,
    canonical: BLOG_SEO.canonical,
    url: BLOG_SEO.url,
  });
}

export default async function BlogPage({ searchParams }: PageProps) {
  const sp = await searchParams;
  const page = Math.max(1, Number.parseInt(sp.page || "1", 10) || 1);
  const search = (sp.search || "").trim();

  const [postsRes, categories] = await Promise.all([
    fetchPosts({ page, limit: 9, search: search || undefined }),
    fetchCategories(),
  ]);

  const archiveSchemas = buildBlogArchiveSchemasFromApi({
    archiveUrl: BLOG_SEO.url,
    name: BLOG_SEO.title,
    description: BLOG_SEO.description,
    posts: postsRes.items,
  });

  const breadcrumbs = breadcrumbSchema([
    { name: "Home", url: `${BASE_URL}/` },
    { name: "Blog", url: `${BASE_URL}/blog` },
  ]);

  const schemas = [
    ...archiveSchemas,
    breadcrumbs,
  ];

  return (
    <>
      <SiteEntitySchema />
      <JsonLd schema={schemas} />
      <BlogArchive
        heroLabel={BLOG_SEO.heroLabel}
        heroTitle={BLOG_SEO.heroTitle}
        posts={postsRes.items}
        categories={categories}
        activeCategorySlug={null}
        currentPage={postsRes.page}
        totalPages={postsRes.totalPages}
        totalPosts={postsRes.total}
        initialSearch={search}
      />
    </>
  );
}
