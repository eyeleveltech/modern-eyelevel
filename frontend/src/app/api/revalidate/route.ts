import { revalidatePath } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { submitIndexNowUrls } from "@/lib/indexnow";

export async function POST(request: NextRequest) {
  const expectedSecret = process.env.REVALIDATION_SECRET;
  const providedSecret = request.headers.get("x-revalidation-secret");

  if (!expectedSecret || providedSecret !== expectedSecret) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json().catch(() => ({}))) as {
    slug?: string;
    categorySlug?: string;
    previousSlug?: string;
    previousCategorySlug?: string;
    jobSlug?: string;
    previousJobSlug?: string;
    notifyIndexNow?: boolean;
    urls?: string[];
  };

  const isJobRevalidation = Boolean(body.jobSlug || body.previousJobSlug);
  const paths = new Set<string>(["/sitemap.xml"]);

  if (isJobRevalidation) {
    paths.add("/careers");
    if (body.jobSlug) paths.add(`/careers/${body.jobSlug}`);
    if (body.previousJobSlug) paths.add(`/careers/${body.previousJobSlug}`);
  }

  if (
    !isJobRevalidation ||
    body.slug ||
    body.previousSlug ||
    body.categorySlug ||
    body.previousCategorySlug
  ) {
    paths.add("/blog");
  }

  if (body.slug) {
    paths.add(`/blog/${body.slug}`);
  }
  if (body.previousSlug) {
    paths.add(`/blog/${body.previousSlug}`);
  }
  if (body.categorySlug) {
    paths.add(`/blog/category/${body.categorySlug}`);
  }
  if (body.previousCategorySlug) {
    paths.add(`/blog/category/${body.previousCategorySlug}`);
  }

  for (const path of paths) {
    revalidatePath(path);
  }

  const candidateIndexNowUrls: string[] = [];
  if (body.notifyIndexNow) {
    if (isJobRevalidation) {
      candidateIndexNowUrls.push("/careers");
      if (body.jobSlug) candidateIndexNowUrls.push(`/careers/${body.jobSlug}`);
      if (body.previousJobSlug) {
        candidateIndexNowUrls.push(`/careers/${body.previousJobSlug}`);
      }
    }
    if (
      !isJobRevalidation ||
      body.slug ||
      body.previousSlug ||
      body.categorySlug ||
      body.previousCategorySlug
    ) {
      candidateIndexNowUrls.push("/blog");
    }
    if (body.slug) candidateIndexNowUrls.push(`/blog/${body.slug}`);
    if (body.previousSlug) {
      candidateIndexNowUrls.push(`/blog/${body.previousSlug}`);
    }
    if (body.categorySlug) {
      candidateIndexNowUrls.push(`/blog/category/${body.categorySlug}`);
    }
    if (body.previousCategorySlug) {
      candidateIndexNowUrls.push(`/blog/category/${body.previousCategorySlug}`);
    }
  }
  if (Array.isArray(body.urls)) {
    for (const url of body.urls) {
      if (typeof url === "string") {
        candidateIndexNowUrls.push(url);
      }
    }
  }

  const indexNow =
    candidateIndexNowUrls.length > 0
      ? await submitIndexNowUrls(candidateIndexNowUrls)
      : { submitted: false, count: 0, urls: [] };

  return NextResponse.json({
    revalidated: true,
    paths: Array.from(paths),
    indexNow: {
      submitted: indexNow.submitted,
      count: indexNow.count,
      reason: indexNow.reason,
    },
  });
}
