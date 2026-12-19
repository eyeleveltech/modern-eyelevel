import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import EnhancedFooter from "@/components/layout/EnhancedFooter";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { buildMetadata } from "@/lib/seo";
import {
  contactPageSchema,
  faqPageSchema,
  breadcrumbSchema,
} from "@/hooks/schemas";
import faqs from "@/data/faqs";
import FAQSection from "@/components/sections/shared/FAQSection";
import ContactHero from "@/components/sections/contact/ContactHero";
import ContactFormSection from "@/components/sections/contact/ContactFormSection";
import ContactWhatToExpect from "@/components/sections/contact/ContactWhatToExpect";
import ContactDirectDetails from "@/components/sections/contact/ContactDirectDetails";

export const metadata: Metadata = buildMetadata({
  title: "Contact EyeLevel Growth Studio | Chennai, India",
  description:
    "Call +91 97890 99499, email us or send a message to EyeLevel Growth Studio in Chennai. Or book a free 30-minute call about your marketing or build.",
  keywords: [
    "digital marketing agency contact Chennai",
    "book marketing diagnostic India",
    "marketing agency Chennai contact",
    "Eyelevel Growth Studio contact",
    "hire marketing agency Chennai",
  ],
  image: "https://theeyelevelstudio.com/og/contact-1200x630.png",
  canonical: "https://theeyelevelstudio.com/contact",
  url: "https://theeyelevelstudio.com/contact",
});

export default function ContactPage() {
  return (
    <>
      <SiteEntitySchema />
      <JsonLd
        schema={[
          contactPageSchema,
          breadcrumbSchema([
            { name: "Home", url: "https://theeyelevelstudio.com/" },
            { name: "Contact", url: "https://theeyelevelstudio.com/contact" },
          ]),
          faqPageSchema(faqs["Contact"], {
            url: "https://theeyelevelstudio.com/contact",
          }),
        ]}
      />
      <div className="min-h-screen bg-background overflow-x-hidden w-full max-w-[100vw]">
        <Header />
        <main>
          <ContactHero />
          <ContactFormSection />
          <ContactWhatToExpect />
          <ContactDirectDetails />
        </main>
        <FAQSection bgClass="bg-forest-deep" faqs={faqs["Contact"]} />
        <EnhancedFooter showCTA={false} mascotBgClass="bg-forest-deep" />
      </div>
    </>
  );
}
