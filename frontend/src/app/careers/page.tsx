import type { Metadata } from "next";
import CareersClient from "@/components/pages/CareersClient";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { buildMetadata } from "@/lib/seo";
import faqs from "@/data/faqs";
import type { OpenPosition } from "@/data/careers";
import {
  fetchPublicJobsServer,
  isRecruitmentEnabledServer,
} from "@/lib/recruitmentApi";
import {
  breadcrumbSchema,
  faqPageSchema,
  webPageSchema,
} from "@/hooks/schemas";

export const revalidate = 60;

export const metadata: Metadata = buildMetadata({
  title: "Careers at EyeLevel Growth Studio | Jobs in Chennai",
  description:
    "Marketing, video and tech jobs and internships at EyeLevel Growth Studio in Chennai. Work on real client brands, not practice projects. See open roles.",
  keywords: [
    "marketing agency jobs Chennai",
    "creative agency hiring Chennai",
    "digital marketing careers India",
    "performance marketing jobs",
    "social media marketing jobs Chennai",
  ],
  canonical: "https://theeyelevelstudio.com/careers",
  url: "https://theeyelevelstudio.com/careers",
});

export default async function CareersPage() {
  let dynamicPositions: OpenPosition[] | undefined;
  let loadError = false;

  if (isRecruitmentEnabledServer()) {
    const result = await fetchPublicJobsServer({ limit: 100 });
    if (result.ok) {
      dynamicPositions = result.data.items.map((job) => ({
        title: job.title,
        department: job.department || "General",
        type: [job.employmentType, job.workMode].filter(Boolean).join(" · "),
        location: job.location || "",
        description: job.shortDescription || "",
        slug: job.slug,
      }));
    } else {
      dynamicPositions = [];
      loadError = true;
    }
  }

  return (
    <>
      <SiteEntitySchema />
      <JsonLd
        schema={[
          webPageSchema({
            url: "https://theeyelevelstudio.com/careers",
            name: "Careers at EyeLevel Growth Studio | Jobs in Chennai",
            description:
              "Marketing, video and tech jobs and internships at EyeLevel Growth Studio in Chennai. Work on real client brands, not practice projects. See open roles.",
            type: "CollectionPage",
          }),
          breadcrumbSchema([
            { name: "Home", url: "https://theeyelevelstudio.com/" },
            { name: "Careers", url: "https://theeyelevelstudio.com/careers" },
          ]),
          faqPageSchema(faqs["Careers"], {
            url: "https://theeyelevelstudio.com/careers",
          }),
        ]}
      />
      <CareersClient positions={dynamicPositions} loadError={loadError} />
    </>
  );
}
