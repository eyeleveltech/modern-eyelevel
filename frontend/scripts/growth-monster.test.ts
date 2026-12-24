import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import { runTool } from "../src/lib/growth-monster/chat.ts";
import { allowMessage } from "../src/lib/growth-monster/limits.ts";
import { siteIndex } from "../src/lib/growth-monster/search.ts";

const top = (q: string, n = 3) => siteIndex().search(q, n).map((c) => c.page).join(" | ");

test("search finds the right page", () => {
  const cases: [string, RegExp][] = [
    ["ChatGPT ads eligibility", /ChatGPT ads/],
    ["WhatsApp AI agent for enquiries", /AI agent/],
    ["Google Ads and Meta ads agency", /Performance marketing/],
    ["Shopify store development", /Web development|VOSO/],
    ["custom CRM instead of Zoho", /Custom software/],
    ["Da One Sports leads", /Da One/],
    ["who founded EyeLevel", /About/],
    ["office address Chennai", /Contact/],
    ["corporate event management", /Event management/],
    ["get mentioned in ChatGPT answers SEO", /SEO/],
    ["Android and iOS app", /App development/],
    ["internship jobs", /Careers/],
    ["AI ad film", /AI video|Dinamalar/],
    ["Instagram reels management", /Social media|Tamil Nadu/],
  ];
  for (const [q, page] of cases) assert.match(top(q), page, q);
});

test("content has no rupee figures or internal notes", () => {
  for (const c of siteIndex().search("cost price lead note akmal add per", 500)) {
    assert.doesNotMatch(c.text, /₹|SLIM|Note for|\[Add |\[year\]/, `${c.page} / ${c.heading}`);
  }
});

test("a lead needs a way to reach the visitor, and is saved privately", async () => {
  process.env.DATA_DIR = mkdtempSync(path.join(tmpdir(), "gm-"));
  delete process.env.LEAD_WEBHOOK_URL;
  assert.equal((await runTool("save_lead", { name: "Test", need: "Website" })).is_error, true);
  assert.equal((await runTool("save_lead", { name: "Test", phone: "+91 90000 00000", need: "Website" })).content, "Saved.");
  const file = path.join(process.env.DATA_DIR, "leads.jsonl");
  assert.equal(JSON.parse(readFileSync(file, "utf8")).phone, "+91 90000 00000");
  if (process.platform !== "win32") assert.equal(statSync(file).mode & 0o777, 0o600);
});

test("one visitor is stopped at the hourly limit, others are not", () => {
  process.env.MAX_MESSAGES_PER_VISITOR_PER_HOUR = "3";
  const now = Date.now();
  assert.deepEqual([1, 2, 3, 4].map(() => allowMessage("a", now)), [true, true, true, false]);
  assert.equal(allowMessage("b", now), true);
  assert.equal(allowMessage("a", now + 3_600_001), true);
});
