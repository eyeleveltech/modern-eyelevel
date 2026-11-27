import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogPostClient from "@/components/pages/BlogPostClient";
import { JsonLd } from "@/components/utils/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { getCleanBlogPostingSchema } from "@/lib/blogSchema";
import {
  blogPosts,
  blogPostsData,
  getBlogCategoryUrl,
} from "@/data/blogs";
import {
  breadcrumbSchema,
  organizationSchema,
  websiteSchema,
} from "@/hooks/schemas";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const baseUrl = "https://theeyelevelstudio.com";

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPostsData[slug];

  if (!post) {
    return buildMetadata({
      title: "Post Not Found | Eyelevel Growth Studio",
      description: "The requested blog article could not be found.",
      keywords: ["blog post not found", "marketing blog", "eyelevel studio"],
      canonical: `${baseUrl}/blog`,
      url: `${baseUrl}/blog/${slug}`,
      noindex: true,
    });
  }

  const postUrl = `${baseUrl}/blog/${slug}`;

  return buildMetadata({
    title: post.seoTitle,
    description: post.seoDescription,
    keywords: post.keywords,
    image: `${baseUrl}${post.image}`,
    imageAlt: post.title,
    type: "article",
    canonical: postUrl,
    url: postUrl,
    twitterCreator: "@Eyelevelstudio",
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPostsData[slug];

  if (!post) {
    notFound();
  }

  const postUrl = `${baseUrl}/blog/${slug}`;
  const relatedPosts = blogPosts
    .filter((item) => item.slug !== slug && item.category === post.category)
    .slice(0, 3);

  return (
    <>
      <JsonLd
        schema={[
          organizationSchema,
          websiteSchema,
          getCleanBlogPostingSchema(post),
          breadcrumbSchema([
            { name: "Home", url: `${baseUrl}/` },
            { name: "Blog", url: `${baseUrl}/blog` },
            {
              name: post.category,
              url: `${baseUrl}${getBlogCategoryUrl(post.category)}`,
            },
            { name: post.title, url: postUrl },
          ]),
        ]}
      />
      <BlogPostClient post={post} relatedPosts={relatedPosts} />
    </>
  );
}
