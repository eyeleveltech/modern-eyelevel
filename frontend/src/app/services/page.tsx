import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import EnhancedFooter from "@/components/layout/EnhancedFooter";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { buildMetadata } from "@/lib/seo";
import {
  faqPageSchema,
  servicesListSchema,
  breadcrumbSchema,
  webPageSchema,
} from "@/hooks/schemas";
import faqs from "@/data/faqs";
import AgentCrew from "@/components/sections/services/AgentCrew";
import { PickList } from "@/components/sections/services/PickList";
import ServiceFinder from "@/components/sections/services/ServiceFinder";
import ServicesClosing from "@/components/sections/services/ServicesClosing";
import ServicesHero from "@/components/sections/services/ServicesHero";
import ServiceShowcase from "@/components/sections/services/ServiceShowcase";
import "@/styles/services.css";

export const metadata: Metadata = buildMetadata({
  title: "Marketing, AI Video & Tech Services | EyeLevel Studio",
  description:
    "All 12 EyeLevel services in one place: AI agents, ads, ChatGPT ads, social media, SEO and AI search, events, AI video, websites, apps, games and CRM.",
  keywords: [
    "digital marketing services Chennai",
    "marketing agency services Chennai",
    "performance marketing agency",
    "SEO AEO GEO agency",
    "AI video production Chennai",
    "social media marketing agency Chennai",
  ],
  canonical: "https://theeyelevelstudio.com/services",
  url: "https://theeyelevelstudio.com/services",
});

// Follows the approved Services page design (EyeLevel_Services_Redesign.html).
export default function ServicesPage() {
  return (
    <>
      <SiteEntitySchema />
      <JsonLd
        schema={[
          webPageSchema({
            url: "https://theeyelevelstudio.com/services",
            name: "Marketing, AI Video & Tech Services | EyeLevel Studio",
            description:
              "All 12 EyeLevel services in one place: AI agents, ads, ChatGPT ads, social media, SEO and AI search, events, AI video, websites, apps, games and CRM.",
            type: "CollectionPage",
          }),
          servicesListSchema,
          breadcrumbSchema([
            { name: "Home", url: "https://theeyelevelstudio.com/" },
            { name: "Services", url: "https://theeyelevelstudio.com/services" },
          ]),
          faqPageSchema(faqs["Services"], {
            url: "https://theeyelevelstudio.com/services",
          }),
        ]}
      />
      <Header wide />
      <div className="el-svc">
        <PickList>
          <ServicesHero />
          <main id="main">
            <ServiceFinder />
            <AgentCrew />
            <ServiceShowcase />
            <ServicesClosing faqs={faqs["Services"]} />
          </main>
        </PickList>
      </div>
      <EnhancedFooter showCTA={false} showMascots={false} />
    </>
  );
}
