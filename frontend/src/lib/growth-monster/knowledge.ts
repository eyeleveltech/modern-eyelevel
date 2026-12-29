import { z } from "zod";
import { chunkPage, SearchIndex, siteChunks, siteIndex, type Chunk } from "./search.ts";
import { backendBase } from "./store.ts";

const REFRESH_MS = 30_000;
const responseSchema = z.object({ entries: z.array(z.object({ title: z.string(), content: z.string() })) });
type Entry = z.infer<typeof responseSchema>["entries"][number];

/** Pasted text often has no blank lines, so every line becomes its own block and very long lines are split. */
export function entryChunks({ title, content }: Entry): Chunk[] {
  const blocks = content.split(/\r?\n/).flatMap((line) => line.match(/.{1,1200}(?:\s|$)|.{1,1200}/gu) ?? []);
  return chunkPage(`# ${title.replace(/\s+/g, " ")}\n\n${blocks.join("\n\n")}`).map((c) => ({ ...c, fromTeam: true }));
}

let index: SearchIndex | undefined;
let signature = "[]";
let checkedAt = 0;
let refreshing: Promise<void> | undefined;

async function refresh(secret: string) {
  try {
    const res = await fetch(`${backendBase()}/internal/chat-knowledge`, {
      headers: { "x-internal-secret": secret },
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) throw new Error(`the backend answered ${res.status}`);
    const { entries } = responseSchema.parse(await res.json());
    const next = JSON.stringify(entries);
    if (next !== signature) {
      index = new SearchIndex([...siteChunks(), ...entries.flatMap(entryChunks)]);
      signature = next;
    }
  } catch (err) {
    // The chat keeps answering from the website text and the last entries it loaded.
    console.error("Could not load the chat knowledge from the admin panel:", err instanceof Error ? err.message : err);
  }
  checkedAt = Date.now();
}

/** The website text plus the entries that are switched on under Chat knowledge in the admin panel. */
export async function currentIndex(): Promise<SearchIndex> {
  const secret = process.env.INTERNAL_API_SECRET?.trim();
  if (secret && Date.now() - checkedAt > REFRESH_MS) {
    refreshing ??= refresh(secret).finally(() => (refreshing = undefined));
    await refreshing;
  }
  return index ?? siteIndex();
}
