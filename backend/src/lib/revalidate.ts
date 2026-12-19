import { env } from "../config/env.js";

export interface RevalidatePayload {
  slug?: string;
  categorySlug?: string;
  previousSlug?: string;
  previousCategorySlug?: string;
  jobSlug?: string;
  previousJobSlug?: string;
  notifyIndexNow?: boolean;
}

export async function triggerFrontendRevalidation(
  payload: RevalidatePayload,
): Promise<void> {
  if (!env.FRONTEND_URL || !env.REVALIDATION_SECRET) {
    return;
  }

  const endpoint = `${env.FRONTEND_URL.replace(/\/$/, "")}/api/revalidate`;

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-revalidation-secret": env.REVALIDATION_SECRET,
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const body = await response.text().catch(() => "");
      console.warn(
        `Revalidation webhook returned HTTP ${response.status}: ${body}`,
      );
    }
  } catch (error) {
    console.warn("Failed to trigger Next.js revalidation:", error);
  }
}
