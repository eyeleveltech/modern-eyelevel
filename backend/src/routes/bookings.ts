import crypto from "node:crypto";
import { Router } from "express";
import { BookingStatus, Prisma, WebhookStatus } from "@prisma/client";
import {
  cleanOptional,
  generateReferenceCode,
  pickAttributionColumns,
  publicBookingRequestSchema,
} from "../lib/leadSchemas.js";
import { prisma } from "../lib/prisma.js";
import { createRateLimiter } from "../lib/rateLimit.js";
import { dispatchBookingWebhookSync } from "../lib/webhookDispatcher.js";

const router = Router();

const bookingRateLimiter = createRateLimiter({
  windowMs: 60_000,
  maxRequests: 8,
  message: "Too many booking requests. Please wait a minute and try again.",
});

/**
 * POST /api/bookings
 * Smart hybrid booking flow:
 * 1. Calls N8N_BOOKING_WEBHOOK_URL synchronously to verify slot availability.
 * 2. If rejected/unavailable -> returns 409 so visitor chooses another slot.
 * 3. If confirmed -> saves Booking as CONFIRMED + webhookStatus SENT.
 * 4. If n8n times out / 5xx -> saves Booking as PENDING_CONFIRMATION + webhookStatus FAILED.
 * 5. If webhook URL unset -> saves Booking as PENDING_CONFIRMATION + webhookStatus SKIPPED.
 */
router.post("/", bookingRateLimiter, async (req, res, next) => {
  try {
    const parsed = publicBookingRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        success: false,
        message:
          parsed.error.issues[0]?.message ||
          "Please check your booking details.",
      });
      return;
    }

    const data = parsed.data;
    if (data.honeypot.trim().length > 0) {
      res.status(400).json({ success: false, message: "Submission rejected." });
      return;
    }

    const idempotencyKey = cleanOptional(data.eventId);
    if (idempotencyKey) {
      const existing = await prisma.booking.findUnique({
        where: { idempotencyKey },
        select: { id: true, referenceCode: true, status: true },
      });
      if (existing) {
        res.status(200).json({
          success: true,
          bookingId: existing.id,
          referenceCode: existing.referenceCode,
          status: existing.status,
          message:
            existing.status === BookingStatus.CONFIRMED
              ? "Booking confirmed"
              : "Your call request is saved! Our team will confirm your slot shortly.",
        });
        return;
      }
    }

    const preGeneratedId = crypto.randomUUID();
    const referenceCode = generateReferenceCode("BOOK");

    // Preserve exact legacy booking payload shape for n8n (+ bookingId/referenceCode).
    const webhookPayload = {
      bookingId: preGeneratedId,
      referenceCode,
      title: data.title,
      description: data.description,
      startTime: data.startTime,
      endTime: data.endTime,
      name: data.name,
      email: data.email,
      phone: data.phone,
    };

    const syncResult = await dispatchBookingWebhookSync(webhookPayload);

    if (syncResult.outcome === "unavailable") {
      res.status(409).json({
        success: false,
        message: syncResult.message,
      });
      return;
    }

    const isConfirmed = syncResult.outcome === "confirmed";
    const status = isConfirmed
      ? BookingStatus.CONFIRMED
      : BookingStatus.PENDING_CONFIRMATION;
    const webhookStatus =
      syncResult.outcome === "confirmed"
        ? WebhookStatus.SENT
        : syncResult.outcome === "skipped"
          ? WebhookStatus.SKIPPED
          : WebhookStatus.FAILED;
    const attemptTime = new Date();

    const created = await prisma.booking.create({
      data: {
        id: preGeneratedId,
        referenceCode,
        title: data.title,
        description: data.description,
        startTime: new Date(data.startTime),
        endTime: new Date(data.endTime),
        name: data.name,
        email: data.email,
        phone: data.phone,
        company: cleanOptional(data.company),
        goal: cleanOptional(data.goal),
        ...pickAttributionColumns(data),
        status,
        webhookStatus,
        webhookAttempts: syncResult.outcome === "skipped" ? 0 : 1,
        webhookLastError:
          syncResult.outcome === "unreachable" ? syncResult.error : null,
        webhookLastAttemptAt:
          syncResult.outcome === "skipped" ? null : attemptTime,
        webhookSentAt:
          syncResult.outcome === "confirmed" ? syncResult.sentAt : null,
        webhookPayload: webhookPayload as Prisma.InputJsonValue,
        idempotencyKey,
      },
      select: {
        id: true,
        referenceCode: true,
        status: true,
      },
    });

    if (syncResult.outcome === "confirmed") {
      res.status(201).json({
        success: true,
        bookingId: created.id,
        referenceCode: created.referenceCode,
        status: created.status,
        message: syncResult.message,
      });
      return;
    }

    res.status(202).json({
      success: true,
      bookingId: created.id,
      referenceCode: created.referenceCode,
      status: created.status,
      message:
        "Your call request is saved! Our team will confirm your slot shortly.",
    });
  } catch (error) {
    next(error);
  }
});

export default router;
