import crypto from "node:crypto";
import { BookingStatus, Prisma, WebhookStatus } from "@prisma/client";
import { Router, type Request } from "express";
import { env } from "../config/env.js";
import { generateReferenceCode } from "../lib/leadSchemas.js";
import { prisma } from "../lib/prisma.js";
import { createRateLimiter } from "../lib/rateLimit.js";

/**
 * Stall visits at Tiruppur Apparels Connect, booked at /tiruppur.
 * They are saved with the other bookings, so Admin > Bookings shows and cancels them.
 */
const router = Router();

const TITLE = "Tiruppur stall ";
const VISIT_MS = 15 * 60 * 1000;

const DAYS = [
  { date: "2027-01-03", from: "10:00", until: "18:00", breaks: ["12:30", "16:30"] },
  { date: "2027-01-04", from: "10:00", until: "12:30", breaks: [] as string[] },
];

const startOf = (slot: string) => new Date(`${slot}:00+05:30`);

/** India time, for example 2027-01-03T10:15 */
const slotOf = (start: Date) =>
  new Date(start.getTime() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 16);

const SCHEDULE = DAYS.map(({ date, from, until, breaks }) => {
  const times: string[] = [];
  const end = startOf(`${date}T${until}`).getTime();
  for (let t = startOf(`${date}T${from}`).getTime(); t < end; t += VISIT_MS) {
    const time = slotOf(new Date(t)).slice(11);
    if (!breaks.includes(time)) times.push(time);
  }
  return { date, times };
});

const SLOTS = new Set(SCHEDULE.flatMap((d) => d.times.map((t) => `${d.date}T${t}`)));

const activeVisits = {
  title: { startsWith: TITLE },
  status: { not: BookingStatus.CANCELLED },
  startTime: {
    gte: startOf(`${DAYS[0]!.date}T00:00`),
    lt: startOf(`${DAYS[DAYS.length - 1]!.date}T23:59`),
  },
} satisfies Prisma.BookingWhereInput;

/** Behind Apache every request comes from 127.0.0.1. Apache adds the real address last. */
function visitorAddress(req: Request): string {
  const forwarded = req.headers["x-forwarded-for"];
  const list = Array.isArray(forwarded) ? forwarded.join(",") : (forwarded ?? "");
  return list.split(",").pop()?.trim() || req.ip || "unknown";
}

const bookLimiter = createRateLimiter({
  windowMs: 60 * 60 * 1000,
  maxRequests: 20,
  keyFn: visitorAddress,
  message: "busy",
});

function text(value: unknown, max: number): string {
  return typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, max) : "";
}

/** Returns the clean details, or the name of the first field to correct. */
function readForm(body: Record<string, unknown>) {
  const company = text(body.company, 80);
  if (!company) return { error: "company" } as const;

  const stall = text(body.stall, 12).toUpperCase().replace(/ /g, "");
  if (!/^[A-Z0-9,/&-]+$/.test(stall) || !/\d/.test(stall)) return { error: "stall" } as const;

  const name = text(body.name, 60);
  if (!name) return { error: "name" } as const;

  const digits = text(body.phone, 20).replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
  if (!/^[6-9]\d{9}$/.test(digits)) return { error: "phone" } as const;

  const slot = text(body.slot, 16);
  if (!SLOTS.has(slot) || startOf(slot).getTime() <= Date.now()) return { error: "slot" } as const;

  return { company, stall, name, phone: `+91${digits}`, slot };
}

/** GET /api/tiruppur/book: every visit time, and whether it is still free. */
router.get("/book", async (_req, res, next) => {
  try {
    const visits = await prisma.booking.findMany({
      where: activeVisits,
      select: { startTime: true },
    });
    const taken = new Set(visits.map((v) => slotOf(v.startTime)));
    const now = Date.now();
    res.setHeader("Cache-Control", "no-store");
    res.json({
      days: SCHEDULE.map(({ date, times }) => ({
        date,
        times: times.map((t) => {
          const slot = `${date}T${t}`;
          return { t, free: !taken.has(slot) && startOf(slot).getTime() > now };
        }),
      })),
    });
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/tiruppur/book
 * The same phone and stall booking again moves the visit to the new time.
 */
router.post("/book", bookLimiter, async (req, res, next) => {
  try {
    const body = (req.body ?? {}) as Record<string, unknown>;
    if (text(body.website, 200)) {
      res.status(400).json({ error: "rejected" });
      return;
    }
    const form = readForm(body);
    if ("error" in form) {
      res.status(400).json({ error: form.error });
      return;
    }

    const { company, stall, name, phone, slot } = form;
    const startTime = startOf(slot);
    const title = `${TITLE}${stall}`;
    // Unique in the database, so one time can never be saved twice.
    const idempotencyKey = `tiruppur:${slot}`;
    const details = {
      title,
      description: `Visit ${company} at stall ${stall}, IKF Complex, Tiruppur`,
      startTime,
      endTime: new Date(startTime.getTime() + VISIT_MS),
      name,
      company: `${company}, stall ${stall}`,
      idempotencyKey,
    };

    const holder = await prisma.booking.findFirst({
      where: { ...activeVisits, startTime },
      select: { phone: true, title: true },
    });
    if (holder && (holder.phone !== phone || holder.title !== title)) {
      res.status(409).json({ error: "taken" });
      return;
    }

    // A cancelled visit gives its time back.
    await prisma.booking.updateMany({
      where: { idempotencyKey, status: BookingStatus.CANCELLED },
      data: { idempotencyKey: null },
    });

    const mine = await prisma.booking.findFirst({
      where: { ...activeVisits, phone, title },
      select: { id: true },
    });
    if (mine) {
      await prisma.booking.update({ where: { id: mine.id }, data: details });
    } else {
      await prisma.booking.create({
        data: {
          ...details,
          referenceCode: generateReferenceCode("BOOK"),
          email: "", // the page doesn't ask for one
          phone,
          landingPageUrl: "/tiruppur",
          status: BookingStatus.CONFIRMED,
          webhookStatus: WebhookStatus.SKIPPED,
        },
      });
    }
    res.status(mine ? 200 : 201).json({ ok: true, slot, stall });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      res.status(409).json({ error: "taken" });
      return;
    }
    next(error);
  }
});

function hasSyncKey(req: Request): boolean {
  const expected = env.TIRUPPUR_SYNC_KEY.trim();
  const given = req.headers["x-sync-key"];
  if (!expected || typeof given !== "string") return false;
  const hash = (value: string) => crypto.createHash("sha256").update(value).digest();
  return crypto.timingSafeEqual(hash(given), hash(expected));
}

/** GET /api/tiruppur/bookings: for the n8n workflow that fills Google Calendar. Not public. */
router.get("/bookings", async (req, res, next) => {
  try {
    if (!hasSyncKey(req)) {
      res.status(401).json({ error: "Unauthorized" });
      return;
    }
    const visits = await prisma.booking.findMany({
      where: activeVisits,
      orderBy: { startTime: "asc" },
      select: { id: true, startTime: true, title: true, company: true, name: true, phone: true },
    });
    res.setHeader("Cache-Control", "no-store");
    res.json({
      b: visits.map((v) => {
        const stall = v.title.slice(TITLE.length);
        return {
          id: v.id,
          slot: slotOf(v.startTime),
          company: (v.company ?? "").replace(`, stall ${stall}`, ""),
          stall,
          name: v.name,
          phone: v.phone,
        };
      }),
    });
  } catch (error) {
    next(error);
  }
});

export default router;
