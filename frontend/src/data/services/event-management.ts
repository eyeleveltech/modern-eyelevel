import b2bGallery2Image from "@/assets/content/works/galleries/b2b/b2b-gallery-2.jpg";
import eduGallery3Image from "@/assets/content/works/galleries/education/edu-gallery-3.jpg";
import brand6Image from "@/assets/content/works/misc/brand_6.webp";
import pickleballImage from "@/assets/pages/industries/pickleball.webp";
import sportImage from "@/assets/pages/industries/sport.webp";
import corporateEventsImage from "@/assets/pages/services/showcase/corporate-events.webp";
import productLaunchesImage from "@/assets/pages/services/showcase/product-launches.webp";
import { clientBrands } from "@/data/clientBrands";
import type { ServicePageContent } from "@/types/serviceLanding";

export const eventManagementContent: ServicePageContent = {
  identity: {
    slug: "event-management",
    name: "Event management",
    eyebrow: "Event management",
  },
  seo: {
    title: "Event Management Company in Chennai | EyeLevel",
    description: "Sports leagues, corporate events, award nights and launches, planned and run by one Chennai team. We ran the 12-team TNPPL Season 2. Ask for a quote.",
    canonicalPath: "/services/event-management",
    keywords: [
      "event management company in Chennai",
      "corporate event management company in Chennai",
      "sports event management company",
      "event production company",
      "award ceremony organisers in Chennai",
      "product launch event company",
      "exhibition management company",
      "event organisers in Chennai",
    ],
    serviceTypes: [
      "Sports Event Management",
      "Corporate Event Management",
      "Award Ceremonies",
      "Product Launches",
      "Conferences and Exhibitions",
      "Sponsorship Management",
    ],
    areaServed: [
      "Chennai",
      "India",
    ],
  },
  hero: {
    heading: "Event management company in Chennai",
    headingUnderline: "in Chennai",
    line: "Sports leagues, corporate events, award nights and launches, planned, run and promoted by one team.",
    intro: {
      text: "EyeLevel Growth Studio is an event management company in Chennai. We plan and run sports leagues, corporate events, award nights, product launches and conferences across India. We ran Cavin’s TNPPL Season 2, a 12-team pickleball league at Express Avenue Mall. We also handle the marketing: sponsors, event branding, ticket and registration campaigns, photo and video crews, and content after the day.",
      points: [
        "One team from the first idea to the final highlight reel",
        "We find new sponsors and look after the ones you have",
        "We promote your event before, during and after the day",
      ],
    },
    ctaLabel: "Plan my event",
  },
  clients: {
    heading: "Events, partners and sponsors we’ve worked with",
    brands: [
      clientBrands.tnppl,
      clientBrands.tnpa,
      clientBrands.cavins,
      clientBrands.dinamalar,
    ],
  },
  sections: [
    {
      kind: "story",
      id: "what-does-an-event-management-company-do",
      heading: "What does an event management company do?",
      paragraphs: [
        "An event management company plans your event, books what it needs and runs everything on the day, so you can host your guests. That covers the venue, vendors, stage, sound, branding, staff, guest flow and a back-up plan if something goes wrong.",
        "At EyeLevel we also do the part most event companies pass on: getting people to come and bringing sponsors on board. We build the sponsor deck, run ads to sell tickets or drive registrations, and film the event so you have content long after the day.",
      ],
      mascot: "home/enforce",
    },
    {
      kind: "showcase",
      id: "events-we-run",
      heading: "Events we run",
      items: [
        {
          title: "Sports event management: leagues and tournaments",
          description: "Team auctions, fixtures, venue management, live production and fan content. We ran TNPPL Season 2 from start to finish: 12 teams at Express Avenue Mall, Chennai, with Cavin’s as title sponsor. We also take on corporate sports days and full-season leagues.",
          image: pickleballImage,
        },
        {
          title: "Corporate event management",
          description: "Annual days, offsites, dealer and partner meets, and leadership summits.",
          image: corporateEventsImage,
        },
        {
          title: "Award ceremonies and recognition nights",
          description: "Nominations, jury process, show flow, stage and screen content, anchors, trophies and the photo and video coverage your winners will share.",
          image: sportImage,
        },
        {
          title: "Product and brand launches",
          description: "We treat a launch as a marketing campaign with a live event at its centre and plan both together.",
          image: productLaunchesImage,
        },
        {
          title: "Conferences, summits and exhibitions",
          description: "Speakers, agendas, registrations, badges, sponsor booths, stall layouts and recap content.",
          image: b2bGallery2Image,
        },
        {
          title: "Anniversary and milestone events",
          description: "Brand anniversaries and celebrations, with films to match. For Dinamalar’s 75th anniversary in Chennai we made a 23-minute AI film on its founder that was screened at the celebration.",
          image: "/case-studies/dinamalar-ai-film-thumb.jpg",
        },
        {
          title: "Community meetups and campus events",
          description: "Founder and client evenings, college fests, convocations and open days.",
          image: eduGallery3Image,
        },
      ],
    },
    {
      kind: "explorer",
      id: "whats-included-in-event-management",
      heading: "What’s included in event management",
      items: [
        {
          title: "Event planning and organising",
          description: "Concept, budget, venue shortlist and bookings, vendor list, run of show and permits. A back-up plan for every risk we can see coming.",
          icon: "calendar",
        },
        {
          title: "End-to-end event production",
          description: "One contact from the first call to the final invoice. On the day, our team runs setup, guest flow, stage, sound and the schedule, then the wrap-up.",
          icon: "video",
        },
        {
          title: "Sponsorship management",
          description: "We work out what your event can offer sponsors, build tiers (title, associate, category), write and design the deck and pitch to brands. We make sure every sponsor gets what was promised and send them a report after the event.",
          icon: "award",
        },
        {
          title: "Event branding",
          description: "Event identity, stage, backdrops, signage, badges, merchandise, social templates and screen visuals. One look from the venue to your feed.",
          icon: "image",
        },
        {
          title: "Promotion and content",
          description: "Ticket and registration ads on Meta, Google and LinkedIn, live social coverage on the day, photo and video crews, and the highlight reel and recap posts after.",
          icon: "share",
        },
      ],
    },
    {
      kind: "process",
      heading: "How does event planning with EyeLevel work?",
      intro: "Five steps. We get your sign-off at each one.",
      steps: [
        {
          title: "Discovery call",
          description: "Your event, guests, goals and date. After the call we share a plan and a quote.",
        },
        {
          title: "Plan and budget",
          description: "Venue options, vendors, the run of show and a sponsorship plan if you need one.",
        },
        {
          title: "Build-up",
          description: "Branding, sponsor pitches, promotion, registrations, vendor bookings and rehearsals.",
        },
        {
          title: "Event day",
          description: "We run the floor, the stage and the crew. You host your guests.",
        },
        {
          title: "After the event",
          description: "Highlight reel, photos, recap posts and sponsor reports, then a short review of what worked.",
        },
      ],
    },
    {
      kind: "table",
      id: "should-you-run-the-event-in-house",
      heading: "Should you run the event in-house or hire an event company?",
      headingUnderline: "in-house",
      intro: "Keep it in-house if the event is small, the guests are internal and someone on your team has done it before. When sponsors, paying guests, press or several vendors are involved, hire an event management company. That’s where small mistakes get expensive.",
      columns: [
        "",
        "Doing it in-house",
        "Hiring EyeLevel",
      ],
      rows: [
        [
          "Vendors",
          "Your team finds and chases each one",
          "One contact, vendors we’ve worked with",
        ],
        [
          "Sponsors",
          "Usually none, or brands you already know",
          "We handle the deck, pitching and delivery",
        ],
        [
          "Promotion",
          "Posts on your own pages",
          "Paid campaigns for tickets or registrations",
        ],
        [
          "Content after the event",
          "Phone photos",
          "Highlight reel, photos and recap posts",
        ],
        [
          "On the day",
          "Your team works instead of hosting",
          "Your team hosts while we run the floor",
        ],
      ],
      startWith: 2,
    },
    {
      kind: "case",
      id: "how-we-ran-tnppl-season-2-a",
      heading: "How we ran TNPPL Season 2, a 12-team pickleball league",
      paragraphs: [
        "TNPPL Season 2 brought 12 teams to Express Avenue Mall in Chennai in September 2026, with Cavin’s as title sponsor. EyeLevel ran the league: branding, team and sponsor decks, venue management, match-day operations and live production. We also ran TNPA’s Instagram through the season. The account went from 3 posts a month to 210 in September, and TNPA’s reels drew 3.7 million views. [Read the TNPA case study](/case-studies/tnpa-social-media).",
      ],
      image: brand6Image,
    },
    {
      kind: "story",
      id: "why-clients-pick-eyelevel-for-events",
      heading: "Why clients pick EyeLevel for events",
      paragraphs: [
        "Most event companies focus on the venue. Most marketing agencies have never run an event on the ground. EyeLevel does both, and plans the event and its marketing together from the start.",
      ],
      points: [
        {
          description: "We’ve run a full league as well as one-day events: teams, fixtures, sponsors, broadcast and fan content.",
        },
        {
          description: "Sponsor decks, ads, branding, video and social media are done in-house in Chennai.",
        },
        {
          description: "Akmal Rahman spent 15 years on the client side across India, the US, the UK and the UAE. We know how clients want events planned and reported.",
        },
      ],
      layout: "columns",
    },
    {
      kind: "cost",
      id: "what-is-the-cost-of-event-management",
      heading: "What is the cost of event management in Chennai?",
      paragraphs: [
        "Five things change the quote most:",
      ],
      factors: [
        "The type of event",
        "The number of guests",
        "The venue and city",
        "The scale of stage and production",
        "Whether you need sponsorship, promotion or video on top",
      ],
      after: [
        "Tell us what you’re planning. We’ll share a quote and a plan after a quick call.",
      ],
      cta: {
        label: "Plan my event",
        href: "#service-lead-form-final",
      },
    },
  ],
  faqHeading: "Event management FAQs",
  faqs: [
    {
      question: "What are the top event management companies in Chennai?",
      answer: "Chennai has many event companies, from wedding planners to large corporate production houses. EyeLevel Growth Studio is a Chennai event management company that also runs the marketing: we ran the 12-team TNPPL Season 2 at Express Avenue Mall, including sponsors, branding, live production and social content. Pick a company that has run an event like yours.",
    },
    {
      question: "What does an event management company do?",
      answer: "It plans, books and runs your event: concept, budget, venue, vendors, branding, staffing and the schedule on the day. EyeLevel also handles the marketing, from sponsor pitches and ticket campaigns to photos, videos and recap content.",
    },
    {
      question: "What is the cost of event management?",
      answer: "It depends on the type of event, guest count, venue, production and whether you need sponsorship or promotion. Every event is different, so EyeLevel quotes per event after a short call. Share your event type, guest count and city, and we’ll send a quote.",
    },
    {
      question: "Do you manage sports events and tournaments?",
      answer: "Yes. EyeLevel ran TNPPL Season 2, a 12-team pickleball league at Express Avenue Mall in Chennai. We handled league branding, sponsors, venue operations, live production and fan content, and we take on tournaments, corporate sports days and full-season leagues.",
    },
    {
      question: "Do you organise award ceremonies and corporate events?",
      answer: "Yes. EyeLevel runs award nights, annual days, dealer meets, offsites and launches, with stage, screen content, anchors, photo and video. We also make the films and social content around the event.",
    },
    {
      question: "How do you get sponsors for an event?",
      answer: "Show brands who will attend and what they get in return. EyeLevel builds sponsorship tiers, prepares a deck with audience and reach details, and pitches to brands that fit. We send sponsors a report after the event, so they have a reason to come back.",
    },
    {
      question: "When should I start planning an event?",
      answer: "As soon as you’re discussing the date and venue. Larger events with sponsors, travel or a public audience need more preparation than an internal meet. On the first call EyeLevel tells you what’s possible for your date and what needs to be locked first.",
    },
    {
      question: "What is the difference between an event planner and an event management company?",
      answer: "An event planner usually handles ideas, budget and bookings. An event management company also has its own team to run the day and fix problems as they come up. EyeLevel does both, plus marketing and content.",
    },
    {
      question: "Can you promote the event and sell tickets or registrations?",
      answer: "Yes. EyeLevel runs paid campaigns on Meta, Google and LinkedIn, sets up your registration or ticket page and posts in the lead-up. We cover the event live, then turn the footage into a highlight reel and recap posts.",
    },
    {
      question: "Do you only do events in Chennai?",
      answer: "No. EyeLevel is based in Chennai and works with clients across India. For events outside Chennai, our core team travels and works with trusted local vendors.",
    },
  ],
  form: {
    submitLabel: "Plan my event",
    leadSource: "service-event-management",
    fields: [
      {
        label: "Event type",
        type: "select",
        options: [
          "Sports league or tournament",
          "Corporate event",
          "Award night",
          "Launch",
          "Conference or exhibition",
          "Other",
        ],
        inShortForm: true,
      },
      {
        label: "City",
        type: "text",
      },
      {
        label: "Expected guests",
        type: "text",
      },
      {
        label: "Budget range",
        type: "text",
        placeholder: "A rough range is fine",
      },
    ],
  },
  finalCta: {
    heading: "Tell us about your event",
    description: [
      "Tell us the kind of event, the city and roughly how many guests. We’ll share our ideas and a quote.",
      "Prefer WhatsApp? Message [+91 97890 99499](https://wa.me/919789099499), or [book a free 30-minute call](/booking).",
    ],
  },
  mobileBar: {
    whatsappMessage: "Hi, I’d like to talk about an event",
    ctaLabel: "Get a quote",
  },
  related: [
    {
      label: "Case study",
      links: [
        {
          label: "Tamil Nadu Pickleball Association",
          href: "/case-studies/tnpa-social-media",
        },
      ],
    },
    {
      label: "Services",
      links: [
        {
          label: "Social media management",
          href: "/services/social-media-management",
        },
        {
          label: "AI video production",
          href: "/services/ai-video-production",
        },
        {
          label: "Performance marketing",
          href: "/services/performance-marketing",
        },
      ],
    },
    {
      label: "Free tools",
      links: [
        {
          label: "Event budget planner",
          href: "/tools/event-budget-planner/",
        },
      ],
    },
  ],
};
