import { randomUUID } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { serverContactLeadSchema, serverServiceLeadSchema } from "@/lib/leadValidation";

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

  // The Contact page form asks different questions from the service forms.
  const isContact =
    (rawBody as { sourceType?: unknown } | null)?.sourceType === "CONTACT";
  const parsed = isContact
    ? serverContactLeadSchema.safeParse(rawBody)
    : serverServiceLeadSchema.safeParse(rawBody);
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

  const backendBase = (
    process.env.BACKEND_API_URL ||
    process.env.INTERNAL_API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    "http://localhost:4000/api"
  ).replace(/\/$/, "");
  const internalSecret = process.env.INTERNAL_API_SECRET?.trim();
  const leadId = data.eventId || randomUUID();
  const sourceType = !("serviceSlug" in data)
    ? "CONTACT"
    : data.serviceSlug.startsWith("case-study-")
      ? "CASE_STUDY"
      : "SERVICE";

  try {
    const upstream = await fetch(`${backendBase}/leads`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(internalSecret ? { "x-internal-secret": internalSecret } : {}),
      },
      body: JSON.stringify({
        sourceType,
        ...data,
        eventId: leadId,
      }),
    });

    const result = (await upstream.json().catch(() => null)) as {
      ok?: boolean;
      leadId?: string;
      referenceCode?: string;
      error?: string;
    } | null;

    if (!upstream.ok || !result?.ok) {
      return NextResponse.json(
        {
          ok: false,
          error:
            result?.error ||
            "Unable to record your inquiry right now. Please try again.",
        },
        { status: upstream.status >= 400 && upstream.status < 500 ? upstream.status : 502 },
      );
    }

    return NextResponse.json({
      ok: true,
      leadId: result.leadId || leadId,
      referenceCode: result.referenceCode,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to reach our lead service right now. Please try again." },
      { status: 502 },
    );
  }
}
