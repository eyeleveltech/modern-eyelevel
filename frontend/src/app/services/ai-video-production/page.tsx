import type { Metadata } from "next";
import { ServiceNarrativeSection } from "@/components/services/ServiceNarrativeSection";
import { ServiceComparisonTable } from "@/components/services/ServiceComparisonTable";
import { ServiceLandingTemplate } from "@/components/services/ServiceLandingTemplate";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { aiVideoProductionContent } from "@/data/services/ai-video-production";
import {
  ORG_ID,
  breadcrumbSchema,
  faqPageSchema,
  webPageSchema,
} from "@/hooks/schemas";
import { buildMetadata } from "@/lib/seo";

const ORIGIN = "https://theeyelevelstudio.com";
const PAGE_URL = `${ORIGIN}${aiVideoProductionContent.seo.canonicalPath}`;

export const metadata: Metadata = buildMetadata({
  title: aiVideoProductionContent.seo.title,
  description: aiVideoProductionContent.seo.description,
  canonical: PAGE_URL,
  url: PAGE_URL,
});

export default function AiVideoProductionPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: aiVideoProductionContent.schema.serviceName,
    description: aiVideoProductionContent.schema.serviceDescription,
    serviceType: aiVideoProductionContent.schema.serviceTypes,
    provider: { "@id": ORG_ID },
    areaServed: aiVideoProductionContent.schema.areaServed,
    url: PAGE_URL,
  };

  return (
    <>
      <SiteEntitySchema />
      <JsonLd
        schema={[
          webPageSchema({
            url: PAGE_URL,
            name: aiVideoProductionContent.seo.title,
            description: aiVideoProductionContent.seo.description,
          }),
          serviceSchema,
          breadcrumbSchema([
            { name: "Home", url: `${ORIGIN}/` },
            { name: "Services", url: `${ORIGIN}/services` },
            { name: aiVideoProductionContent.identity.name, url: PAGE_URL },
          ]),
          faqPageSchema(aiVideoProductionContent.faqs, { url: PAGE_URL }),
        ]}
      />
      <ServiceLandingTemplate
        content={aiVideoProductionContent}
        customSections={{
          "after-proof": (
            <ServiceNarrativeSection
              blocks={[
                {
                  id: "her-will-ai-ad-film",
                  heading: "An AI ad film we made for Her Will",
                  paragraphs: [
                    "Her Will needed a comparison ad for SLIM 90 that would catch people's attention on Instagram. We produced a 30 to 40 second vertical film entirely with AI. Our team created realistic characters, designed each frame, animated the shots, added voiceovers and edited the film for Meta ads.",
                  ],
                },
              ]}
            />
          ),
          "after-process": (
            <ServiceComparisonTable
              id="ai-video-vs-traditional-shoot"
              heading="AI video or a traditional shoot: which one do you need?"
              intro="AI video wins on speed, cost and how many versions you can test. A traditional shoot is still the better choice when you need a real doctor, founder or celebrity on camera."
              caption="Comparison of AI video production and traditional shoot"
              columns={["", "AI video", "Traditional shoot"]}
              rows={[
                ["Locations", "Any, generated", "Booked, paid, permits"],
                ["Versions for A/B tests", "Cheap to add", "Each one costs extra"],
                ["People on screen", "Generated characters", "Real actors or your team"],
                ["Reshoots", "Re-generate the shot", "Book the crew again"],
                [
                  "Best for",
                  "Performance ads, product films, fast launches",
                  "Testimonials, doctors and founders, live events",
                ],
              ]}
              footerNote="We handle both. If we think your brief needs a camera, we'll tell you during the call."
            />
          ),
        }}
      />
    </>
  );
}
