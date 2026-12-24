import type { MetadataRoute } from "next";
import { fetchAllPublishedPosts, fetchCategories } from "@/lib/blogApi";
import { careerDetailRoutes } from "@/data/careers";
import { caseStudies } from "@/data/caseStudies";
import {
  fetchPublicJobsServer,
  isRecruitmentEnabledServer,
} from "@/lib/recruitmentApi";

export const revalidate = 3600;

const ORIGIN = "https://theeyelevelstudio.com";

// Mirrors the sitemap in the website content doc. /thank-you is left out
// on purpose (utility page, not for search).
const staticRoutes = [
  "/",
  "/services",
  "/services/agentic-ai",
  "/services/performance-marketing",
  "/services/chatgpt-ads",
  "/services/social-media-management",
  "/services/seo-aeo-geo",
  "/services/event-management",
  "/services/ai-video-production",
  "/services/web-development",
  "/services/app-development",
  "/services/game-development",
  "/services/ai-agent-development",
  "/services/custom-software-development",
  "/case-studies",
  ...caseStudies.map((study) => `/case-studies/${study.slug}`),
  "/about",
  "/blog",
  "/careers",
  "/contact",
  "/booking",
  "/apply",
  "/3-websites-free",
  "/privacy-policy",
  "/terms",
];

function priorityFor(route: string): number {
  if (route === "/") return 1.0;
  const depth = route.split("/").filter(Boolean).length;
  return depth === 1 ? 0.8 : 0.6;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, categories, jobsResult] = await Promise.all([
    fetchAllPublishedPosts(),
    fetchCategories(),
    isRecruitmentEnabledServer()
      ? fetchPublicJobsServer({ limit: 100 })
      : Promise.resolve(null),
  ]);

  const careerRoutes = jobsResult?.ok
    ? jobsResult.data.items.map((job) => `/careers/${job.slug}`)
    : careerDetailRoutes;

  const blogCategoryEntries = categories.map((category) => ({
    url: `${ORIGIN}/blog/category/${category.slug}`,
    lastModified: new Date(),
    priority: 0.6,
  }));

  const blogPostEntries = posts.map((post) => ({
    url: `${ORIGIN}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt || post.publishedAt),
    priority: 0.6,
  }));

  const staticAndOtherRoutes = Array.from(
    new Set([...staticRoutes, ...careerRoutes]),
  )
    .sort()
    .map((route) => ({
      url: `${ORIGIN}${route}`,
      lastModified: new Date(),
      priority: priorityFor(route),
    }));

  return [
    ...staticAndOtherRoutes,
    ...blogCategoryEntries,
    ...blogPostEntries,
  ].sort((a, b) => a.url.localeCompare(b.url));
}
