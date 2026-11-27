import {
  type BlogPost,
  getBlogArchiveSchema,
  getBlogPostingSchema,
} from "@/data/blogs";

const DOUBLE_SLASH_ORIGIN = "https://theeyelevelstudio.com//";
const CLEAN_ORIGIN = "https://theeyelevelstudio.com/";

function fixOriginDoubleSlashes<T>(value: T): T {
  if (typeof value === "string") {
    return value.split(DOUBLE_SLASH_ORIGIN).join(CLEAN_ORIGIN) as T;
  }
  if (Array.isArray(value)) {
    return value.map((item) => fixOriginDoubleSlashes(item)) as T;
  }
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, fixOriginDoubleSlashes(v)]),
    ) as T;
  }
  return value;
}

export function getCleanBlogArchiveSchema(category: string) {
  return fixOriginDoubleSlashes(getBlogArchiveSchema(category));
}

export function getCleanBlogPostingSchema(post: BlogPost) {
  return fixOriginDoubleSlashes(getBlogPostingSchema(post));
}
