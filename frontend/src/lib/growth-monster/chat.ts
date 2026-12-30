import Anthropic from "@anthropic-ai/sdk";
import { randomUUID } from "node:crypto";
import { setTimeout as delay } from "node:timers/promises";
import { z } from "zod";
import { currentIndex } from "./knowledge.ts";
import { SYSTEM_PROMPT } from "./prompt.ts";
import { leadSchema, saveLead, saveUnanswered } from "./store.ts";

type Message = Anthropic.Beta.Messages.BetaMessageParam;
export type Session = { id: string; messages: Message[]; turns: number; busy: boolean; seen: number };

const IDLE_MS = 2 * 3_600_000;
const MAX_SESSIONS = 2000;
const MAX_TOOL_ROUNDS = 5;
export const MAX_TURNS = 40;

// Chats live in memory only: they end after two idle hours or when the app restarts.
const sessions = new Map<string, Session>();

export function getSession(id: string | undefined): Session {
  const now = Date.now();
  for (const [key, s] of sessions) if (!s.busy && now - s.seen > IDLE_MS) sessions.delete(key);
  const found = id ? sessions.get(id) : undefined;
  if (found) {
    found.seen = now;
    return found;
  }
  if (sessions.size >= MAX_SESSIONS) sessions.delete(sessions.keys().next().value!);
  const created: Session = { id: randomUUID(), messages: [], turns: 0, busy: false, seen: now };
  sessions.set(created.id, created);
  return created;
}

/** Tells the bot that the details form was sent, without the details, so it doesn't ask for them again. */
export function noteDetails(session: Session) {
  if (session.busy) return;
  session.messages.push(
    { role: "user", content: "I've sent my name, contact and what I need through the details form in this chat." },
    { role: "assistant", content: "Thanks. The team has your details and will get in touch." },
  );
}

const text = (description: string) => ({ type: "string" as const, description });

const TOOLS: Anthropic.Beta.Messages.BetaTool[] = [
  {
    name: "search_site",
    description: "Search EyeLevel's approved website content: services, process, FAQs, about, contact, careers, case studies and free tools.",
    input_schema: { type: "object", properties: { query: text("What to look for, in English") }, required: ["query"] },
  },
  {
    name: "save_lead",
    description: "Save a visitor's contact details for the EyeLevel team. Call it once, after the visitor has confirmed the details. Needs a name, what they need, and a phone number or an email.",
    input_schema: {
      type: "object",
      properties: {
        name: text("Visitor's name"),
        phone: text("Phone or WhatsApp number, as typed"),
        email: text("Email address"),
        company: text("Company or brand"),
        service: text("EyeLevel service they are interested in"),
        need: text("One sentence on what they want to fix, build or grow"),
      },
      required: ["name", "need"],
    },
  },
  {
    name: "note_unanswered",
    description: "Note a question about EyeLevel that the website content does not answer, so it can be added later. Nobody is told about it.",
    input_schema: { type: "object", properties: { question: text("The question, in English, without personal details") }, required: ["question"] },
  },
];

const SCRIPTS: [RegExp, string][] = [
  [/\p{Script=Tamil}/u, "Tamil"],
  [/\p{Script=Devanagari}/u, "Hindi"],
  [/\p{Script=Telugu}/u, "Telugu"],
  [/\p{Script=Malayalam}/u, "Malayalam"],
  [/\p{Script=Kannada}/u, "Kannada"],
  [/\p{Script=Arabic}/u, "Arabic or Urdu"],
];

/** Search results are in English, which pulls the reply into English too, so this sits right after them. */
export function replyLanguage(visitorText: string): string {
  const name = SCRIPTS.find(([script]) => script.test(visitorText))?.[1];
  return name
    ? `The visitor wrote in ${name}. Write every sentence of your reply in ${name}, in ${name} letters. Only service names, brand names and links may stay in English.`
    : "Reply in the language and the letters of the visitor's last message, not in the language of these results.";
}

const querySchema = z.object({ query: z.string().trim().min(1).max(300) });
const questionSchema = z.object({ question: z.string().trim().min(1).max(500) });

export async function runTool(name: string, input: unknown, visitorText = ""): Promise<{ content: string; is_error?: boolean }> {
  try {
    if (name === "search_site") {
      const hits = (await currentIndex()).search(querySchema.parse(input).query);
      if (!hits.length) return { content: `No match in the website content.\n${replyLanguage(visitorText)}` };
      const results = hits.map((h) => `<result page="${h.page}" section="${h.heading}"${h.fromTeam ? ' source="team"' : ""}>\n${h.text}\n</result>`).join("\n");
      return { content: `${results}\n${replyLanguage(visitorText)}` };
    }
    if (name === "save_lead") {
      await saveLead(leadSchema.parse(input));
      return { content: "Saved." };
    }
    if (name === "note_unanswered") {
      await saveUnanswered(questionSchema.parse(input).question);
      return { content: "Recorded for later. Nobody was told, so don't say it was passed on. Offer the phone number, the email, or to take their details." };
    }
    return { content: `There is no tool called ${name}.`, is_error: true };
  } catch (err) {
    if (err instanceof z.ZodError) return { content: err.issues.map((i) => i.message).join(" "), is_error: true };
    console.error(`Tool ${name} failed:`, err);
    return { content: "That did not work because of a server problem.", is_error: true };
  }
}

let client: Anthropic | undefined;

/** Answers one visitor message and passes the reply on as it is written. */
export async function answer(session: Session, userText: string, onText: (t: string) => void, signal: AbortSignal) {
  if (process.env.NODE_ENV === "development" && process.env.CHAT_MOCK === "1") {
    onText("Local test reply. ");
    await delay(250, undefined, { signal });
    const asksForPrice = /price|cost|charge|evlo/i.test(userText);
    onText(asksForPrice ? "Pricing depends on the scope. " : "The Growth Monster chat is working. ");
    onText("Book a call at https://theeyelevelstudio.com/booking");
    session.turns += 1;
    return;
  }

  client ??= new Anthropic({ timeout: 60_000 });
  const model = process.env.CHAT_MODEL || "claude-haiku-5-5";
  const start = session.messages.length;
  let wroteBefore = false;
  session.messages.push({ role: "user", content: userText });
  try {
    for (let round = 0; round < MAX_TOOL_ROUNDS; round++) {
      let wrote = false;
      const stream = client.beta.messages.stream(
        {
          model,
          max_tokens: 4000,
          output_config: { effort: "low" },
          system: SYSTEM_PROMPT,
          tools: TOOLS,
          messages: session.messages,
          cache_control: { type: "ephemeral" },
          ...(model !== "claude-haiku-5-5" && {
            betas: ["server-side-fallback-2026-07-01"],
            fallbacks: "default",
          }),
        },
        { signal },
      );
      for await (const event of stream) {
        if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
          onText(!wrote && wroteBefore ? "\n\n" + event.delta.text : event.delta.text);
          wrote = true;
        }
      }
      wroteBefore ||= wrote;
      const message = await stream.finalMessage();
      if (message.stop_reason === "refusal") throw new Error("The model declined to answer.");
      session.messages.push({ role: "assistant", content: message.content });
      if (message.stop_reason !== "tool_use") {
        // A cut-off reply can hold a half-written tool call, which can't stay in the history.
        if (message.content.some((b) => b.type === "tool_use")) throw new Error(`Stopped early: ${message.stop_reason}`);
        session.turns += 1;
        return;
      }
      const results: Anthropic.Beta.Messages.BetaToolResultBlockParam[] = [];
      for (const block of message.content) {
        if (block.type !== "tool_use") continue;
        results.push({ type: "tool_result", tool_use_id: block.id, ...(await runTool(block.name, block.input, userText)) });
      }
      session.messages.push({ role: "user", content: results });
    }
    throw new Error("Too many tool rounds.");
  } catch (err) {
    session.messages.length = start; // forget the failed turn, so the next message starts clean
    throw err;
  }
}
