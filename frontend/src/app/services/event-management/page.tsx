import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
import { clientBrands } from "@/data/clientBrands";
import { ServiceProcessSection } from "@/components/services/ServiceProcessSection";
import { ServiceNarrativeSection } from "@/components/services/ServiceNarrativeSection";
import { ServiceQuoteFactorsSection } from "@/components/services/ServiceQuoteFactorsSection";
import { ServiceClientStrip } from "@/components/services/ServiceClientStrip";
import { ServiceComparisonTable } from "@/components/services/ServiceComparisonTable";
import { ServiceMobileConversionBar } from "@/components/services/ServiceMobileConversionBar";
import { ServiceDeliverablesSection } from "@/components/services/ServiceDeliverablesSection";
import { ServiceFaqSection } from "@/components/services/ServiceFaqSection";
import { ServiceFinalCTA } from "@/components/services/ServiceFinalCTA";
import { ServiceHeroSection } from "@/components/services/ServiceHeroSection";
import { ServiceLeadForm } from "@/components/services/ServiceLeadForm";
import { ServiceOptionalSections } from "@/components/services/ServiceOptionalSections";
import { ServiceShowcaseSection } from "@/components/services/ServiceShowcaseSection";
import { Button } from "@/components/ui/button";
import type { ServiceFormConfig, ServiceIdentityContent } from "@/types/serviceLanding";
import leaguesImg from "@/assets/pages/industries/pickleball.webp";
import corporateImg from "@/assets/pages/services/showcase/corporate-events.webp";
import launchesImg from "@/assets/pages/services/showcase/product-launches.webp";
import conferencesImg from "@/assets/content/works/galleries/b2b/b2b-gallery-2.jpg";
import meetupsImg from "@/assets/content/works/galleries/b2b/b2b-gallery-1.jpg";
import campusImg from "@/assets/content/works/galleries/education/edu-gallery-1.jpg";

const identity: ServiceIdentityContent = {
  slug: "event-management",
  name: "Event management",
  category: "Services",
  eyebrow: "Event management · Chennai · events across India",
};

const form: ServiceFormConfig = {
  messagePlaceholder: "What kind of event, which city and roughly how many guests...",
  submitLabel: "Plan my event",
  leadSource: "service-event-management",
};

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
    <div className="min-h-[65vh] lg:min-h-[95vh] bg-background overflow-clip pb-24 lg:pb-0">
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
      <ServiceHeroSection
        identity={identity}
        hero={{
          heading: "Event management company in Chennai",
          headingUnderline: "Chennai",
          directAnswer:
            "EyeLevel Growth Studio is an event management company based in Chennai. We plan and run sports leagues, corporate events, product launches and conferences. We handle the marketing too, from finding sponsors and designing event branding to running ticket and registration campaigns, managing photo and video crews, and creating content after the event.",
          highlights: [
            "One team from the first idea to the final highlight reel",
            "We find new sponsors and look after your existing ones",
            "We promote your event before, during and after the day",
          ],
          ctaLabel: "Plan my event",
          ctaHref: "/booking",
          secondaryLink: { label: "See events we’ve run", href: "#events-we-run" },
        }}
        formConfig={form}
        heroFormSlot={
          <ServiceLeadForm idPrefix="hero" serviceSlug={identity.slug} config={form} />
        }
      />
      <ServiceClientStrip
        clients={{
          heading: "Events, partners and sponsors we've worked with",
          brands: [clientBrands.tnppl],
        }}
      />
      <ServiceDeliverablesSection
        deliverables={{
          heading: "What’s included in event management",
          headingUnderline: "event management",
          items: [
            {
              title: "Event planning and organising",
              icon: "calendar",
              description:
                "We work on the concept, budget, venue shortlist and bookings, vendor list, event schedule and permits. We also prepare a back-up plan for every risk we can see coming.",
            },
            {
              title: "End-to-end event management",
              icon: "layers",
              description:
                "You deal with one person from the first call to the final invoice. On the day, our on-ground team manages the setup, guest flow, stage, sound and schedule. We take care of the wrap-up too.",
            },
            {
              title: "Sponsorship management",
              icon: "target",
              description:
                "We work out what your event can offer sponsors, create sponsorship tiers (title, associate, category), write and design the deck, and pitch to brands. We make sure every sponsor gets what was promised and share a report with them after the event.",
            },
            {
              title: "Event branding",
              icon: "sparkles",
              description:
                "We design the event identity, stage, backdrops, signage, badges, merchandise, social media templates and screen visuals. One look, from the venue to your feed.",
            },
          ],
          outro:
            "Our wider studio team also runs ticket and registration ads on Meta, Google and LinkedIn, covers the event live on social media, manages photo and video crews, and produces the highlight reel and recap content afterwards.",
        }}
      />
      <ServiceNarrativeSection
        bgClass="bg-secondary"
        blocks={[
          {
            id: "what-an-event-management-company-does",
            heading: "What does an event management company do?",
            paragraphs: [
              "An event management company plans your event, makes the bookings and runs everything on the day, leaving you free to host your guests. That usually covers the venue, vendors, stage, sound, branding, staff, guest flow and a back-up plan if something goes wrong.",
              "At EyeLevel, we also handle the part most event companies pass on to someone else: getting people to attend and bringing sponsors on board. We put together the sponsor deck, run ads to sell tickets or drive registrations, and film the event so you have content to use long after the day is over.",
            ],
          },
        ]}
      />
      <ServiceProcessSection
        process={{
          heading: "How does event planning with EyeLevel work?",
          intro: "Five steps. We get your sign-off at each one before moving to the next.",
          steps: [
            {
              title: "Discovery call",
              description:
                "We discuss your event, guests, goals and date. After the call, we share a plan and a quote.",
            },
            {
              title: "Plan and budget",
              description:
                "Venue options, vendors, the event schedule and a sponsorship plan if you need one.",
            },
            {
              title: "Build-up",
              description:
                "Branding, sponsor pitches, promotion, registrations, vendor bookings and rehearsals.",
            },
            {
              title: "Event day",
              description:
                "We run the floor, the stage and the crew. You host your guests.",
            },
            {
              title: "After the event",
              description:
                "Highlight reel, photos, recap posts and sponsor reports, then a short review of what worked.",
            },
          ],
          ctaText: "Book a free 30-minute call",
        }}
      />
      <ServiceComparisonTable
        id="in-house-or-event-company"
        heading="Should you run the event in-house or hire an event company?"
        intro="Keep it in-house if the event is small, the guests are internal and someone on your team has organised one before. When sponsors, paying guests, press or several vendors are involved, hire an event management company. That's where small mistakes get expensive."
        caption="Running an event in-house compared with hiring EyeLevel"
        columns={["", "Doing it in-house", "Hiring EyeLevel"]}
        startWith={2}
        bgClass="bg-background"
        rows={[
          ["Vendors", "Your team finds and follows up with each one", "One contact, vendors we've worked with"],
          ["Sponsors", "Usually none, or brands you already know", "We handle the deck, pitching and delivery"],
          ["Promotion", "Posts on your own pages", "Paid campaigns for tickets or registrations"],
          ["Content after the event", "Phone photos", "Highlight reel, photos and recap posts"],
          ["On the day", "Your team works instead of hosting", "Your team hosts while we run the floor"],
        ]}
      />
      <ServiceOptionalSections
        sections={[
          {
            id: "why-eyelevel-for-events",
            placement: "after-process",
            heading: "Why clients pick EyeLevel for events",
            headingUnderline: "for events",
            intro:
              "Most event companies focus on what happens at the venue. Most marketing agencies have never run an event on the ground. EyeLevel does both. We plan the event and its marketing together from the start, instead of stitching them together the week before.",
            layout: "checklist",
            items: [
              {
                description:
                  "We’ve run a full league as well as one-day events, covering teams, fixtures, sponsors, broadcast and fan content.",
              },
              {
                description:
                  "Sponsor decks, ads, branding, video and social media are all done in-house at our Chennai studio.",
              },
              {
                description:
                  "Akmal spent 15 years on the client side across India, the US, the UK and the UAE. We know how clients want their events planned and reported.",
              },
            ],
          },
        ]}
      />
      <ServiceNarrativeSection
        bgClass="bg-background"
        blocks={[
          {
            id: "tnppl-season-2",
            heading: "How we ran TNPPL Season 2, a 12-team pickleball league",
            paragraphs: [
              "TNPPL Season 2 was a 12-team pickleball league held at Express Avenue Mall in Chennai. EyeLevel ran the whole league: branding, team and sponsor decks, venue management, match-day operations and live production. We also made the social content that built a following around a sport most people in Chennai had only recently heard of.",
            ],
          },
        ]}
      />
      <ServiceShowcaseSection
        id="events-we-run"
        heading="Events we run"
        headingUnderline="we run"
        items={[
          {
            title: "Sports leagues and tournaments",
            description:
              "Team auctions, fixtures, venue management, live production and fan content. We ran TNPPL Season 2, a 12-team pickleball league at Express Avenue Mall, from start to finish.",
            image: leaguesImg,
          },
          {
            title: "Corporate events",
            description:
              "Annual days, offsites, award nights, dealer and partner meets.",
            image: corporateImg,
          },
          {
            title: "Product and brand launches",
            description:
              "We look at a launch as a marketing campaign with a live event at its centre. Our team plans both.",
            image: launchesImg,
          },
          {
            title: "Conferences and summits",
            description:
              "Speakers, agendas, registrations, badges, sponsor booths and recap content.",
            image: conferencesImg,
          },
          {
            title: "Community meetups",
            description:
              "Smaller, carefully planned evenings for founders, clients or professional communities. Good guests, good conversations, no fuss.",
            image: meetupsImg,
          },
          {
            title: "Campus and institutional events",
            description: "College fests, convocations and open days.",
            image: campusImg,
          },
        ]}
      />
      <ServiceQuoteFactorsSection
        quoteFactors={{
          heading: "What decides the cost of your event?",
          intro:
            "Five things change the quote most: the type of event, the number of guests, the venue and city, the scale of stage and production, and whether you need sponsorship, promotion or video on top.",
          factorsInIntro: true,
          factors: [],
          closingCopy:
            "Tell us what you're planning. We'll share a quote and a plan after a quick call.",
          ctaText: "Book a free 30-minute call",
          ctaHref: "/booking",
        }}
      />
      <ServiceFaqSection
        faqs={faqs["Event Management"]}
        heading="Event management FAQs"
      />
      <ServiceFinalCTA
        identity={identity}
        finalCta={{
          heading: "Tell us about your event",
          headingUnderline: "your event",
          description: "",
        }}
        copySlot={
          <div className="mt-5 max-w-xl font-bricolage text-base leading-relaxed text-foreground/80 md:text-lg">
            <p>
              Tell us what kind of event you&apos;re planning, the city and roughly how many guests you expect. We&apos;ll share our ideas and a quote.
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
            <p className="mt-8">
              Prefer WhatsApp? Message{" "}
              <a
                href="https://wa.me/919789099499"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary underline underline-offset-4 transition-colors hover:text-primary/80"
              >
                +91 97890 99499
              </a>
              , or book a free 30-minute call.
            </p>
          </div>
        }
        formConfig={form}
        finalFormSlot={
          <ServiceLeadForm idPrefix="final" serviceSlug={identity.slug} config={form} />
        }
      />
      <ServiceMobileConversionBar
        serviceName="Event management"
        ctaHref="#service-lead-form-final"
        content={{
          whatsappMessage: "Hi, I'd like to talk about an event",
          ctaLabel: "Get a quote",
        }}
      />
      <EnhancedFooter mascotBgClass="bg-background" showCTA={false} />
    </div>
  );
}
