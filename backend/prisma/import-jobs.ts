/**
 * Idempotent one-time import script for the 2 existing static career roles.
 * - Preserves existing URL slugs and original content verbatim.
 * - Never overwrites subsequent administrator edits (skips existing slugs).
 * - Flags `ai-content-copywriting-intern` as DRAFT + needsReview due to
 *   conflicting department/description data in frontend/src/data/careers.ts.
 *
 * Usage: npx tsx prisma/import-jobs.ts
 */

import { JobStatus, Prisma } from "@prisma/client";
import { getDefaultApplicationFormConfig } from "../src/lib/formConfig.js";
import { prisma } from "../src/lib/prisma.js";

const LEGACY_JOBS = [
  {
    slug: "ai-content-copywriting-intern",
    title: "AI Content & Copywriting Intern",
    department: "Digital Marketing",
    employmentType: "Full-time · Internship",
    workMode: "On-site",
    location: "Chennai, India",
    experience: "0–1 years",
    shortDescription:
      "Own the content calendar and client relationship for real brands.",
    aboutCompany:
      "EyeLevel was not built by an agency chasing clients. It was built by a marketing head who spent 15 years hiring agencies, and knowing exactly what they failed to deliver.\n\nWe're not your agency. We're your extended marketing team — one studio, full stack, zero handoffs, working across sports, healthcare, real estate, IT/SaaS, and automotive brands in Chennai and beyond.",
    responsibilities: [
      "Manage social media accounts end-to-end for multiple client brands — Instagram, Facebook, LinkedIn",
      "Build and own the monthly content calendar for each client",
      "Work closely with the content team — designers, video editors, and AI content — to get videos, photos, and reels executed on schedule",
      "Coordinate shoots — scheduling, logistics, and being on-ground point of contact when needed",
      "Act as the day-to-day bridge between the EyeLevel team and the client — relay briefs in, updates out, nothing lost in translation",
      "Manage posting, scheduling, and community engagement — comments, DMs, basic reputation monitoring",
      "Track performance monthly and flag content gaps or delays before they become a client problem",
    ],
    requirements: [
      "0–1 years managing social media for a brand, agency, or personal project (internships/freelance count)",
      "Working knowledge of Instagram, Facebook, and LinkedIn — content formats, posting best practices, basic analytics",
      "Comfortable writing captions and content briefs in clear English",
      "Basic familiarity with scheduling tools (Meta Business Suite, or similar) is a plus",
      "Comfortable coordinating with multiple people — designers, editors, and clients — at the same time",
    ],
    qualifications: [],
    qualities: [
      "Organised and reliable — you own the calendar, nothing falls through the cracks",
      "Proactive — you flag problems and chase deliverables, you don't wait to be told",
      "Clear communicator — equally comfortable briefing the internal team and updating a client",
      "No ego about feedback — you take direction and iterate fast",
      "Self-starter who treats the client relationship like it's their own",
    ],
    whatYouGet: [
      "Stipend based on experience, to be discussed",
      "Work on real client brands across healthcare, sports, and wellness — not a mock portfolio",
      "Direct access to the Founder and Digital Marketing Lead — fast learning curve",
      "Clear path to grow into a full-time Social Media Manager / Account Manager role",
      "A team that values ownership, not just execution",
    ],
    benefits: [
      "Work on real brands and real growth problems",
      "Fast-paced, high-performance culture",
      "Clear expectations and zero confusion",
      "Room to grow creatively and professionally",
    ],
    publishedAt: new Date("2026-07-17T00:00:00.000Z"),
    status: JobStatus.DRAFT,
    needsReview: true,
    reviewNotes:
      "Flagged during R1 import: openPositions lists department as 'Content & AI' with AI copywriting summary, while jobListings lists department as 'Digital Marketing' with Social Media Account Manager copy. Confirm and correct before publishing.",
  },
  {
    slug: "ai-creative-graphics-intern",
    title: "AI Creative Graphics Intern",
    department: "Creative Design",
    employmentType: "Full-time · Internship",
    workMode: "On-site",
    location: "Chennai, India",
    experience: "Freshers / 0–1 years",
    shortDescription:
      "Design modern graphics using AI-powered creative tools for real marketing campaigns.",
    aboutCompany:
      "EyeLevel Growth Studio empowers brands through creativity, strategy, and AI. Our designers combine artistic thinking with cutting-edge AI tools to deliver exceptional creative work.",
    responsibilities: [
      "Design social media posts and ad creatives.",
      "Create branding assets and marketing materials.",
      "Use AI image generation tools responsibly.",
      "Collaborate with content writers and video editors.",
      "Maintain design consistency across campaigns.",
      "Prepare assets for multiple digital platforms.",
      "Explore new AI design workflows.",
    ],
    requirements: [
      "Intermediate knowledge of Illustrator, Photoshop, and Canva.",
      "Interest in AI-powered design.",
      "Creative portfolio is preferred.",
      "Basic typography and color knowledge.",
    ],
    qualifications: [],
    qualities: [
      "Creative thinker.",
      "Attention to detail.",
      "Open to feedback.",
      "Team player.",
      "Eagerness to learn.",
    ],
    whatYouGet: [
      "Real-world design experience.",
      "Exposure to AI design tools.",
      "Mentorship from experienced creatives.",
      "Opportunity for long-term growth.",
    ],
    benefits: [
      "Creative freedom.",
      "Continuous learning.",
      "Work on diverse brands.",
      "Supportive team culture.",
    ],
    publishedAt: new Date("2026-07-29T00:00:00.000Z"),
    status: JobStatus.PUBLISHED,
    needsReview: false,
    reviewNotes: null,
  },
];

async function main() {
  const defaultFormConfig =
    getDefaultApplicationFormConfig() as unknown as Prisma.InputJsonValue;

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
