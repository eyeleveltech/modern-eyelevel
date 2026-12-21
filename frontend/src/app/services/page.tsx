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
import FAQSection from "@/components/sections/shared/FAQSection";
import ServicesHero from "@/components/sections/services/ServicesHero";
import ServicesList from "@/components/sections/services/ServicesList";
import HowItConnects from "@/components/sections/services/HowItConnects";
import ServicesCTA from "@/components/sections/services/ServicesCTA";

export const metadata: Metadata = buildMetadata({
  title: "Marketing, AI Video & Tech Services | EyeLevel Studio",
  description:
    "All 11 EyeLevel services in one place: ads, ChatGPT ads, social media, SEO and AI search, events, AI video, websites, apps, games, AI agents and CRM.",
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
              "All 11 EyeLevel services in one place: ads, ChatGPT ads, social media, SEO and AI search, events, AI video, websites, apps, games, AI agents and CRM.",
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
      <ServicesList />
      <HowItConnects />
      <ServicesCTA />
      <FAQSection faqs={faqs["Services"]} bgClass="bg-forest-deep" />
      <EnhancedFooter mascotBgClass="bg-forest-deep" showCTA={false} />
    </div>
  );
}
