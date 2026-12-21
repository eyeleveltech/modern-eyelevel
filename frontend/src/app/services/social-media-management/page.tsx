import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
import { clientBrands } from "@/data/clientBrands";
import { ServiceProcessSection } from "@/components/services/ServiceProcessSection";
import { ServiceNarrativeSection } from "@/components/services/ServiceNarrativeSection";
import { ServiceOptionalSections } from "@/components/services/ServiceOptionalSections";
import { ServiceQuoteFactorsSection } from "@/components/services/ServiceQuoteFactorsSection";
import { ServiceClientStrip } from "@/components/services/ServiceClientStrip";
import { ServiceMobileConversionBar } from "@/components/services/ServiceMobileConversionBar";
import { ServiceCycleSection } from "@/components/services/ServiceCycleSection";
import { ServiceDeliverablesSection } from "@/components/services/ServiceDeliverablesSection";
import { ServiceFaqSection } from "@/components/services/ServiceFaqSection";
import { ServiceFinalCTA } from "@/components/services/ServiceFinalCTA";
import { ServiceFounderQuote } from "@/components/services/ServiceFounderQuote";
import { ServiceHeroSection } from "@/components/services/ServiceHeroSection";
import { ServiceLeadForm } from "@/components/services/ServiceLeadForm";
import { ServiceShowcaseSection } from "@/components/services/ServiceShowcaseSection";
import { Button } from "@/components/ui/button";
import type { ServiceFormConfig, ServiceIdentityContent } from "@/types/serviceLanding";
import tnpaImg from "@/assets/pages/industries/pickleball.webp";
import herWillImg from "@/assets/pages/services/social-media-management.webp";
import rightHospitalsImg from "@/assets/pages/homepage/healthcare.webp";

const identity: ServiceIdentityContent = {
  slug: "social-media-management",
  name: "Social media management",
  category: "Services",
  eyebrow: "SERVICES / SOCIAL MEDIA MANAGEMENT",
};

const form: ServiceFormConfig = {
  messagePlaceholder: "Send us your handles and tell us what you want from social media...",
  submitLabel: "Get a free audit",
  leadSource: "service-social-media-management",
};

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
    <div className="min-h-[65vh] lg:min-h-[95vh] bg-background overflow-clip pb-24 lg:pb-0">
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
      <ServiceHeroSection
        identity={identity}
        hero={{
          heading: "Social media management agency, from strategy to monthly report",
          headingUnderline: "monthly report",
          directAnswer:
            "EyeLevel Growth Studio is a social media management agency in Chennai. We handle the whole process for brands in India, the UAE and the US: strategy, content calendars, shoots and reels, design, posting, replies, influencer tie-ups and monthly reporting. You approve the calendar. We handle the rest. Book a free 30-minute call to get started.",
          highlights: [
            "In-house camera crew, editors and designers",
            "You approve the calendar before the month starts",
            "Reports that cover enquiries as well as likes",
          ],
          ctaLabel: "Get a free social media audit",
          ctaHref: "/booking",
        }}
        formConfig={form}
        heroFormSlot={
          <ServiceLeadForm idPrefix="hero" serviceSlug={identity.slug} config={form} />
        }
      />
      <ServiceClientStrip
        clients={{
          heading: "Brands whose social we've worked on",
          brands: [clientBrands.herWill, clientBrands.rightHospitals, clientBrands.tnpa],
        }}
      />
      <ServiceCycleSection
        id="what-social-media-management-includes"
        heading="What does social media management include?"
        intro="Social media management means taking care of your brand's accounts. We decide what to post, make the content, publish it, reply to people and report on the results. At EyeLevel, one team handles everything. You don't have to coordinate a designer, a videographer and a freelancer who does the posting."
        stepsIntro="Here's the cycle we run every month:"
        steps={[
          {
            title: "Audit and strategy",
            description:
              "We work out who you're talking to, what to say and which platforms make sense for your brand.",
          },
          {
            title: "Content calendar",
            description:
              "We plan a month of posts and send them to you for approval.",
          },
          {
            title: "Shoots",
            description:
              "Our camera crew comes to you. If a shoot doesn't make sense, we use AI video.",
          },
          {
            title: "Editing and design",
            description:
              "We make reels, carousels, statics and stories that suit each platform.",
          },
          {
            title: "Captions",
            description:
              "We write captions for each platform, with hashtags and alt text.",
          },
          {
            title: "Posting",
            description:
              "We schedule posts for when your audience is active.",
          },
          {
            title: "Community management",
            description:
              "We reply to comments and DMs and pass sales enquiries to your team.",
          },
          {
            title: "Influencers and boosts",
            description:
              "We work with creators and boost posts when they're worth putting money behind.",
          },
          {
            title: "Report and next plan",
            description:
              "We look at what worked, what didn't and what we should change next month.",
          },
        ]}
      />
      <ServiceDeliverablesSection
        deliverables={{
          heading: "What you get each month",
          headingUnderline: "each month",
          items: [
            {
              title: "Strategy & calendar",
              icon: "calendar",
              points: [
                "A strategy document at the start covering your audience, content pillars, tone of voice and a review of three competitors",
                "A monthly content calendar for you to approve before the month starts",
                "A monthly report and a review call",
              ],
            },
            {
              title: "Content & shoots",
              icon: "video",
              points: [
                "Posts, reels and stories every month, in the mix agreed in your plan",
                "On-site shoot days with our camera crew, or AI video when a shoot isn’t practical",
                "Captions, hashtags and alt text for each platform",
              ],
            },
            {
              title: "Community",
              icon: "share",
              points: [
                "Posting and scheduling across the platforms you’ve chosen",
                "Replies to comments and DMs during working hours, with an agreed process for passing sales enquiries to your team",
              ],
            },
            {
              title: "Partnerships",
              icon: "sparkles",
              points: [
                "Influencer and celebrity collaborations when a campaign needs more reach",
              ],
            },
          ],
        }}
      />
      <ServiceOptionalSections
        sections={[
          {
            id: "platforms-we-manage",
            placement: "after-hero",
            heading: "Which platforms do you manage?",
            intro:
              "We manage Instagram, Facebook, LinkedIn, YouTube and X. Most brands don't need to be on all five. For a D2C brand, Instagram and YouTube Shorts might make more sense. A B2B company usually gets better results on LinkedIn, often through the founder's own profile rather than the company page. We'll also tell you which platforms you can skip.",
            layout: "checklist",
            items: [
              {
                title: "Instagram",
                description:
                  "Reels, carousels, stories, highlights, collabs",
              },
              {
                title: "Facebook",
                description:
                  "Community, local reach, events",
              },
              {
                title: "LinkedIn",
                description:
                  "Company page and founder personal branding",
              },
              {
                title: "YouTube",
                description:
                  "Shorts, long-form videos, podcast episodes",
              },
              {
                title: "X",
                description:
                  "Founder and brand updates, where your audience is active",
              },
            ],
          },
        ]}
      />
      <ServiceProcessSection
        process={{
          heading: "How we take over your social media, step by step",
          steps: [
            {
              title: "Audit and kick-off",
              description:
                "We look at your last 30 posts, review your competitors, talk through your goals and set up account access.",
            },
            {
              title: "Strategy and first calendar",
              description:
                "We send you the strategy document and the first month's content calendar for approval.",
            },
            {
              title: "First shoot day",
              description:
                "We shoot content in batches so there's always something ready to post.",
            },
            {
              title: "Posting starts",
              description:
                "Your posts go live, and we start replying to comments and DMs.",
            },
            {
              title: "Every month after that",
              description:
                "Report, review call, next calendar. If a format isn't working, we drop it. If it works, we do more of it.",
            },
          ],
          closingCopy:
            "We share the plan and schedule for your brand after the first call.",
          ctaText: "Book a free 30-minute call",
        }}
      />
      <ServiceNarrativeSection
        bgClass="bg-background"
        blocks={[
          {
            id: "measuring-social-media",
            heading: "How do you measure if social media is working?",
            paragraphs: [
              "We look at three things. Reach and engagement tell us whether people see your content and react to it. Profile visits, link clicks and DMs tell us if they're interested enough to take the next step. Enquiries and sales that start on social tell us whether it's bringing in business.",
              "Likes are easy to get and easy to fake, so we never report them on their own. Every link we post carries UTM tags, so social traffic shows up properly in GA4. When a DM turns into an enquiry, we record where it came from. If a post needs more reach, our [performance marketing](/services/performance-marketing) team can run it as an ad.",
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
              "We work with brands that want social media to bring in business. A full feed isn’t enough on its own. We’ve worked with hospitals, D2C brands, sports leagues and B2B companies in India, the UAE and the US, and we don’t limit ourselves to one industry. The content changes for each brand. The way we run it stays the same.",
            ],
          },
        ]}
      />
      <ServiceQuoteFactorsSection
        quoteFactors={{
          heading: "What shapes your quote",
          intro:
            "We give you a quote after a short call and a look at your accounts. It comes down to how many platforms we manage, how many posts and reels you need, how many shoot days are involved, and whether you need community management and influencer work.",
          factorsInIntro: true,
          factors: [],
          closingCopy:
            "Paid boosts are separate, and you pay the platform directly.",
          ctaText: "Book a free 30-minute call",
          ctaHref: "/booking",
        }}
      />
      <ServiceFounderQuote
        label="From our co-founder"
        quote="I spent 15 years on the client side, managing agencies in India, the US, the UK and the UAE. I kept seeing the same thing. Plenty of posts, good-looking reports, no new business. That’s why we plan content around what your sales team needs to hear. And when we report, enquiries come first."
        attribution="Akmal Rahman, Co-Founder, EyeLevel Growth Studio"
      />
      <ServiceShowcaseSection
        id="client-stories"
        heading="Client stories"
        headingUnderline="stories"
        items={[
          {
            title: "Tamil Nadu Pickleball Association",
            description:
              "We ran TNPA’s Instagram through Season 2 of its TNPPL league, including live coverage from Express Avenue Mall. TNPA’s own reels drew 3.7 million views between April and December 2026.",
            image: tnpaImg,
          },
          {
            title: "Her Will",
            description:
              "We shot 24 reels for their social media and ads, and built landing pages around the new creative.",
            image: herWillImg,
          },
          {
            title: "Right Hospitals, Chennai",
            description:
              "We made a doctor-led brand film and content built on patient trust.",
            image: rightHospitalsImg,
          },
        ]}
        link={{
          label: "See the Tamil Nadu Pickleball Association case study",
          href: "/case-studies/tnpa-social-media",
        }}
      />
      <ServiceFaqSection
        faqs={faqs["Social Media Management"]}
        heading="Questions people ask before hiring a social media agency"
      />
      <ServiceFinalCTA
        identity={identity}
        finalCta={{
          heading: "Send us your handles. We’ll tell you what’s working and what isn’t.",
          headingUnderline: "what isn’t.",
          description: "",
        }}
        copySlot={
          <div className="mt-5 max-w-xl font-bricolage text-base leading-relaxed text-foreground/80 md:text-lg">
            <p>
              A free 30-minute call. We look at your last 30 posts before we talk.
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
        serviceName="Social media management"
        ctaHref="#service-lead-form-final"
        content={{
          whatsappMessage: "Hi, I'd like help with our social media",
          ctaLabel: "Get a free audit",
        }}
      />
      <EnhancedFooter mascotBgClass="bg-background" showCTA={false} />
    </div>
  );
}
