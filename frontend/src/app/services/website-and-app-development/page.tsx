import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import EnhancedFooter from "@/components/layout/EnhancedFooter";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { buildMetadata } from "@/lib/seo";
import {
  websiteAndAppDevelopmentSchema,
  breadcrumbSchema,
  webPageSchema,
} from "@/hooks/schemas";
import { HeroSection } from "@/components/sections/services/WEBSITE AND APP DEVELOPMENT/HeroSection";
import { IncludesSection } from "@/components/sections/services/WEBSITE AND APP DEVELOPMENT/IncludesSection";
import { WhoIsItForSection } from "@/components/sections/services/WEBSITE AND APP DEVELOPMENT/WhoIsItForSection";
import { QuoteSection } from "@/components/sections/services/WEBSITE AND APP DEVELOPMENT/QuoteSection";
import { IndustriesSection } from "@/components/sections/services/WEBSITE AND APP DEVELOPMENT/IndustriesSection";
import { CTASection } from "@/components/sections/services/WEBSITE AND APP DEVELOPMENT/CTASection";

export const metadata: Metadata = buildMetadata({
  title:
    "Website & App Development | High-Performance Sites | Eyelevel Growth Studio",
  description:
    "We craft high-performance websites and mobile apps tailored to your business goals. Clean, fast, and built for growth.",
  keywords: [
    "website design agency Chennai",
    "web development agency Chennai",
    "website design company Chennai",
    "Webflow agency Chennai",
    "WordPress agency Chennai",
  ],
  image: "https://theeyelevelstudio.com/og/services-1200x630.png",
  canonical: "https://theeyelevelstudio.com/services/website-and-app-development",
  url: "https://theeyelevelstudio.com/services/website-and-app-development",
});

export default function WebsiteAndAppDevelopmentPage() {
  return (
    <div className="min-h-[65vh] lg:min-h-[95vh] bg-background overflow-clip">
      <SiteEntitySchema />
      <JsonLd
        schema={[
          webPageSchema({
            url: "https://theeyelevelstudio.com/services/website-and-app-development",
            name: "Website & App Development | High-Performance Sites | Eyelevel Growth Studio",
            description:
              "We craft high-performance websites and mobile apps tailored to your business goals. Clean, fast, and built for growth.",
          }),
          websiteAndAppDevelopmentSchema,
          breadcrumbSchema([
            { name: "Home", url: "https://theeyelevelstudio.com/" },
            { name: "Services", url: "https://theeyelevelstudio.com/services" },
            {
              name: "Website & App Development",
              url: "https://theeyelevelstudio.com/services/website-and-app-development",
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
