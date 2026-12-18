"use client";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export interface LeadTrackingEventInput {
  eventId: string;
  serviceSlug: string;
  leadSource: string;
  campaignMode: boolean;
  hasBudget: boolean;
}

/**
 * Pushes one non-PII GTM event on confirmed lead submission success.
 * Supports GA4 `generate_lead`, Meta `Lead`, and Google Ads conversion triggers in GTM.
 */
export function trackServiceLeadGenerated(input: LeadTrackingEventInput): void {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "generate_lead",
    event_id: input.eventId,
    transaction_id: input.eventId,
    service_slug: input.serviceSlug,
    lead_source: input.leadSource,
    campaign_mode: input.campaignMode,
    has_budget: input.hasBudget,
  });
}
