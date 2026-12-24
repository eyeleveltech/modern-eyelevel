import { Router } from "express";
import { LeadSourceType, Prisma, WebhookStatus } from "@prisma/client";
import { env } from "../config/env.js";
import {
  buildLegacyLeadPayload,
  cleanOptional,
  generateReferenceCode,
  pickAttributionColumns,
  publicLeadRequestSchema,
} from "../lib/leadSchemas.js";
import { prisma } from "../lib/prisma.js";
import { createRateLimiter } from "../lib/rateLimit.js";
import { dispatchLeadWebhook } from "../lib/webhookDispatcher.js";

const router = Router();
const MIN_HUMAN_SUBMIT_MS = 1_200;

const leadsRateLimiter = createRateLimiter({
  windowMs: 60_000,
  maxRequests: 10,
  message: "Too many requests. Please wait a minute and try again.",
});

function isTrustedInternalCall(req: { headers: Record<string, unknown> }): boolean {
  const configured = env.INTERNAL_API_SECRET.trim();
  if (!configured) return false;
  const header = req.headers["x-internal-secret"];
  return typeof header === "string" && header === configured;
}

/**
 * POST /api/leads
 * Saves Contact, Service, Case Study, Chat, and Campaign leads to PostgreSQL
 * first, then forwards to the flow's dedicated n8n webhook in the background.
 */
router.post(
  "/",
  (req, res, next) => {
    if (isTrustedInternalCall(req)) {
      next();
      return;
    }
    leadsRateLimiter(req, res, next);
  },
  async (req, res, next) => {
    try {
      const parsed = publicLeadRequestSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({
          ok: false,
          error:
            parsed.error.issues[0]?.message ||
            "Please check your form details.",
        });
        return;
      }

      const data = parsed.data;
      if (
        data.sourceType === LeadSourceType.CAMPAIGN_FREE_WEBSITES ||
        data.sourceType === LeadSourceType.CAMPAIGN_FREE_WEDDING_FILM
      ) {
        res.status(410).json({
          ok: false,
          error: "This campaign has ended and is no longer accepting submissions.",
        });
        return;
      }

      const internal = isTrustedInternalCall(req);

      if (!internal) {
        if (data.honeypot.trim().length > 0) {
          res.status(400).json({ ok: false, error: "Submission rejected." });
          return;
        }
        if (
          typeof data.formLoadedAt === "number" &&
          data.formLoadedAt > 0 &&
          Date.now() - data.formLoadedAt < MIN_HUMAN_SUBMIT_MS
        ) {
          res.status(400).json({
            ok: false,
            error: "Please review your details and submit again.",
          });
          return;
        }
      }

      const idempotencyKey = cleanOptional(data.eventId);
      if (idempotencyKey) {
        const existing = await prisma.lead.findUnique({
          where: { idempotencyKey },
          select: { id: true, referenceCode: true },
        });
        if (existing) {
          res.status(200).json({
            ok: true,
            leadId: existing.id,
            referenceCode: existing.referenceCode,
            duplicate: true,
          });
          return;
        }
      }

      const referenceCode = generateReferenceCode("LEAD");
      const submittedAt = new Date().toISOString();
      const attribution = pickAttributionColumns(data);

      let name = "";
      let email: string | null = null;
      let phone: string | null = null;
      let isWhatsApp = false;
      let company: string | null = null;
      let budgetRange: string | null = null;
      let service: string | null = null;
      let message: string | null = null;
      let leadSource: string | null = null;
      let serviceSlug: string | null = null;
      let campaignMode = false;
      let details: Prisma.InputJsonValue | typeof Prisma.JsonNull =
        Prisma.JsonNull;

      switch (data.sourceType) {
        case LeadSourceType.CONTACT:
          name = data.name;
          email = cleanOptional(data.email);
          phone = cleanOptional(data.phone);
          isWhatsApp = Boolean(data.isWhatsApp);
          company = cleanOptional(data.company);
          budgetRange = cleanOptional(data.budgetRange);
          service = cleanOptional(data.service);
          message = cleanOptional(data.message);
          leadSource = "contact-page";
          break;
        case LeadSourceType.SERVICE:
        case LeadSourceType.CASE_STUDY:
          name = data.name;
          email = cleanOptional(data.email);
          phone = cleanOptional(data.phone);
          company = cleanOptional(data.company);
          message = cleanOptional(data.message);
          serviceSlug = cleanOptional(data.serviceSlug);
          leadSource = cleanOptional(data.leadSource);
          campaignMode = Boolean(data.campaignMode);
          details = data.details.filter((d) => d.value.trim().length > 0);
          break;
        case LeadSourceType.CHAT:
          name = data.name;
          email = cleanOptional(data.email);
          phone = cleanOptional(data.phone);
          company = cleanOptional(data.company);
          service = cleanOptional(data.service);
          message = cleanOptional(data.need);
          leadSource = "growth-monster-chat";
          break;
      }

      const preGeneratedId = crypto.randomUUID();
      const webhookPayload = buildLegacyLeadPayload(data, {
        leadId: preGeneratedId,
        referenceCode,
        submittedAt,
      });

      const created = await prisma.lead.create({
        data: {
          id: preGeneratedId,
          referenceCode,
          sourceType: data.sourceType,
          leadSource,
          serviceSlug,
          campaignMode,
          name,
          email,
          phone,
          isWhatsApp,
          company,
          budgetRange,
          service,
          message,
          details,
          ...attribution,
          webhookStatus: WebhookStatus.PENDING,
          webhookPayload: webhookPayload as Prisma.InputJsonValue,
          idempotencyKey,
        },
        select: {
          id: true,
          referenceCode: true,
          createdAt: true,
        },
      });

      // Fire-and-forget background dispatch with automatic retries.
      void dispatchLeadWebhook(created.id).catch((err) => {
        console.error("[leads] background webhook dispatch failed:", err);
      });

      res.status(201).json({
        ok: true,
        leadId: created.id,
        referenceCode: created.referenceCode,
        submittedAt: created.createdAt,
      });
    } catch (error) {
      next(error);
    }
  },
);

export default router;
