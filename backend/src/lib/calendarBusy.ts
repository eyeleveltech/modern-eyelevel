import { z } from "zod";
import { env } from "../config/env.js";

export interface TakenTime {
  start: string;
  end: string;
}

const busyResponseSchema = z.object({
  busy: z.array(
    z.object({
      start: z.string().datetime({ offset: true }),
      end: z.string().datetime({ offset: true }),
    }),
  ),
});

// A visitor is waiting for the answer, so this is shorter than N8N_WEBHOOK_TIMEOUT_MS.
const BUSY_TIMEOUT_MS = 5_000;

/**
 * Busy times in the team's Google Calendar, read through n8n.
 * Returns null when they are not known, so visitors can still book when n8n is down.
 */
export async function readCalendarBusy(from: Date, to: Date): Promise<TakenTime[] | null> {
  const url = env.N8N_BUSY_WEBHOOK_URL.trim();
  if (!url) return null;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ from: from.toISOString(), to: to.toISOString() }),
      signal: AbortSignal.timeout(Math.min(BUSY_TIMEOUT_MS, env.N8N_WEBHOOK_TIMEOUT_MS)),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return busyResponseSchema.parse(await response.json()).busy;
  } catch (err) {
    console.error(
      "[calendar] busy check failed:",
      err instanceof Error ? err.message : err,
    );
    return null;
  }
}
