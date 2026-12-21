import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogPostClient from "@/components/pages/BlogPostClient";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { buildMetadata } from "@/lib/seo";
import {
  fetchAllPublishedPosts,
  fetchCategories,
  fetchPostBySlug,
  resolveMediaUrl,
} from "@/lib/blogApi";
import { buildBlogPostingSchemaFromApi } from "@/lib/blogSchema";
import { breadcrumbSchema, webPageSchema } from "@/hooks/schemas";

export const revalidate = 3600;
export const dynamicParams = true;

type PageProps = {
  params: Promise<{ slug: string }>;
};

const BASE_URL = "https://theeyelevelstudio.com";

export async function generateStaticParams() {
  const posts = await fetchAllPublishedPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await fetchPostBySlug(slug);

  if (!data?.post) {
    return buildMetadata({
      title: "Post Not Found | EyeLevel Growth Studio",
      description: "The requested blog article could not be found.",
      keywords: ["blog post not found", "marketing blog", "eyelevel studio"],
      canonical: `${BASE_URL}/blog`,
      url: `${BASE_URL}/blog/${slug}`,
      noindex: true,
    });
  }

  const { post } = data;
  const postUrl = `${BASE_URL}/blog/${post.slug}`;

  return buildMetadata({
    title: post.seoTitle,
    description: post.seoDescription,
    keywords: post.keywords,
    image: resolveMediaUrl(post.imageUrl),
    imageAlt: post.imageAlt || post.title,
    type: "article",
    canonical: postUrl,
    url: postUrl,
    twitterCreator: "@Eyelevelstudio",
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const [data, categories] = await Promise.all([
    fetchPostBySlug(slug),
    fetchCategories(),
  ]);

  if (!data?.post) {
    notFound();
  }

  const { post, relatedPosts } = data;
  const postUrl = `${BASE_URL}/blog/${post.slug}`;

  return (
    <>
      <SiteEntitySchema />
      <JsonLd
        schema={[
          webPageSchema({
            url: postUrl,
            name: post.seoTitle || post.title,
            description: post.seoDescription || post.excerpt,
            mainEntity: { "@id": `${postUrl}#post` },
          }),
          buildBlogPostingSchemaFromApi(post),
          breadcrumbSchema([
            { name: "Home", url: `${BASE_URL}/` },
            { name: "Blog", url: `${BASE_URL}/blog` },
            {
              name: post.category.name,
              url: `${BASE_URL}/blog/category/${post.category.slug}`,
            },
            { name: post.title, url: postUrl },
          ]),
        ]}
      />
      <BlogPostClient
        post={post}
        relatedPosts={relatedPosts}
        categories={categories}
      />
    </>
  );
}
