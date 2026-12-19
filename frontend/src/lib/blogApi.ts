export type PostStatus = "DRAFT" | "SCHEDULED" | "PUBLISHED";

export interface BlogAuthorDTO {
  id: string;
  name: string;
  role: string;
  imageUrl: string | null;
}

export interface BlogCategoryDTO {
  id: string;
  name: string;
  slug: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  postCount?: number;
}

export interface BlogPostSummaryDTO {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  imageAlt: string;
  readTime: string;
  status: PostStatus;
  publishedAt: string;
  updatedAt: string;
  createdAt: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  tags: string[];
  author: BlogAuthorDTO;
  category: BlogCategoryDTO;
}

export interface BlogPostDetailDTO extends BlogPostSummaryDTO {
  contentMarkdown: string;
  ctaHeading: string;
  ctaDescription: string;
  ctaBtnText: string;
  ctaBtnLink: string;
}

export interface PaginatedPostsResponse {
  items: BlogPostSummaryDTO[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  activeCategory: BlogCategoryDTO | null;
}

export interface PostDetailResponse {
  post: BlogPostDetailDTO;
  relatedPosts: BlogPostSummaryDTO[];
}

export interface AdminUserDTO {
  id: string;
  email: string;
  name: string;
  canManageRecruitment?: boolean;
}

export interface NewsletterSubscriberDTO {
  id: string;
  email: string;
  source: string;
  createdAt: string;
}

export interface PostMutationPayload {
  title: string;
  slug?: string;
  excerpt: string;
  contentMarkdown: string;
  imageUrl: string;
  imageAlt?: string;
  readTime?: string;
  status: PostStatus;
  publishedAt?: string;
  seoTitle?: string;
  seoDescription?: string;
  keywords: string[];
  tags: string[];
  ctaHeading: string;
  ctaDescription: string;
  ctaBtnText: string;
  ctaBtnLink: string;
  authorId: string;
  categoryId: string;
}

const SITE_ORIGIN = "https://theeyelevelstudio.com";

export function getServerApiBaseUrl(): string {
  return (
    process.env.INTERNAL_API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    "http://localhost:4000/api"
  ).replace(/\/$/, "");
}

export function getClientApiBaseUrl(): string {
  return (
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api"
  ).replace(/\/$/, "");
}

export function resolveMediaUrl(url?: string | null): string | undefined {
  if (!url) return undefined;
  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url;
  }
  return `${SITE_ORIGIN}${url.startsWith("/") ? "" : "/"}${url}`;
}

export function formatBlogDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

async function parseJsonOrThrow<T>(response: Response): Promise<T> {
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    const message =
      (data && typeof data === "object" && "error" in data && String(data.error)) ||
      `Request failed with HTTP ${response.status}`;
    throw new Error(message);
  }
  return data as T;
}

// ============================================================================
// Server-side ISR / SSG fetchers (used in Server Components & sitemap.ts)
// ============================================================================

export async function fetchPosts(params?: {
  category?: string;
  search?: string;
  page?: number;
  limit?: number;
}): Promise<PaginatedPostsResponse> {
  const searchParams = new URLSearchParams();
  if (params?.category) searchParams.set("category", params.category);
  if (params?.search) searchParams.set("search", params.search);
  if (params?.page) searchParams.set("page", String(params.page));
  if (params?.limit) searchParams.set("limit", String(params.limit));

  const query = searchParams.toString();
  const url = `${getServerApiBaseUrl()}/posts${query ? `?${query}` : ""}`;

  try {
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    return (await res.json()) as PaginatedPostsResponse;
  } catch (error) {
    console.warn("fetchPosts failed:", error);
    return {
      items: [],
      total: 0,
      page: params?.page ?? 1,
      limit: params?.limit ?? 9,
      totalPages: 0,
      activeCategory: null,
    };
  }
}

export async function fetchAllPublishedPosts(): Promise<BlogPostSummaryDTO[]> {
  const firstPage = await fetchPosts({ page: 1, limit: 100 });
  const items = [...firstPage.items];

  for (let page = 2; page <= firstPage.totalPages; page++) {
    const next = await fetchPosts({ page, limit: 100 });
    items.push(...next.items);
  }

  return items;
}

export async function fetchPostBySlug(
  slug: string,
): Promise<PostDetailResponse | null> {
  const url = `${getServerApiBaseUrl()}/posts/${encodeURIComponent(slug)}`;

  try {
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (res.status === 404) return null;
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    return (await res.json()) as PostDetailResponse;
  } catch (error) {
    console.warn(`fetchPostBySlug(${slug}) failed:`, error);
    return null;
  }
}

export async function fetchCategories(): Promise<BlogCategoryDTO[]> {
  const url = `${getServerApiBaseUrl()}/categories`;

  try {
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const data = (await res.json()) as { categories: BlogCategoryDTO[] };
    return data.categories ?? [];
  } catch (error) {
    console.warn("fetchCategories failed:", error);
    return [];
  }
}

// ============================================================================
// Client-side Public & Admin API calls
// ============================================================================

export async function subscribeNewsletter(
  email: string,
  source = "blog-archive",
): Promise<{ success: boolean; message: string }> {
  const res = await fetch(`${getClientApiBaseUrl()}/newsletter/subscribe`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, source }),
  });
  return parseJsonOrThrow<{ success: boolean; message: string }>(res);
}

export async function loginAdmin(
  email: string,
  password: string,
): Promise<{ user: AdminUserDTO }> {
  const res = await fetch(`${getClientApiBaseUrl()}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ email, password }),
  });
  return parseJsonOrThrow<{ user: AdminUserDTO }>(res);
}

export async function logoutAdmin(): Promise<void> {
  const res = await fetch(`${getClientApiBaseUrl()}/auth/logout`, {
    method: "POST",
    credentials: "include",
  });
  await parseJsonOrThrow<{ success: boolean }>(res);
}

export async function fetchCurrentAdmin(): Promise<AdminUserDTO | null> {
  const res = await fetch(`${getClientApiBaseUrl()}/auth/me`, {
    credentials: "include",
    cache: "no-store",
  });
  if (res.status === 401) return null;
  const data = await parseJsonOrThrow<{ user: AdminUserDTO }>(res);
  return data.user;
}

export async function fetchAdminPosts(params?: {
  search?: string;
  status?: string;
  page?: number;
  limit?: number;
}): Promise<PaginatedPostsResponse> {
  const sp = new URLSearchParams();
  sp.set("includeAll", "true");
  sp.set("limit", String(params?.limit ?? 20));
  if (params?.page) sp.set("page", String(params.page));
  if (params?.search) sp.set("search", params.search);
  if (params?.status && params.status !== "ALL") sp.set("status", params.status);

  const res = await fetch(`${getClientApiBaseUrl()}/posts?${sp.toString()}`, {
    credentials: "include",
    cache: "no-store",
  });
  return parseJsonOrThrow<PaginatedPostsResponse>(res);
}

export async function fetchAdminPostById(
  id: string,
): Promise<BlogPostDetailDTO> {
  const res = await fetch(
    `${getClientApiBaseUrl()}/admin/posts/${encodeURIComponent(id)}`,
    {
      credentials: "include",
      cache: "no-store",
    },
  );
  const data = await parseJsonOrThrow<{ post: BlogPostDetailDTO }>(res);
  return data.post;
}

export async function createAdminPost(
  payload: PostMutationPayload,
): Promise<BlogPostDetailDTO> {
  const res = await fetch(`${getClientApiBaseUrl()}/admin/posts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(payload),
  });
  const data = await parseJsonOrThrow<{ post: BlogPostDetailDTO }>(res);
  return data.post;
}

export async function updateAdminPost(
  id: string,
  payload: PostMutationPayload,
): Promise<BlogPostDetailDTO> {
  const res = await fetch(
    `${getClientApiBaseUrl()}/admin/posts/${encodeURIComponent(id)}`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(payload),
    },
  );
  const data = await parseJsonOrThrow<{ post: BlogPostDetailDTO }>(res);
  return data.post;
}

export async function deleteAdminPost(id: string): Promise<void> {
  const res = await fetch(
    `${getClientApiBaseUrl()}/admin/posts/${encodeURIComponent(id)}`,
    {
      method: "DELETE",
      credentials: "include",
    },
  );
  await parseJsonOrThrow<{ success: boolean }>(res);
}

export async function fetchAdminCategories(): Promise<BlogCategoryDTO[]> {
  const res = await fetch(`${getClientApiBaseUrl()}/categories`, {
    credentials: "include",
    cache: "no-store",
  });
  const data = await parseJsonOrThrow<{ categories: BlogCategoryDTO[] }>(res);
  return data.categories;
}

export async function createAdminCategory(payload: {
  name: string;
  slug?: string;
  seoTitle?: string;
  seoDescription?: string;
  keywords?: string[];
}): Promise<BlogCategoryDTO> {
  const res = await fetch(`${getClientApiBaseUrl()}/admin/categories`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(payload),
  });
  const data = await parseJsonOrThrow<{ category: BlogCategoryDTO }>(res);
  return data.category;
}

export async function deleteAdminCategory(id: string): Promise<void> {
  const res = await fetch(
    `${getClientApiBaseUrl()}/admin/categories/${encodeURIComponent(id)}`,
    {
      method: "DELETE",
      credentials: "include",
    },
  );
  await parseJsonOrThrow<{ success: boolean }>(res);
}

export async function fetchAdminAuthors(): Promise<BlogAuthorDTO[]> {
  const res = await fetch(`${getClientApiBaseUrl()}/admin/authors`, {
    credentials: "include",
    cache: "no-store",
  });
  const data = await parseJsonOrThrow<{ authors: BlogAuthorDTO[] }>(res);
  return data.authors;
}

export async function createAdminAuthor(payload: {
  name: string;
  role: string;
  imageUrl?: string | null;
}): Promise<BlogAuthorDTO> {
  const res = await fetch(`${getClientApiBaseUrl()}/admin/authors`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(payload),
  });
  const data = await parseJsonOrThrow<{ author: BlogAuthorDTO }>(res);
  return data.author;
}

export async function fetchAdminSubscribers(): Promise<{
  subscribers: NewsletterSubscriberDTO[];
  total: number;
}> {
  const res = await fetch(`${getClientApiBaseUrl()}/admin/subscribers`, {
    credentials: "include",
    cache: "no-store",
  });
  return parseJsonOrThrow<{
    subscribers: NewsletterSubscriberDTO[];
    total: number;
  }>(res);
}

export async function uploadAdminImage(
  file: File,
): Promise<{ url: string; key: string }> {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`${getClientApiBaseUrl()}/admin/upload`, {
    method: "POST",
    credentials: "include",
    body: formData,
  });
  return parseJsonOrThrow<{ url: string; key: string }>(res);
}
