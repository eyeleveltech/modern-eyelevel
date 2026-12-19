import type { MetadataRoute } from "next";
import { fetchAllPublishedPosts, fetchCategories } from "@/lib/blogApi";
import { careerDetailRoutes } from "@/data/careers";
import { subServicesData } from "@/data/subServices";
import {
  fetchPublicJobsServer,
  isRecruitmentEnabledServer,
} from "@/lib/recruitmentApi";

export const revalidate = 3600;

const ORIGIN = "https://theeyelevelstudio.com";

const staticRoutes = [
  "/",
  "/about",
  "/services",
  "/services/social-media-management",
  "/services/performance-marketing",
  "/services/organic-marketing",
  "/services/website-and-app-development",
  "/services/ai-and-video-production",
  "/services/event-management",
  "/industries",
  "/industries/real-estate",
  "/industries/it-saas",
  "/industries/healthcare",
  "/industries/automotive",
  "/industries/manufacturing-b2b",
  "/contact",
  "/blog",
  "/careers",
  "/booking",
  "/apply",
  "/3-websites-free",
  "/privacy-policy",
  "/terms-and-condition",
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

  const serviceSubRoutes = Object.values(subServicesData).map(
    (item) => `/services/${item.categorySlug}/${item.id}`,
  );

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
    new Set([...staticRoutes, ...serviceSubRoutes, ...careerRoutes]),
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
