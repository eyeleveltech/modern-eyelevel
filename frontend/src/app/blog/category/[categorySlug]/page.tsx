import type { Metadata } from "next";
import { redirect } from "next/navigation";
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
import { breadcrumbSchema, faqPageSchema } from "@/hooks/schemas";
import faqs from "@/data/faqs";

export const revalidate = 3600;

type PageProps = {
  params: Promise<{ categorySlug: string }>;
  searchParams: Promise<{ page?: string; search?: string }>;
};

const BASE_URL = "https://theeyelevelstudio.com";

export async function generateStaticParams() {
  const categories = await fetchCategories();
  return categories.map((category) => ({
    categorySlug: category.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { categorySlug } = await params;
  const [categories, postsRes] = await Promise.all([
    fetchCategories(),
    fetchPosts({ category: categorySlug, page: 1, limit: 1 }),
  ]);

  const category = categories.find((item) => item.slug === categorySlug);

  if (!category) {
    return buildMetadata({
      title: "Blog | Eyelevel Growth Studio",
      canonical: `${BASE_URL}/blog`,
      url: `${BASE_URL}/blog`,
    });
  }

  const categoryUrl = `${BASE_URL}/blog/category/${category.slug}`;
  const firstPost = postsRes.items[0];

  return buildMetadata({
    title: category.seoTitle,
    description: category.seoDescription,
    keywords: category.keywords,
    image: resolveMediaUrl(firstPost?.imageUrl),
    imageAlt: firstPost?.title ?? category.seoTitle,
    canonical: categoryUrl,
    url: categoryUrl,
  });
}

export default async function BlogCategoryPage({
  params,
  searchParams,
}: PageProps) {
  const { categorySlug } = await params;
  const sp = await searchParams;
  const page = Math.max(1, Number.parseInt(sp.page || "1", 10) || 1);
  const search = (sp.search || "").trim();

  const [categories, postsRes] = await Promise.all([
    fetchCategories(),
    fetchPosts({
      category: categorySlug,
      page,
      limit: 9,
      search: search || undefined,
    }),
  ]);

  const category = categories.find((item) => item.slug === categorySlug);

  if (!category) {
    redirect("/blog");
  }

  const categoryUrl = `${BASE_URL}/blog/category/${category.slug}`;
  const archiveSchemas = buildBlogArchiveSchemasFromApi({
    archiveUrl: categoryUrl,
    name: category.seoTitle,
    description: category.seoDescription,
    posts: postsRes.items,
  });

  const breadcrumbs = breadcrumbSchema([
    { name: "Home", url: `${BASE_URL}/` },
    { name: "Blog", url: `${BASE_URL}/blog` },
    {
      name: category.name,
      url: categoryUrl,
    },
  ]);

  const schemas = [
    ...archiveSchemas,
    breadcrumbs,
    faqPageSchema(faqs["Blog"], { url: categoryUrl }),
  ];

  return (
    <>
      <SiteEntitySchema />
      <JsonLd schema={schemas} />
      <BlogArchive
        heroLabel={category.name}
        heroTitle={`${category.name} Blog Articles`}
        posts={postsRes.items}
        categories={categories}
        activeCategorySlug={category.slug}
        currentPage={postsRes.page}
        totalPages={postsRes.totalPages}
        totalPosts={postsRes.total}
        initialSearch={search}
      />
    </>
  );
}
