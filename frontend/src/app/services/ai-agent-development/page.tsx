import type { Metadata } from "next";
import { ServiceComparisonTable } from "@/components/services/ServiceComparisonTable";
import { ServiceLandingTemplate } from "@/components/services/ServiceLandingTemplate";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { aiAgentDevelopmentContent } from "@/data/services/ai-agent-development";
import {
  ORG_ID,
  breadcrumbSchema,
  faqPageSchema,
  webPageSchema,
} from "@/hooks/schemas";
import { buildMetadata } from "@/lib/seo";

const ORIGIN = "https://theeyelevelstudio.com";
const PAGE_URL = `${ORIGIN}${aiAgentDevelopmentContent.seo.canonicalPath}`;

export const metadata: Metadata = buildMetadata({
  title: aiAgentDevelopmentContent.seo.title,
  description: aiAgentDevelopmentContent.seo.description,
  canonical: PAGE_URL,
  url: PAGE_URL,
});

export default function AiAgentDevelopmentPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: aiAgentDevelopmentContent.schema.serviceName,
    description: aiAgentDevelopmentContent.schema.serviceDescription,
    serviceType: aiAgentDevelopmentContent.schema.serviceTypes,
    provider: { "@id": ORG_ID },
    areaServed: aiAgentDevelopmentContent.schema.areaServed,
    url: PAGE_URL,
  };

  return (
    <>
      <SiteEntitySchema />
      <JsonLd
        schema={[
          webPageSchema({
            url: PAGE_URL,
            name: aiAgentDevelopmentContent.seo.title,
            description: aiAgentDevelopmentContent.seo.description,
          }),
          serviceSchema,
          breadcrumbSchema([
            { name: "Home", url: `${ORIGIN}/` },
            { name: "Services", url: `${ORIGIN}/services` },
            { name: aiAgentDevelopmentContent.identity.name, url: PAGE_URL },
          ]),
          faqPageSchema(aiAgentDevelopmentContent.faqs, { url: PAGE_URL }),
        ]}
      />
      <ServiceLandingTemplate
        content={aiAgentDevelopmentContent}
        customSections={{
          "after-deliverables": (
            <ServiceComparisonTable
              id="tasks-to-automate-first"
              emphasis="first"
              heading="Which tasks should you automate first?"
              intro="We don't start with your industry. We start with where your team's hours go."
              caption="Tasks to automate first by team"
              columns={["Team", "What the agent takes over"]}
              rows={[
                ["Sales", "First reply, qualifying, follow-ups, booking, CRM entry"],
                ["Support", "Order status, returns, FAQs, complaint logging"],
                [
                  "Marketing",
                  "Routing Meta, Google and LinkedIn ad leads, nurture messages",
                ],
                ["Operations", "Vendor follow-ups, stock alerts, dispatch updates"],
                [
                  "HR and admin",
                  "Candidate screening, interview scheduling, policy questions",
                ],
              ]}
            />
          ),
        }}
      />
    </>
  );
}
