import { z } from "zod";
import { answer, getSession, MAX_TURNS } from "@/lib/growth-monster/chat";
import { allowMessage } from "@/lib/growth-monster/limits";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const bodySchema = z.object({ session: z.string().max(60).optional(), message: z.string().trim().min(1).max(1500) });
const CONTACT = "You can reach the team on +91 97890 99499 or hello@eyelevelstudio.in.";
const fail = (status: number, error: string) => Response.json({ error }, { status });

export async function POST(req: Request) {
  if (process.env.NEXT_PUBLIC_GROWTH_MONSTER_ENABLED !== "true") return fail(404, "Chat is unavailable.");

  // Only the public website's own origin can submit a browser request.
  const origin = req.headers.get("origin");
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== req.headers.get("host")) return fail(403, "Not allowed.");

  const body = bodySchema.safeParse(await req.json().catch(() => null));
  if (!body.success) return fail(400, "Please send a message of up to 1,500 characters.");

  const ip = req.headers.get("x-real-ip") ?? "unknown"; // set by the trusted reverse proxy
  if (!allowMessage(ip)) return fail(429, `I've hit my chat limit for now. ${CONTACT}`);

  const session = getSession(body.data.session);
  if (session.busy) return fail(409, "I'm still answering your last message.");
  if (session.turns >= MAX_TURNS) return fail(429, `This has become a long chat, so it's better to talk to a person. ${CONTACT}`);
  session.busy = true;

  const encoder = new TextEncoder();
  const stop = new AbortController();
  const stream = new ReadableStream({
    async start(controller) {
      const send = (event: object) => {
        if (!stop.signal.aborted) controller.enqueue(encoder.encode(JSON.stringify(event) + "\n"));
      };
      send({ type: "session", id: session.id });
      try {
        await answer(session, body.data.message, (text) => send({ type: "text", text }), stop.signal);
        send({ type: "done" });
      } catch (err) {
        if (!stop.signal.aborted) console.error("Chat failed:", err instanceof Error ? err.message : err);
        send({ type: "error", error: `Sorry, something went wrong on my side. Please try again. ${CONTACT}` });
      } finally {
        session.busy = false;
        if (!stop.signal.aborted) controller.close();
      }
    },
    cancel() {
      stop.abort();
    },
  });
  return new Response(stream, {
    headers: { "Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "no-store", "X-Accel-Buffering": "no" },
  });
}
