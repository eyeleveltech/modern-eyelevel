import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

export type Chunk = { page: string; heading: string; text: string; fromTeam?: boolean };
type Indexed = Chunk & { tf: Map<string, number>; length: number };

const MAX_CHARS = 1400;
const TEAM_BOOST = 1.5; // entries from the admin panel are newer than the website text
const STOP = new Set(
  "a an and are as at be but by can do does for from has have how i if in is it its me my of on or our so that the their them they this to was we what when which who why will with you your".split(" "),
);

export function tokens(text: string): string[] {
  const words = text.toLowerCase().normalize("NFKC").match(/[\p{L}\p{M}\p{N}]+/gu) ?? [];
  return words.filter((w) => !STOP.has(w)).map(stem);
}

// Light stemming, so "ads" matches "ad" and "websites" matches "website".
function stem(w: string): string {
  if (w.length > 4 && w.endsWith("ies")) return w.slice(0, -3) + "y";
  if (w.length > 5 && w.endsWith("ing")) return w.slice(0, -3);
  if (w.length > 2 && w.endsWith("s") && !w.endsWith("ss")) return w.slice(0, -1);
  return w;
}

export function chunkPage(markdown: string): Chunk[] {
  const [first = "", ...rest] = markdown.replace(/\r\n/g, "\n").split("\n"); // Windows copies use CRLF
  const page = first.replace(/^#\s*/, "").trim();
  const chunks: Chunk[] = [];
  let heading = page;
  let buffer = "";
  const flush = () => {
    if (buffer.trim()) chunks.push({ page, heading, text: buffer.trim() });
    buffer = "";
  };
  for (const block of rest.join("\n").split(/\n\s*\n/)) {
    const h = block.match(/^#{2,4}\s+(.+)$/);
    if (h) {
      flush();
      heading = h[1].trim();
      continue;
    }
    // A question stays in the same chunk as its answer.
    const isQuestion = /\?$/.test(block.trim()) && block.length < 200;
    if (buffer && (buffer.length + block.length > MAX_CHARS || (isQuestion && buffer.length > 500))) flush();
    buffer += block + "\n\n";
  }
  flush();
  return chunks;
}

export class SearchIndex {
  private chunks: Indexed[];
  private df = new Map<string, number>();
  private avgLength: number;

  constructor(chunks: Chunk[]) {
    this.chunks = chunks.map((c) => {
      // Page name and heading count extra, because they say what the chunk is about.
      const all = [...tokens(c.page), ...tokens(c.page), ...tokens(c.heading), ...tokens(c.heading), ...tokens(c.text)];
      const tf = new Map<string, number>();
      for (const t of all) tf.set(t, (tf.get(t) ?? 0) + 1);
      for (const t of tf.keys()) this.df.set(t, (this.df.get(t) ?? 0) + 1);
      return { ...c, tf, length: all.length };
    });
    this.avgLength = this.chunks.reduce((n, c) => n + c.length, 0) / Math.max(1, this.chunks.length);
  }

  get size() {
    return this.chunks.length;
  }

  /** BM25 ranking. */
  search(query: string, limit = 6): Chunk[] {
    const q = [...new Set(tokens(query))];
    const k1 = 1.4;
    const b = 0.7;
    return this.chunks
      .map((c) => {
        let score = 0;
        for (const t of q) {
          const f = c.tf.get(t);
          if (!f) continue;
          const df = this.df.get(t)!;
          const idf = Math.log(1 + (this.chunks.length - df + 0.5) / (df + 0.5));
          score += (idf * f * (k1 + 1)) / (f + k1 * (1 - b + (b * c.length) / this.avgLength));
        }
        return { c, score: c.fromTeam ? score * TEAM_BOOST : score };
      })
      .filter((r) => r.score > 0)
      .sort((x, y) => y.score - x.score)
      .slice(0, limit)
      .map(({ c }) => ({ page: c.page, heading: c.heading, text: c.text, ...(c.fromTeam && { fromTeam: true }) }));
  }
}

let cachedChunks: Chunk[] | undefined;
let cached: SearchIndex | undefined;

export function siteChunks(): Chunk[] {
  if (!cachedChunks) {
    const dir = path.join(process.cwd(), "content", "growth-monster");
    const files = readdirSync(dir).filter((f) => f.endsWith(".md")).sort();
    cachedChunks = files.flatMap((f) => chunkPage(readFileSync(path.join(dir, f), "utf8")));
  }
  return cachedChunks;
}

export const siteIndex = (): SearchIndex => (cached ??= new SearchIndex(siteChunks()));
