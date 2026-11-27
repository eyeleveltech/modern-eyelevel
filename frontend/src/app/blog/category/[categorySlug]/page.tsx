import type { Metadata } from "next";
import { redirect } from "next/navigation";
import BlogArchive from "@/components/sections/blog/BlogArchive";
import { JsonLd } from "@/components/utils/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { getCleanBlogArchiveSchema } from "@/lib/blogSchema";
import {
  ALL_BLOGS_CATEGORY,
  blogCategories,
  getBlogCategoryBySlug,
  getBlogCategorySeo,
  getBlogCategoryUrl,
  getBlogPostsByCategory,
  slugifyBlogCategory,
} from "@/data/blogs";
import { breadcrumbSchema, faqPageSchema } from "@/hooks/schemas";
import faqs from "@/data/faqs";

type PageProps = {
  params: Promise<{ categorySlug: string }>;
};

const baseUrl = "https://theeyelevelstudio.com";

export async function generateStaticParams() {
  return blogCategories
    .filter((category) => category !== ALL_BLOGS_CATEGORY)
    .map((category) => ({
      categorySlug: slugifyBlogCategory(category),
    }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { categorySlug } = await params;
  const category = getBlogCategoryBySlug(categorySlug);

  if (!category) {
    return buildMetadata({
      title: "Blog | Eyelevel Growth Studio",
      canonical: `${baseUrl}/blog`,
      url: `${baseUrl}/blog`,
    });
  }

  const seo = getBlogCategorySeo(category);
  const posts = getBlogPostsByCategory(category);

  return buildMetadata({
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    image: posts[0]?.image ? `${baseUrl}${posts[0].image}` : undefined,
    imageAlt: posts[0]?.title ?? seo.title,
    canonical: seo.canonical,
    url: seo.url,
  });
}

export default async function BlogCategoryPage({ params }: PageProps) {
  const { categorySlug } = await params;
  const category = getBlogCategoryBySlug(categorySlug);

  if (!category) {
    redirect("/blog");
  }

  const seo = getBlogCategorySeo(category);
  const posts = getBlogPostsByCategory(category);
  const archiveSchema = getCleanBlogArchiveSchema(category);
  const breadcrumbs = breadcrumbSchema([
    { name: "Home", url: `${baseUrl}/` },
    { name: "Blog", url: `${baseUrl}/blog` },
    {
      name: category,
      url: `${baseUrl}${getBlogCategoryUrl(category)}`,
    },
  ]);

  const schemas = [
    ...(Array.isArray(archiveSchema) ? archiveSchema : [archiveSchema]),
    breadcrumbs,
    faqPageSchema(faqs["Blog"], { url: seo.url }),
  ];

  return (
    <>
      <JsonLd schema={schemas} />
      <BlogArchive
        heroLabel={seo.heroLabel}
        heroTitle={seo.heroTitle}
        posts={posts}
        activeCategory={category}
      />
    </>
  );
}
