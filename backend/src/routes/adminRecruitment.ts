import { Router } from "express";
import { ApplicationStatus, JobStatus, Prisma } from "@prisma/client";
import { z } from "zod";
import { prisma } from "../lib/prisma.js";
import {
  generateRecruitmentApiKey,
  requireRecruitmentAdmin,
} from "../lib/apiKeys.js";
import {
  applicationFormConfigSchema,
  getDefaultApplicationFormConfig,
} from "../lib/formConfig.js";
import { triggerFrontendRevalidation } from "../lib/revalidate.js";
import {
  getPrivateResumeStream,
  sanitizeOriginalFilename,
} from "../lib/resumeStorage.js";
import { slugify } from "../lib/slugify.js";
import { requireAdmin } from "../middleware/auth.js";

const router = Router();
router.use(requireAdmin, requireRecruitmentAdmin);

const customSectionSchema = z.object({
  id: z.string().trim().min(1).max(64),
  heading: z.string().trim().min(1).max(160),
  items: z.array(z.string().trim().min(1).max(500)).max(50),
});

// Draft creation keeps all business-entered content optional except title.
const jobInputSchema = z.object({
  title: z.string().trim().min(1, "Job title is required").max(200),
  slug: z.string().trim().max(220).optional(),
  department: z.string().trim().max(120).nullable().optional(),
  employmentType: z.string().trim().max(120).nullable().optional(),
  workMode: z.string().trim().max(80).nullable().optional(),
  location: z.string().trim().max(160).nullable().optional(),
  experience: z.string().trim().max(120).nullable().optional(),
  shortDescription: z.string().trim().max(600).nullable().optional(),
  aboutCompany: z.string().trim().max(8000).nullable().optional(),
  responsibilities: z.array(z.string().trim().min(1).max(600)).max(50).optional(),
  requirements: z.array(z.string().trim().min(1).max(600)).max(50).optional(),
  qualifications: z.array(z.string().trim().min(1).max(600)).max(50).optional(),
  qualities: z.array(z.string().trim().min(1).max(600)).max(50).optional(),
  whatYouGet: z.array(z.string().trim().min(1).max(600)).max(50).optional(),
  benefits: z.array(z.string().trim().min(1).max(600)).max(50).optional(),
  customSections: z.array(customSectionSchema).max(15).nullable().optional(),
  applicationFormConfig: applicationFormConfigSchema.nullable().optional(),
  status: z.nativeEnum(JobStatus).optional(),
  applicationDeadline: z.coerce.date().nullable().optional(),
  publishedAt: z.coerce.date().nullable().optional(),
  needsReview: z.boolean().optional(),
  reviewNotes: z.string().trim().max(2000).nullable().optional(),
});

const jobStatusSchema = z.object({
  status: z.nativeEnum(JobStatus),
});

const applicationStatusSchema = z.object({
  status: z.nativeEnum(ApplicationStatus),
});

const createApiKeySchema = z.object({
  name: z.string().trim().min(1, "Key name is required").max(120),
  allowedJobIds: z.array(z.string().trim().min(1)).max(100).optional(),
  expiresAt: z.coerce.date().nullable().optional(),
});

// ===========================================================================
// ADMIN JOB MANAGEMENT
// ===========================================================================

router.get("/jobs", async (req, res, next) => {
  try {
    const search =
      typeof req.query.search === "string" ? req.query.search.trim() : "";
    const statusParam =
      typeof req.query.status === "string"
        ? req.query.status.trim().toUpperCase()
        : "";
    const page = Math.max(
      1,
      Number.parseInt(String(req.query.page ?? "1"), 10) || 1,
    );
    const limitRaw = Number.parseInt(String(req.query.limit ?? "20"), 10) || 20;
    const limit = Math.min(100, Math.max(1, limitRaw));
    const skip = (page - 1) * limit;

    const andFilters: Prisma.JobWhereInput[] = [];
    if (statusParam && statusParam in JobStatus) {
      andFilters.push({ status: statusParam as JobStatus });
    }
    if (search) {
      andFilters.push({
        OR: [
          { title: { contains: search, mode: "insensitive" } },
          { slug: { contains: search, mode: "insensitive" } },
          { department: { contains: search, mode: "insensitive" } },
          { location: { contains: search, mode: "insensitive" } },
        ],
      });
    }

    const where: Prisma.JobWhereInput =
      andFilters.length > 0 ? { AND: andFilters } : {};

    const [total, items] = await Promise.all([
      prisma.job.count({ where }),
      prisma.job.findMany({
        where,
        select: {
          id: true,
          title: true,
          slug: true,
          department: true,
          employmentType: true,
          workMode: true,
          location: true,
          status: true,
          applicationDeadline: true,
          publishedAt: true,
          needsReview: true,
          createdAt: true,
          updatedAt: true,
          _count: { select: { applications: true } },
        },
        orderBy: [{ updatedAt: "desc" }, { id: "desc" }],
        skip,
        take: limit,
      }),
    ]);

    res.json({
      items: items.map(({ _count, ...job }) => ({
        ...job,
        applicationCount: _count.applications,
      })),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    next(error);
  }
});

router.get("/jobs/:id", async (req, res, next) => {
  try {
    const job = await prisma.job.findUnique({
      where: { id: req.params.id },
      include: { _count: { select: { applications: true } } },
    });

    if (!job) {
      res.status(404).json({ error: "Job not found" });
      return;
    }

    const { _count, ...rest } = job;
    res.json({
      job: {
        ...rest,
        applicationCount: _count.applications,
      },
    });
  } catch (error) {
    next(error);
  }
});

router.post("/jobs", async (req, res, next) => {
  try {
    const parsed = jobInputSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: "Invalid job payload",
        details: parsed.error.flatten(),
      });
      return;
    }

    const data = parsed.data;
    const resolvedSlug = slugify(data.slug || data.title);
    if (!resolvedSlug) {
      res.status(400).json({ error: "Could not derive a valid job slug" });
      return;
    }

    const status = data.status ?? JobStatus.DRAFT;
    const publishedAt =
      status === JobStatus.PUBLISHED
        ? data.publishedAt ?? new Date()
        : data.publishedAt ?? null;

    const created = await prisma.job.create({
      data: {
        title: data.title,
        slug: resolvedSlug,
        department: data.department ?? null,
        employmentType: data.employmentType ?? null,
        workMode: data.workMode ?? null,
        location: data.location ?? null,
        experience: data.experience ?? null,
        shortDescription: data.shortDescription ?? null,
        aboutCompany: data.aboutCompany ?? null,
        responsibilities: data.responsibilities ?? [],
        requirements: data.requirements ?? [],
        qualifications: data.qualifications ?? [],
        qualities: data.qualities ?? [],
        whatYouGet: data.whatYouGet ?? [],
        benefits: data.benefits ?? [],
        customSections: data.customSections ?? Prisma.JsonNull,
        applicationFormConfig: (data.applicationFormConfig ??
          getDefaultApplicationFormConfig()) as unknown as Prisma.InputJsonValue,
        status,
        applicationDeadline: data.applicationDeadline ?? null,
        publishedAt,
        needsReview: data.needsReview ?? false,
        reviewNotes: data.reviewNotes ?? null,
      },
    });

    if (created.status === JobStatus.PUBLISHED) {
      await triggerFrontendRevalidation({
        jobSlug: created.slug,
        notifyIndexNow: true,
      });
    }

    res.status(201).json({ job: created });
  } catch (error) {
    next(error);
  }
});

router.put("/jobs/:id", async (req, res, next) => {
  try {
    const existing = await prisma.job.findUnique({
      where: { id: req.params.id },
    });
    if (!existing) {
      res.status(404).json({ error: "Job not found" });
      return;
    }

    const parsed = jobInputSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: "Invalid job payload",
        details: parsed.error.flatten(),
      });
      return;
    }

    const data = parsed.data;
    const resolvedSlug = slugify(data.slug || data.title);
    if (!resolvedSlug) {
      res.status(400).json({ error: "Could not derive a valid job slug" });
      return;
    }

    const nextStatus = data.status ?? existing.status;
    const publishedAt =
      nextStatus === JobStatus.PUBLISHED
        ? data.publishedAt ?? existing.publishedAt ?? new Date()
        : data.publishedAt !== undefined
          ? data.publishedAt
          : existing.publishedAt;

    const updated = await prisma.job.update({
      where: { id: existing.id },
      data: {
        title: data.title,
        slug: resolvedSlug,
        department:
          data.department !== undefined ? data.department : existing.department,
        employmentType:
          data.employmentType !== undefined
            ? data.employmentType
            : existing.employmentType,
        workMode:
          data.workMode !== undefined ? data.workMode : existing.workMode,
        location:
          data.location !== undefined ? data.location : existing.location,
        experience:
          data.experience !== undefined ? data.experience : existing.experience,
        shortDescription:
          data.shortDescription !== undefined
            ? data.shortDescription
            : existing.shortDescription,
        aboutCompany:
          data.aboutCompany !== undefined
            ? data.aboutCompany
            : existing.aboutCompany,
        responsibilities:
          data.responsibilities !== undefined
            ? data.responsibilities
            : existing.responsibilities,
        requirements:
          data.requirements !== undefined
            ? data.requirements
            : existing.requirements,
        qualifications:
          data.qualifications !== undefined
            ? data.qualifications
            : existing.qualifications,
        qualities:
          data.qualities !== undefined ? data.qualities : existing.qualities,
        whatYouGet:
          data.whatYouGet !== undefined ? data.whatYouGet : existing.whatYouGet,
        benefits:
          data.benefits !== undefined ? data.benefits : existing.benefits,
        customSections:
          data.customSections !== undefined
            ? (data.customSections ?? Prisma.JsonNull)
            : (existing.customSections ?? Prisma.JsonNull),
        applicationFormConfig:
          data.applicationFormConfig !== undefined
            ? ((data.applicationFormConfig ??
                getDefaultApplicationFormConfig()) as unknown as Prisma.InputJsonValue)
            : (existing.applicationFormConfig ?? Prisma.JsonNull),
        status: nextStatus,
        applicationDeadline:
          data.applicationDeadline !== undefined
            ? data.applicationDeadline
            : existing.applicationDeadline,
        publishedAt,
        needsReview:
          data.needsReview !== undefined
            ? data.needsReview
            : existing.needsReview,
        reviewNotes:
          data.reviewNotes !== undefined
            ? data.reviewNotes
            : existing.reviewNotes,
      },
    });

    if (
      existing.status === JobStatus.PUBLISHED ||
      updated.status === JobStatus.PUBLISHED ||
      existing.status === JobStatus.CLOSED ||
      updated.status === JobStatus.CLOSED
    ) {
      await triggerFrontendRevalidation({
        jobSlug: updated.slug,
        previousJobSlug:
          existing.slug !== updated.slug ? existing.slug : undefined,
        notifyIndexNow:
          updated.status === JobStatus.PUBLISHED ||
          existing.status === JobStatus.PUBLISHED,
      });
    }

    res.json({ job: updated });
  } catch (error) {
    next(error);
  }
});

router.patch("/jobs/:id/status", async (req, res, next) => {
  try {
    const parsed = jobStatusSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid status value" });
      return;
    }

    const existing = await prisma.job.findUnique({
      where: { id: req.params.id },
    });
    if (!existing) {
      res.status(404).json({ error: "Job not found" });
      return;
    }

    const nextStatus = parsed.data.status;
    const updated = await prisma.job.update({
      where: { id: existing.id },
      data: {
        status: nextStatus,
        publishedAt:
          nextStatus === JobStatus.PUBLISHED
            ? existing.publishedAt ?? new Date()
            : existing.publishedAt,
      },
    });

    if (
      existing.status !== nextStatus &&
      (existing.status === JobStatus.PUBLISHED ||
        nextStatus === JobStatus.PUBLISHED ||
        nextStatus === JobStatus.CLOSED)
    ) {
      await triggerFrontendRevalidation({
        jobSlug: updated.slug,
        notifyIndexNow:
          existing.status === JobStatus.PUBLISHED ||
          nextStatus === JobStatus.PUBLISHED,
      });
    }

    res.json({ job: updated });
  } catch (error) {
    next(error);
  }
});

// ===========================================================================
// LIGHTWEIGHT ADMIN APPLICATION MANAGEMENT
// ===========================================================================

router.get("/applications", async (req, res, next) => {
  try {
    res.setHeader("Cache-Control", "private, no-store");

    const jobId =
      typeof req.query.jobId === "string" ? req.query.jobId.trim() : "";
    const statusParam =
      typeof req.query.status === "string"
        ? req.query.status.trim().toUpperCase()
        : "";
    const search =
      typeof req.query.search === "string" ? req.query.search.trim() : "";
    const createdAfterParam =
      typeof req.query.createdAfter === "string"
        ? req.query.createdAfter.trim()
        : "";
    const createdBeforeParam =
      typeof req.query.createdBefore === "string"
        ? req.query.createdBefore.trim()
        : "";
    const page = Math.max(
      1,
      Number.parseInt(String(req.query.page ?? "1"), 10) || 1,
    );
    const limitRaw = Number.parseInt(String(req.query.limit ?? "20"), 10) || 20;
    const limit = Math.min(100, Math.max(1, limitRaw));
    const skip = (page - 1) * limit;

    const andFilters: Prisma.ApplicationWhereInput[] = [];
    if (jobId) andFilters.push({ jobId });
    if (statusParam && statusParam in ApplicationStatus) {
      andFilters.push({ status: statusParam as ApplicationStatus });
    }
    if (createdAfterParam) {
      const d = new Date(createdAfterParam);
      if (!Number.isNaN(d.getTime())) {
        andFilters.push({ createdAt: { gte: d } });
      }
    }
    if (createdBeforeParam) {
      const d = new Date(createdBeforeParam);
      if (!Number.isNaN(d.getTime())) {
        andFilters.push({ createdAt: { lte: d } });
      }
    }
    if (search) {
      andFilters.push({
        OR: [
          { referenceCode: { contains: search, mode: "insensitive" } },
          { firstName: { contains: search, mode: "insensitive" } },
          { lastName: { contains: search, mode: "insensitive" } },
          { email: { contains: search, mode: "insensitive" } },
          { phone: { contains: search, mode: "insensitive" } },
          { jobTitleSnapshot: { contains: search, mode: "insensitive" } },
        ],
      });
    }

    const where: Prisma.ApplicationWhereInput =
      andFilters.length > 0 ? { AND: andFilters } : {};

    // Lightweight summary projection only (no large JSON blobs or resume files).
    const [total, rows] = await Promise.all([
      prisma.application.count({ where }),
      prisma.application.findMany({
        where,
        select: {
          id: true,
          referenceCode: true,
          firstName: true,
          lastName: true,
          jobTitleSnapshot: true,
          email: true,
          phone: true,
          resumeObjectKey: true,
          status: true,
          createdAt: true,
        },
        orderBy: [{ createdAt: "desc" }, { id: "desc" }],
        skip,
        take: limit,
      }),
    ]);

    res.json({
      items: rows.map((row) => ({
        id: row.id,
        referenceCode: row.referenceCode,
        applicantName:
          [row.firstName, row.lastName].filter(Boolean).join(" ").trim() ||
          "Unnamed Applicant",
        jobTitle: row.jobTitleSnapshot,
        email: row.email,
        phone: row.phone,
        hasResume: Boolean(row.resumeObjectKey),
        status: row.status,
        submittedAt: row.createdAt,
      })),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    next(error);
  }
});

router.get("/applications/:id", async (req, res, next) => {
  try {
    res.setHeader("Cache-Control", "private, no-store");

    const app = await prisma.application.findUnique({
      where: { id: req.params.id },
      include: {
        job: {
          select: {
            id: true,
            slug: true,
            title: true,
            department: true,
            status: true,
          },
        },
      },
    });

    if (!app) {
      res.status(404).json({ error: "Application not found" });
      return;
    }

    const { resumeObjectKey, ...rest } = app;
    res.json({
      application: {
        ...rest,
        hasResume: Boolean(resumeObjectKey),
      },
    });
  } catch (error) {
    next(error);
  }
});

router.patch("/applications/:id/status", async (req, res, next) => {
  try {
    const parsed = applicationStatusSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid application status" });
      return;
    }

    const existing = await prisma.application.findUnique({
      where: { id: req.params.id },
      select: { id: true },
    });
    if (!existing) {
      res.status(404).json({ error: "Application not found" });
      return;
    }

    const updated = await prisma.application.update({
      where: { id: existing.id },
      data: { status: parsed.data.status },
      select: {
        id: true,
        referenceCode: true,
        status: true,
        updatedAt: true,
      },
    });

    res.json({ application: updated });
  } catch (error) {
    next(error);
  }
});

router.get("/applications/:id/resume", async (req, res, next) => {
  try {
    res.setHeader("Cache-Control", "private, no-store");

    const app = await prisma.application.findUnique({
      where: { id: req.params.id },
      select: {
        resumeObjectKey: true,
        resumeOriginalName: true,
        resumeMimeType: true,
      },
    });

    if (!app) {
      res.status(404).json({ error: "Application not found" });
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

// ===========================================================================
// RECRUITMENT API KEY MANAGEMENT
// ===========================================================================

router.get("/recruitment/api-keys", async (_req, res, next) => {
  try {
    res.setHeader("Cache-Control", "private, no-store");

    const keys = await prisma.recruitmentApiKey.findMany({
      select: {
        id: true,
        name: true,
        keyPrefix: true,
        permissions: true,
        allowedJobIds: true,
        expiresAt: true,
        revokedAt: true,
        lastUsedAt: true,
        createdAt: true,
      },
      orderBy: { createdAt: "desc" },
    });

    res.json({ apiKeys: keys });
  } catch (error) {
    next(error);
  }
});

router.post("/recruitment/api-keys", async (req, res, next) => {
  try {
    res.setHeader("Cache-Control", "private, no-store");

    const parsed = createApiKeySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: "Invalid API key request",
        details: parsed.error.flatten(),
      });
      return;
    }

    const { plainKey, keyPrefix, keyHash } = generateRecruitmentApiKey();

    const created = await prisma.recruitmentApiKey.create({
      data: {
        name: parsed.data.name,
        keyPrefix,
        keyHash,
        permissions: ["applications:read"],
        allowedJobIds: parsed.data.allowedJobIds ?? [],
        expiresAt: parsed.data.expiresAt ?? null,
        createdById: req.admin?.id ?? null,
      },
      select: {
        id: true,
        name: true,
        keyPrefix: true,
        permissions: true,
        allowedJobIds: true,
        expiresAt: true,
        revokedAt: true,
        createdAt: true,
      },
    });

    // Plain API key is returned ONCE at creation and never stored or retrievable again.
    res.status(201).json({
      apiKey: created,
      plainKey,
      warning: "Store this API key securely now. It will not be shown again.",
    });
  } catch (error) {
    next(error);
  }
});

router.post("/recruitment/api-keys/:id/revoke", async (req, res, next) => {
  try {
    const existing = await prisma.recruitmentApiKey.findUnique({
      where: { id: req.params.id },
      select: { id: true, revokedAt: true },
    });
    if (!existing) {
      res.status(404).json({ error: "API key not found" });
      return;
    }

    const revoked = await prisma.recruitmentApiKey.update({
      where: { id: existing.id },
      data: { revokedAt: existing.revokedAt ?? new Date() },
      select: {
        id: true,
        name: true,
        keyPrefix: true,
        revokedAt: true,
      },
    });

    res.json({ apiKey: revoked });
  } catch (error) {
    next(error);
  }
});

export default router;
