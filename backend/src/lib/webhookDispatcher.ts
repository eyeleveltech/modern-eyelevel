import { LeadSourceType, WebhookStatus } from "@prisma/client";
import { env } from "../config/env.js";
import { prisma } from "./prisma.js";

const RETRY_DELAYS_MS = [1_000, 3_000];

interface WebhookTarget {
  url: string;
  headers: Record<string, string>;
  bodyTransform?: (payload: Record<string, unknown>) => Record<string, unknown>;
}

function getLeadWebhookTarget(sourceType: LeadSourceType): WebhookTarget {
  switch (sourceType) {
    case LeadSourceType.CONTACT:
      return { url: env.N8N_CONTACT_WEBHOOK_URL.trim(), headers: {} };
    case LeadSourceType.SERVICE:
    case LeadSourceType.CASE_STUDY: {
      const secret = env.N8N_SERVICE_LEAD_WEBHOOK_SECRET.trim();
      return {
        url: env.N8N_SERVICE_LEAD_WEBHOOK_URL.trim(),
        headers: secret ? { "x-lead-secret": secret } : {},
      };
    }
    case LeadSourceType.CHAT: {
      const secret = env.N8N_CHAT_LEAD_WEBHOOK_SECRET.trim();
      return {
        url: env.N8N_CHAT_LEAD_WEBHOOK_URL.trim(),
        headers: {},
        bodyTransform: (payload) => ({ secret, ...payload }),
      };
    }
    case LeadSourceType.CAMPAIGN_FREE_WEBSITES:
      return { url: env.N8N_FREE_WEBSITES_WEBHOOK_URL.trim(), headers: {} };
    case LeadSourceType.CAMPAIGN_FREE_WEDDING_FILM:
      return { url: env.N8N_FREE_WEDDING_FILM_WEBHOOK_URL.trim(), headers: {} };
  }
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function parseWebhookResponse(
  response: Response,
): Promise<{ success?: boolean; message?: string; raw?: string }> {
  const contentType = response.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    const json = (await response.json().catch(() => null)) as {
      success?: boolean;
      ok?: boolean;
      message?: string;
      error?: string;
    } | null;
    if (!json || typeof json !== "object") return {};
    return {
      success:
        typeof json.success === "boolean"
          ? json.success
          : typeof json.ok === "boolean"
            ? json.ok
            : undefined,
      message: json.message ?? json.error,
    };
  }

  const text = await response.text().catch(() => "");
  if (!text) return {};
  try {
    const parsed = JSON.parse(text) as {
      success?: boolean;
      ok?: boolean;
      message?: string;
      error?: string;
    };
    if (parsed && typeof parsed === "object") {
      return {
        success:
          typeof parsed.success === "boolean"
            ? parsed.success
            : typeof parsed.ok === "boolean"
              ? parsed.ok
              : undefined,
        message: parsed.message ?? parsed.error,
      };
    }
  } catch {
    return { raw: text };
  }
  return {};
}

interface DeliveryResult {
  status: WebhookStatus;
  attempts: number;
  lastError: string | null;
  sentAt: Date | null;
  lastAttemptAt: Date;
}

async function deliverWithRetry(
  target: WebhookTarget,
  payload: Record<string, unknown>,
  maxAttempts: number,
  initialAttempts = 0,
): Promise<DeliveryResult> {
  if (!target.url) {
    return {
      status: WebhookStatus.SKIPPED,
      attempts: initialAttempts,
      lastError: null,
      sentAt: null,
      lastAttemptAt: new Date(),
    };
  }

  const body = target.bodyTransform ? target.bodyTransform(payload) : payload;
  let attempts = initialAttempts;
  let lastError: string | null = null;
  let lastAttemptAt = new Date();

  for (let i = 0; i < maxAttempts; i++) {
    attempts += 1;
    lastAttemptAt = new Date();

    try {
      const response = await fetch(target.url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...target.headers,
        },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(env.N8N_WEBHOOK_TIMEOUT_MS),
      });

      const parsed = await parseWebhookResponse(response);

      if (response.ok && parsed.success !== false) {
        return {
          status: WebhookStatus.SENT,
          attempts,
          lastError: null,
          sentAt: new Date(),
          lastAttemptAt,
        };
      }

      lastError =
        parsed.message ||
        parsed.raw?.slice(0, 300) ||
        `HTTP ${response.status} ${response.statusText}`.trim();

      // Do not retry 4xx client rejections (likely permanent config/payload mismatch).
      if (response.status >= 400 && response.status < 500) {
        break;
      }
    } catch (err) {
      lastError = err instanceof Error ? err.message : "Network request failed";
    }

    if (i < maxAttempts - 1) {
      await sleep(RETRY_DELAYS_MS[i] ?? 2_000);
    }
  }

  return {
    status: WebhookStatus.FAILED,
    attempts,
    lastError,
    sentAt: null,
    lastAttemptAt,
  };
}

/**
 * Dispatches a stored Lead's payload to its configured n8n webhook with
 * automatic retries and persists delivery tracking fields.
 */
export async function dispatchLeadWebhook(
  leadId: string,
  options: { maxAttempts?: number } = {},
): Promise<DeliveryResult | null> {
  const lead = await prisma.lead.findUnique({
    where: { id: leadId },
    select: {
      id: true,
      sourceType: true,
      webhookPayload: true,
      webhookAttempts: true,
    },
  });

  if (!lead || !lead.webhookPayload || typeof lead.webhookPayload !== "object") {
    return null;
  }

  const target = getLeadWebhookTarget(lead.sourceType);
  const result = await deliverWithRetry(
    target,
    lead.webhookPayload as Record<string, unknown>,
    options.maxAttempts ?? 3,
    lead.webhookAttempts,
  );

  await prisma.lead.update({
    where: { id: lead.id },
    data: {
      webhookStatus: result.status,
      webhookAttempts: result.attempts,
      webhookLastError: result.lastError,
      webhookLastAttemptAt: result.lastAttemptAt,
      webhookSentAt: result.sentAt ?? undefined,
    },
  });

  return result;
}

export type BookingSyncOutcome =
  | { outcome: "skipped" }
  | { outcome: "confirmed"; message: string; sentAt: Date }
  | { outcome: "unavailable"; message: string }
  | { outcome: "unreachable"; error: string };

/**
 * Synchronous booking slot check against n8n.
 * - `confirmed`: n8n accepted the booking slot
 * - `unavailable`: n8n explicitly rejected the slot (HTTP 4xx or success:false)
 * - `unreachable`: network error, timeout, or HTTP 5xx (caller saves PENDING_CONFIRMATION)
 * - `skipped`: N8N_BOOKING_WEBHOOK_URL is not configured
 */
export async function dispatchBookingWebhookSync(
  payload: Record<string, unknown>,
): Promise<BookingSyncOutcome> {
  const url = env.N8N_BOOKING_WEBHOOK_URL.trim();
  if (!url) {
    return { outcome: "skipped" };
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(env.N8N_WEBHOOK_TIMEOUT_MS),
    });

    const parsed = await parseWebhookResponse(response);

    if (response.status >= 400 && response.status < 500) {
      return {
        outcome: "unavailable",
        message: parsed.message || "Selected slot unavailable. Please try another time.",
      };
    }

    if (response.status >= 500) {
      return {
        outcome: "unreachable",
        error: parsed.message || `HTTP ${response.status} ${response.statusText}`.trim(),
      };
    }

    if (parsed.success === false) {
      return {
        outcome: "unavailable",
        message: parsed.message || "Selected slot unavailable. Please try another time.",
      };
    }

    return {
      outcome: "confirmed",
      message: parsed.message || parsed.raw || "Booking confirmed",
      sentAt: new Date(),
    };
  } catch (err) {
    return {
      outcome: "unreachable",
      error: err instanceof Error ? err.message : "Booking webhook unreachable",
    };
  }
}

/**
 * Manual retry of a saved Booking's n8n webhook from Admin.
 * Promotes PENDING_CONFIRMATION -> CONFIRMED if n8n confirms.
 */
export async function retryBookingWebhook(bookingId: string) {
  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
    select: {
      id: true,
      status: true,
      webhookPayload: true,
      webhookAttempts: true,
    },
  });

  if (!booking || !booking.webhookPayload || typeof booking.webhookPayload !== "object") {
    return null;
  }

  const url = env.N8N_BOOKING_WEBHOOK_URL.trim();
  const attemptTime = new Date();

  if (!url) {
    return prisma.booking.update({
      where: { id: booking.id },
      data: {
        webhookStatus: WebhookStatus.SKIPPED,
        webhookLastAttemptAt: attemptTime,
      },
    });
  }

  const outcome = await dispatchBookingWebhookSync(
    booking.webhookPayload as Record<string, unknown>,
  );
  const nextAttempts = booking.webhookAttempts + 1;

  if (outcome.outcome === "confirmed") {
    return prisma.booking.update({
      where: { id: booking.id },
      data: {
        status:
          booking.status === "PENDING_CONFIRMATION"
            ? "CONFIRMED"
            : booking.status,
        webhookStatus: WebhookStatus.SENT,
        webhookAttempts: nextAttempts,
        webhookLastError: null,
        webhookLastAttemptAt: attemptTime,
        webhookSentAt: outcome.sentAt,
      },
    });
  }

  const errorMessage =
    outcome.outcome === "unavailable"
      ? outcome.message
      : outcome.outcome === "unreachable"
        ? outcome.error
        : "Booking webhook not configured";

  return prisma.booking.update({
    where: { id: booking.id },
    data: {
      webhookStatus: WebhookStatus.FAILED,
      webhookAttempts: nextAttempts,
      webhookLastError: errorMessage,
      webhookLastAttemptAt: attemptTime,
    },
  });
}

/**
 * Optional background webhook forward for Careers applications (metadata only —
 * never sends private resume binaries to third-party webhooks).
 */
export async function dispatchApplicationWebhook(
  applicationId: string,
  payload: Record<string, unknown>,
): Promise<DeliveryResult | null> {
  const url = env.N8N_JOB_APPLY_WEBHOOK_URL.trim();
  if (!url) {
    return null;
  }

  const existing = await prisma.application.findUnique({
    where: { id: applicationId },
    select: { id: true, webhookAttempts: true },
  });
  if (!existing) return null;

  const result = await deliverWithRetry(
    { url, headers: {} },
    payload,
    3,
    existing.webhookAttempts,
  );

  await prisma.application.update({
    where: { id: applicationId },
    data: {
      webhookStatus: result.status,
      webhookAttempts: result.attempts,
      webhookLastError: result.lastError,
      webhookLastAttemptAt: result.lastAttemptAt,
      webhookSentAt: result.sentAt ?? undefined,
    },
  });

  return result;
}
