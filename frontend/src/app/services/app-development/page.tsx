import type { Metadata } from "next";
import { ServiceComparisonTable } from "@/components/services/ServiceComparisonTable";
import { ServiceLandingTemplate } from "@/components/services/ServiceLandingTemplate";
import { ServiceLeadForm } from "@/components/services/ServiceLeadForm";
import { ServiceRelatedLinks } from "@/components/services/ServiceRelatedLinks";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { appDevelopmentContent } from "@/data/services/app-development";
import {
  ORG_ID,
  breadcrumbSchema,
  faqPageSchema,
  webPageSchema,
} from "@/hooks/schemas";
import { buildMetadata } from "@/lib/seo";

const ORIGIN = "https://theeyelevelstudio.com";
const PAGE_URL = `${ORIGIN}${appDevelopmentContent.seo.canonicalPath}`;

export const metadata: Metadata = buildMetadata({
  title: appDevelopmentContent.seo.title,
  description: appDevelopmentContent.seo.description,
  canonical: PAGE_URL,
  url: PAGE_URL,
});

export default function AppDevelopmentPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: appDevelopmentContent.schema.serviceName,
    description: appDevelopmentContent.schema.serviceDescription,
    serviceType: appDevelopmentContent.schema.serviceTypes,
    provider: { "@id": ORG_ID },
    areaServed: appDevelopmentContent.schema.areaServed,
    url: PAGE_URL,
  };

  return (
    <>
      <SiteEntitySchema />
      <JsonLd
        schema={[
          webPageSchema({
            url: PAGE_URL,
            name: appDevelopmentContent.seo.title,
            description: appDevelopmentContent.seo.description,
          }),
          serviceSchema,
          breadcrumbSchema([
            { name: "Home", url: `${ORIGIN}/` },
            { name: "Services", url: `${ORIGIN}/services` },
            { name: appDevelopmentContent.identity.name, url: PAGE_URL },
          ]),
          faqPageSchema(appDevelopmentContent.faqs, { url: PAGE_URL }),
        ]}
      />
      <ServiceLandingTemplate
        content={appDevelopmentContent}
        heroFormSlot={
          <ServiceLeadForm
            idPrefix="hero"
            serviceSlug={appDevelopmentContent.identity.slug}
            config={appDevelopmentContent.form}
            showNeedQuestion
          />
        }
        customSections={{
          "after-deliverables": (
            <ServiceComparisonTable
              id="native-vs-cross-platform"
              heading="Native or cross-platform: which is right for you?"
              caption="Comparison of native and cross-platform mobile app development"
              columns={["If you need", "We'd usually pick"]}
              rows={[
                [
                  "One app on Android and iOS on a sensible budget",
                  "Flutter or React Native",
                ],
                [
                  "Heavy camera, AR, Bluetooth or top-end graphics",
                  "Native: Kotlin for Android, Swift for iOS",
                ],
                ["Code shared with a React or Next.js website", "React Native"],
                ["Backend, logins and data", "Firebase, Supabase or Node.js"],
              ]}
              footerNote="In India, Android ran on 94.75% of mobile devices in November 2026, against 5.2% for iOS ([StatCounter](https://gs.statcounter.com/os-market-share/mobile/india)). That's why many Indian brands launch on Android first. If you sell to premium customers or overseas, plan for iOS from the start."
            />
          ),
          "after-quote-factors": (
            <ServiceRelatedLinks
              links={[
                { label: "Web development", href: "/services/web-development" },
                { label: "Game development", href: "/services/game-development" },
                { label: "Performance marketing", href: "/services/performance-marketing" },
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
