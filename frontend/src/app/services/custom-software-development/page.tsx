import type { Metadata } from "next";
import { ServiceNarrativeSection } from "@/components/services/ServiceNarrativeSection";
import { ServiceComparisonTable } from "@/components/services/ServiceComparisonTable";
import { ServiceLandingTemplate } from "@/components/services/ServiceLandingTemplate";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { customSoftwareDevelopmentContent } from "@/data/services/custom-software-development";
import {
  ORG_ID,
  breadcrumbSchema,
  faqPageSchema,
  webPageSchema,
} from "@/hooks/schemas";
import { buildMetadata } from "@/lib/seo";

const ORIGIN = "https://theeyelevelstudio.com";
const PAGE_URL = `${ORIGIN}${customSoftwareDevelopmentContent.seo.canonicalPath}`;

export const metadata: Metadata = buildMetadata({
  title: customSoftwareDevelopmentContent.seo.title,
  description: customSoftwareDevelopmentContent.seo.description,
  canonical: PAGE_URL,
  url: PAGE_URL,
});

export default function CustomSoftwareDevelopmentPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: customSoftwareDevelopmentContent.schema.serviceName,
    description: customSoftwareDevelopmentContent.schema.serviceDescription,
    serviceType: customSoftwareDevelopmentContent.schema.serviceTypes,
    provider: { "@id": ORG_ID },
    areaServed: customSoftwareDevelopmentContent.schema.areaServed,
    url: PAGE_URL,
  };

  return (
    <>
      <SiteEntitySchema />
      <JsonLd
        schema={[
          webPageSchema({
            url: PAGE_URL,
            name: customSoftwareDevelopmentContent.seo.title,
            description: customSoftwareDevelopmentContent.seo.description,
          }),
          serviceSchema,
          breadcrumbSchema([
            { name: "Home", url: `${ORIGIN}/` },
            { name: "Services", url: `${ORIGIN}/services` },
            { name: customSoftwareDevelopmentContent.identity.name, url: PAGE_URL },
          ]),
          faqPageSchema(customSoftwareDevelopmentContent.faqs, { url: PAGE_URL }),
        ]}
      />
      <ServiceLandingTemplate
        content={customSoftwareDevelopmentContent}
        customSections={{
          "after-proof": (
            <ServiceNarrativeSection
              blocks={[
                {
                  id: "vilaasa-proof",
                  heading: "Proof: Vilaasa Estates",
                  paragraphs: [
                    "We built vilaasaestates.com with a custom admin dashboard, a channel partner portal and an investor area, so the Vilaasa team manages listings and enquiries without a developer. [See the case study](/case-studies/vilaasa-estates).",
                  ],
                },
              ]}
            />
          ),
          "after-deliverables": (
            <ServiceComparisonTable
              id="custom-crm-vs-zoho-hubspot"
              variant="versus"
              heading="Should you build a custom CRM or use Zoho or HubSpot?"
              caption="Comparison of using Zoho/HubSpot versus building a custom CRM"
              columns={["Use Zoho, HubSpot or similar when", "Build custom when"]}
              rows={[
                [
                  "They fit most of your process",
                  "Your sales process is unusual (site visits, dealer networks, long B2B approvals)",
                ],
                [
                  "Your team is small and per-user fees are low",
                  "Per-user licence fees keep going up",
                ],
                [
                  "You need something running quickly",
                  "You need close links to your own systems, Tally or an older tool",
                ],
              ]}
              footerNote="We can help either way. If Zoho or HubSpot is the better fit, we'll set it up, customise it and automate it for you."
            />
          ),
        }}
      />
    </>
  );
}
