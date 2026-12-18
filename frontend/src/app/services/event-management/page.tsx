import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import EnhancedFooter from "@/components/layout/EnhancedFooter";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { buildMetadata } from "@/lib/seo";
import {
  eventManagementSchema,
  breadcrumbSchema,
  webPageSchema,
} from "@/hooks/schemas";
import { HeroSection } from "@/components/sections/services/EVENT MANAGEMENT/HeroSection";
import { IncludesSection } from "@/components/sections/services/EVENT MANAGEMENT/IncludesSection";
import { WhoIsItForSection } from "@/components/sections/services/EVENT MANAGEMENT/WhoIsItForSection";
import { QuoteSection } from "@/components/sections/services/EVENT MANAGEMENT/QuoteSection";
import { IndustriesSection } from "@/components/sections/services/EVENT MANAGEMENT/IndustriesSection";
import { CTASection } from "@/components/sections/services/EVENT MANAGEMENT/CTASection";

export const metadata: Metadata = buildMetadata({
  title: "Event Management Agency | Events That Leave an Impression | Eyelevel",
  description:
    "End-to-end event planning, organizing, execution, and sponsorship management that reflects your brand at its best.",
  keywords: [
    "brand identity agency Chennai",
    "branding agency Chennai",
    "brand strategy agency India",
    "logo design agency Chennai",
    "rebranding agency Chennai",
  ],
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
            name: "Event Management Agency | Events That Leave an Impression | Eyelevel",
            description:
              "End-to-end event planning, organizing, execution, and sponsorship management that reflects your brand at its best.",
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
        ]}
      />
      <Header />
      <HeroSection />
      <IncludesSection />
      <WhoIsItForSection />
      <QuoteSection />
      <IndustriesSection />
      <CTASection />
      <EnhancedFooter mascotBgClass="bg-background" showCTA={false} />
    </div>
  );
}
