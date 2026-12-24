import { Router } from "express";
import { JobStatus, Prisma, WebhookStatus } from "@prisma/client";
import crypto from "node:crypto";
import multer from "multer";
import { env } from "../config/env.js";
import { prisma } from "../lib/prisma.js";
import {
  applicationPayloadSchema,
  getDefaultApplicationFormConfig,
  resolveEffectiveFormConfig,
  validateAndNormalizeApplication,
} from "../lib/formConfig.js";
import { createRateLimiter } from "../lib/rateLimit.js";
import {
  ALLOWED_RESUME_MIMES,
  deletePrivateResume,
  MAX_RESUME_SIZE_BYTES,
  uploadPrivateResume,
  validateResumeFile,
} from "../lib/resumeStorage.js";
import { dispatchApplicationWebhook } from "../lib/webhookDispatcher.js";

const router = Router();

const GENERAL_APPLICATION_TITLE = "General Application";

const applyRateLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  maxRequests: 20,
  message: "Too many application attempts. Please wait a few minutes and try again.",
});

const resumeUpload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_RESUME_SIZE_BYTES,
    files: 1,
    fields: 5,
    fieldSize: 256 * 1024,
  },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_RESUME_MIMES.has(file.mimetype)) {
      cb(new Error("Only PDF, DOC, DOCX, RTF, and ODT resumes are allowed"));
      return;
    }
    cb(null, true);
  },
});

function generateReferenceCode(): string {
  const year = new Date().getUTCFullYear();
  const suffix = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `EYE-${year}-${suffix}`;
}

/**
 * POST /api/applications
 * Multipart submission: `payload` (JSON string) + optional `resume` file.
 * - Resolves job strictly by database `jobId` (never trusts client job title).
 * - Validates fields strictly against server-side `applicationFormConfig`
 *   (all fields optional by default).
 * - Rejects missing, draft, closed, or expired jobs.
 * - Supports explicit `isGeneralApplication: true`.
 * - Handles idempotency keys & cleans up orphan private S3 objects on DB failure.
 * - Does not log personal applicant information.
 */
router.post(
  "/",
  applyRateLimiter,
  resumeUpload.single("resume"),
  async (req, res, next) => {
    let uploadedObjectKey: string | null = null;

    try {
      res.setHeader("Cache-Control", "private, no-store");

      const rawPayloadField = req.body?.payload;
      if (typeof rawPayloadField !== "string" || !rawPayloadField.trim()) {
        res.status(400).json({ error: "Missing application payload" });
        return;
      }

      if (rawPayloadField.length > 200_000) {
        res.status(413).json({ error: "Application payload exceeds maximum allowed size" });
        return;
      }

      let rawJson: unknown;
      try {
        rawJson = JSON.parse(rawPayloadField);
      } catch {
        res.status(400).json({ error: "Application payload must be valid JSON" });
        return;
      }

      const parsedPayload = applicationPayloadSchema.safeParse(rawJson);
      if (!parsedPayload.success) {
        res.status(400).json({
          error: "Invalid application payload",
          details: parsedPayload.error.flatten(),
        });
        return;
      }

      const payload = parsedPayload.data;

      // Silent honeypot check for basic spam bots.
      if (payload.honeypot && payload.honeypot.trim().length > 0) {
        res.status(201).json({
          ok: true,
          referenceCode: generateReferenceCode(),
        });
        return;
      }

      const headerIdempotency = req.header("Idempotency-Key")?.trim();
      const idempotencyKey =
        headerIdempotency || payload.idempotencyKey || null;

      if (idempotencyKey) {
        const existing = await prisma.application.findUnique({
          where: { idempotencyKey },
          select: {
            id: true,
            referenceCode: true,
            jobTitleSnapshot: true,
            createdAt: true,
          },
        });
        if (existing) {
          res.status(200).json({
            ok: true,
            duplicate: true,
            applicationId: existing.id,
            referenceCode: existing.referenceCode,
            jobTitle: existing.jobTitleSnapshot,
            submittedAt: existing.createdAt,
          });
          return;
        }
      }

      // Resolve authoritative job identity from database `jobId`.
      let resolvedJobId: string | null = null;
      let resolvedJobTitle = GENERAL_APPLICATION_TITLE;
      let isGeneralApplication = payload.isGeneralApplication === true;
      let formConfig = getDefaultApplicationFormConfig();

      if (payload.jobId) {
        const job = await prisma.job.findUnique({
          where: { id: payload.jobId },
          select: {
            id: true,
            title: true,
            status: true,
            applicationDeadline: true,
            applicationFormConfig: true,
          },
        });

        if (!job) {
          res.status(404).json({ error: "Selected job does not exist" });
          return;
        }
        if (job.status === JobStatus.DRAFT) {
          res.status(409).json({ error: "This job is not published yet" });
          return;
        }
        if (job.status === JobStatus.CLOSED) {
          res.status(409).json({ error: "Applications for this job are closed" });
          return;
        }
        if (job.applicationDeadline && job.applicationDeadline < new Date()) {
          res.status(409).json({ error: "Application deadline for this job has passed" });
          return;
        }

        resolvedJobId = job.id;
        resolvedJobTitle = job.title;
        isGeneralApplication = false;
        formConfig = resolveEffectiveFormConfig(job.applicationFormConfig);
      } else if (!isGeneralApplication) {
        res.status(400).json({
          error: "Provide a valid jobId or explicitly set isGeneralApplication: true",
        });
        return;
      }

      // Validate resume signature & metadata if uploaded.
      let validatedResume: {
        ext: string;
        mimeType: string;
        safeName: string;
        sizeBytes: number;
        buffer: Buffer;
      } | null = null;

      if (req.file) {
        const check = validateResumeFile({
          buffer: req.file.buffer,
          mimetype: req.file.mimetype,
          originalname: req.file.originalname,
          size: req.file.size,
        });
        if (!check.ok) {
          res.status(400).json({ error: check.error });
          return;
        }
        validatedResume = {
          ext: check.ext,
          mimeType: check.mimeType,
          safeName: check.safeName,
          sizeBytes: req.file.size,
          buffer: req.file.buffer,
        };
      }

      // Validate all payload fields against authoritative server-side form config.
      const validation = validateAndNormalizeApplication({
        payload,
        config: formConfig,
        hasResumeFile: Boolean(validatedResume),
      });

      if (!validation.ok) {
        res.status(400).json({
          error: "Validation failed",
          fieldErrors: validation.fieldErrors,
        });
        return;
      }

      // Store resume in private S3 bucket ONLY if a resume file was provided.
      if (validatedResume) {
        try {
          const uploaded = await uploadPrivateResume({
            buffer: validatedResume.buffer,
            ext: validatedResume.ext,
            mimeType: validatedResume.mimeType,
          });
          uploadedObjectKey = uploaded.objectKey;
        } catch (err) {
          console.warn("[applications] private resume storage failed", {
            errorName: err instanceof Error ? err.name : typeof err,
          });
          res.status(503).json({
            error: "Resume storage is temporarily unavailable. Please try again later.",
          });
          return;
        }
      }

      const d = validation.data;
      const created = await prisma.application.create({
        data: {
          referenceCode: generateReferenceCode(),
          jobId: resolvedJobId,
          jobTitleSnapshot: resolvedJobTitle,
          isGeneralApplication,
          firstName: d.firstName,
          lastName: d.lastName,
          email: d.email,
          phone: d.phone,
          address: d.address ?? Prisma.JsonNull,
          education: d.education ?? Prisma.JsonNull,
          experience: d.experience ?? Prisma.JsonNull,
          isFresher: d.isFresher,
          currentSalary: d.currentSalary,
          expectedSalary: d.expectedSalary,
          currentJobTitle: d.currentJobTitle,
          noticePeriod: d.noticePeriod,
          socialLinks: d.socialLinks ?? Prisma.JsonNull,
          linkedIn: d.linkedIn,
          referral: d.referral ?? Prisma.JsonNull,
          customAnswers: d.customAnswers ?? Prisma.JsonNull,
          formConfigSnapshot: formConfig as unknown as Prisma.InputJsonValue,
          resumeObjectKey: uploadedObjectKey,
          resumeOriginalName: validatedResume?.safeName ?? null,
          resumeMimeType: validatedResume?.mimeType ?? null,
          resumeSizeBytes: validatedResume?.sizeBytes ?? null,
          idempotencyKey,
          webhookStatus: env.N8N_JOB_APPLY_WEBHOOK_URL.trim()
            ? WebhookStatus.PENDING
            : WebhookStatus.SKIPPED,
        },
        select: {
          id: true,
          referenceCode: true,
          jobTitleSnapshot: true,
          createdAt: true,
        },
      });

      if (env.N8N_JOB_APPLY_WEBHOOK_URL.trim()) {
        // Metadata only — never forward private resume files to third-party webhooks.
        void dispatchApplicationWebhook(created.id, {
          applicationId: created.id,
          referenceCode: created.referenceCode,
          jobId: resolvedJobId,
          jobTitle: created.jobTitleSnapshot,
          isGeneralApplication,
          firstName: d.firstName,
          lastName: d.lastName,
          email: d.email,
          phone: d.phone,
          isFresher: d.isFresher,
          currentJobTitle: d.currentJobTitle,
          currentSalary: d.currentSalary,
          expectedSalary: d.expectedSalary,
          noticePeriod: d.noticePeriod,
          linkedIn: d.linkedIn,
          hasResume: Boolean(uploadedObjectKey),
          submittedAt: created.createdAt.toISOString(),
        }).catch((err) => {
          console.error("[applications] optional n8n dispatch failed:", err);
        });
      }

      res.status(201).json({
        ok: true,
        applicationId: created.id,
        referenceCode: created.referenceCode,
        jobTitle: created.jobTitleSnapshot,
        submittedAt: created.createdAt,
      });
    } catch (error) {
      if (uploadedObjectKey) {
        await deletePrivateResume(uploadedObjectKey);
      }
      next(error);
    }
  },
);

export default router;
