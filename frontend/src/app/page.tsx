import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Hero from "@/components/sections/home/Hero";
import ClientLogos from "@/components/sections/home/ClientLogos";
import WhyEyeLevelExists from "@/components/sections/home/WhyEyeLevelExists";
import ServicesSection from "@/components/sections/home/ServicesSection";
import HomeIndustriesSection from "@/components/sections/home/HomeIndustriesSection";
import ProcessSection from "@/components/sections/home/ProcessSection";
import Results from "@/components/sections/home/Results";
import FounderSection from "@/components/sections/home/FounderSection";
import FAQSection from "@/components/sections/shared/FAQSection";
import CTABand from "@/components/sections/home/CTABand";
import EnhancedFooter from "@/components/layout/EnhancedFooter";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { buildMetadata } from "@/lib/seo";
import {
  faqPageSchema,
  homePageSchema,
  homeServicesSchema,
  breadcrumbSchema,
} from "@/hooks/schemas";
import faqs from "@/data/faqs";

export const metadata: Metadata = buildMetadata({
  title: "Digital Marketing Agency Chennai | Eyelevel Growth Studio",
  description:
    "Eyelevel Growth Studio is a full-service AI-powered marketing agency in Chennai. Real Estate, Healthcare, IT/SaaS, Automotive, Manufacturing. Book a free 30-min diagnostic.",
  keywords: [
    "digital marketing agency Chennai",
    "AI-powered marketing agency",
    "real estate marketing agency Chennai",
    "healthcare marketing agency Chennai",
    "fractional CMO India",
    "performance marketing Chennai",
  ],
  canonical: "https://theeyelevelstudio.com/",
  url: "https://theeyelevelstudio.com/",
});

export default function HomePage() {
  return (
    <>
      <SiteEntitySchema />
      <JsonLd
        schema={[
          homePageSchema,
          homeServicesSchema,
          faqPageSchema(faqs["Home"], {
            url: "https://theeyelevelstudio.com/",
          }),
          breadcrumbSchema([
            { name: "Home", url: "https://theeyelevelstudio.com/" },
          ]),
        ]}
      />
      <div className="min-h-screen bg-background overflow-x-clip">
        <Header />
        <Hero />
        <ClientLogos />
        <WhyEyeLevelExists />
        <HomeIndustriesSection />
        <ServicesSection />
        <ProcessSection />
        <FounderSection />
        <Results />
        <CTABand />
        <FAQSection faqs={faqs["Home"]} />
        <EnhancedFooter showCTA={false} mascotBgClass="bg-background" />
      </div>
    </>
  );
}
