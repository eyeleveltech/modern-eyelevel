import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Header from "@/components/layout/Header";
import EnhancedFooter from "@/components/layout/EnhancedFooter";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { buildMetadata } from "@/lib/seo";
import {
  performanceMarketingSchema,
  breadcrumbSchema,
  faqPageSchema,
  webPageSchema,
} from "@/hooks/schemas";
import faqs from "@/data/faqs";
import { clientBrands } from "@/data/clientBrands";
import { ServiceProcessSection } from "@/components/services/ServiceProcessSection";
import { ServiceNarrativeSection } from "@/components/services/ServiceNarrativeSection";
import { ServiceOptionalSections } from "@/components/services/ServiceOptionalSections";
import { ServiceQuoteFactorsSection } from "@/components/services/ServiceQuoteFactorsSection";
import { ServiceClientStrip } from "@/components/services/ServiceClientStrip";
import { ServiceMobileConversionBar } from "@/components/services/ServiceMobileConversionBar";
import { ServiceDeliverablesSection } from "@/components/services/ServiceDeliverablesSection";
import { ServiceFaqSection } from "@/components/services/ServiceFaqSection";
import { ServiceFinalCTA } from "@/components/services/ServiceFinalCTA";
import { ServiceFounderQuote } from "@/components/services/ServiceFounderQuote";
import { ServiceHeroSection } from "@/components/services/ServiceHeroSection";
import { ServiceLeadForm } from "@/components/services/ServiceLeadForm";
import { ServiceShowcaseSection } from "@/components/services/ServiceShowcaseSection";
import { Button } from "@/components/ui/button";
import type { ServiceFormConfig, ServiceIdentityContent } from "@/types/serviceLanding";
import googleAdsImg from "@/assets/pages/services/performance-marketing-1.webp";
import metaAdsImg from "@/assets/pages/services/performance-marketing-2.webp";
import linkedinAdsImg from "@/assets/pages/services/showcase/linkedin-ads.webp";

const identity: ServiceIdentityContent = {
  slug: "performance-marketing",
  name: "Performance marketing",
  category: "Services",
  eyebrow: "SERVICES / PERFORMANCE MARKETING",
};

const form: ServiceFormConfig = {
  messagePlaceholder: "Tell us about your ad accounts and what you want from them...",
  submitLabel: "Get a free review",
  leadSource: "service-performance-marketing",
};

export const metadata: Metadata = buildMetadata({
  title: "Performance Marketing Agency in Chennai | EyeLevel",
  description:
    "EyeLevel runs Google, Meta and LinkedIn ads for brands in India, the UAE and the US. Flat monthly fee, tracking set up first, leads traced to sales.",
  keywords: [
    "performance marketing agency Chennai",
    "Meta Ads agency Chennai",
    "Google Ads agency Chennai",
    "digital advertising Chennai",
    "performance marketing India",
  ],
  image: "https://theeyelevelstudio.com/og/services-1200x630.png",
  canonical: "https://theeyelevelstudio.com/services/performance-marketing",
  url: "https://theeyelevelstudio.com/services/performance-marketing",
});

export default function PerformanceMarketingPage() {
  return (
    <div className="min-h-[65vh] lg:min-h-[95vh] bg-background overflow-clip pb-24 lg:pb-0">
      <SiteEntitySchema />
      <JsonLd
        schema={[
          webPageSchema({
            url: "https://theeyelevelstudio.com/services/performance-marketing",
            name: "Performance Marketing Agency in Chennai | EyeLevel",
            description:
              "EyeLevel runs Google, Meta and LinkedIn ads for brands in India, the UAE and the US. Flat monthly fee, tracking set up first, leads traced to sales.",
          }),
          performanceMarketingSchema,
          breadcrumbSchema([
            { name: "Home", url: "https://theeyelevelstudio.com/" },
            { name: "Services", url: "https://theeyelevelstudio.com/services" },
            {
              name: "Performance Marketing",
              url: "https://theeyelevelstudio.com/services/performance-marketing",
            },
          ]),
          faqPageSchema(faqs["Performance Marketing"], {
            url: "https://theeyelevelstudio.com/services/performance-marketing",
          }),
        ]}
      />
      <Header />
      <ServiceHeroSection
        identity={identity}
        hero={{
          heading: "Performance marketing agency for Google, Meta and LinkedIn ads",
          headingUnderline: "LinkedIn ads",
          directAnswer:
            "EyeLevel Growth Studio is a performance marketing agency in Chennai. We plan, build and run Google, Meta and LinkedIn ads for brands in India, the UAE and the US. We track every campaign from the first click to the sale, so you can see what each rupee brought back. Book a free 30-minute call to start.",
          highlights: [
            "One team for Google, Meta and LinkedIn",
            "Flat monthly fee. No percentage of your ad spend",
            "Tracking in place before you spend a rupee",
          ],
          ctaLabel: "Get a free ad account review",
          ctaHref: "/booking",
        }}
        formConfig={form}
        heroFormSlot={
          <ServiceLeadForm idPrefix="hero" serviceSlug={identity.slug} config={form} />
        }
      />
      <ServiceClientStrip
        clients={{
          heading: "Brands we've run ads for",
          brands: [clientBrands.rightHospitals, clientBrands.herWill, clientBrands.vertx, clientBrands.daOne],
        }}
      />
      <ServiceNarrativeSection
        bgClass="bg-secondary"
        blocks={[
          {
            id: "what-a-performance-marketing-agency-does",
            heading: "What does a performance marketing agency do?",
            paragraphs: [
              "A performance marketing agency runs paid ads and judges them on numbers you can count: leads, sales, booked calls, app installs. You pay Google, Meta or LinkedIn to run the ads. Our job is to make that money come back with more.",
              "At EyeLevel, one team handles the media plan, the ad creative, the landing page, the tracking and the weekly changes. You don't have to brief a design agency, a developer and a media buyer separately and hope they talk to each other.",
            ],
          },
        ]}
      />
      <ServiceDeliverablesSection
        deliverables={{
          heading: "What you get when EyeLevel runs your ads",
          headingUnderline: "runs your ads",
          items: [
            {
              title: "Strategy & setup",
              icon: "search",
              points: [
                "An audit of your current Google, Meta and LinkedIn accounts, with a written list of fixes in order of priority",
                "A media plan that splits your budget by platform and funnel stage, with a target cost per lead or ROAS",
                "Campaign setup: account structure, audiences, keywords and negative keywords, bidding",
              ],
            },
            {
              title: "Creative & landing",
              icon: "target",
              points: [
                "Ad creative made in-house: static ads, carousels, 9:16 reels and copy for each platform",
                "A landing page built for the ad, with the form above the fold and a WhatsApp button",
              ],
            },
            {
              title: "Tracking & analysis",
              icon: "bar-chart",
              points: [
                "Conversion tracking with GA4, Google Tag Manager, Meta Pixel with Conversions API, Google enhanced conversions and the LinkedIn Insight Tag",
                "Leads sent to your CRM, Google Sheet or WhatsApp with the campaign, ad and keyword attached",
                "Weekly optimisation of bids, budgets, search terms and creative",
                "A live dashboard and a monthly call to review results",
              ],
            },
          ],
          outro:
            "Need video ads? [See AI video production.](/services/ai-video-production)",
        }}
      />
      <ServiceProcessSection
        process={{
          heading: "How we run a campaign, from first call to scale",
          steps: [
            {
              title: "Discovery call and audit",
              description:
                "We go through your ad accounts, website and sales numbers, and tell you what we see. If paid ads aren't the right move yet, we'll say so.",
            },
            {
              title: "Plan and tracking",
              description:
                "We write the media plan, set a target cost per lead, and install and test tracking before launch.",
            },
            {
              title: "Creative and landing page",
              description:
                "We make the first set of ads and the landing page, and share them for your approval.",
            },
            {
              title: "Launch",
              description:
                "Campaigns go live on controlled budgets.",
            },
            {
              title: "Optimise",
              description:
                "We make changes every week. We stop what isn't working and test new creative.",
            },
            {
              title: "Scale",
              description:
                "Budget moves to the campaigns that bring sales, and we add a second platform if it makes sense.",
            },
          ],
          closingCopy:
            "Every account is different, so we share the plan and schedule after the first call.",
          ctaText: "Book a free 30-minute call",
        }}
      />
      <ServiceNarrativeSection
        bgClass="bg-background"
        blocks={[
          {
            id: "tracking-ads-to-sales",
            heading: "How do we track ads to actual sales?",
            paragraphs: [
              "We set up tracking before any campaign goes live. On your website that means GA4, Google Tag Manager, Meta's Conversions API, Google enhanced conversions and the LinkedIn Insight Tag.",
              "Every lead lands in your CRM or a Google Sheet with its campaign, ad and keyword attached. When your sales team closes a lead, we send that back to the ad platforms. They learn which clicks turn into sales and find more people like them. That's how you move from a cost per lead to a cost per sale you can explain in a board meeting.",
            ],
          },
        ]}
      />
      <ServiceOptionalSections
        sections={[
          {
            id: "client-stories",
            placement: "after-hero",
            heading: "Client stories",
            layout: "split",
            items: [
              {
                title: "Right Hospitals, Chennai",
                description:
                  "We ran Google Ads for patient enquiries, backed by a doctor-led brand film we produced.",
              },
              {
                title: "Her Will",
                description:
                  "We shot 24 reels, built ad landing pages around the new creative and ran Meta ads on top.",
              },
              {
                title: "VERTX, UAE",
                description:
                  "We handled the website, SEO, Google Business Profile and Google Ads for a drone show company.",
              },
              {
                title: "Da One Sports, Gwalior",
                description:
                  "We ran Meta lead ads for the launch of Shikhar Dhawan's first High Performance Centre. One campaign brought in 1,283 parent enquiries in May 2026. [See the case study.](/case-studies/da-one-sports)",
              },
            ],
          },
        ]}
      />
      <ServiceNarrativeSection
        bgClass="bg-secondary"
        blocks={[
          {
            id: "who-we-work-with",
            heading: "Who we work with",
            paragraphs: [
              "Any business that can count a lead or a sale. Our clients today include hospitals, D2C brands, B2B companies, event and sports properties, and service businesses across India, the UAE and the US. We don't tie ourselves to one industry. What decides results is the same everywhere: clean tracking, regular creative testing and honest reporting.",
            ],
          },
        ]}
      />
      <ServiceQuoteFactorsSection
        quoteFactors={{
          heading: "What shapes your quote",
          intro:
            "Every ad account needs a different scope, so we quote after a short call. We don't work from a rate card. Your quote depends on how many platforms we run, how much new creative you need each month, whether we build landing pages and how much tracking work your website needs.",
          factorsInIntro: true,
          factors: [],
          closingCopy:
            "You pay ad spend directly to Google, Meta or LinkedIn. EyeLevel charges a flat monthly fee for managing the campaigns.",
          ctaText: "Book a free 30-minute call",
          ctaHref: "/booking",
        }}
      />
      <ServiceFounderQuote
        label="From our co-founder"
        quote="I spent 15 years on the client side, managing agencies across India, the US, the UK and the UAE. I’ve sat through enough reports that talk about impressions and never mention sales. That’s why our reports start with leads and revenue. And if a channel isn’t worth the money, we’ll tell you."
        attribution="Akmal Rahman, Co-Founder, EyeLevel Growth Studio"
      />
      <ServiceShowcaseSection
        id="ad-platforms"
        heading="Which ad platform is right for you?"
        headingUnderline="right for you?"
        intro="For most brands, two of these three are enough. We’ll tell you which ones on the first call."
        items={[
          {
            title: "Google Ads",
            description:
              "Google Ads reaches people who are already searching. When someone types “knee replacement hospital in Chennai” or “buy linen kurta online”, your ad can show up at that moment. We run Search, Performance Max, Shopping, YouTube and Demand Gen campaigns.",
            note:
              "Works best for: high-intent leads, ecommerce sales, local walk-ins and calls.",
            image: googleAdsImg,
          },
          {
            title: "Meta ads",
            subtitle: "(Facebook, Instagram, WhatsApp)",
            description:
              "Meta ads create demand people didn’t know they had. Meta finds buyers by behaviour and interest, and most of the result comes down to the creative. We shoot and edit reels in-house, so we can test new ideas every week without waiting on a production house. We run lead form ads, click-to-WhatsApp ads and Advantage+ sales campaigns.",
            note:
              "Works best for: D2C brands, consumer services, local leads, WhatsApp conversations.",
            image: metaAdsImg,
          },
          {
            title: "LinkedIn Ads",
            description:
              "LinkedIn reaches decision makers by job title, company and industry. Clicks cost more than on Meta, so we use LinkedIn when one deal is worth a lot. We run Lead Gen Form ads, Thought Leader Ads from your founder’s profile and Conversation Ads. Every lead goes straight to your CRM.",
            note: "Works best for: B2B, SaaS, enterprise services, hiring.",
            image: linkedinAdsImg,
          },
        ]}
      />
      <ServiceFaqSection
        faqs={faqs["Performance Marketing"]}
        heading="Questions people ask before hiring a performance marketing agency"
      />
      <ServiceFinalCTA
        identity={identity}
        finalCta={{
          heading: "Send us your ad account. We’ll tell you what we’d fix.",
          headingUnderline: "what we’d fix.",
          description: "",
        }}
        copySlot={
          <div className="mt-5 max-w-xl font-bricolage text-base leading-relaxed text-foreground/80 md:text-lg">
            <p>
              30 minutes, no pitch deck. If ads aren&apos;t the right move for you yet, we&apos;ll say so.
            </p>
            <div className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <Button asChild size="lg">
                <Link href="/booking">Book a free 30-minute call</Link>
              </Button>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline"
              >
                See all services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        }
        formConfig={form}
        finalFormSlot={
          <ServiceLeadForm idPrefix="final" serviceSlug={identity.slug} config={form} />
        }
      />
      <ServiceMobileConversionBar
        serviceName="Performance marketing"
        ctaHref="#service-lead-form-final"
        content={{
          whatsappMessage: "Hi, I'd like a review of my ad account",
          ctaLabel: "Get a free review",
        }}
      />
      <EnhancedFooter mascotBgClass="bg-background" showCTA={false} />
    </div>
  );
}
