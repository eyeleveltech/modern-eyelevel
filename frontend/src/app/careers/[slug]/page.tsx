import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import JobDetailsClient, {
  type JobDetailView,
} from "@/components/pages/JobDetailsClient";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { buildMetadata } from "@/lib/seo";
import { jobListings } from "@/data/careers";
import {
  fetchPublicJobBySlugServer,
  isRecruitmentEnabledServer,
} from "@/lib/recruitmentApi";
import {
  breadcrumbSchema,
  jobPostingSchema,
  webPageSchema,
} from "@/hooks/schemas";

export const revalidate = 60;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return Object.keys(jobListings).map((slug) => ({ slug }));
}

// DD/MM/YYYY in Indian time, as the built-in jobs are written.
const postedOn = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  timeZone: "Asia/Kolkata",
});

function mapApiJobToView(
  apiJob: Extract<
    Awaited<ReturnType<typeof fetchPublicJobBySlugServer>>,
    { ok: true }
  >["job"],
): JobDetailView {
  return {
    slug: apiJob.slug,
    title: apiJob.title,
    department: apiJob.department || "General",
    type: [apiJob.employmentType, apiJob.workMode].filter(Boolean).join(" · "),
    location: apiJob.location || "",
    datePosted: apiJob.publishedAt
      ? postedOn.format(new Date(apiJob.publishedAt))
      : "",
    experience: apiJob.experience || undefined,
    shortDescription: apiJob.shortDescription || "",
    aboutCompany: apiJob.aboutCompany || "",
    responsibilities: apiJob.responsibilities,
    requirements: apiJob.requirements,
    qualifications: apiJob.qualifications,
    qualities: apiJob.qualities,
    whatYouGet: apiJob.whatYouGet,
    benefits: apiJob.benefits,
    customSections: apiJob.customSections,
    acceptingApplications: apiJob.acceptingApplications,
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const baseUrl = "https://theeyelevelstudio.com";

  if (isRecruitmentEnabledServer()) {
    const res = await fetchPublicJobBySlugServer(slug);
    if (!("job" in res)) {
      return buildMetadata({
        title: res.notFound
          ? "Job Not Found | EyeLevel Growth Studio"
          : "Careers | EyeLevel Growth Studio",
        description: res.notFound
          ? "The requested career listing could not be found."
          : "Explore open career roles at EyeLevel Growth Studio.",
        keywords: ["career listing", "marketing jobs"],
        canonical: `${baseUrl}/careers`,
        url: `${baseUrl}/careers/${slug}`,
        noindex: res.notFound,
      });
    }

    const job = res.job;
    const jobUrl = `${baseUrl}/careers/${slug}`;
    return buildMetadata({
      title: `${job.title} | Careers at EyeLevel Growth Studio`,
      description: job.shortDescription || `Apply for ${job.title} at EyeLevel Growth Studio.`,
      keywords: [
        job.title,
        ...(job.department ? [`${job.department} jobs`] : []),
        ...(job.location ? [`${job.location} jobs`] : []),
        "marketing careers",
      ],
      canonical: jobUrl,
      url: jobUrl,
    });
  }

  const job = jobListings[slug];
  if (!job) {
    return buildMetadata({
      title: "Job Not Found | EyeLevel Growth Studio",
      description: "The requested career listing could not be found.",
      keywords: ["job not found", "career listing", "marketing jobs"],
      canonical: `${baseUrl}/careers`,
      url: `${baseUrl}/careers/${slug}`,
      noindex: true,
    });
  }

  const jobUrl = `${baseUrl}/careers/${slug}`;
  return buildMetadata({
    title: `${job.title} | Careers at EyeLevel Growth Studio`,
    description: job.shortDescription,
    keywords: [
      job.title,
      `${job.department} jobs`,
      `${job.location} jobs`,
      "marketing careers",
      "creative agency jobs",
    ],
    canonical: jobUrl,
    url: jobUrl,
  });
}

export default async function JobDetailsPage({ params }: PageProps) {
  const { slug } = await params;
  const baseUrl = "https://theeyelevelstudio.com";
  const jobUrl = `${baseUrl}/careers/${slug}`;

  if (isRecruitmentEnabledServer()) {
    const res = await fetchPublicJobBySlugServer(slug);
    if (!("job" in res)) {
      if (res.notFound) {
        notFound();
      }
      // Temporary API outage: do not turn into a permanent 404.
      return (
        <div className="min-h-screen bg-secondary text-foreground flex flex-col items-center justify-center px-4 text-center gap-4">
          <h1 className="font-dela text-3xl text-primary uppercase">
            Temporarily Unavailable
          </h1>
          <p className="font-bricolage text-[rgba(248,255,232,0.75)] max-w-md">
            We could not load this job listing right now. Please try again in a moment.
          </p>
          <Link href="/careers" className="text-primary underline font-bricolage">
            Back to Careers
          </Link>
        </div>
      );
    }

    const apiJob = res.job;
    const view = mapApiJobToView(apiJob);
    const schemas: Record<string, unknown>[] = [
      webPageSchema({
        url: jobUrl,
        name: `${apiJob.title} | Careers at EyeLevel Growth Studio`,
        description: apiJob.shortDescription || apiJob.title,
      }),
      breadcrumbSchema([
        { name: "Home", url: `${baseUrl}/` },
        { name: "Careers", url: `${baseUrl}/careers` },
        { name: apiJob.title, url: jobUrl },
      ]),
    ];

    if (apiJob.acceptingApplications && apiJob.status === "PUBLISHED") {
      schemas.push(
        jobPostingSchema({
          title: apiJob.title,
          description: apiJob.shortDescription || apiJob.aboutCompany || apiJob.title,
          url: jobUrl,
          datePosted: apiJob.publishedAt,
          validThrough: apiJob.applicationDeadline,
          employmentType: apiJob.employmentType,
          location: apiJob.location,
          workMode: apiJob.workMode,
        }),
      );
    }

    return (
      <>
        <SiteEntitySchema />
        <JsonLd schema={schemas} />
        <JobDetailsClient job={view} />
      </>
    );
  }

  const staticJob = jobListings[slug];
  if (!staticJob) {
    notFound();
  }

  return (
    <>
      <SiteEntitySchema />
      <JsonLd
        schema={[
          webPageSchema({
            url: jobUrl,
            name: `${staticJob.title} | Careers at EyeLevel Growth Studio`,
            description: staticJob.shortDescription,
          }),
          breadcrumbSchema([
            { name: "Home", url: `${baseUrl}/` },
            { name: "Careers", url: `${baseUrl}/careers` },
            { name: staticJob.title, url: jobUrl },
          ]),
        ]}
      />
      <JobDetailsClient job={{ ...staticJob, slug }} />
    </>
  );
}
