import { randomUUID } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { serverServiceLeadSchema } from "@/lib/leadValidation";

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 8;
const MIN_HUMAN_SUBMIT_MS = 1_200;

const requestBuckets = new Map<string, { count: number; resetAt: number }>();

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (requestBuckets.size > 500) {
    for (const [key, bucket] of requestBuckets.entries()) {
      if (bucket.resetAt <= now) requestBuckets.delete(key);
    }
  }

  const existing = requestBuckets.get(ip);
  if (!existing || existing.resetAt <= now) {
    requestBuckets.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  existing.count += 1;
  return existing.count > RATE_LIMIT_MAX_REQUESTS;
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please wait a minute and try again." },
      { status: 429 },
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 },
    );
  }

  const parsed = serverServiceLeadSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message || "Please check your form details.",
      },
      { status: 400 },
    );
  }

  const data = parsed.data;

  // Reject automated honeypot or instantaneous bot submissions
  if (data.honeypot.trim().length > 0) {
    return NextResponse.json(
      { ok: false, error: "Submission rejected." },
      { status: 400 },
    );
  }

  if (
    typeof data.formLoadedAt === "number" &&
    data.formLoadedAt > 0 &&
    Date.now() - data.formLoadedAt < MIN_HUMAN_SUBMIT_MS
  ) {
    return NextResponse.json(
      { ok: false, error: "Please review your details and submit again." },
      { status: 400 },
    );
  }

  const webhookUrl = process.env.SERVICE_LEAD_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        error: "Lead submission destination is pending confirmation.",
      },
      { status: 503 },
    );
  }

  const leadId = data.eventId || randomUUID();
  const webhookSecret = process.env.SERVICE_LEAD_WEBHOOK_SECRET?.trim();

  const forwardPayload = {
    leadId,
    submittedAt: new Date().toISOString(),
    name: data.name,
    phone: data.phone,
    email: data.email,
    company: data.company,
    budgetRange: data.budgetRange || null,
    budgetOptional: data.budgetOptional,
    needSelection: data.needSelection || null,
    message: data.message,
    serviceSlug: data.serviceSlug,
    leadSource: data.leadSource,
    campaignMode: data.campaignMode,
    attribution: {
      utm_source: data.utm_source,
      utm_medium: data.utm_medium,
      utm_campaign: data.utm_campaign,
      utm_content: data.utm_content,
      utm_term: data.utm_term,
      gclid: data.gclid,
      fbclid: data.fbclid,
      landingPageUrl: data.landingPageUrl,
    },
  };

  try {
    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(webhookSecret ? { "x-lead-secret": webhookSecret } : {}),
      },
      body: JSON.stringify(forwardPayload),
    });

    if (!upstream.ok) {
      return NextResponse.json(
        { ok: false, error: "Unable to record your inquiry right now. Please try again." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, leadId });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to reach our lead service right now. Please try again." },
      { status: 502 },
    );
  }
}
