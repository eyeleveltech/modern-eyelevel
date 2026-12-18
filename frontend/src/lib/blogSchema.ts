import {
  type BlogPostDetailDTO,
  type BlogPostSummaryDTO,
  resolveMediaUrl,
} from "@/lib/blogApi";
import { ORG_ID, webPageSchema } from "@/hooks/schemas";

const BASE_URL = "https://theeyelevelstudio.com";

export function buildBlogArchiveSchemasFromApi(params: {
  archiveUrl: string;
  name: string;
  description: string;
  posts: BlogPostSummaryDTO[];
}) {
  return [
    webPageSchema({
      url: params.archiveUrl,
      name: params.name,
      description: params.description,
      type: "CollectionPage",
      mainEntity: { "@id": `${params.archiveUrl}#blog` },
    }),
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      "@id": `${params.archiveUrl}#blog`,
      url: params.archiveUrl,
      name: params.name,
      description: params.description,
      publisher: { "@id": ORG_ID },
      blogPost: params.posts.map((post) => ({
        "@id": `${BASE_URL}/blog/${post.slug}#post`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "@id": `${params.archiveUrl}#itemlist`,
      itemListElement: params.posts.map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${BASE_URL}/blog/${post.slug}`,
        name: post.title,
      })),
    },
  ];
}

export function buildBlogPostingSchemaFromApi(post: BlogPostDetailDTO) {
  const postUrl = `${BASE_URL}/blog/${post.slug}`;
  const resolvedImage = resolveMediaUrl(post.imageUrl);

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${postUrl}#post`,
    url: postUrl,
    headline: post.title || post.seoTitle,
    description: post.seoDescription || post.excerpt,
    datePublished: post.publishedAt.split("T")[0],
    dateModified: post.updatedAt.split("T")[0],
    author: {
      "@type": "Person",
      name: post.author.name,
    },
    publisher: {
      "@id": ORG_ID,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${postUrl}#webpage`,
    },
    image: resolvedImage ? [resolvedImage] : undefined,
    articleSection: post.category.name,
    keywords: post.tags.join(", "),
  };
}
