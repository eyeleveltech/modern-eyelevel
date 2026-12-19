import { Router } from "express";
import { JobStatus, type Prisma } from "@prisma/client";
import { prisma } from "../lib/prisma.js";
import { getPublicFormConfig } from "../lib/formConfig.js";
import { resolveAdminFromRequest } from "../middleware/auth.js";

const router = Router();

const publicJobSummarySelect = {
  id: true,
  title: true,
  slug: true,
  department: true,
  employmentType: true,
  workMode: true,
  location: true,
  experience: true,
  shortDescription: true,
  status: true,
  applicationDeadline: true,
  publishedAt: true,
  updatedAt: true,
} satisfies Prisma.JobSelect;

/**
 * GET /api/jobs
 * Public listing of PUBLISHED jobs with pagination and search.
 * Never exposes applicant records, internal admin notes, or API keys.
 */
router.get("/", async (req, res, next) => {
  try {
    const search =
      typeof req.query.search === "string" ? req.query.search.trim() : "";
    const department =
      typeof req.query.department === "string"
        ? req.query.department.trim()
        : "";
    const page = Math.max(
      1,
      Number.parseInt(String(req.query.page ?? "1"), 10) || 1,
    );
    const limitRaw = Number.parseInt(String(req.query.limit ?? "20"), 10) || 20;
    const limit = Math.min(100, Math.max(1, limitRaw));
    const skip = (page - 1) * limit;

    const now = new Date();
    const andFilters: Prisma.JobWhereInput[] = [
      { status: JobStatus.PUBLISHED },
      {
        OR: [
          { applicationDeadline: null },
          { applicationDeadline: { gte: now } },
        ],
      },
    ];

    if (department) {
      andFilters.push({
        department: { equals: department, mode: "insensitive" },
      });
    }

    if (search) {
      andFilters.push({
        OR: [
          { title: { contains: search, mode: "insensitive" } },
          { shortDescription: { contains: search, mode: "insensitive" } },
          { department: { contains: search, mode: "insensitive" } },
          { location: { contains: search, mode: "insensitive" } },
        ],
      });
    }

    const where: Prisma.JobWhereInput = { AND: andFilters };

    const [total, items] = await Promise.all([
      prisma.job.count({ where }),
      prisma.job.findMany({
        where,
        select: publicJobSummarySelect,
        orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }, { id: "asc" }],
        skip,
        take: limit,
      }),
    ]);

    res.json({
      items,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/jobs/:slug
 * Public job detail + visible application form config.
 * Closed jobs remain readable (acceptingApplications: false); drafts return 404
 * unless `?preview=true` is requested by an authenticated admin.
 */
router.get("/:slug", async (req, res, next) => {
  try {
    const slug = req.params.slug.trim();
    const preview = req.query.preview === "true";

    const job = await prisma.job.findUnique({
      where: { slug },
      select: {
        id: true,
        title: true,
        slug: true,
        department: true,
        employmentType: true,
        workMode: true,
        location: true,
        experience: true,
        shortDescription: true,
        aboutCompany: true,
        responsibilities: true,
        requirements: true,
        qualifications: true,
        qualities: true,
        whatYouGet: true,
        benefits: true,
        customSections: true,
        applicationFormConfig: true,
        status: true,
        applicationDeadline: true,
        publishedAt: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!job) {
      res.status(404).json({ error: "Job not found" });
      return;
    }

    if (job.status === JobStatus.DRAFT) {
      const isAdmin = preview ? Boolean(await resolveAdminFromRequest(req)) : false;
      if (!isAdmin) {
        res.status(404).json({ error: "Job not found" });
        return;
      }
    }

    const now = new Date();
    const isExpired = Boolean(
      job.applicationDeadline && job.applicationDeadline < now,
    );
    const acceptingApplications =
      job.status === JobStatus.PUBLISHED && !isExpired;

    res.json({
      job: {
        id: job.id,
        title: job.title,
        slug: job.slug,
        department: job.department,
        employmentType: job.employmentType,
        workMode: job.workMode,
        location: job.location,
        experience: job.experience,
        shortDescription: job.shortDescription,
        aboutCompany: job.aboutCompany,
        responsibilities: job.responsibilities,
        requirements: job.requirements,
        qualifications: job.qualifications,
        qualities: job.qualities,
        whatYouGet: job.whatYouGet,
        benefits: job.benefits,
        customSections: job.customSections,
        status: job.status,
        applicationDeadline: job.applicationDeadline,
        publishedAt: job.publishedAt,
        createdAt: job.createdAt,
        updatedAt: job.updatedAt,
        acceptingApplications,
        applicationFormConfig: getPublicFormConfig(job.applicationFormConfig),
      },
    });
  } catch (error) {
    next(error);
  }
});

export default router;
