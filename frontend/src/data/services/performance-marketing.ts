import crofunneldesign1Image from "@/assets/pages/services/crofunneldesign_1.webp";
import seoSocialImage from "@/assets/pages/services/seo-social.webp";
import linkedinAdsImage from "@/assets/pages/services/showcase/linkedin-ads.webp";
import { clientBrands } from "@/data/clientBrands";
import type { ServicePageContent } from "@/types/serviceLanding";

export const performanceMarketingContent: ServicePageContent = {
  identity: {
    slug: "performance-marketing",
    name: "Performance marketing",
    eyebrow: "Performance marketing",
  },
  seo: {
    title: "Performance Marketing Agency in Chennai | EyeLevel",
    description: "Google Ads, Meta ads and LinkedIn ads run by one Chennai team, tracked to the sale. One Meta campaign brought Da One Sports 1,283 enquiries. Talk to us.",
    canonicalPath: "/services/performance-marketing",
    keywords: [
      "performance marketing agency in Chennai",
      "digital marketing agency in Chennai",
      "digital marketing company in Chennai",
      "Google Ads agency in Chennai",
      "Meta ads agency in Chennai",
      "PPC management company",
      "lead generation agency",
    ],
    serviceTypes: [
      "Google Ads Management",
      "Meta Ads Management",
      "LinkedIn Ads Management",
      "Ad Landing Pages",
      "Conversion Tracking",
    ],
    areaServed: [
      "Chennai",
      "India",
      "United Arab Emirates",
      "United States",
    ],
  },
  hero: {
    heading: "Performance marketing agency in Chennai",
    headingUnderline: "in Chennai",
    line: "Google, Meta and LinkedIn ads run by one Chennai team, tracked from the first click to the sale.",
    video: "performance-marketing",
    intro: {
      text: "EyeLevel Growth Studio is a performance marketing agency in Chennai. We plan, build and run Google Ads, Meta ads and LinkedIn ads for brands in India, the UAE and the US, and we track every campaign from the first click to the sale. For Da One Sports, one Meta lead campaign brought in 1,283 parent enquiries. Book a free 30-minute call to start.",
      points: [
        "One team for Google, Meta and LinkedIn",
        "Flat monthly fee, not a percentage of your ad spend",
        "Tracking in place before you spend a rupee",
      ],
    },
    ctaLabel: "Get a free ad account review",
  },
  clients: {
    heading: "Brands we’ve run ads for",
    brands: [
      clientBrands.daOne,
      clientBrands.rightHospitals,
      clientBrands.herWill,
      clientBrands.vertx,
    ],
  },
  sections: [
    {
      kind: "story",
      id: "what-does-a-performance-marketing-agency-do",
      heading: "What does a performance marketing agency do?",
      paragraphs: [
        "A performance marketing agency runs paid ads and judges them on numbers you can count: leads, sales, booked calls, app installs. You pay Google, Meta or LinkedIn to show the ads. Our job is to make that money come back with more.",
        "At EyeLevel, one team handles the media plan, the ad creative, the landing page, the tracking and the weekly changes. You don’t brief a design agency, a developer and a media buyer separately and hope they talk to each other.",
      ],
      mascot: "home/plan",
    },
    {
      kind: "features",
      features: [
        {
          id: "google-ads-agency-in-chennai",
          heading: "Google Ads agency in Chennai",
          paragraphs: [
            "Google Ads reaches people who are already searching. When someone types “knee replacement hospital in Chennai” or “buy linen kurta online”, your ad can show up at that moment.",
          ],
          details: [
            {
              title: "Google Ads campaigns we run",
              description: "Search, Performance Max, Shopping, YouTube and Demand Gen. We set up keywords and negative keywords, write the ads, and send your closed sales back to Google so it bids for buyers, not just clicks.",
            },
            {
              title: "Best for",
              description: "High-intent leads, e-commerce sales, local walk-ins and calls. Right Hospitals in Chennai uses Google Ads with us for patient enquiries.",
            },
          ],
          image: crofunneldesign1Image,
        },
        {
          id: "meta-ads-agency-in-chennai-facebook-instagram",
          heading: "Meta ads agency in Chennai (Facebook, Instagram, WhatsApp)",
          paragraphs: [
            "Meta ads create demand people didn’t know they had. Meta finds buyers by behaviour and interest, and most of the result comes down to the creative.",
          ],
          details: [
            {
              title: "Meta campaigns we run",
              description: "Lead form ads, click-to-WhatsApp ads and Advantage+ sales campaigns. We shoot and edit reels in-house, so we can test new ideas every week without waiting on a production house.",
            },
            {
              title: "Best for",
              description: "D2C brands, consumer services, local leads and WhatsApp conversations. This is how we brought in 1,283 enquiries for Da One Sports.",
            },
          ],
          image: seoSocialImage,
        },
        {
          id: "linkedin-ads-for-b2b-lead-generation",
          heading: "LinkedIn ads for B2B lead generation",
          paragraphs: [
            "LinkedIn reaches decision makers by job title, company and industry. Clicks cost more than on Meta, so we use LinkedIn when one deal is worth a lot.",
          ],
          details: [
            {
              title: "LinkedIn campaigns we run",
              description: "Lead Gen Form ads, Thought Leader Ads from your founder’s profile and Conversation Ads. Every lead goes straight to your CRM.",
            },
            {
              title: "Best for",
              description: "B2B, SaaS, enterprise services and hiring.",
            },
          ],
          image: linkedinAdsImage,
        },
      ],
    },
    {
      kind: "table",
      id: "which-ad-platform-is-right-for-you",
      heading: "Which ad platform is right for you?",
      intro: "For most brands, two of the three are enough.",
      columns: [
        "If you…",
        "Start with",
      ],
      rows: [
        [
          "Sell something people already search for",
          "Google Search ads",
        ],
        [
          "Sell a product that needs to be seen to be wanted",
          "Meta ads",
        ],
        [
          "Sell to companies, and one deal is worth a lot",
          "LinkedIn ads",
        ],
        [
          "Sell online with a product catalogue",
          "Google Shopping or Performance Max, plus Meta",
        ],
        [
          "Need leads on WhatsApp",
          "Meta click-to-WhatsApp ads",
        ],
      ],
      footerNote: "We’ll tell you which ones on the first call.",
    },
    {
      kind: "checklist",
      id: "what-you-get-when-eyelevel-runs-your",
      heading: "What you get when EyeLevel runs your ads",
      items: [
        "An audit of your Google, Meta and LinkedIn accounts, with a written list of fixes in order of priority",
        "A media plan that splits your budget by platform and funnel stage, with a target cost per lead or ROAS",
        "Campaign setup: account structure, audiences, keywords and negative keywords, bidding",
        "Ad creative made in-house: statics, carousels, 9:16 reels and copy for each platform",
        "A landing page built for the ad, with the form above the fold and a WhatsApp button",
        "Conversion tracking with GA4, Google Tag Manager, Meta Pixel with Conversions API, Google enhanced conversions and the LinkedIn Insight Tag",
        "Leads sent to your CRM, Google Sheet or WhatsApp with the campaign, ad and keyword attached",
        "Weekly optimisation of bids, budgets, search terms and creative",
        "A live dashboard and a monthly review call",
      ],
      outro: "Need video ads? [See AI video production](/services/ai-video-production).",
    },
    {
      kind: "process",
      heading: "How do we run a campaign, from first call to scale?",
      headingUnderline: "from first call to scale?",
      steps: [
        {
          title: "Discovery call and audit",
          description: "We go through your ad accounts, website and sales numbers and tell you what we see. If paid ads aren’t the right move yet, we’ll say so.",
        },
        {
          title: "Plan and tracking",
          description: "We write the media plan, set a target cost per lead, and install and test tracking before launch.",
        },
        {
          title: "Creative and landing page",
          description: "We make the first set of ads and the landing page and share them for your approval.",
        },
        {
          title: "Launch",
          description: "Campaigns go live on controlled budgets.",
        },
        {
          title: "Optimise",
          description: "We make changes every week. We stop what isn’t working and test new creative.",
        },
        {
          title: "Scale",
          description: "Budget moves to the campaigns that bring sales, and we add a second platform if it makes sense.",
        },
      ],
      closingCopy: "Every account is different, so we share the plan and schedule after the first call.",
      ctaText: "Book a free 30-minute call",
      ctaHref: "/booking",
    },
    {
      kind: "story",
      id: "how-do-we-track-ads-to-actual",
      heading: "How do we track ads to actual sales?",
      paragraphs: [
        "We set up tracking before any campaign goes live: GA4, Google Tag Manager, Meta’s Conversions API, Google enhanced conversions and the LinkedIn Insight Tag.",
        "Every lead lands in your CRM or a Google Sheet with its campaign, ad and keyword attached. When your sales team closes a lead, we send that back to the ad platforms. They learn which clicks turn into sales and find more people like them. That’s how you move from a cost per lead to a cost per sale you can explain in a board meeting.",
      ],
    },
    {
      kind: "work",
      id: "results-weve-brought-in",
      heading: "Results we’ve brought in",
      items: [
        {
          title: "Da One Sports, Gwalior: 1,283 parent enquiries from one campaign",
          description: "We ran Meta lead ads for the launch of Shikhar Dhawan’s first High Performance Centre. One campaign in May 2026 brought in 1,283 parent enquiries, and the cost per lead was 44% lower than the trial campaign before it. [Read the Da One Sports case study](/case-studies/da-one-sports).",
          image: "/case-studies/da-one-sports-thumb.jpg",
          href: "/case-studies/da-one-sports",
        },
        {
          title: "Right Hospitals, Chennai",
          description: "We run Google Ads for patient enquiries, backed by a doctor-led brand film we produced.",
        },
        {
          title: "VERTX, UAE",
          description: "We handle the website, SEO, Google Business Profile and Google Ads for a drone show company.",
        },
        {
          title: "Her Will",
          description: "We shot 24 reels, built ad landing pages around the new creative and ran Meta ads on top.",
        },
      ],
    },
    {
      kind: "story",
      id: "who-we-work-with",
      heading: "Who we work with",
      paragraphs: [
        "Any business that can count a lead or a sale. Our clients include hospitals, D2C brands, B2B companies, sports academies and leagues, and service businesses across India, the UAE and the US. We don’t tie ourselves to one industry. What decides results is the same everywhere: clean tracking, regular creative testing and honest reporting.",
      ],
    },
    {
      kind: "cost",
      id: "what-decides-the-cost-of-performance-marketing",
      heading: "What decides the cost of performance marketing?",
      paragraphs: [
        "Every ad account needs a different scope, so we quote after a short call. We don’t work from a rate card. Your quote depends on:",
      ],
      factors: [
        "How many platforms we run",
        "How much new creative you need each month",
        "Whether we build landing pages",
        "How much tracking work your website needs",
      ],
      after: [
        "You pay ad spend directly to Google, Meta or LinkedIn. EyeLevel charges a flat monthly fee for managing the campaigns.",
      ],
      cta: {
        label: "Book a free 30-minute call",
        href: "/booking",
      },
    },
    {
      kind: "founder",
      id: "a-note-from-akmal",
      heading: "A note from Akmal",
      quote: "“I spent 15 years on the client side, managing agencies across India, the US, the UK and the UAE. I’ve sat through enough reports that talk about impressions and never mention sales. That’s why our reports start with leads and revenue. And if a channel isn’t worth the money, we’ll tell you.”",
      attribution: "Akmal Rahman, EyeLevel Growth Studio",
    },
  ],
  faqHeading: "Questions people ask before hiring a performance marketing agency",
  faqs: [
    {
      question: "What does a performance marketing agency do?",
      answer: "It runs paid ads on Google, Meta and LinkedIn and is judged on leads and sales, not likes. EyeLevel handles the plan, ad creative, landing pages, tracking and weekly changes with one team in Chennai, so you can see what every rupee brought back.",
    },
    {
      question: "How much do agencies charge for Google Ads?",
      answer: "Agencies charge in different ways: a percentage of ad spend, a flat fee or a fee tied to results. EyeLevel charges a flat monthly fee quoted on your scope, and you pay Google directly for the ads. Book a free 30-minute call and we’ll send a quote for your account.",
    },
    {
      question: "What is the minimum ad budget to start?",
      answer: "There’s no single minimum. It depends on your market, the platform and what a lead is worth to you. On the first call, EyeLevel suggests a budget that gives your business a fair test and tells you if yours is too small.",
    },
    {
      question: "Google Ads or Meta ads: which is better for my business?",
      answer: "Google Ads works better when people already search for what you sell, like a hospital, a lawyer or a product name. Meta ads work better when you need to create demand with strong visuals, like a new D2C brand. Many EyeLevel clients run both: Google catches the demand that exists, Meta creates more.",
    },
    {
      question: "How soon will I see results from Google or Meta ads?",
      answer: "Google Search ads usually bring leads sooner, because they reach people already searching. Meta ads need a testing period before the cost per lead settles. EyeLevel reviews results every week and shares a realistic plan for your account after the first call.",
    },
    {
      question: "Do you run LinkedIn ads for B2B lead generation?",
      answer: "Yes. EyeLevel runs LinkedIn Lead Gen Form ads, Thought Leader Ads and Conversation Ads, targeted by job title, company size and industry. LinkedIn suits businesses where one customer is worth a lot, such as SaaS, IT services and enterprise sales.",
    },
    {
      question: "Will I own my ad accounts and data?",
      answer: "Yes. Your Google Ads, Meta Business Manager and LinkedIn Campaign Manager accounts stay in your name, and EyeLevel works on them through partner access. If you stop working with us, the accounts, pixels, audiences and data stay with you.",
    },
    {
      question: "Do you make the ad creatives too?",
      answer: "Yes. EyeLevel shoots and edits reels and makes statics and carousels in-house. We also make AI video ads when a shoot isn’t practical, so we can test new ads every week without waiting on another agency.",
    },
    {
      question: "Do you work with clients outside Chennai?",
      answer: "Yes. EyeLevel is based in Chennai and runs campaigns for brands across India, the UAE and the US, including Da One Sports in Gwalior and VERTX in the UAE. Most of the work happens over calls, shared dashboards and WhatsApp.",
    },
  ],
  form: {
    submitLabel: "Get a free ad account review",
    leadSource: "service-performance-marketing",
    fields: [
      {
        label: "Website",
        type: "text",
      },
      {
        label: "Platforms you run now",
        type: "multi",
        options: [
          "Google",
          "Meta",
          "LinkedIn",
          "None yet",
        ],
        inShortForm: true,
      },
      {
        label: "Monthly ad budget",
        type: "text",
        placeholder: "A rough range is fine",
      },
    ],
  },
  finalCta: {
    heading: "Send us your ad account. We’ll tell you what we’d fix.",
    description: [
      "30 minutes, no pitch deck. If ads aren’t the right move for you yet, we’ll say so.",
    ],
  },
  mobileBar: {
    whatsappMessage: "Hi, I’d like a review of my ad account",
    ctaLabel: "Get a free review",
  },
  related: [
    {
      label: "Case study",
      links: [
        {
          label: "Da One Sports",
          href: "/case-studies/da-one-sports",
        },
      ],
    },
    {
      label: "Services",
      links: [
        {
          label: "AI agents and agentic AI",
          href: "/services/agentic-ai",
        },
        {
          label: "ChatGPT ads",
          href: "/services/chatgpt-ads",
        },
        {
          label: "AI video production",
          href: "/services/ai-video-production",
        },
        {
          label: "Web development",
          href: "/services/web-development",
        },
      ],
    },
    {
      label: "Free tools",
      links: [
        {
          label: "Google Ads audit",
          href: "/tools/google-ads-audit/",
        },
        {
          label: "Google and Meta ads cost calculator",
          href: "/tools/ads-cost-calculator/",
        },
      ],
    },
  ],
};
