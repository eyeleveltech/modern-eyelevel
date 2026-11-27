import type { Metadata } from "next";
import BlogArchive from "@/components/sections/blog/BlogArchive";
import { JsonLd } from "@/components/utils/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { getCleanBlogArchiveSchema } from "@/lib/blogSchema";
import {
  ALL_BLOGS_CATEGORY,
  getBlogCategorySeo,
  getBlogPostsByCategory,
} from "@/data/blogs";
import { blogPageSchema, breadcrumbSchema, faqPageSchema } from "@/hooks/schemas";
import faqs from "@/data/faqs";

const baseUrl = "https://theeyelevelstudio.com";
const seo = getBlogCategorySeo(ALL_BLOGS_CATEGORY);
const posts = getBlogPostsByCategory(ALL_BLOGS_CATEGORY);

export const metadata: Metadata = buildMetadata({
  title: seo.title,
  description: seo.description,
  keywords: seo.keywords,
  image: posts[0]?.image ? `${baseUrl}${posts[0].image}` : undefined,
  imageAlt: posts[0]?.title ?? seo.title,
  canonical: seo.canonical,
  url: seo.url,
});

export default function BlogPage() {
  const archiveSchema = getCleanBlogArchiveSchema(ALL_BLOGS_CATEGORY);
  const breadcrumbs = breadcrumbSchema([
    { name: "Home", url: `${baseUrl}/` },
    { name: "Blog", url: `${baseUrl}/blog` },
  ]);

  const schemas = [
    blogPageSchema,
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
        activeCategory={ALL_BLOGS_CATEGORY}
      />
    </>
  );
}
