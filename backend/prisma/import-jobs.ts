/**
 * One-time import of the job in frontend/src/data/careers.ts, so it stays on the
 * Careers page when RECRUITMENT_ENABLED is switched on.
 * - Same web address and text as the website.
 * - Safe to run again: a job that already exists is skipped, never overwritten.
 *
 * Usage: npx tsx prisma/import-jobs.ts
 */

import { JobStatus, Prisma } from "@prisma/client";
import { getDefaultApplicationFormConfig } from "../src/lib/formConfig.js";
import { prisma } from "../src/lib/prisma.js";

// What the website's Apply form has always required.
const REQUIRED_FIELDS = new Set([
  "resume",
  "firstName",
  "lastName",
  "email",
  "phone",
  "address",
  "currentSalary",
  "expectedSalary",
  "noticePeriod",
  "education",
  "experience",
]);

const LEGACY_JOBS = [
  {
    slug: "ai-content-copywriting-intern",
    title: "Social Media Intern/Manager",
    department: "Digital Marketing",
    employmentType: "Full-time · Internship",
    workMode: "On-site",
    location: "Chennai, India",
    experience: "0–1 years",
    shortDescription: "Own the content calendar and client relationship for real brands.",
    aboutCompany: "EyeLevel was not built by an agency chasing clients. It was built by a marketing head who spent 15 years hiring agencies, and knowing exactly what they failed to deliver.\n\nWe're not your agency. We're your extended marketing team.",
    responsibilities: [
      "Manage social media accounts end-to-end for multiple client brands on Instagram, Facebook and LinkedIn",
      "Build and own the monthly content calendar for each client",
      "Work closely with the content team (designers, video editors and AI content) to get videos, photos, and reels executed on schedule",
      "Coordinate shoots: scheduling, logistics and being on-ground point of contact when needed",
      "Act as the day-to-day bridge between the EyeLevel team and the client: relay briefs in, updates out, nothing lost in translation",
      "Manage posting, scheduling, and community engagement: comments, DMs and basic reputation monitoring",
      "Track performance monthly and flag content gaps or delays before they become a client problem"
    ],
    requirements: [
      "0–1 years managing social media for a brand, agency, or personal project (internships/freelance count)",
      "Working knowledge of Instagram, Facebook, and LinkedIn: content formats, posting best practices, basic analytics",
      "Comfortable writing captions and content briefs in clear English",
      "Basic familiarity with scheduling tools (Meta Business Suite, or similar) is a plus",
      "Comfortable coordinating with multiple people (designers, editors and clients) at the same time"
    ],
    qualifications: [] as string[],
    qualities: [
      "Organised and reliable: you own the calendar, nothing falls through the cracks",
      "Proactive: you flag problems and chase deliverables, you don't wait to be told",
      "Clear communicator: equally comfortable briefing the internal team and updating a client",
      "No ego about feedback: you take direction and iterate fast",
      "Self-starter who treats the client relationship like it's their own"
    ],
    whatYouGet: [
      "Stipend discussed at the interview",
      "Work on real client brands, not a mock portfolio",
      "Direct access to the Founder and Digital Marketing Lead, with a fast learning curve",
      "Clear path to grow into a full-time Social Media Manager / Account Manager role",
      "A team that values ownership, not just execution"
    ],
    benefits: [
      "Work on real brands and real growth problems",
      "Fast-paced, high-performance culture",
      "Clear expectations and zero confusion",
      "Room to grow creatively and professionally"
    ],
    publishedAt: new Date("2026-07-17T00:00:00.000Z"),
    status: JobStatus.PUBLISHED,
    needsReview: false,
    reviewNotes: null,
  },
];

async function main() {
  const config = getDefaultApplicationFormConfig();
  const defaultFormConfig = {
    ...config,
    fields: config.fields.map((field) => ({
      ...field,
      required: REQUIRED_FIELDS.has(field.key),
    })),
  } as unknown as Prisma.InputJsonValue;

  for (const job of LEGACY_JOBS) {
    const existing = await prisma.job.findUnique({
      where: { slug: job.slug },
      select: { id: true },
    });

    if (existing) {
      console.log(`[import-jobs] Skipping existing job slug: ${job.slug}`);
      continue;
    }

    await prisma.job.create({
      data: {
        ...job,
        applicationFormConfig: defaultFormConfig,
      },
    });
    console.log(
      `[import-jobs] Imported job slug: ${job.slug} (status=${job.status}, needsReview=${job.needsReview})`,
    );
  }
}

main()
  .catch((error) => {
    console.error("[import-jobs] Failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
