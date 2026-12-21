import type { Metadata } from "next";
import { ServiceComparisonTable } from "@/components/services/ServiceComparisonTable";
import { ServiceLandingTemplate } from "@/components/services/ServiceLandingTemplate";
import { ServiceLeadForm } from "@/components/services/ServiceLeadForm";
import { ServiceRelatedLinks } from "@/components/services/ServiceRelatedLinks";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { gameDevelopmentContent } from "@/data/services/game-development";
import {
  ORG_ID,
  breadcrumbSchema,
  faqPageSchema,
  webPageSchema,
} from "@/hooks/schemas";
import { buildMetadata } from "@/lib/seo";

const ORIGIN = "https://theeyelevelstudio.com";
const PAGE_URL = `${ORIGIN}${gameDevelopmentContent.seo.canonicalPath}`;

export const metadata: Metadata = buildMetadata({
  title: gameDevelopmentContent.seo.title,
  description: gameDevelopmentContent.seo.description,
  canonical: PAGE_URL,
  url: PAGE_URL,
});

export default function GameDevelopmentPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: gameDevelopmentContent.schema.serviceName,
    description: gameDevelopmentContent.schema.serviceDescription,
    serviceType: gameDevelopmentContent.schema.serviceTypes,
    provider: { "@id": ORG_ID },
    areaServed: gameDevelopmentContent.schema.areaServed,
    url: PAGE_URL,
  };

  return (
    <>
      <SiteEntitySchema />
      <JsonLd
        schema={[
          webPageSchema({
            url: PAGE_URL,
            name: gameDevelopmentContent.seo.title,
            description: gameDevelopmentContent.seo.description,
          }),
          serviceSchema,
          breadcrumbSchema([
            { name: "Home", url: `${ORIGIN}/` },
            { name: "Services", url: `${ORIGIN}/services` },
            { name: gameDevelopmentContent.identity.name, url: PAGE_URL },
          ]),
          faqPageSchema(gameDevelopmentContent.faqs, { url: PAGE_URL }),
        ]}
      />
      <ServiceLandingTemplate
        content={gameDevelopmentContent}
        heroFormSlot={
          <ServiceLeadForm
            idPrefix="hero"
            serviceSlug={gameDevelopmentContent.identity.slug}
            config={gameDevelopmentContent.form}
            showNeedQuestion
          />
        }
        customSections={{
          "after-deliverables": (
            <ServiceComparisonTable
              id="game-engine-comparison"
              emphasis="first"
              heading="Which game engine should you use?"
              caption="Comparison of game engines and animation tools"
              columns={["Engine", "Best for"]}
              rows={[
                ["Unity", "Mobile games, 2D and 3D, one build for Android and iOS"],
                ["Phaser or PixiJS (HTML5)", "Browser games, playable ads, campaign games"],
                ["Unreal Engine", "High-end 3D"],
                ["Blender and Spine", "3D models and 2D animation"],
              ]}
            />
          ),
          "after-quote-factors": (
            <ServiceRelatedLinks
              links={[
                { label: "App development", href: "/services/app-development" },
                { label: "Web development", href: "/services/web-development" },
                { label: "AI video production", href: "/services/ai-video-production" },
                { label: "Performance marketing", href: "/services/performance-marketing" },
              ]}
            />
          ),
        }}
      />
    </>
  );
}
