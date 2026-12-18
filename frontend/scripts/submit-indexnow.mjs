#!/usr/bin/env node

/**
 * Post-deployment IndexNow submission helper.
 * Never fires live requests unless `--live` or `INDEXNOW_SUBMIT_LIVE=true` is set.
 * Failures log warnings and exit 0 so deployments are never blocked.
 */

const OFFICIAL_SITE_ORIGIN = "https://theeyelevelstudio.com";
const OFFICIAL_SITE_HOST = "theeyelevelstudio.com";
const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
const DEFAULT_INDEXNOW_KEY = "a4f9c2e81b6d47039c5e2a1f8b4d6e30";

const DISALLOWED_PREFIXES = ["/admin", "/api", "/_next"];

function validateUrls(rawUrls) {
  const valid = new Set();
  for (const raw of rawUrls) {
    const trimmed = String(raw || "").trim();
    if (!trimmed) continue;

    let parsed;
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

    if (
      DISALLOWED_PREFIXES.some(
        (prefix) =>
          parsed.pathname === prefix ||
          parsed.pathname.startsWith(`${prefix}/`),
      )
    ) {
      continue;
    }

    parsed.hash = "";
    valid.add(parsed.toString());
    if (valid.size >= 10_000) break;
  }
  return Array.from(valid);
}

async function fetchSitemapUrls() {
  const res = await fetch(`${OFFICIAL_SITE_ORIGIN}/sitemap.xml`, {
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) {
    throw new Error(`Failed to load sitemap.xml: HTTP ${res.status}`);
  }
  const xml = await res.text();
  return Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g), (m) => m[1]);
}

async function main() {
  const args = process.argv.slice(2);
  const isLive =
    args.includes("--live") || process.env.INDEXNOW_SUBMIT_LIVE === "true";
  const fromSitemap = args.includes("--from-sitemap");
  const urlsArg = args.find((arg) => arg.startsWith("--urls="));

  const rawUrls = [];
  if (urlsArg) {
    rawUrls.push(...urlsArg.slice("--urls=".length).split(","));
  }
  if (process.env.INDEXNOW_URLS) {
    rawUrls.push(...process.env.INDEXNOW_URLS.split(","));
  }
  if (fromSitemap) {
    try {
      rawUrls.push(...(await fetchSitemapUrls()));
    } catch (error) {
      console.warn("IndexNow sitemap read failed:", error?.message || error);
      return;
    }
  }

  const urls = validateUrls(rawUrls);
  if (urls.length === 0) {
    console.log("IndexNow: no valid theeyelevelstudio.com URLs provided.");
    return;
  }

  const configuredKey = process.env.INDEXNOW_KEY?.trim();
  const key =
    configuredKey && /^[a-zA-Z0-9-]{8,128}$/.test(configuredKey)
      ? configuredKey
      : DEFAULT_INDEXNOW_KEY;

  if (!isLive) {
    console.log(
      `IndexNow dry-run: validated ${urls.length} URL(s). Pass --live or set INDEXNOW_SUBMIT_LIVE=true on production deployment to submit.`,
    );
    return;
  }

  try {
    const response = await fetch(INDEXNOW_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: OFFICIAL_SITE_HOST,
        key,
        keyLocation: `${OFFICIAL_SITE_ORIGIN}/${key}.txt`,
        urlList: urls,
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      const text = await response.text().catch(() => "");
      console.warn(`IndexNow returned HTTP ${response.status}: ${text}`);
      return;
    }

    console.log(`IndexNow submitted ${urls.length} URL(s) successfully.`);
  } catch (error) {
    console.warn("IndexNow deployment submission failed:", error?.message || error);
  }
}

main();
