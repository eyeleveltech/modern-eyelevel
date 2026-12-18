import type { Metadata } from "next";
import CareersClient from "@/components/pages/CareersClient";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { buildMetadata } from "@/lib/seo";
import faqs from "@/data/faqs";
import {
  breadcrumbSchema,
  faqPageSchema,
  webPageSchema,
} from "@/hooks/schemas";

export const metadata: Metadata = buildMetadata({
  title: "Digital Marketing Jobs in Chennai | Eyelevel Careers",
  description:
    "Eyelevel is hiring digital marketing specialists, videographers & designers in Chennai. Work with Sports, Healthcare & Education sectors. Apply now.",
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

export default function CareersPage() {
  return (
    <>
      <SiteEntitySchema />
      <JsonLd
        schema={[
          webPageSchema({
            url: "https://theeyelevelstudio.com/careers",
            name: "Digital Marketing Jobs in Chennai | Eyelevel Careers",
            description:
              "Eyelevel is hiring digital marketing specialists, videographers & designers in Chennai. Work with Sports, Healthcare & Education sectors. Apply now.",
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
      <CareersClient />
    </>
  );
}
