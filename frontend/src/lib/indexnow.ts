export const OFFICIAL_SITE_ORIGIN = "https://theeyelevelstudio.com";
export const OFFICIAL_SITE_HOST = "theeyelevelstudio.com";
export const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
export const DEFAULT_INDEXNOW_KEY = "a4f9c2e81b6d47039c5e2a1f8b4d6e30";

const DISALLOWED_PREFIXES = ["/admin", "/api", "/_next"];
const MAX_BATCH_SIZE = 10_000;

export interface IndexNowSubmissionResult {
  submitted: boolean;
  count: number;
  urls: string[];
  reason?: string;
}

export function getIndexNowKey(): string {
  const configured = process.env.INDEXNOW_KEY?.trim();
  if (configured && /^[a-zA-Z0-9-]{8,128}$/.test(configured)) {
    return configured;
  }
  return DEFAULT_INDEXNOW_KEY;
}

export function normalizeAndValidateIndexNowUrls(inputs: string[]): string[] {
  const valid = new Set<string>();

  for (const raw of inputs) {
    const trimmed = raw.trim();
    if (!trimmed) continue;

    let parsed: URL;
    try {
      parsed = trimmed.startsWith("/")
        ? new URL(trimmed, OFFICIAL_SITE_ORIGIN)
        : new URL(trimmed);
    } catch {
      continue;
    }

    if (
      parsed.protocol !== "https:" ||
      parsed.hostname !== OFFICIAL_SITE_HOST
    ) {
      continue;
    }

    const pathname = parsed.pathname;
    if (
      DISALLOWED_PREFIXES.some(
        (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
      )
    ) {
      continue;
    }

    parsed.hash = "";
    valid.add(parsed.toString());

    if (valid.size >= MAX_BATCH_SIZE) break;
  }

  return Array.from(valid);
}

export async function submitIndexNowUrls(
  rawUrls: string[],
): Promise<IndexNowSubmissionResult> {
  const urls = normalizeAndValidateIndexNowUrls(rawUrls);
  if (urls.length === 0) {
    return {
      submitted: false,
      count: 0,
      urls: [],
      reason: "no_valid_urls",
    };
  }

  if (process.env.INDEXNOW_ENABLED === "false") {
    return {
      submitted: false,
      count: urls.length,
      urls,
      reason: "disabled_by_env",
    };
  }

  const isProd = process.env.NODE_ENV === "production";
  const allowDev = process.env.INDEXNOW_ALLOW_DEV === "true";
  if (!isProd && !allowDev) {
    return {
      submitted: false,
      count: urls.length,
      urls,
      reason: "skipped_non_production",
    };
  }

  const key = getIndexNowKey();
  const keyLocation = `${OFFICIAL_SITE_ORIGIN}/${key}.txt`;

  try {
    const response = await fetch(INDEXNOW_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
      },
      body: JSON.stringify({
        host: OFFICIAL_SITE_HOST,
        key,
        keyLocation,
        urlList: urls,
      }),
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => "");
      console.warn(
        `IndexNow returned HTTP ${response.status}: ${errorText}`,
      );
      return {
        submitted: false,
        count: urls.length,
        urls,
        reason: `http_${response.status}`,
      };
    }

    return {
      submitted: true,
      count: urls.length,
      urls,
    };
  } catch (error) {
    console.warn("IndexNow submission skipped due to error:", error);
    return {
      submitted: false,
      count: urls.length,
      urls,
      reason: "network_or_timeout_error",
    };
  }
}
