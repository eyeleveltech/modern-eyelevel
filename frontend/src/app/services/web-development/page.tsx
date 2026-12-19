import type { Metadata } from "next";
import { ServiceComparisonTable } from "@/components/services/ServiceComparisonTable";
import { ServiceLandingTemplate } from "@/components/services/ServiceLandingTemplate";
import { ServiceLeadForm } from "@/components/services/ServiceLeadForm";
import { ServiceRelatedLinks } from "@/components/services/ServiceRelatedLinks";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { webDevelopmentContent } from "@/data/services/web-development";
import {
  ORG_ID,
  breadcrumbSchema,
  faqPageSchema,
  webPageSchema,
} from "@/hooks/schemas";
import { buildMetadata } from "@/lib/seo";

const ORIGIN = "https://theeyelevelstudio.com";
const PAGE_URL = `${ORIGIN}${webDevelopmentContent.seo.canonicalPath}`;

export const metadata: Metadata = buildMetadata({
  title: webDevelopmentContent.seo.title,
  description: webDevelopmentContent.seo.description,
  canonical: PAGE_URL,
  url: PAGE_URL,
});

export default function WebDevelopmentPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: webDevelopmentContent.schema.serviceName,
    description: webDevelopmentContent.schema.serviceDescription,
    serviceType: webDevelopmentContent.schema.serviceTypes,
    provider: { "@id": ORG_ID },
    areaServed: webDevelopmentContent.schema.areaServed,
    url: PAGE_URL,
  };

  return (
    <>
      <SiteEntitySchema />
      <JsonLd
        schema={[
          webPageSchema({
            url: PAGE_URL,
            name: webDevelopmentContent.seo.title,
            description: webDevelopmentContent.seo.description,
          }),
          serviceSchema,
          breadcrumbSchema([
            { name: "Home", url: `${ORIGIN}/` },
            { name: "Services", url: `${ORIGIN}/services` },
            { name: webDevelopmentContent.identity.name, url: PAGE_URL },
          ]),
          faqPageSchema(webDevelopmentContent.faqs, { url: PAGE_URL }),
        ]}
      />
      <ServiceLandingTemplate
        content={webDevelopmentContent}
        heroFormSlot={
          <ServiceLeadForm
            idPrefix="hero"
            serviceSlug={webDevelopmentContent.identity.slug}
            config={webDevelopmentContent.form}
            showNeedQuestion
          />
        }
        customSections={{
          "after-deliverables": (
            <ServiceComparisonTable
              id="shopify-wordpress-nextjs"
              heading="Shopify, WordPress or Next.js: which should you pick?"
              caption="Comparison of Shopify, WordPress, Next.js, and headless builds"
              columns={["If you need", "We'd usually pick"]}
              rows={[
                ["An online store you can manage yourself", "Shopify"],
                ["A content-heavy site your team updates every week", "WordPress"],
                ["Top speed, custom features, or an app-like feel", "Next.js (React)"],
                [
                  "A store with unusual logic or a very custom front end",
                  "Shopify as the backend, Next.js in front (headless)",
                ],
              ]}
              footerNote="We'll help you pick on the first call. If the cheaper option does the job, we'll say so."
            />
          ),
          "after-quote-factors": (
            <ServiceRelatedLinks
              links={[
                { label: "App development", href: "/services/app-development" },
                { label: "Performance marketing", href: "/services/performance-marketing" },
                { label: "SEO, AEO and GEO", href: "/services/seo-aeo-geo" },
                {
                  label: "Custom software and CRM",
                  href: "/services/custom-software-development",
                },
              ]}
            />
          ),
        }}
      />
    </>
  );
}
