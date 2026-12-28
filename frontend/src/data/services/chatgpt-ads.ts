import { clientBrands } from "@/data/clientBrands";
import type { ServicePageContent } from "@/types/serviceLanding";

export const chatgptAdsContent: ServicePageContent = {
  identity: {
    slug: "chatgpt-ads",
    name: "ChatGPT ads",
    eyebrow: "ChatGPT ads",
  },
  seo: {
    title: "ChatGPT Ads Agency in Chennai and India | EyeLevel",
    description: "Want to advertise on ChatGPT in India? EyeLevel, a Chennai agency, checks your eligibility, writes the ads, sets up tracking and runs them. Talk to us.",
    canonicalPath: "/services/chatgpt-ads",
    keywords: [
      "ChatGPT ads agency in Chennai",
      "ChatGPT ads",
      "ChatGPT ads India",
      "ChatGPT ads agency in India",
      "advertise on ChatGPT",
      "OpenAI ads",
      "ChatGPT advertising",
    ],
    serviceTypes: [
      "ChatGPT Ads",
      "OpenAI Ads Manager Setup",
      "Prompt Research",
      "Context Hints",
      "OpenAI Pixel Tracking",
    ],
    areaServed: [
      "Chennai",
      "India",
    ],
  },
  hero: {
    heading: "ChatGPT ads agency in Chennai",
    headingUnderline: "in Chennai",
    line: "We check if your brand can advertise on ChatGPT, write the ads, set up tracking and run them for you.",
    video: "chatgpt-ads",
    intro: {
      text: "EyeLevel Growth Studio is a ChatGPT ads agency in Chennai. We help brands across India advertise on ChatGPT: we check if your category is allowed, write the context hints and ad copy, set up OpenAI Pixel tracking and manage bids every week. You get one report that puts ChatGPT next to your Google and Meta numbers. We already run Meta ads that brought Da One Sports 1,283 parent enquiries from one campaign.",
      points: [
        "India is live on OpenAI’s self-serve Ads Manager",
        "We run the account, so you don’t learn another ad platform",
        "We check your eligibility before you spend a rupee",
      ],
    },
    ctaLabel: "Check if ChatGPT ads fit your business",
  },
  clients: {
    heading: "Brands we run ads and growth for",
    brands: [
      clientBrands.daOne,
      clientBrands.rightHospitals,
      clientBrands.herWill,
      clientBrands.vertx,
      clientBrands.tnpa,
    ],
  },
  sections: [
    {
      kind: "story",
      id: "what-is-a-chatgpt-ad",
      heading: "What is a ChatGPT ad?",
      pointsIntro: "A few things worth knowing:",
      paragraphs: [
        "A ChatGPT ad is a sponsored card that shows below ChatGPT’s answer when your business fits what the person just asked. It carries your brand name, logo, a headline, a short description, images and one link. It’s labelled as sponsored and sits apart from the answer.",
      ],
      points: [
        {
          description: "Ads show to adults on the Free and Go plans. Plus, Pro, Business, Enterprise and Edu users don’t see them.",
        },
        {
          description: "The ad doesn’t change what ChatGPT says. OpenAI keeps the answer and the ad separate.",
        },
        {
          description: "Advertisers don’t see anyone’s chats. You get impressions, clicks and conversions, like any other ad platform.",
        },
        {
          description: "There are two main formats today: a single image, and a set of 4 to 6 square images that link to one page.",
        },
        {
          description: "You can pay for impressions, for clicks, or let the system optimise for a conversion such as a lead or a sale.",
        },
      ],
      after: [
        "Sources: OpenAI’s [ChatGPT Ads FAQ for advertisers](https://help.openai.com/en/articles/20001220-chatgpt-ads-faq-for-advertisers) and its [ad policies](https://openai.com/policies/ad-policies/).",
      ],
      mascot: "expert",
    },
    {
      kind: "pair",
      stories: [
        {
          id: "can-we-run-chatgpt-ads-in-india",
          heading: "Can we run ChatGPT ads in India?",
          paragraphs: [
            "Yes. India is on OpenAI’s list of countries where businesses can use the self-serve Ads Manager. Your business needs a legal entity in India to open an Indian account, and the account country and currency can’t be changed later. Some categories stay restricted in India (see below), so we check yours on the first call.",
          ],
        },
        {
          id: "why-are-brands-testing-chatgpt-ads-now",
          heading: "Why are brands testing ChatGPT ads now?",
          paragraphs: [
            "People now use ChatGPT the way they used to use the first page of Google. They ask “which CRM for a 20-person sales team” or “interior designers in Chennai for a 3BHK flat”, read the answer and decide. A ChatGPT ad puts you in that moment.",
            "It’s early. Fewer brands are bidding, so you can learn what works before your competitors arrive. It’s also early in the other sense: OpenAI says there are no industry benchmarks yet. So we treat the start as a test, with a budget cap and one clear question to answer.",
          ],
        },
      ],
    },
    {
      kind: "explorer",
      id: "what-does-eyelevel-do-when-we-run",
      heading: "What does EyeLevel do when we run your ChatGPT ads?",
      items: [
        {
          title: "Eligibility and policy check",
          description: "We read your category against OpenAI’s ad policies before anything else. Some categories are blocked outside the US.",
          icon: "shield",
        },
        {
          title: "Ads Manager setup",
          description: "Business verification, billing, user access, account country and currency. The country and currency can’t be changed later, so we get them right the first time.",
          icon: "layers",
        },
        {
          title: "Prompt research",
          description: "The real questions your buyers type into ChatGPT, grouped by intent. Think of it as keyword research, but for ChatGPT.",
          icon: "search",
        },
        {
          title: "Context hints",
          description: "The business context that tells ChatGPT when your ad is relevant. We write them, test them and rewrite the weak ones.",
          icon: "sparkles",
        },
        {
          title: "Ad creative",
          description: "Headlines, descriptions and images for single-image and multi-image ads, written to read like a useful next step for the buyer.",
          icon: "image",
        },
        {
          title: "Landing page",
          description: "A page that answers the same question the person just asked. Our web team builds it if you don’t have one. OpenAI reviews landing pages too, so it has to be clean.",
          icon: "code",
        },
        {
          title: "Tracking",
          description: "OpenAI Pixel on your site, Conversions API for server-side events, UTM tags, and a lead or purchase event tested before launch.",
          icon: "target",
        },
        {
          title: "Bids, budget and reporting",
          description: "Daily checks on spend, bids and which context hints trigger ads. One weekly report with ChatGPT, Google and Meta side by side, focused on leads and sales rather than clicks.",
          icon: "bar-chart",
        },
      ],
    },
    {
      kind: "process",
      heading: "How do ChatGPT ads work with EyeLevel? Five steps",
      headingUnderline: "Five steps",
      steps: [
        {
          title: "A short call",
          description: "You tell us what you sell and who buys it. We tell you if your category can run ChatGPT ads.",
        },
        {
          title: "Plan and prompt research",
          description: "Prompt map, context hints, budget and the one goal for the test.",
        },
        {
          title: "Build",
          description: "Ad copy, images, landing page and tracking. You approve everything before it goes live.",
        },
        {
          title: "Launch",
          description: "Campaigns go live with daily and total budget caps, so spend can’t run away.",
        },
        {
          title: "Weekly tuning, monthly review",
          description: "We adjust bids and hints every week. Once a month we sit with you and decide whether to spend more, change the approach or stop.",
        },
      ],
    },
    {
      kind: "story",
      id: "how-do-you-apply-for-chatgpt-ads",
      heading: "How do you apply for ChatGPT ads?",
      paragraphs: [
        "You sign up on OpenAI’s Ads Manager with your business details, verify the business and add billing. Then you create a campaign, write the context hints and ads, and add the OpenAI Pixel to your site. Ads go through review before they run. If you’d rather not do this yourself, EyeLevel sets up the account in your company’s name and runs it for you.",
      ],
    },
    {
      kind: "story",
      id: "can-my-business-advertise-on-chatgpt",
      heading: "Can my business advertise on ChatGPT?",
      paragraphs: [
        "Most businesses can, but not all. OpenAI’s ad policies block some categories outright and restrict others outside the US.",
      ],
      points: [
        {
          title: "Not allowed anywhere",
          description: "adult content and dating, alcohol and tobacco, gambling, political and government ads, recreational drugs, individual job listings, and individual property listings for rent or sale.",
        },
        {
          title: "Restricted outside the US",
          description: "healthcare and medicine, financial services and legal services are generally not allowed in India unless OpenAI approves them.",
        },
        {
          title: "Landing pages count too",
          description: "Your landing page must clearly name your business and match the ad. You can’t send people straight to Instagram or a WhatsApp chat.",
        },
      ],
      after: [
        "If ChatGPT ads aren’t open to your category, we’ll say so on the first call. The better move is then usually to get your brand named in ChatGPT’s answers through our [SEO, AEO and GEO](/services/seo-aeo-geo) work, which isn’t an ad and has no category block.",
        "Source: [OpenAI ad policies](https://openai.com/policies/ad-policies/), updated 9 December 2026.",
      ],
    },
    {
      kind: "table",
      id: "chatgpt-ads-google-ads-or-ai-search",
      heading: "ChatGPT ads, Google Ads or AI search (GEO)?",
      columns: [
        "",
        "ChatGPT ads",
        "Google Search ads",
        "AI search (GEO)",
      ],
      rows: [
        [
          "Where it shows",
          "Below a ChatGPT answer",
          "Above and below Google results",
          "Inside the AI answer itself",
        ],
        [
          "How it’s triggered",
          "Context of the conversation",
          "Keywords",
          "Your content and brand mentions",
        ],
        [
          "How you pay",
          "Impressions, clicks or conversion-optimised",
          "Mostly clicks",
          "No media cost, it’s content and SEO work",
        ],
        [
          "Best for",
          "Buyers comparing options",
          "Buyers searching for a product or service",
          "Being the brand the AI recommends",
        ],
      ],
      footerNote: "Most of our clients use more than one. We run Google and Meta ads and AI search too, so one team plans all three.",
      startWith: 1,
    },
    {
      kind: "cost",
      id: "what-shapes-the-cost-of-chatgpt-ads",
      heading: "What shapes the cost of ChatGPT ads?",
      paragraphs: [
        "ChatGPT ads run on an auction, so there’s no fixed rate card. What you pay depends on your category, how many brands bid for the same kind of questions, and how well your ad matches what the person asked.",
        "We’d rather understand your business before quoting. Tell us what you sell and who you want to reach, and we’ll come back with a plan that covers ad spend, our fee and what the test should prove.",
      ],
      cta: {
        label: "Check if ChatGPT ads fit your business",
        href: "#service-lead-form-final",
      },
    },
    {
      kind: "story",
      id: "why-eyelevel-for-chatgpt-ads",
      heading: "Why EyeLevel for ChatGPT ads?",
      paragraphs: [
        "ChatGPT ads are new for every agency. Nobody has years of case studies. What matters is the work around the ad: knowing what your buyer asks, building a page that answers it, and tracking where every lead came from and what it cost. That’s what we already do every week.",
      ],
      points: [
        {
          title: "Da One Sports, Gwalior",
          description: "We ran Meta lead ads for Shikhar Dhawan’s first High Performance Centre. One campaign brought in 1,283 parent enquiries. [Read the case study](/case-studies/da-one-sports).",
        },
        {
          title: "VERTX, UAE",
          description: "We run the website, SEO, Google Business Profile and ads for a drone show company.",
        },
        {
          title: "Right Hospitals, Chennai",
          description: "We run Google Ads for patient enquiries.",
        },
      ],
      after: [
        "Akmal Rahman, our co-founder, spent 15 years on the client side in India, the US, the UK and the UAE, hiring and managing agencies. He started EyeLevel to build the agency he’d have wanted to hire.",
      ],
      mascot: "home/enforce",
    },
  ],
  faqHeading: "ChatGPT ads FAQ",
  faqs: [
    {
      question: "What is a ChatGPT ads agency?",
      answer: "A ChatGPT ads agency sets up and manages your ads inside ChatGPT. That covers the OpenAI Ads Manager account, the context hints that decide when ads show, the ad copy and images, conversion tracking and weekly bid changes. EyeLevel does this from Chennai for brands across India, alongside Google, Meta and AI search work.",
    },
    {
      question: "Can we run ChatGPT ads in India?",
      answer: "Yes. India is on OpenAI’s list of countries for the self-serve Ads Manager. You need a legal entity in India to open an Indian account, and some categories, such as healthcare, finance and legal services, stay restricted. EyeLevel checks your eligibility on the first call.",
    },
    {
      question: "How much does it cost to advertise on ChatGPT?",
      answer: "ChatGPT ads are sold by auction, so there’s no fixed price. Cost depends on your category, the competition for the same buyer questions and how relevant your ad is. EyeLevel shares a costed plan, covering ad spend and our fee, once we know what you sell and who you want to reach.",
    },
    {
      question: "How do I apply for ChatGPT ads?",
      answer: "Sign up on OpenAI’s Ads Manager, verify your business, add billing and create your first campaign. Ads are reviewed before they run. EyeLevel can do all of this for you, in your company’s name.",
    },
    {
      question: "Who sees ChatGPT ads?",
      answer: "Logged-in adults on ChatGPT’s Free and Go plans may see ads. Users on Plus, Pro, Business, Enterprise and Edu don’t, and accounts identified as under 18 are excluded. Ads show only when the business fits the conversation, below the answer and labelled as sponsored.",
    },
    {
      question: "Do ChatGPT ads change ChatGPT’s answers?",
      answer: "No. OpenAI keeps the answer and the ad separate, and advertisers can’t pay to be named in the answer itself. To be named inside answers, you need AI search optimisation (GEO), which EyeLevel also runs. Ads and GEO work well together because both start from the same buyer questions.",
    },
    {
      question: "Can I run ChatGPT ads myself?",
      answer: "Yes, the Ads Manager is self-serve. Most brands hire an agency because the platform is new, the account country and currency can’t be changed after setup, and context hints and tracking take testing to get right. EyeLevel handles setup, creative, tracking and weekly optimisation.",
    },
    {
      question: "What do I need before I start ChatGPT ads?",
      answer: "A registered business, a website that clearly names it, a page the ad can send people to, and a way to track leads or sales on that page. If any of these are missing, EyeLevel builds the landing page and sets up OpenAI Pixel tracking as part of the work.",
    },
    {
      question: "Which businesses are not allowed to advertise on ChatGPT?",
      answer: "Adult content and dating, alcohol and tobacco, gambling, political ads, recreational drugs, single job listings and single property listings are blocked everywhere. Healthcare, finance and legal services are restricted outside the US. EyeLevel tells you on the first call if your category qualifies.",
    },
    {
      question: "What are context hints in ChatGPT ads?",
      answer: "Context hints are short descriptions of your business and the situations where your ad is useful. ChatGPT uses them to decide which conversations your ad fits. They work a bit like keywords, and good ones take testing, which is why EyeLevel reviews them every week.",
    },
    {
      question: "How do I track leads from ChatGPT ads?",
      answer: "Add the OpenAI Pixel to your website, send server-side events through the Conversions API and tag every link with UTMs. EyeLevel tests the lead or purchase event before launch, so each enquiry shows up next to your Google and Meta numbers.",
    },
  ],
  form: {
    submitLabel: "Check if ChatGPT ads fit your business",
    leadSource: "service-chatgpt-ads",
    fields: [
      {
        label: "Website",
        type: "text",
      },
      {
        label: "What do you sell?",
        type: "text",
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
    heading: "Find out if ChatGPT ads fit your business",
    description: [
      "Tell us what you sell and who buys it. On a short call we’ll tell you if your category can run ChatGPT ads, what a sensible test looks like, and whether Google or AI search would serve you better first. Pricing and the plan come after that call.",
      "Prefer WhatsApp? Message us on [+91 97890 99499](https://wa.me/919789099499) or [book a free 30-minute call](/booking).",
    ],
  },
  mobileBar: {
    whatsappMessage: "Hi, I’d like to know if ChatGPT ads fit my business",
    ctaLabel: "Check eligibility",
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
          label: "SEO, AEO and GEO",
          href: "/services/seo-aeo-geo",
        },
        {
          label: "Performance marketing",
          href: "/services/performance-marketing",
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
          label: "ChatGPT ads checker",
          href: "/tools/chatgpt-ads-checker/",
        },
      ],
    },
  ],
};
