import type { Metadata } from "next";
import IndustriesClient from "@/components/pages/IndustriesClient";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { buildMetadata } from "@/lib/seo";
import {
  faqPageSchema,
  industriesSchema,
  breadcrumbSchema,
} from "@/hooks/schemas";
import faqs from "@/data/faqs";

export const metadata: Metadata = buildMetadata({
  title:
    "Industries Eyelevel Growth Studio | SaaS, D2C, Sports, Healthcare, Offshore",
  description:
    "Eyelevel serves SaaS companies, D2C brands, sports leagues, healthcare brands, and offshore clients. Specialised marketing for each vertical.",
  keywords: [
    "marketing agency for SaaS India",
    "D2C marketing agency India",
    "healthcare digital marketing India",
    "offshore marketing agency India",
    "pickleball marketing agency India",
  ],
  canonical: "https://theeyelevelstudio.com/industries",
  url: "https://theeyelevelstudio.com/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <SiteEntitySchema />
      <JsonLd
        schema={[
          industriesSchema,
          breadcrumbSchema([
            { name: "Home", url: "https://theeyelevelstudio.com/" },
            {
              name: "Industries",
              url: "https://theeyelevelstudio.com/industries",
            },
          ]),
          faqPageSchema(faqs["Industries"], {
            url: "https://theeyelevelstudio.com/industries",
          }),
        ]}
      />
      <IndustriesClient />
    </>
  );
}
