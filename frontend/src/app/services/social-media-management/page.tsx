import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import EnhancedFooter from "@/components/layout/EnhancedFooter";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { buildMetadata } from "@/lib/seo";
import {
  socialMediaManagementSchema,
  breadcrumbSchema,
  faqPageSchema,
  webPageSchema,
} from "@/hooks/schemas";
import faqs from "@/data/faqs";
import FAQSection from "@/components/sections/shared/FAQSection";
import { HeroSection } from "@/components/sections/services/SOCIAL MEDIA MANAGEMENT/HeroSection";
import { IncludesSection } from "@/components/sections/services/SOCIAL MEDIA MANAGEMENT/IncludesSection";
import { WhoIsItForSection } from "@/components/sections/services/SOCIAL MEDIA MANAGEMENT/WhoIsItForSection";
import { QuoteSection } from "@/components/sections/services/SOCIAL MEDIA MANAGEMENT/QuoteSection";
import { IndustriesSection } from "@/components/sections/services/SOCIAL MEDIA MANAGEMENT/IndustriesSection";
import { CTASection } from "@/components/sections/services/SOCIAL MEDIA MANAGEMENT/CTASection";

export const metadata: Metadata = buildMetadata({
  title: "Social Media Management Agency in Chennai | EyeLevel",
  description:
    "Strategy, shoots, reels, posting, replies and reports. EyeLevel runs social media for brands in India, the UAE and the US. You approve, we do the rest.",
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
            name: "Social Media Management Agency in Chennai | EyeLevel",
            description:
              "Strategy, shoots, reels, posting, replies and reports. EyeLevel runs social media for brands in India, the UAE and the US. You approve, we do the rest.",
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
          faqPageSchema(faqs["Social Media Management"], {
            url: "https://theeyelevelstudio.com/services/social-media-management",
          }),
        ]}
      />
      <Header />
      <HeroSection />
      <IncludesSection />
      <WhoIsItForSection />
      <QuoteSection />
      <IndustriesSection />
      <FAQSection faqs={faqs["Social Media Management"]} bgClass="bg-background" />
      <CTASection />
      <EnhancedFooter mascotBgClass="bg-background" showCTA={false} />
    </div>
  );
}
