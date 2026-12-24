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
import { ServiceFaqSection } from "@/components/services/ServiceFaqSection";
import ServicesHero from "@/components/sections/services/ServicesHero";
import StarService from "@/components/sections/services/StarService";
import ServicesList from "@/components/sections/services/ServicesList";
import HowItConnects from "@/components/sections/services/HowItConnects";
import ServicesCTA from "@/components/sections/services/ServicesCTA";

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
  image: "https://theeyelevelstudio.com/og/services-1200x630.png",
  canonical: "https://theeyelevelstudio.com/services",
  url: "https://theeyelevelstudio.com/services",
});

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-forest-deep">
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
      <Header />
      <ServicesHero />
      <StarService />
      <ServicesList />
      <HowItConnects />
      <ServicesCTA />
      <ServiceFaqSection faqs={faqs["Services"]} />
      <EnhancedFooter mascotBgClass="bg-background" showCTA={false} />
    </div>
  );
}
