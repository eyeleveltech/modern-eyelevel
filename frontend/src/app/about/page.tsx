import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import EnhancedFooter from "@/components/layout/EnhancedFooter";
import FAQSection from "@/components/sections/shared/FAQSection";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { buildMetadata } from "@/lib/seo";
import faqs from "@/data/faqs";
import {
  aboutPageSchema,
  breadcrumbSchema,
  faqPageSchema,
} from "@/hooks/schemas";
import AboutHero from "@/components/sections/about/AboutHero";
import WhyEyeLevelExists from "@/components/sections/about/aboutWhyEyeLevelExists";
import Leadership from "@/components/sections/about/aboutLeadership";
import Beliefs from "@/components/sections/about/aboutBeliefs";
import Numbers from "@/components/sections/about/aboutNumbers";
import JoinUs from "@/components/sections/about/aboutJoinUs";

export const metadata: Metadata = buildMetadata({
  title: "About Eyelevel Growth Studio | Built From the Client Side",
  description:
    "Eyelevel is the extended marketing team built by a marketing head with 15 years client-side. Fractional CMO across India. Book a free 30-min diagnostic.",
  keywords: [
    "fractional CMO India",
    "extended marketing team",
    "digital marketing agency Chennai",
    "client-side marketing leadership",
    "AI-powered growth studio Chennai",
  ],
  image: "https://theeyelevelstudio.com/og/about-1200x630.png",
  canonical: "https://theeyelevelstudio.com/about",
  url: "https://theeyelevelstudio.com/about",
});

export default function AboutPage() {
  return (
    <div className="min-h-screen overflow-hidden bg-secondary">
      <SiteEntitySchema />
      <JsonLd
        schema={[
          aboutPageSchema,
          breadcrumbSchema([
            { name: "Home", url: "https://theeyelevelstudio.com/" },
            { name: "About", url: "https://theeyelevelstudio.com/about" },
          ]),
          faqPageSchema(faqs["About Us"], {
            url: "https://theeyelevelstudio.com/about",
          }),
        ]}
      />
      <Header />
      <AboutHero />
      <WhyEyeLevelExists />
      <Leadership />
      <Beliefs />
      <Numbers />
      <JoinUs />
      <FAQSection faqs={faqs["About Us"]} bgClass="#1a2f28" />
      <EnhancedFooter showCTA={false} mascotBgClass="bg-secondary" />
    </div>
  );
}
