import { Router } from "express";
import {
  BookingStatus,
  LeadSourceType,
  LeadStatus,
  Prisma,
  WebhookStatus,
} from "@prisma/client";
import { z } from "zod";
import { csvCell } from "../lib/leadSchemas.js";
import { prisma } from "../lib/prisma.js";
import {
  dispatchLeadWebhook,
  retryBookingWebhook,
} from "../lib/webhookDispatcher.js";
import { requireAdmin } from "../middleware/auth.js";

const router = Router();
router.use(requireAdmin);

const leadStatusSchema = z.object({
  status: z.nativeEnum(LeadStatus),
});

const bookingStatusSchema = z.object({
  status: z.nativeEnum(BookingStatus),
});

const noteSchema = z.object({
  body: z.string().trim().min(1, "Note cannot be empty").max(4000),
});

function parseLeadWhere(query: Record<string, unknown>): Prisma.LeadWhereInput {
  const andFilters: Prisma.LeadWhereInput[] = [];

  if (typeof query.sourceType === "string" && query.sourceType.trim()) {
    const requested = query.sourceType
      .split(",")
      .map((s) => s.trim().toUpperCase())
      .filter((s): s is LeadSourceType =>
        (Object.values(LeadSourceType) as string[]).includes(s),
      );
    if (requested.length === 1) {
      andFilters.push({ sourceType: requested[0] });
    } else if (requested.length > 1) {
      andFilters.push({ sourceType: { in: requested } });
    }
  }

  if (typeof query.status === "string" && query.status.trim()) {
    const value = query.status.trim().toUpperCase();
    if ((Object.values(LeadStatus) as string[]).includes(value)) {
      andFilters.push({ status: value as LeadStatus });
    }
  }

  if (typeof query.webhookStatus === "string" && query.webhookStatus.trim()) {
    const value = query.webhookStatus.trim().toUpperCase();
    if ((Object.values(WebhookStatus) as string[]).includes(value)) {
      andFilters.push({ webhookStatus: value as WebhookStatus });
    }
  }

  if (typeof query.search === "string" && query.search.trim()) {
    const q = query.search.trim();
    andFilters.push({
      OR: [
        { name: { contains: q, mode: "insensitive" } },
        { email: { contains: q, mode: "insensitive" } },
        { phone: { contains: q, mode: "insensitive" } },
        { company: { contains: q, mode: "insensitive" } },
        { referenceCode: { contains: q, mode: "insensitive" } },
        { leadSource: { contains: q, mode: "insensitive" } },
        { serviceSlug: { contains: q, mode: "insensitive" } },
      ],
    });
  }

  const from = typeof query.from === "string" ? Date.parse(query.from) : NaN;
  const to = typeof query.to === "string" ? Date.parse(query.to) : NaN;
  if (!Number.isNaN(from) || !Number.isNaN(to)) {
    const createdAt: Prisma.DateTimeFilter = {};
    if (!Number.isNaN(from)) createdAt.gte = new Date(from);
    if (!Number.isNaN(to)) {
      const end = new Date(to);
      if (typeof query.to === "string" && /^\d{4}-\d{2}-\d{2}$/.test(query.to)) {
        end.setUTCHours(23, 59, 59, 999);
      }
      createdAt.lte = end;
    }
    andFilters.push({ createdAt });
  }

  return andFilters.length > 0 ? { AND: andFilters } : {};
}

function parseBookingWhere(
  query: Record<string, unknown>,
): Prisma.BookingWhereInput {
  const andFilters: Prisma.BookingWhereInput[] = [];

  if (typeof query.status === "string" && query.status.trim()) {
    const value = query.status.trim().toUpperCase();
    if ((Object.values(BookingStatus) as string[]).includes(value)) {
      andFilters.push({ status: value as BookingStatus });
    }
  }

  if (typeof query.webhookStatus === "string" && query.webhookStatus.trim()) {
    const value = query.webhookStatus.trim().toUpperCase();
    if ((Object.values(WebhookStatus) as string[]).includes(value)) {
      andFilters.push({ webhookStatus: value as WebhookStatus });
    }
  }

  if (typeof query.search === "string" && query.search.trim()) {
    const q = query.search.trim();
    andFilters.push({
      OR: [
        { name: { contains: q, mode: "insensitive" } },
        { email: { contains: q, mode: "insensitive" } },
        { phone: { contains: q, mode: "insensitive" } },
        { company: { contains: q, mode: "insensitive" } },
        { referenceCode: { contains: q, mode: "insensitive" } },
      ],
    });
  }

  const from = typeof query.from === "string" ? Date.parse(query.from) : NaN;
  const to = typeof query.to === "string" ? Date.parse(query.to) : NaN;
  if (!Number.isNaN(from) || !Number.isNaN(to)) {
    const startTime: Prisma.DateTimeFilter = {};
    if (!Number.isNaN(from)) startTime.gte = new Date(from);
    if (!Number.isNaN(to)) {
      const end = new Date(to);
      if (typeof query.to === "string" && /^\d{4}-\d{2}-\d{2}$/.test(query.to)) {
        end.setUTCHours(23, 59, 59, 999);
      }
      startTime.lte = end;
    }
    andFilters.push({ startTime });
  }

  return andFilters.length > 0 ? { AND: andFilters } : {};
}

// ===========================================================================
// ADMIN LEADS
// ===========================================================================

router.get("/leads", async (req, res, next) => {
  try {
    const page = Math.max(
      1,
      Number.parseInt(String(req.query.page ?? "1"), 10) || 1,
    );
    const limitRaw = Number.parseInt(String(req.query.limit ?? "20"), 10) || 20;
    const limit = Math.min(100, Math.max(1, limitRaw));
    const skip = (page - 1) * limit;
    const where = parseLeadWhere(req.query as Record<string, unknown>);

    const [items, total, failedWebhookCount] = await Promise.all([
      prisma.lead.findMany({
        where,
        orderBy: [{ createdAt: "desc" }, { id: "desc" }],
        skip,
        take: limit,
        select: {
          id: true,
          referenceCode: true,
          sourceType: true,
          leadSource: true,
          serviceSlug: true,
          campaignMode: true,
          name: true,
          email: true,
          phone: true,
          isWhatsApp: true,
          company: true,
          service: true,
          budgetRange: true,
          status: true,
          webhookStatus: true,
          webhookAttempts: true,
          webhookLastError: true,
          webhookSentAt: true,
          createdAt: true,
        },
      }),
      prisma.lead.count({ where }),
      prisma.lead.count({ where: { webhookStatus: WebhookStatus.FAILED } }),
    ]);

    res.json({
      items,
      total,
      failedWebhookCount,
      page,
      limit,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    });
  } catch (error) {
    next(error);
  }
});

router.get("/leads/export", async (req, res, next) => {
  try {
    const where = parseLeadWhere(req.query as Record<string, unknown>);
    const leads = await prisma.lead.findMany({
      where,
      orderBy: [{ createdAt: "desc" }],
      take: 5000,
    });

    const headers = [
      "Reference",
      "Source Type",
      "Lead Source",
      "Service Slug",
      "Status",
      "Webhook Status",
      "Webhook Attempts",
      "Name",
      "Email",
      "Phone",
      "WhatsApp",
      "Company",
      "Service",
      "Budget",
      "Message",
      "Details",
      "UTM Source",
      "UTM Medium",
      "UTM Campaign",
      "GCLID",
      "FBCLID",
      "Landing Page",
      "Created At",
    ];

    const lines = [
      headers.map(csvCell).join(","),
      ...leads.map((l) =>
        [
          l.referenceCode,
          l.sourceType,
          l.leadSource,
          l.serviceSlug,
          l.status,
          l.webhookStatus,
          l.webhookAttempts,
          l.name,
          l.email,
          l.phone,
          l.isWhatsApp ? "Yes" : "No",
          l.company,
          l.service,
          l.budgetRange,
          l.message,
          l.details,
          l.utmSource,
          l.utmMedium,
          l.utmCampaign,
          l.gclid,
          l.fbclid,
          l.landingPageUrl,
          l.createdAt,
        ]
          .map(csvCell)
          .join(","),
      ),
    ];

    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="eyelevel-leads-${new Date().toISOString().slice(0, 10)}.csv"`,
    );
    res.send(lines.join("\r\n"));
  } catch (error) {
    next(error);
  }
});

router.post("/leads/retry-failed-webhooks", async (_req, res, next) => {
  try {
    const failed = await prisma.lead.findMany({
      where: { webhookStatus: WebhookStatus.FAILED },
      orderBy: { createdAt: "asc" },
      take: 50,
      select: { id: true },
    });

    let sent = 0;
    let stillFailed = 0;
    let skipped = 0;

    for (const item of failed) {
      const result = await dispatchLeadWebhook(item.id, { maxAttempts: 1 });
      if (!result || result.status === WebhookStatus.SKIPPED) {
        skipped += 1;
      } else if (result.status === WebhookStatus.SENT) {
        sent += 1;
      } else {
        stillFailed += 1;
      }
    }

    res.json({
      ok: true,
      attempted: failed.length,
      sent,
      failed: stillFailed,
      skipped,
    });
  } catch (error) {
    next(error);
  }
});

router.get("/leads/:id", async (req, res, next) => {
  try {
    const lead = await prisma.lead.findUnique({
      where: { id: String(req.params.id) },
      include: {
        notes: { orderBy: { createdAt: "desc" } },
      },
    });
    if (!lead) {
      res.status(404).json({ error: "Lead not found" });
      return;
    }
    res.json(lead);
  } catch (error) {
    next(error);
  }
});

router.patch("/leads/:id/status", async (req, res, next) => {
  try {
    const parsed = leadStatusSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid lead status" });
      return;
    }

    const updated = await prisma.lead.update({
      where: { id: String(req.params.id) },
      data: { status: parsed.data.status },
      select: { id: true, status: true, updatedAt: true },
    });
    res.json(updated);
  } catch (error) {
    next(error);
  }
});

router.post("/leads/:id/notes", async (req, res, next) => {
  try {
    const parsed = noteSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || "Invalid note" });
      return;
    }

    const leadId = String(req.params.id);
    const exists = await prisma.lead.findUnique({
      where: { id: leadId },
      select: { id: true },
    });
    if (!exists) {
      res.status(404).json({ error: "Lead not found" });
      return;
    }

    const note = await prisma.leadNote.create({
      data: {
        leadId,
        authorId: req.admin?.id ?? null,
        authorName: req.admin?.name || req.admin?.email || "Admin",
        body: parsed.data.body,
      },
    });
    res.status(201).json(note);
  } catch (error) {
    next(error);
  }
});

router.post("/leads/:id/retry-webhook", async (req, res, next) => {
  try {
    const leadId = String(req.params.id);
    const result = await dispatchLeadWebhook(leadId, { maxAttempts: 1 });
    if (!result) {
      res.status(404).json({ error: "Lead or webhook payload not found" });
      return;
    }

    const updated = await prisma.lead.findUnique({
      where: { id: leadId },
      select: {
        id: true,
        webhookStatus: true,
        webhookAttempts: true,
        webhookLastError: true,
        webhookLastAttemptAt: true,
        webhookSentAt: true,
      },
    });
    res.json(updated);
  } catch (error) {
    next(error);
  }
});

// ===========================================================================
// ADMIN BOOKINGS
// ===========================================================================

router.get("/bookings", async (req, res, next) => {
  try {
    const page = Math.max(
      1,
      Number.parseInt(String(req.query.page ?? "1"), 10) || 1,
    );
    const limitRaw = Number.parseInt(String(req.query.limit ?? "20"), 10) || 20;
    const limit = Math.min(100, Math.max(1, limitRaw));
    const skip = (page - 1) * limit;
    const where = parseBookingWhere(req.query as Record<string, unknown>);
    const sortBy = req.query.sort === "startTime" ? "startTime" : "createdAt";

    const [items, total, failedWebhookCount] = await Promise.all([
      prisma.booking.findMany({
        where,
        orderBy:
          sortBy === "startTime"
            ? [{ startTime: "asc" }, { id: "asc" }]
            : [{ createdAt: "desc" }, { id: "desc" }],
        skip,
        take: limit,
        select: {
          id: true,
          referenceCode: true,
          title: true,
          startTime: true,
          endTime: true,
          name: true,
          email: true,
          phone: true,
          company: true,
          status: true,
          webhookStatus: true,
          webhookAttempts: true,
          webhookLastError: true,
          webhookSentAt: true,
          createdAt: true,
        },
      }),
      prisma.booking.count({ where }),
      prisma.booking.count({ where: { webhookStatus: WebhookStatus.FAILED } }),
    ]);

    res.json({
      items,
      total,
      failedWebhookCount,
      page,
      limit,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    });
  } catch (error) {
    next(error);
  }
});

router.get("/bookings/export", async (req, res, next) => {
  try {
    const where = parseBookingWhere(req.query as Record<string, unknown>);
    const bookings = await prisma.booking.findMany({
      where,
      orderBy: [{ startTime: "desc" }],
      take: 5000,
    });

    const headers = [
      "Reference",
      "Status",
      "Webhook Status",
      "Webhook Attempts",
      "Start Time",
      "End Time",
      "Title",
      "Name",
      "Email",
      "Phone",
      "Company",
      "Goal",
      "Description",
      "UTM Source",
      "UTM Medium",
      "UTM Campaign",
      "GCLID",
      "FBCLID",
      "Landing Page",
      "Created At",
    ];

    const lines = [
      headers.map(csvCell).join(","),
      ...bookings.map((b) =>
        [
          b.referenceCode,
          b.status,
          b.webhookStatus,
          b.webhookAttempts,
          b.startTime,
          b.endTime,
          b.title,
          b.name,
          b.email,
          b.phone,
          b.company,
          b.goal,
          b.description,
          b.utmSource,
          b.utmMedium,
          b.utmCampaign,
          b.gclid,
          b.fbclid,
          b.landingPageUrl,
          b.createdAt,
        ]
          .map(csvCell)
          .join(","),
      ),
    ];

    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="eyelevel-bookings-${new Date().toISOString().slice(0, 10)}.csv"`,
    );
    res.send(lines.join("\r\n"));
  } catch (error) {
    next(error);
  }
});

router.post("/bookings/retry-failed-webhooks", async (_req, res, next) => {
  try {
    const failed = await prisma.booking.findMany({
      where: { webhookStatus: WebhookStatus.FAILED },
      orderBy: { createdAt: "asc" },
      take: 50,
      select: { id: true },
    });

    let sent = 0;
    let stillFailed = 0;
    let skipped = 0;

    for (const item of failed) {
      const updated = await retryBookingWebhook(item.id);
      if (!updated || updated.webhookStatus === WebhookStatus.SKIPPED) {
        skipped += 1;
      } else if (updated.webhookStatus === WebhookStatus.SENT) {
        sent += 1;
      } else {
        stillFailed += 1;
      }
    }

    res.json({
      ok: true,
      attempted: failed.length,
      sent,
      failed: stillFailed,
      skipped,
    });
  } catch (error) {
    next(error);
  }
});

router.get("/bookings/:id", async (req, res, next) => {
  try {
    const booking = await prisma.booking.findUnique({
      where: { id: String(req.params.id) },
      include: {
        notes: { orderBy: { createdAt: "desc" } },
      },
    });
    if (!booking) {
      res.status(404).json({ error: "Booking not found" });
      return;
    }
    res.json(booking);
  } catch (error) {
    next(error);
  }
});

router.patch("/bookings/:id/status", async (req, res, next) => {
  try {
    const parsed = bookingStatusSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid booking status" });
      return;
    }

    const updated = await prisma.booking.update({
      where: { id: String(req.params.id) },
      data: { status: parsed.data.status },
      select: { id: true, status: true, updatedAt: true },
    });
    res.json(updated);
  } catch (error) {
    next(error);
  }
});

router.post("/bookings/:id/notes", async (req, res, next) => {
  try {
    const parsed = noteSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message || "Invalid note" });
      return;
    }

    const bookingId = String(req.params.id);
    const exists = await prisma.booking.findUnique({
      where: { id: bookingId },
      select: { id: true },
    });
    if (!exists) {
      res.status(404).json({ error: "Booking not found" });
      return;
    }

    const note = await prisma.bookingNote.create({
      data: {
        bookingId,
        authorId: req.admin?.id ?? null,
        authorName: req.admin?.name || req.admin?.email || "Admin",
        body: parsed.data.body,
      },
    });
    res.status(201).json(note);
  } catch (error) {
    next(error);
  }
});

router.post("/bookings/:id/retry-webhook", async (req, res, next) => {
  try {
    const updated = await retryBookingWebhook(String(req.params.id));
    if (!updated) {
      res.status(404).json({ error: "Booking or webhook payload not found" });
      return;
    }
    res.json({
      id: updated.id,
      status: updated.status,
      webhookStatus: updated.webhookStatus,
      webhookAttempts: updated.webhookAttempts,
      webhookLastError: updated.webhookLastError,
      webhookLastAttemptAt: updated.webhookLastAttemptAt,
      webhookSentAt: updated.webhookSentAt,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
