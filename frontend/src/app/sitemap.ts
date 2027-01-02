import type { MetadataRoute } from "next";
import { fetchAllPublishedPosts, fetchCategories } from "@/lib/blogApi";
import { careerDetailRoutes, jobListings } from "@/data/careers";
import { CASE_STUDIES_LAST_UPDATED, caseStudies } from "@/data/caseStudies";
import { industries } from "@/data/industries";
import {
  fetchPublicJobsServer,
  isRecruitmentEnabledServer,
} from "@/lib/recruitmentApi";

export const revalidate = 3600;

const ORIGIN = "https://theeyelevelstudio.com";

// The day each page's content last really changed. Update a page's date when
// its content changes: search engines ignore sitemap dates that are always
// "today". /blog is not here because it follows its newest post.
//
// Mirrors the sitemap in the website content doc. /thank-you and /apply are
// left out on purpose (utility pages, not for search).
const SERVICES_LAST_UPDATED = "2026-12-28";

const staticRoutes: Record<string, string> = {
  "/": "2026-12-24",
  "/services": SERVICES_LAST_UPDATED,
  "/services/agentic-ai": SERVICES_LAST_UPDATED,
  "/services/performance-marketing": "2026-12-30",
  "/services/chatgpt-ads": SERVICES_LAST_UPDATED,
  "/services/social-media-management": "2026-12-30",
  "/services/seo-aeo-geo": SERVICES_LAST_UPDATED,
  "/services/event-management": "2026-12-30",
  "/services/ai-video-production": SERVICES_LAST_UPDATED,
  "/services/web-development": "2026-12-30",
  "/services/app-development": "2026-12-30",
  "/services/game-development": SERVICES_LAST_UPDATED,
  "/services/ai-agent-development": SERVICES_LAST_UPDATED,
  "/services/custom-software-development": SERVICES_LAST_UPDATED,
  ...Object.fromEntries(industries.map(({ href, updated }) => [href, updated])),
  "/case-studies": "2026-12-30",
  ...Object.fromEntries(
    caseStudies.map((study) => [
      `/case-studies/${study.slug}`,
      study.updated ?? CASE_STUDIES_LAST_UPDATED,
    ]),
  ),
  "/about": "2026-12-28",
  "/careers": "2026-12-28",
  "/contact": "2026-12-28",
  "/booking": "2026-12-28",
  "/privacy-policy": "2026-12-28",
  "/terms": "2026-12-24",
};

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

  // Live jobs carry their own dates. The built-in ones are written DD/MM/YYYY.
  const careerDates: Record<string, string> = jobsResult?.ok
    ? Object.fromEntries(
        jobsResult.data.items.map((job) => [
          `/careers/${job.slug}`,
          job.updatedAt,
        ]),
      )
    : Object.fromEntries(
        careerDetailRoutes.map((route) => [
          route,
          jobListings[route.replace("/careers/", "")].datePosted
            .split("/")
            .reverse()
            .join("-"),
        ]),
      );

  const postDate = (post: (typeof posts)[number]) =>
    new Date(post.updatedAt || post.publishedAt);

  // A listing page changes when its newest post does. With no posts to read
  // (the blog API is down), the date is left out instead of guessed.
  const newestDate = (list: typeof posts) =>
    list.length
      ? new Date(Math.max(...list.map((post) => postDate(post).getTime())))
      : undefined;

  const blogEntry = {
    url: `${ORIGIN}/blog`,
    lastModified: newestDate(posts),
    priority: priorityFor("/blog"),
  };

  const blogCategoryEntries = categories.map((category) => ({
    url: `${ORIGIN}/blog/category/${category.slug}`,
    lastModified: newestDate(
      posts.filter((post) => post.category.slug === category.slug),
    ),
    priority: 0.6,
  }));

  const blogPostEntries = posts.map((post) => ({
    url: `${ORIGIN}/blog/${post.slug}`,
    lastModified: postDate(post),
    priority: 0.6,
  }));

  const staticAndOtherRoutes = Object.entries({
    ...staticRoutes,
    ...careerDates,
  }).map(([route, date]) => ({
    url: `${ORIGIN}${route}`,
    lastModified: new Date(date),
    priority: priorityFor(route),
  }));

  return [
    ...staticAndOtherRoutes,
    blogEntry,
    ...blogCategoryEntries,
    ...blogPostEntries,
  ].sort((a, b) => a.url.localeCompare(b.url));
}
