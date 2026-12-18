import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JobDetailsClient from "@/components/pages/JobDetailsClient";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { buildMetadata } from "@/lib/seo";
import { jobListings } from "@/data/careers";
import { breadcrumbSchema, webPageSchema } from "@/hooks/schemas";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return Object.keys(jobListings).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const baseUrl = "https://theeyelevelstudio.com";
  const job = jobListings[slug];

  if (!job) {
    return buildMetadata({
      title: "Job Not Found | Eyelevel Growth Studio",
      description: "The requested career listing could not be found.",
      keywords: ["job not found", "career listing", "marketing jobs"],
      canonical: `${baseUrl}/careers`,
      url: `${baseUrl}/careers/${slug}`,
      noindex: true,
    });
  }

  const jobUrl = `${baseUrl}/careers/${slug}`;
  return buildMetadata({
    title: `${job.title} | Careers at Eyelevel Growth Studio`,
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
  const job = jobListings[slug];

  if (!job) {
    notFound();
  }

  const jobUrl = `https://theeyelevelstudio.com/careers/${slug}`;

  return (
    <>
      <SiteEntitySchema />
      <JsonLd
        schema={[
          webPageSchema({
            url: jobUrl,
            name: `${job.title} | Careers at Eyelevel Growth Studio`,
            description: job.shortDescription,
          }),
          breadcrumbSchema([
            { name: "Home", url: "https://theeyelevelstudio.com/" },
            { name: "Careers", url: "https://theeyelevelstudio.com/careers" },
            { name: job.title, url: jobUrl },
          ]),
        ]}
      />
      <JobDetailsClient job={job} />
    </>
  );
}
