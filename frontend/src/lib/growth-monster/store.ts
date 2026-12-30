import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { z } from "zod";

const optional = (max: number) => z.string().trim().max(max).optional();

export const leadSchema = z
  .object({
    name: z.string().trim().min(1).max(120),
    phone: optional(40),
    email: optional(200),
    company: optional(200),
    service: optional(200),
    need: z.string().trim().min(1).max(1000),
  })
  .refine((l) => (l.phone ?? "").replace(/\D/g, "").length >= 7 || /^\S+@\S+\.\S+$/.test(l.email ?? ""), {
    message: "Ask for a valid phone number or email address first.",
  });
export type Lead = z.infer<typeof leadSchema>;

/** The three answers from the details form in the chat window, turned into a lead. */
export const detailsSchema = z
  .object({ name: z.string().trim().min(1).max(120), reach: z.string().trim().min(5).max(200), need: z.string().trim().min(1).max(1000) })
  .transform(({ name, reach, need }) => {
    const email = reach.match(/\S+@\S+\.\S+/)?.[0];
    const rest = email ? reach.replace(email, "").trim() : reach;
    return { name, need, ...(email && { email }), ...(rest.replace(/\D/g, "").length >= 7 && { phone: rest }) };
  })
  .pipe(leadSchema);

async function append(file: string, record: object) {
  const dir = process.env.DATA_DIR || path.join(/*turbopackIgnore: true*/ process.cwd(), "storage", "growth-monster");
  await mkdir(dir, { recursive: true, mode: 0o700 });
  const line = JSON.stringify({ at: new Date().toISOString(), ...record }) + "\n";
  await appendFile(path.join(/*turbopackIgnore: true*/ dir, file), line, { mode: 0o600 });
}

export const backendBase = () =>
  (
    process.env.BACKEND_API_URL ||
    process.env.INTERNAL_API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    "http://localhost:4000/api"
  ).replace(/\/$/, "");

export async function saveLead(lead: Lead) {
  const internalSecret = process.env.INTERNAL_API_SECRET?.trim();

  // Save to the backend PostgreSQL DB (which also forwards to n8n in the background).
  // Fall back to local leads.jsonl only if the backend is unreachable.
  try {
    const res = await fetch(`${backendBase()}/leads`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(internalSecret ? { "x-internal-secret": internalSecret } : {}),
      },
      body: JSON.stringify({
        sourceType: "CHAT",
        ...lead,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) return;
    console.error(`Backend lead API answered ${res.status}. Saving fallback to leads.jsonl.`);
  } catch (err) {
    console.error("Backend lead API failed. Saving fallback to leads.jsonl.", err instanceof Error ? err.message : err);
  }

  await append("leads.jsonl", lead);
}

export const saveUnanswered = (question: string) => append("unanswered.jsonl", { question });
