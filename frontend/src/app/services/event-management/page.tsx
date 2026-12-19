import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import EnhancedFooter from "@/components/layout/EnhancedFooter";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { buildMetadata } from "@/lib/seo";
import {
  eventManagementSchema,
  breadcrumbSchema,
  faqPageSchema,
  webPageSchema,
} from "@/hooks/schemas";
import faqs from "@/data/faqs";
import FAQSection from "@/components/sections/shared/FAQSection";
import { HeroSection } from "@/components/sections/services/EVENT MANAGEMENT/HeroSection";
import { IncludesSection } from "@/components/sections/services/EVENT MANAGEMENT/IncludesSection";
import { WhoIsItForSection } from "@/components/sections/services/EVENT MANAGEMENT/WhoIsItForSection";
import { QuoteSection } from "@/components/sections/services/EVENT MANAGEMENT/QuoteSection";
import { IndustriesSection } from "@/components/sections/services/EVENT MANAGEMENT/IndustriesSection";
import { CTASection } from "@/components/sections/services/EVENT MANAGEMENT/CTASection";

export const metadata: Metadata = buildMetadata({
  title: "Event Management Company in Chennai | EyeLevel Studio",
  description:
    "Sports leagues, corporate events, launches and summits, planned and run by one team in Chennai. Sponsors, branding and content too. Ask for a quote.",
  image: "https://theeyelevelstudio.com/og/services-1200x630.png",
  canonical: "https://theeyelevelstudio.com/services/event-management",
  url: "https://theeyelevelstudio.com/services/event-management",
});

export default function EventManagementPage() {
  return (
    <div className="min-h-[65vh] lg:min-h-[95vh] bg-background overflow-clip">
      <SiteEntitySchema />
      <JsonLd
        schema={[
          webPageSchema({
            url: "https://theeyelevelstudio.com/services/event-management",
            name: "Event Management Company in Chennai | EyeLevel Studio",
            description:
              "Sports leagues, corporate events, launches and summits, planned and run by one team in Chennai. Sponsors, branding and content too. Ask for a quote.",
          }),
          eventManagementSchema,
          breadcrumbSchema([
            { name: "Home", url: "https://theeyelevelstudio.com/" },
            { name: "Services", url: "https://theeyelevelstudio.com/services" },
            {
              name: "Event Management",
              url: "https://theeyelevelstudio.com/services/event-management",
            },
          ]),
          faqPageSchema(faqs["Event Management"], {
            url: "https://theeyelevelstudio.com/services/event-management",
          }),
        ]}
      />
      <Header />
      <HeroSection />
      <IncludesSection />
      <WhoIsItForSection />
      <QuoteSection />
      <IndustriesSection />
      <FAQSection faqs={faqs["Event Management"]} bgClass="bg-background" />
      <CTASection />
      <EnhancedFooter mascotBgClass="bg-background" showCTA={false} />
    </div>
  );
}
