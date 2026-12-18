"use client";

import type { LeadAttributionData } from "@/lib/leadValidation";

const STORAGE_KEY = "eyelevel_lead_attribution";

const QUERY_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "gclid",
  "fbclid",
] as const;

export function emptyAttribution(): LeadAttributionData {
  return {
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
    utm_content: "",
    utm_term: "",
    gclid: "",
    fbclid: "",
    landingPageUrl: "",
  };
}

export function captureAttribution(): LeadAttributionData {
  if (typeof window === "undefined") {
    return emptyAttribution();
  }

  let stored: Partial<LeadAttributionData> = {};
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      stored = JSON.parse(raw) as Partial<LeadAttributionData>;
    }
  } catch {
    stored = {};
  }

  const params = new URLSearchParams(window.location.search);
  const next: LeadAttributionData = {
    ...emptyAttribution(),
    ...stored,
    landingPageUrl: stored.landingPageUrl || window.location.href,
  };

  let hasQueryAttribution = false;
  for (const key of QUERY_KEYS) {
    const value = params.get(key)?.trim();
    if (value) {
      next[key] = value;
      hasQueryAttribution = true;
    }
  }

  if (hasQueryAttribution) {
    next.landingPageUrl = window.location.href;
  }

  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota / privacy mode errors cleanly
  }

  return next;
}
