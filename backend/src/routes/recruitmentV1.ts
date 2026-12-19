import { Router } from "express";
import { ApplicationStatus, type Prisma } from "@prisma/client";
import { prisma } from "../lib/prisma.js";
import {
  isJobAllowedForApiKey,
  requireRecruitmentApiKey,
} from "../lib/apiKeys.js";
import { createConcurrencyGuard, createRateLimiter } from "../lib/rateLimit.js";
import {
  getPrivateResumeStream,
  readPrivateResumeBuffer,
  sanitizeOriginalFilename,
} from "../lib/resumeStorage.js";

const router = Router();
router.use(requireRecruitmentApiKey);

const listRateLimiter = createRateLimiter({
  windowMs: 60 * 1000,
  maxRequests: 60,
  keyFn: (req) => `api-key:${req.recruitmentApiKey?.id || req.ip}`,
});

const base64RateLimiter = createRateLimiter({
  windowMs: 60 * 1000,
  maxRequests: 10,
  keyFn: (req) => `api-key-b64:${req.recruitmentApiKey?.id || req.ip}`,
  message: "Base64 resume retrieval rate limit exceeded. Please use the streaming /resume endpoint.",
});

const base64Concurrency = createConcurrencyGuard(2);

function encodeCursor(item: { createdAt: Date; id: string }): string {
  return Buffer.from(
    JSON.stringify({ t: item.createdAt.toISOString(), id: item.id }),
    "utf8",
  ).toString("base64url");
}

function decodeCursor(raw: string): { createdAt: Date; id: string } | null {
  try {
    const parsed = JSON.parse(
      Buffer.from(raw, "base64url").toString("utf8"),
    ) as { t?: unknown; id?: unknown };
    if (typeof parsed.t !== "string" || typeof parsed.id !== "string") {
      return null;
    }
    const date = new Date(parsed.t);
    if (Number.isNaN(date.getTime()) || !parsed.id.trim()) return null;
    return { createdAt: date, id: parsed.id };
  } catch {
    return null;
  }
}

function mapResumeMetadata(app: {
  id: string;
  resumeObjectKey: string | null;
  resumeOriginalName: string | null;
  resumeMimeType: string | null;
  resumeSizeBytes: number | null;
}) {
  if (!app.resumeObjectKey) {
    return { available: false as const };
  }
  return {
    available: true as const,
    filename: app.resumeOriginalName,
    mimeType: app.resumeMimeType,
    sizeBytes: app.resumeSizeBytes,
    downloadPath: `/api/v1/applications/${app.id}/resume`,
  };
}

const applicationPublicSelect = {
  id: true,
  referenceCode: true,
  jobId: true,
  jobTitleSnapshot: true,
  isGeneralApplication: true,
  firstName: true,
  lastName: true,
  email: true,
  phone: true,
  address: true,
  education: true,
  experience: true,
  isFresher: true,
  currentSalary: true,
  expectedSalary: true,
  currentJobTitle: true,
  noticePeriod: true,
  socialLinks: true,
  linkedIn: true,
  referral: true,
  customAnswers: true,
  formConfigSnapshot: true,
  status: true,
  createdAt: true,
  updatedAt: true,
  resumeObjectKey: true,
  resumeOriginalName: true,
  resumeMimeType: true,
  resumeSizeBytes: true,
  job: {
    select: {
      id: true,
      slug: true,
      title: true,
      department: true,
      status: true,
    },
  },
} satisfies Prisma.ApplicationSelect;

function serializeApplication(app: Prisma.ApplicationGetPayload<{ select: typeof applicationPublicSelect }>) {
  return {
    id: app.id,
    referenceCode: app.referenceCode,
    status: app.status,
    submittedAt: app.createdAt,
    updatedAt: app.updatedAt,
    isGeneralApplication: app.isGeneralApplication,
    job: app.job ?? {
      id: app.jobId,
      slug: null,
      title: app.jobTitleSnapshot,
      department: null,
      status: null,
    },
    jobTitleSnapshot: app.jobTitleSnapshot,
    applicant: {
      firstName: app.firstName,
      lastName: app.lastName,
      email: app.email,
      phone: app.phone,
      address: app.address,
    },
    employment: {
      isFresher: app.isFresher,
      currentJobTitle: app.currentJobTitle,
      currentSalary: app.currentSalary,
      expectedSalary: app.expectedSalary,
      noticePeriod: app.noticePeriod,
      history: app.experience,
    },
    education: app.education,
    socialLinks: app.socialLinks,
    linkedIn: app.linkedIn,
    referral: app.referral,
    customAnswers: app.customAnswers,
    formConfigSnapshot: app.formConfigSnapshot,
    resume: mapResumeMetadata(app),
  };
}

/**
 * GET /api/v1/applications
 * Cursor-paginated applicant retrieval for authorized external recruitment systems.
 * Never includes resume binaries or base64 in list responses.
 */
router.get("/", listRateLimiter, async (req, res, next) => {
  try {
    res.setHeader("Cache-Control", "private, no-store");
    const apiKey = req.recruitmentApiKey!;

    const limitRaw = Number.parseInt(String(req.query.limit ?? "20"), 10) || 20;
    const limit = Math.min(100, Math.max(1, limitRaw));
    const jobIdParam =
      typeof req.query.jobId === "string" ? req.query.jobId.trim() : "";
    const statusParam =
      typeof req.query.status === "string"
        ? req.query.status.trim().toUpperCase()
        : "";
    const cursorParam =
      typeof req.query.cursor === "string" ? req.query.cursor.trim() : "";
    const createdAfterParam =
      typeof req.query.createdAfter === "string"
        ? req.query.createdAfter.trim()
        : "";
    const createdBeforeParam =
      typeof req.query.createdBefore === "string"
        ? req.query.createdBefore.trim()
        : "";
    const updatedSinceParam =
      typeof req.query.updatedSince === "string"
        ? req.query.updatedSince.trim()
        : "";

    const andFilters: Prisma.ApplicationWhereInput[] = [];

    // Enforce API-key job scope restriction.
    if (apiKey.allowedJobIds.length > 0) {
      andFilters.push({ jobId: { in: apiKey.allowedJobIds } });
    }

    if (jobIdParam) {
      if (!isJobAllowedForApiKey(apiKey, jobIdParam)) {
        res.status(403).json({ error: "API key is not authorized for the requested jobId" });
        return;
      }
      andFilters.push({ jobId: jobIdParam });
    }

    if (statusParam) {
      if (!(statusParam in ApplicationStatus)) {
        res.status(400).json({ error: "Invalid status filter" });
        return;
      }
      andFilters.push({ status: statusParam as ApplicationStatus });
    }

    if (createdAfterParam) {
      const date = new Date(createdAfterParam);
      if (Number.isNaN(date.getTime())) {
        res.status(400).json({ error: "Invalid createdAfter date" });
        return;
      }
      andFilters.push({ createdAt: { gte: date } });
    }

    if (createdBeforeParam) {
      const date = new Date(createdBeforeParam);
      if (Number.isNaN(date.getTime())) {
        res.status(400).json({ error: "Invalid createdBefore date" });
        return;
      }
      andFilters.push({ createdAt: { lte: date } });
    }

    if (updatedSinceParam) {
      const date = new Date(updatedSinceParam);
      if (Number.isNaN(date.getTime())) {
        res.status(400).json({ error: "Invalid updatedSince date" });
        return;
      }
      andFilters.push({ updatedAt: { gte: date } });
    }

    if (cursorParam) {
      const cursor = decodeCursor(cursorParam);
      if (!cursor) {
        res.status(400).json({ error: "Invalid cursor" });
        return;
      }
      andFilters.push({
        OR: [
          { createdAt: { lt: cursor.createdAt } },
          {
            AND: [
              { createdAt: cursor.createdAt },
              { id: { lt: cursor.id } },
            ],
          },
        ],
      });
    }

    const where: Prisma.ApplicationWhereInput =
      andFilters.length > 0 ? { AND: andFilters } : {};

    const rows = await prisma.application.findMany({
      where,
      select: applicationPublicSelect,
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      take: limit + 1,
    });

    const hasMore = rows.length > limit;
    const pageRows = hasMore ? rows.slice(0, limit) : rows;
    const nextCursor =
      hasMore && pageRows.length > 0
        ? encodeCursor(pageRows[pageRows.length - 1])
        : null;

    res.json({
      items: pageRows.map(serializeApplication),
      limit,
      hasMore,
      nextCursor,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/v1/applications/:id
 * Single complete application. Optional `?include=resumeBase64` returns the
 * original resume encoded in base64 under stricter rate & concurrency limits.
 */
router.get("/:id", async (req, res, next) => {
  const includeBase64 = req.query.include === "resumeBase64";
  let acquired = false;

  try {
    res.setHeader("Cache-Control", "private, no-store");

    if (includeBase64) {
      await new Promise<void>((resolve, reject) => {
        base64RateLimiter(req, res, (err?: unknown) => {
          if (err) reject(err);
          else resolve();
        });
      });
      if (res.headersSent) return;

      if (!base64Concurrency.acquire()) {
        res.status(429).json({
          error: "Too many concurrent resumeBase64 requests. Please retry shortly.",
        });
        return;
      }
      acquired = true;
    }

    const apiKey = req.recruitmentApiKey!;
    const app = await prisma.application.findUnique({
      where: { id: String(req.params.id) },
      select: applicationPublicSelect,
    });

    if (!app) {
      res.status(404).json({ error: "Application not found" });
      return;
    }

    if (!isJobAllowedForApiKey(apiKey, app.jobId)) {
      res.status(403).json({ error: "API key is not authorized for this application" });
      return;
    }

    const data = serializeApplication(app);

    if (includeBase64 && app.resumeObjectKey) {
      const buffer = await readPrivateResumeBuffer(app.resumeObjectKey);
      res.json({
        application: {
          ...data,
          resume: {
            ...data.resume,
            base64: buffer.toString("base64"),
          },
        },
      });
      return;
    }

    res.json({ application: data });
  } catch (error) {
    next(error);
  } finally {
    if (acquired) {
      base64Concurrency.release();
    }
  }
});

/**
 * GET /api/v1/applications/:id/resume
 * Streams the original resume file directly from private storage.
 */
router.get("/:id/resume", listRateLimiter, async (req, res, next) => {
  try {
    res.setHeader("Cache-Control", "private, no-store");
    const apiKey = req.recruitmentApiKey!;

    const app = await prisma.application.findUnique({
      where: { id: String(req.params.id) },
      select: {
        id: true,
        jobId: true,
        resumeObjectKey: true,
        resumeOriginalName: true,
        resumeMimeType: true,
      },
    });

    if (!app) {
      res.status(404).json({ error: "Application not found" });
      return;
    }

    if (!isJobAllowedForApiKey(apiKey, app.jobId)) {
      res.status(403).json({ error: "API key is not authorized for this resume" });
      return;
    }

    if (!app.resumeObjectKey) {
      res.status(404).json({ error: "No resume attached to this application" });
      return;
    }

    const { stream, contentType, contentLength } = await getPrivateResumeStream(
      app.resumeObjectKey,
    );
    const filename = sanitizeOriginalFilename(app.resumeOriginalName || "resume");

    res.setHeader(
      "Content-Type",
      app.resumeMimeType || contentType || "application/octet-stream",
    );
    res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
    res.setHeader("X-Content-Type-Options", "nosniff");
    if (contentLength) {
      res.setHeader("Content-Length", String(contentLength));
    }

    stream.on("error", (err) => {
      if (!res.headersSent) next(err);
      else res.destroy(err);
    });
    stream.pipe(res);
  } catch (error) {
    next(error);
  }
});

export default router;
