import type { Metadata } from "next";
import CareersClient from "@/components/pages/CareersClient";
import { JsonLd } from "@/components/utils/JsonLd";
import { buildMetadata } from "@/lib/seo";
import faqs from "@/data/faqs";
import { faqPageSchema, organizationSchema, websiteSchema } from "@/hooks/schemas";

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
      <JsonLd
        schema={[
          organizationSchema,
          websiteSchema,
          faqPageSchema(faqs["Careers"], {
            url: "https://theeyelevelstudio.com/careers",
          }),
        ]}
      />
      <CareersClient />
    </>
  );
}
