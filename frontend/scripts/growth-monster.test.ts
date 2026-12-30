import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import { getSession, noteDetails, replyLanguage, runTool } from "../src/lib/growth-monster/chat.ts";
import { currentIndex, entryChunks } from "../src/lib/growth-monster/knowledge.ts";
import { allowDetails, allowMessage } from "../src/lib/growth-monster/limits.ts";
import { siteIndex } from "../src/lib/growth-monster/search.ts";
import { detailsSchema } from "../src/lib/growth-monster/store.ts";

// The tests must never reach a real backend, whatever is set on this computer.
process.env.BACKEND_API_URL = "http://127.0.0.1:9/api";
delete process.env.INTERNAL_API_SECRET;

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
    ["free tool to check my website", /Free tools/],
    ["event budget template", /Free tools/],
    ["WhatsApp QR code generator", /Free tools/],
  ];
  for (const [q, page] of cases) assert.match(top(q), page, q);
});

test("the chat knows every free tool on the website", () => {
  const list = readFileSync("src/data/freeTools.ts", "utf8").match(/^ {2}"?[a-z-]+"?(?=: \{)/gm) ?? [];
  const content = readFileSync("content/growth-monster/free-tools.md", "utf8");
  assert.equal(list.length, 18);
  for (const slug of list) assert.ok(content.includes(`/tools/${slug.replace(/[" ]/g, "")}/`), slug);
});

test("search results remind the bot of the visitor's language", async () => {
  assert.match(replyLanguage("உங்கள் சேவைகள் என்ன?"), /in Tamil letters/);
  assert.match(replyLanguage("आप क्या करते हैं?"), /in Hindi letters/);
  assert.match(replyLanguage("Unga company enna pannudhu?"), /letters of the visitor's last message/);
  assert.match((await runTool("search_site", { query: "services" }, "உங்கள் சேவைகள் என்ன?")).content, /in Tamil letters/);
});

test("knowledge from the admin panel is found first, and the chat survives without the backend", async (t) => {
  let entries = [{ title: "Office parking", content: "Visitors can park in the basement.\nAsk security for bay 12." }];
  let secret: string | undefined;
  const server = createServer((req, res) => {
    secret = req.headers["x-internal-secret"] as string;
    res.setHeader("Content-Type", "application/json").end(JSON.stringify({ entries }));
  }).listen(0, "127.0.0.1");
  await new Promise((done) => server.once("listening", done));
  t.mock.timers.enable({ apis: ["Date"], now: Date.now() });
  process.env.BACKEND_API_URL = `http://127.0.0.1:${(server.address() as AddressInfo).port}/api`;
  process.env.INTERNAL_API_SECRET = "test-secret";
  try {
    const [first] = (await currentIndex()).search("parking at the office", 1);
    assert.equal(secret, "test-secret");
    assert.equal(first.page, "Office parking");
    assert.match(first.text, /bay 12/);
    assert.match((await runTool("search_site", { query: "office parking" })).content, /page="Office parking" section="Office parking" source="team"/);

    entries = [];
    t.mock.timers.tick(31_000);
    assert.notEqual((await currentIndex()).search("office parking basement", 1)[0]?.page, "Office parking");

    entries = [{ title: "Office parking", content: "Parking is on the street now." }];
    t.mock.timers.tick(31_000);
    await currentIndex();
    server.closeAllConnections();
    await new Promise((done) => server.close(done));
    t.mock.method(console, "error", () => {});
    t.mock.timers.tick(31_000);
    assert.match((await currentIndex()).search("office parking", 1)[0].text, /street/);
  } finally {
    server.close();
    process.env.BACKEND_API_URL = "http://127.0.0.1:9/api";
    delete process.env.INTERNAL_API_SECRET;
  }
});

test("long pasted text is split without losing words", () => {
  const long = Array.from({ length: 900 }, (_, i) => `word${i}`).join(" ");
  const chunks = entryChunks({ title: "Long", content: long });
  assert.ok(chunks.length > 3 && chunks.every((c) => c.text.length <= 1500));
  assert.equal(chunks.map((c) => c.text).join(" ").split(/\s+/).length, 900);
});

test("content has no rupee figures or internal notes", () => {
  for (const c of siteIndex().search("cost price lead note akmal add per", 500)) {
    assert.doesNotMatch(c.text, /₹|SLIM|Note for|\[Add |\[year\]/, `${c.page} / ${c.heading}`);
  }
});

test("a lead needs a way to reach the visitor, and is saved privately", async () => {
  process.env.DATA_DIR = mkdtempSync(path.join(tmpdir(), "gm-"));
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

test("the details form accepts a phone, an email or both, and nothing else", () => {
  const read = (reach: string) => detailsSchema.safeParse({ name: " Asha ", reach, need: "Website" });
  assert.deepEqual(read("+91 90000 00000").data, { name: "Asha", need: "Website", phone: "+91 90000 00000" });
  assert.deepEqual(read("asha@example.com").data, { name: "Asha", need: "Website", email: "asha@example.com" });
  assert.deepEqual(read("9000000000 asha@example.com").data, { name: "Asha", need: "Website", email: "asha@example.com", phone: "9000000000" });
  for (const bad of ["", "call me", "12345", "asha@example", "9".repeat(201)]) assert.equal(read(bad).success, false, bad);
  assert.equal(detailsSchema.safeParse({ name: "", reach: "9000000000", need: "Website" }).success, false);
});

test("the bot learns that the form was sent, but not mid-reply and not the details", () => {
  const session = getSession(undefined);
  noteDetails(session);
  assert.deepEqual(session.messages.map((m) => m.role), ["user", "assistant"]);
  session.busy = true;
  noteDetails(session);
  assert.equal(session.messages.length, 2);
});

test("a full chat day does not block the details form", () => {
  process.env.MAX_MESSAGES_PER_DAY = "1";
  const later = Date.now() + 3 * 86_400_000;
  assert.deepEqual([allowMessage("c", later), allowMessage("d", later)], [true, false]);
  assert.deepEqual(Array.from({ length: 7 }, () => allowDetails("d", later)), [true, true, true, true, true, true, false]);
  delete process.env.MAX_MESSAGES_PER_DAY;
});
