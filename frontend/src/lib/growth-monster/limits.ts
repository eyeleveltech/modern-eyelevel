const HOUR = 3_600_000;
const visitors = new Map<string, number[]>();
let day = "";
let today = 0;

const setting = (name: string, fallback: number) => {
  const n = Number(process.env[name]);
  return Number.isFinite(n) && n > 0 ? n : fallback;
};

/** Counts one message. Returns false when the visitor or the whole site is over its limit. */
export function allowMessage(ip: string, now = Date.now()): boolean {
  const date = new Date(now).toISOString().slice(0, 10);
  if (date !== day) {
    day = date;
    today = 0;
    for (const [key, times] of visitors) if (times.every((t) => now - t > HOUR)) visitors.delete(key);
  }
  const recent = (visitors.get(ip) ?? []).filter((t) => now - t < HOUR);
  if (today >= setting("MAX_MESSAGES_PER_DAY", 500)) return false;
  if (recent.length >= setting("MAX_MESSAGES_PER_VISITOR_PER_HOUR", 40)) return false;
  recent.push(now);
  visitors.set(ip, recent);
  today += 1;
  return true;
}
