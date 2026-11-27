import { revalidatePath } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";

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
  };

  const paths = new Set<string>(["/blog", "/sitemap.xml"]);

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

  return NextResponse.json({
    revalidated: true,
    paths: Array.from(paths),
  });
}
