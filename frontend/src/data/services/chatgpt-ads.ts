import { clientBrands } from "@/data/clientBrands";
import type { ServiceLandingContent } from "@/types/serviceLanding";

export const chatgptAdsContent: ServiceLandingContent = {
  identity: {
    slug: "chatgpt-ads",
    name: "ChatGPT ads",
    category: "Marketing",
    eyebrow: "ChatGPT ads",
  },
  seo: {
    title: "ChatGPT Ads Agency in India | EyeLevel Growth Studio",
    description:
      "EyeLevel plans, sets up and runs ChatGPT ads for brands in India. Context hints, ad copy, OpenAI Pixel tracking and one weekly report. Talk to us.",
    canonicalPath: "/services/chatgpt-ads",
    dateModified: "2026-12-19",
  },
  schema: {
    serviceName: "ChatGPT Ads",
    serviceDescription:
      "EyeLevel plans, sets up and runs ChatGPT ads for brands in India. Context hints, ad copy, OpenAI Pixel tracking and one weekly report. Talk to us.",
    serviceTypes: [
      "ChatGPT Ads",
      "OpenAI Ads Manager Setup",
      "Prompt Research",
      "Context Hints",
      "OpenAI Pixel Tracking",
    ],
    areaServed: ["Chennai", "India"],
  },
  hero: {
    heading: "ChatGPT ads agency in India",
    directAnswer:
      "EyeLevel Growth Studio is a Chennai agency that plans, sets up and runs ChatGPT ads for brands in India. We check if your category is allowed, write the context hints and ad copy, set up OpenAI Pixel tracking, and manage bids every week. You get one report that puts ChatGPT next to your Google and Meta numbers.",
    highlights: [
      "India is live on OpenAI's self-serve Ads Manager.",
      "We manage your account. You don't have to learn another ad platform.",
      "We check your eligibility before you spend a rupee.",
    ],
    ctaLabel: "Check if ChatGPT ads fit your business",
  },
  clients: {
    heading: "Brands we've worked with",
    brands: [
      clientBrands.rightHospitals,
      clientBrands.herWill,
      clientBrands.vertx,
      clientBrands.tnpa,
    ],
  },
  optionalSections: [
    {
      id: "what-is-a-chatgpt-ad",
      placement: "after-hero",
      heading: "What is a ChatGPT ad?",
      intro:
        "A ChatGPT ad is a sponsored card that shows below ChatGPT's answer when your business fits what the person just asked. It carries your brand name, logo, a headline, a short description, images and one link. It's labelled as sponsored and sits apart from the answer.",
      itemsIntro: "A few things worth knowing:",
      outro: [
        "Sources: OpenAI's [ChatGPT Ads FAQ for advertisers](https://help.openai.com/en/articles/20001220-chatgpt-ads-faq-for-advertisers) and [ad policies](https://openai.com/policies/ad-policies/).",
      ],
      layout: "checklist",
      items: [
        {
          title: "Free and Go plans only",
          description:
            "Ads show to adults on the Free and Go plans. Plus, Pro, Business, Enterprise and Edu users don't see them.",
        },
        {
          title: "Separate from the answer",
          description:
            "The ad doesn't change what ChatGPT says. OpenAI keeps the answer and the ad separate.",
        },
        {
          title: "Private chats",
          description:
            "Advertisers don't see anyone's chats. You get impressions, clicks and conversions, like any other ad platform.",
        },
        {
          title: "Two main formats",
          description:
            "There are two main formats today: a single image, and a set of 4 to 6 square images that all link to one page.",
        },
        {
          title: "Bidding options",
          description:
            "You can pay for impressions, for clicks, or let the system optimise for a conversion such as a lead or a purchase.",
        },
      ],
    },
    {
      id: "eligibility-rules",
      placement: "after-process",
      heading: "Can my business advertise on ChatGPT?",
      intro:
        "Most businesses can, but not all. OpenAI's ad policies block some categories outright and restrict others outside the US.",
      outro: [
        "If ChatGPT ads aren't open to your category, we'll say so on the first call. Usually the better move is to get your brand named in ChatGPT's answers through our [AI search (GEO) work](/services/seo-aeo-geo), which isn't an ad and has no category block.",
        "Source: [OpenAI ad policies](https://openai.com/policies/ad-policies/), updated 9 December 2026.",
      ],
      layout: "grid",
      items: [
        {
          title: "Not allowed anywhere",
          description:
            "adult content and dating, alcohol and tobacco, gambling, political and government ads, recreational drugs, individual job listings, and individual property listings for rent or sale.",
        },
        {
          title: "Restricted outside the US",
          description:
            "healthcare and medicine, financial services and legal services are generally not allowed in India unless OpenAI approves them.",
        },
        {
          title: "Landing pages count too",
          description:
            "Your landing page must clearly name your business and match the ad. You can't send people straight to Instagram or a WhatsApp chat.",
        },
      ],
    },
  ],
  deliverables: {
    heading: "What we do when we run your ChatGPT ads",
    intro: "Our team runs the whole thing. You don't have to figure out a new ad platform on your own.",
    items: [
      {
        title: "Eligibility and policy check",
        description:
          "We read your category against OpenAI's ad policies before anything else. Some categories are blocked outside the US (more on that below).",
        icon: "shield",
      },
      {
        title: "Ads Manager setup",
        description:
          "Business verification, billing, user access, account country and currency. The country and currency can't be changed later, so we get them right at setup.",
        icon: "target",
      },
      {
        title: "Prompt research",
        description:
          "The real questions your buyers type into ChatGPT, grouped by intent. Think of it as keyword research, but for ChatGPT.",
        icon: "search",
      },
      {
        title: "Context hints",
        description:
          "The business context that tells ChatGPT when your ad is relevant. We write them, test them and rewrite the weak ones.",
        icon: "sparkles",
      },
      {
        title: "Ad creative",
        description:
          "Headlines, descriptions and images for single-image and multi-image ads, written to read like a useful next step for the buyer.",
        icon: "layers",
      },
      {
        title: "Landing page",
        description:
          "A page that answers the same question the person just asked. Our web team builds it if you don't have one. OpenAI reviews landing pages too, so it has to be clean.",
        icon: "code",
      },
      {
        title: "Tracking",
        description:
          "OpenAI Pixel on your site, Conversions API for server-side events, UTM tags, and a lead or purchase event tested before launch.",
        icon: "bar-chart",
      },
      {
        title: "Bids and budget",
        description:
          "Daily checks on spend, bids and the context hints that are and aren't triggering ads.",
        icon: "zap",
      },
      {
        title: "Reporting",
        description:
          "One weekly report with ChatGPT, Google and Meta side by side, focused on leads and sales rather than clicks.",
        icon: "check",
      },
    ],
  },
  process: {
    heading: "How it works",
    steps: [
      {
        stepNumber: 1,
        title: "A short call",
        description:
          "You tell us what you sell and who buys it. We tell you if your category can run ChatGPT ads.",
      },
      {
        stepNumber: 2,
        title: "Plan and prompt research",
        description:
          "Prompt map, context hints, budget and the one goal for the test.",
      },
      {
        stepNumber: 3,
        title: "Build",
        description:
          "Ad copy, images, landing page and tracking. You approve everything before it goes live.",
      },
      {
        stepNumber: 4,
        title: "Launch",
        description:
          "Campaigns go live with daily and total budget caps, so spend can't run away.",
      },
      {
        stepNumber: 5,
        title: "Weekly tuning, monthly review",
        description:
          "We adjust bids and hints every week. Once a month we sit down with you and decide whether to spend more, change the approach or stop.",
      },
    ],
  },
  quoteFactors: {
    heading: "What shapes your quote",
    intro:
      "ChatGPT ads run on an auction, so there's no fixed rate card. What you pay depends on your category, how many brands are bidding for the same kind of questions, and how well your ad matches what the person asked.",
    factorsInIntro: true,
    factors: [
      {
        title: "Category eligibility",
        description: "Your category.",
      },
      {
        title: "Competition for buyer questions",
        description: "How many brands are bidding for the same kind of questions.",
      },
      {
        title: "Ad relevance",
        description: "How well your ad matches what the person asked.",
      },
    ],
    closingCopy:
      "We'd rather understand your business before quoting. Tell us what you sell and who you want to reach, and we'll come back with a plan that covers ad spend, our fee and what the test should prove.",
    ctaText: "Check if ChatGPT ads fit your business",
  },
  faqHeading: "ChatGPT ads FAQ",
  faqs: [
    {
      question: "What is a ChatGPT ads agency?",
      answer:
        "A ChatGPT ads agency sets up and manages your ads inside ChatGPT for you. That covers the OpenAI Ads Manager account, the context hints that decide when ads show, the ad copy and images, conversion tracking, and weekly bid changes. EyeLevel does this for brands in India from Chennai, alongside Google, Meta and AI search work.",
    },
    {
      question: "Are ChatGPT ads available in India?",
      answer:
        "Yes. India is on OpenAI's list of countries where businesses can use the self-serve Ads Manager. Your business needs a legal entity in India to open an Indian account, and some categories such as healthcare, finance and legal services stay restricted. EyeLevel checks your eligibility on the first call.",
    },
    {
      question: "How much do ChatGPT ads cost?",
      answer:
        "ChatGPT ads are sold by auction, so there's no fixed price. Cost depends on your category, the competition for the same buyer questions and how relevant your ad is. EyeLevel shares a costed plan, covering ad spend and our fee, once we know what you sell and who you want to reach.",
    },
    {
      question: "Who sees ChatGPT ads?",
      answer:
        "Logged-in adults on ChatGPT's Free and Go plans may see ads. Users on Plus, Pro, Business, Enterprise and Edu don't, and accounts identified as under 18 are excluded. Ads show only when the business fits the conversation, below ChatGPT's answer and labelled as sponsored.",
    },
    {
      question: "Do ChatGPT ads change ChatGPT's answers?",
      answer:
        "No. OpenAI keeps the answer and the ad separate, and advertisers can't pay to be mentioned in the answer itself. To be named inside answers, you need AI search optimisation (GEO), which EyeLevel also runs. Ads and GEO work well together because both start from the same buyer questions.",
    },
    {
      question: "Can I run ChatGPT ads myself?",
      answer:
        "Yes. OpenAI's Ads Manager is self-serve. Most brands hire an agency because the platform is new, the account country and currency can't be changed after setup, and context hints and tracking take testing to get right. EyeLevel handles setup, creative, tracking and weekly optimisation so your team doesn't have to.",
    },
    {
      question: "What do I need before I start ChatGPT ads?",
      answer:
        "You need a registered business, a website that clearly names it, and a page the ad can send people to. You also need a way to track leads or sales on that page. If any of these are missing, EyeLevel builds the landing page and sets up OpenAI Pixel tracking as part of the work.",
    },
  ],
  form: {
    messagePlaceholder: "Tell us what you sell and who buys it...",
    submitLabel: "Check if ChatGPT ads fit your business",
    leadSource: "service-chatgpt-ads",
  },
  finalCta: {
    heading: "Find out if ChatGPT ads fit your business",
    description:
      "Tell us what you sell and who buys it. On a short call we'll tell you if your category can run ChatGPT ads, what a sensible test looks like, and whether Google or AI search would serve you better first. Pricing and the plan come after that call.",
  },
};
