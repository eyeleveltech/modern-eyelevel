import type { MetadataRoute } from "next";
import {
  ALL_BLOGS_CATEGORY,
  blogCategories,
  blogPosts,
  getBlogCategoryUrl,
} from "@/data/blogs";
import { careerDetailRoutes } from "@/data/careers";
import { subServicesData } from "@/data/subServices";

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

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const serviceSubRoutes = Object.values(subServicesData).map(
    (item) => `/services/${item.categorySlug}/${item.id}`,
  );

  const blogCategoryRoutes = blogCategories
    .filter((category) => category !== ALL_BLOGS_CATEGORY)
    .map((category) => getBlogCategoryUrl(category));

  const blogPostRoutes = blogPosts.map((post) => `/blog/${post.slug}`);

  const allRoutes = Array.from(
    new Set([
      ...staticRoutes,
      ...serviceSubRoutes,
      ...careerDetailRoutes,
      ...blogCategoryRoutes,
      ...blogPostRoutes,
    ]),
  ).sort();

  return allRoutes.map((route) => ({
    url: `${ORIGIN}${route}`,
    lastModified,
    priority: priorityFor(route),
  }));
}
