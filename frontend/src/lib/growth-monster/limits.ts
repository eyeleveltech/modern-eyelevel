const HOUR = 3_600_000;
const setting = (name: string, fallback: number) => {
  const n = Number(process.env[name]);
  return Number.isFinite(n) && n > 0 ? n : fallback;
};

function limiter(perHour: [string, number], perDay: [string, number]) {
  const visitors = new Map<string, number[]>();
  let day = "";
  let today = 0;
  return (ip: string, now = Date.now()): boolean => {
    const date = new Date(now).toISOString().slice(0, 10);
    if (date !== day) {
      day = date;
      today = 0;
      for (const [key, times] of visitors) if (times.every((t) => now - t > HOUR)) visitors.delete(key);
    }
    const recent = (visitors.get(ip) ?? []).filter((t) => now - t < HOUR);
    if (today >= setting(...perDay)) return false;
    if (recent.length >= setting(...perHour)) return false;
    recent.push(now);
    visitors.set(ip, recent);
    today += 1;
    return true;
  };
}

/** Counts one message. Returns false when the visitor or the whole site is over its limit. */
export const allowMessage = limiter(["MAX_MESSAGES_PER_VISITOR_PER_HOUR", 40], ["MAX_MESSAGES_PER_DAY", 500]);

/** The same for the details form, counted apart so a busy chat day never blocks an enquiry. */
export const allowDetails = limiter(["MAX_DETAILS_PER_VISITOR_PER_HOUR", 6], ["MAX_DETAILS_PER_DAY", 300]);
