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

async function append(file: string, record: object) {
  const dir = process.env.DATA_DIR || path.join(/*turbopackIgnore: true*/ process.cwd(), "storage", "growth-monster");
  await mkdir(dir, { recursive: true, mode: 0o700 });
  const line = JSON.stringify({ at: new Date().toISOString(), ...record }) + "\n";
  await appendFile(path.join(/*turbopackIgnore: true*/ dir, file), line, { mode: 0o600 });
}

export async function saveLead(lead: Lead) {
  await append("leads.jsonl", lead);
  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) return;
  // The lead is already on disk, so a failed webhook is logged and doesn't bother the visitor.
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret: process.env.LEAD_WEBHOOK_SECRET ?? "", ...lead }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error(`Lead webhook answered ${res.status}. The lead is in leads.jsonl.`);
  } catch (err) {
    console.error("Lead webhook failed. The lead is in leads.jsonl.", err instanceof Error ? err.message : err);
  }
}

export const saveUnanswered = (question: string) => append("unanswered.jsonl", { question });
