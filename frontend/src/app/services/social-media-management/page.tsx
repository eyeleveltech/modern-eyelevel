import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import EnhancedFooter from "@/components/layout/EnhancedFooter";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { buildMetadata } from "@/lib/seo";
import {
  socialMediaManagementSchema,
  breadcrumbSchema,
  webPageSchema,
} from "@/hooks/schemas";
import { HeroSection } from "@/components/sections/services/SOCIAL MEDIA MANAGEMENT/HeroSection";
import { IncludesSection } from "@/components/sections/services/SOCIAL MEDIA MANAGEMENT/IncludesSection";
import { WhoIsItForSection } from "@/components/sections/services/SOCIAL MEDIA MANAGEMENT/WhoIsItForSection";
import { QuoteSection } from "@/components/sections/services/SOCIAL MEDIA MANAGEMENT/QuoteSection";
import { IndustriesSection } from "@/components/sections/services/SOCIAL MEDIA MANAGEMENT/IndustriesSection";
import { CTASection } from "@/components/sections/services/SOCIAL MEDIA MANAGEMENT/CTASection";

export const metadata: Metadata = buildMetadata({
  title: "Social Media Marketing Agency Chennai | Eyelevel Growth Studio",
  description:
    "Content that builds the audience your sales team actually needs. Strategy, calendars, creative, and posting — fully managed. Communities that convert.",
  keywords: [
    "social media marketing agency Chennai",
    "social media management Chennai",
    "Instagram marketing Chennai",
    "Facebook marketing agency",
    "social media agency India",
  ],
  image: "https://theeyelevelstudio.com/og/services-1200x630.png",
  canonical: "https://theeyelevelstudio.com/services/social-media-management",
  url: "https://theeyelevelstudio.com/services/social-media-management",
});

export default function SocialMediaManagementPage() {
  return (
    <div className="min-h-[65vh] lg:min-h-[95vh] bg-background overflow-clip">
      <SiteEntitySchema />
      <JsonLd
        schema={[
          webPageSchema({
            url: "https://theeyelevelstudio.com/services/social-media-management",
            name: "Social Media Marketing Agency Chennai | Eyelevel Growth Studio",
            description:
              "Content that builds the audience your sales team actually needs. Strategy, calendars, creative, and posting — fully managed. Communities that convert.",
          }),
          socialMediaManagementSchema,
          breadcrumbSchema([
            { name: "Home", url: "https://theeyelevelstudio.com/" },
            { name: "Services", url: "https://theeyelevelstudio.com/services" },
            {
              name: "Social Media Management",
              url: "https://theeyelevelstudio.com/services/social-media-management",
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
