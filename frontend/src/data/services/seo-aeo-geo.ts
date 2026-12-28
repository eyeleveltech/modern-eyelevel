import { clientBrands } from "@/data/clientBrands";
import type { ServicePageContent } from "@/types/serviceLanding";

export const seoAeoGeoContent: ServicePageContent = {
  identity: {
    slug: "seo-aeo-geo",
    name: "SEO, AEO and GEO",
    eyebrow: "SEO · AEO · GEO",
  },
  seo: {
    title: "SEO Company in Chennai for Google and AI Search | EyeLevel",
    description: "Get found on Google, Bing, ChatGPT, Perplexity and AI Overviews. EyeLevel, a Chennai SEO, AEO and GEO agency, fixes your site and content. Free audit.",
    canonicalPath: "/services/seo-aeo-geo",
    keywords: [
      "SEO company in Chennai",
      "generative engine optimization",
      "GEO services",
      "AEO services",
      "AEO agency",
      "AI SEO agency in Chennai",
      "SEO services in Chennai",
      "AI search optimization agency",
      "technical SEO services",
      "local SEO services",
    ],
    serviceTypes: [
      "Search Engine Optimisation (SEO)",
      "Answer Engine Optimisation (AEO)",
      "Generative Engine Optimisation (GEO)",
      "Technical SEO",
      "Local SEO",
    ],
    areaServed: [
      "Chennai",
      "India",
      "United Arab Emirates",
    ],
  },
  hero: {
    heading: "SEO company in Chennai",
    headingUnderline: "in Chennai",
    line: "Get found on Google and Bing, and named in AI answers from ChatGPT, Gemini and Perplexity.",
    video: "seo-aeo-geo",
    intro: {
      text: "EyeLevel Growth Studio is an SEO, AEO and GEO company in Chennai. We help businesses rank on Google and Bing and get named in AI answers from ChatGPT, Gemini, Perplexity and Google AI Overviews. We fix technical issues, rewrite pages so AI tools can quote them, and build your presence on the listings these tools check. For VERTX in the UAE, we built the site, the SEO and the Google Business Profile.",
      points: [
        "One team for Google, Bing and AI visibility",
        "Every page rewritten by people, not pasted from a tool",
        "A monthly report showing where AI tools mention you",
      ],
    },
    ctaLabel: "Get a free AI visibility check",
  },
  clients: {
    heading: "Brands we’ve worked with",
    brands: [
      clientBrands.vertx,
      clientBrands.vilaasa,
      clientBrands.voso,
      clientBrands.rightHospitals,
      clientBrands.tnpa,
    ],
  },
  sections: [
    {
      kind: "story",
      id: "what-is-geo-generative-engine-optimization",
      heading: "What is GEO (generative engine optimization)?",
      paragraphs: [
        "GEO is the work of getting your brand named and linked inside AI answers from ChatGPT, Gemini, Claude, Perplexity and Copilot. When someone asks “best physiotherapy clinic in Anna Nagar” or “which agency makes AI ads in Chennai”, the AI names a few businesses. GEO is how you become one of them.",
        "It comes down to three things: AI tools must be able to read your site, your pages must answer real questions clearly, and other trusted sites must mention you. GEO searches in India are growing fast, and few agencies in Chennai offer it yet.",
      ],
      mascot: "read",
    },
    {
      kind: "table",
      id: "geo-vs-seo-vs-aeo-whats-the",
      heading: "GEO vs SEO vs AEO: what’s the difference?",
      intro: "SEO helps your pages rank on Google and Bing. AEO (answer engine optimisation) helps your answers get picked for featured snippets, AI Overviews and voice results. GEO helps your brand get named in AI chat answers.",
      columns: [
        "",
        "SEO",
        "AEO",
        "GEO",
      ],
      rows: [
        [
          "Where you show up",
          "Google and Bing results",
          "Featured snippets, AI Overviews, voice assistants",
          "ChatGPT, Gemini, Claude, Perplexity, Copilot answers",
        ],
        [
          "What wins",
          "Relevance, links, site health",
          "A clear, direct answer near the top of the page",
          "Facts, sources and brand mentions across the web",
        ],
        [
          "How we measure it",
          "Rankings, clicks, leads",
          "Snippet and AI Overview wins",
          "Citations and mentions in AI answers",
        ],
      ],
      footerNote: "Most of the work is shared: a fast site bots can read, pages that answer questions in the first two lines, and mentions on sites people trust. All three matter now, because many buyers read the AI answer and never scroll to the blue links.",
      startWith: 3,
    },
    {
      kind: "explorer",
      id: "services",
      heading: "Our SEO, AEO and GEO services",
      items: [
        {
          title: "Technical SEO services",
          description: "Speed, mobile, broken links, redirects, sitemaps, robots.txt, crawler access for AI bots and schema markup checked against what each page says.",
          icon: "zap",
        },
        {
          title: "Local SEO services",
          description: "Google Business Profile, Bing Places and Apple Business Connect set up and kept active: categories, services, photos, posts and reviews. This is what puts you in the map pack for “near me” searches.",
          icon: "map-pin",
        },
        {
          title: "Content and page rewrites",
          description: "Pages rewritten so the answer is in the first two lines, with real facts and a named author. New pages for questions your site doesn’t answer yet.",
          icon: "pen",
        },
        {
          title: "AEO: answers for snippets and AI Overviews",
          description: "Question-style headings, short direct answers and FAQ blocks that Google can lift into its summaries.",
          icon: "message",
        },
        {
          title: "GEO: AI search optimisation",
          description: "Access for ChatGPT’s OAI-SearchBot and Bing, an llms.txt file listing your key pages, and mentions on the directories, review sites and media AI tools trust.",
          icon: "sparkles",
        },
        {
          title: "Bing and Copilot",
          description: "Bing Webmaster Tools, IndexNow and Bing’s AI performance report, which shows when Copilot cites you.",
          icon: "search",
        },
        {
          title: "Reporting",
          description: "A monthly report on rankings, traffic, leads and AI citations, and a call to go through it.",
          icon: "bar-chart",
        },
      ],
    },
    {
      kind: "story",
      id: "where-will-customers-find-you",
      heading: "Where will customers find you?",
      paragraphs: [
        "Your buyers look in eight places before they call. We work on all eight.",
      ],
      points: [
        {
          title: "Google Search",
          description: "We go after the searches that bring enquiries, not keywords that only look good in a report.",
        },
        {
          title: "Google AI Overviews and AI Mode",
          description: "Pages written so Google can pick up your answers.",
        },
        {
          title: "ChatGPT search",
          description: "ChatGPT searches with its own crawler, OAI-SearchBot, and also uses Bing’s index. We make sure both can reach your site.",
        },
        {
          title: "Bing and Microsoft Copilot",
          description: "Bing Webmaster Tools and IndexNow, so new pages get picked up quickly.",
        },
        {
          title: "Perplexity, Gemini and Claude",
          description: "Clear pages they can quote, plus mentions on sites they trust.",
        },
        {
          title: "Google Business Profile and Maps",
          description: "For “near me” searches.",
        },
        {
          title: "Apple Maps and Bing Places",
          description: "Smaller, but plenty of iPhone and Windows searches start here.",
        },
        {
          title: "Directories and review sites",
          description: "Clutch, GoodFirms, Justdial, IndiaMART or wherever your buyers look. We keep your name, address and service wording the same everywhere, because AI tools check them against each other.",
        },
      ],
      after: [
        "Want a paid spot inside ChatGPT while the organic work builds? [See ChatGPT ads](/services/chatgpt-ads).",
      ],
      layout: "columns",
    },
    {
      kind: "process",
      heading: "How does an SEO, AEO and GEO project work?",
      intro: "Five steps. You see the plan before we change anything on your site.",
      steps: [
        {
          title: "Free AI visibility check",
          description: "We check your site and put your buyers’ questions into ChatGPT, Gemini and Perplexity. You see where you show up, and where a competitor shows up instead.",
        },
        {
          title: "Plan",
          description: "A list of the fixes and pages you need, with the ones most likely to bring enquiries at the top. You get the quote and schedule with it.",
        },
        {
          title: "Fix the base",
          description: "Technical issues, crawler access, schema, Search Console, Bing Webmaster Tools and your listings.",
        },
        {
          title: "Content and mentions",
          description: "We rewrite your key pages, add pages for missing questions and earn mentions on sites AI tools trust.",
        },
        {
          title: "Track and improve",
          description: "A monthly report and a call. We keep what works and change what doesn’t.",
        },
      ],
    },
    {
      kind: "story",
      id: "how-do-you-know-if-chatgpt-and",
      heading: "How do you know if ChatGPT and Google AI mention you?",
      paragraphs: [
        "The same way you track rankings: a fixed list of questions, checked every month. We run your buyers’ real questions through ChatGPT, Gemini, Perplexity and Google AI Overviews and record which businesses get named and linked.",
        "We add the platforms’ own data where it exists. Bing Webmaster Tools shows how often Copilot and Bing AI answers cite your pages. GA4 shows visits from chatgpt.com, perplexity.ai and gemini.google.com, and your form tells us which of those visits became leads.",
      ],
    },
    {
      kind: "story",
      id: "can-ai-agents-do-seo",
      heading: "Can AI agents do SEO?",
      paragraphs: [
        "AI tools can speed up parts of SEO: research, first drafts, checking pages for errors. They can’t decide what your buyers actually need to read, check facts about your business or earn trust from other sites. At EyeLevel we use AI where it saves time and keep people on strategy, writing and the final edit. Google doesn’t penalise content because AI was used, but it does push down thin pages produced in bulk.",
      ],
      mascot: "magic wand",
    },
    {
      kind: "story",
      id: "why-work-with-eyelevel-on-seo-aeo",
      heading: "Why work with EyeLevel on SEO, AEO and GEO?",
      paragraphs: [
        "Akmal Rahman spent 15 years on the client side across India, the US, the UK and the UAE. He paid agencies for SEO reports full of rankings that never turned into phone calls. At EyeLevel, we report on enquiries first.",
      ],
      points: [
        {
          description: "We run Google and Meta ads too, so we know which searches bring buyers and which only bring traffic.",
        },
        {
          description: "We build websites, so technical fixes get done, not just listed in an audit.",
        },
        {
          description: "Content is written by people who have listened to how you sell. No bulk AI articles.",
        },
        {
          description: "Fixes, content, listings and reporting sit with one team in Chennai.",
        },
      ],
    },
    {
      kind: "work",
      id: "sites-weve-built-and-optimised",
      heading: "Sites we’ve built and optimised",
      items: [
        {
          title: "VERTX, UAE",
          description: "VERTX runs drone light shows. We built the website, set up SEO and the Google Business Profile, and run the ads, so people searching for drone shows in the UAE find VERTX on Google and on Maps.",
        },
        {
          title: "Vilaasa Estates",
          description: "A luxury property website for Dubai and India. We set up the SEO basics on every page: titles, meta descriptions, canonical tags, sharing tags, a sitemap and robots.txt. Search “Vilaasa Estates” on Google and the site is the first result, even though several other property brands use a similar name. [Read the case study](/case-studies/vilaasa-estates).",
          image: "/case-studies/vilaasa-estates-thumb.jpg",
          href: "/case-studies/vilaasa-estates",
        },
        {
          title: "VOSO Sports",
          description: "A Shopify store set up with product SEO, collections and tracking from launch. [Read the case study](/case-studies/voso-sports).",
          image: "/case-studies/voso-sports-thumb.jpg",
          href: "/case-studies/voso-sports",
        },
      ],
    },
    {
      kind: "cost",
      id: "how-much-does-seo-cost-in-chennai",
      heading: "How much does SEO cost in Chennai?",
      paragraphs: [
        "We quote each project after the audit, so you pay for the work your site needs. What changes the scope:",
      ],
      factors: [
        "How many pages your website has, and how many need rewriting",
        "How many technical issues need fixing",
        "How many locations or Google Business Profiles you run",
        "How many markets and languages you want to show up in",
        "How much competition there is for your searches",
      ],
      cta: {
        label: "Get a free AI visibility check",
        href: "#service-lead-form-final",
      },
    },
  ],
  faqHeading: "SEO, AEO and GEO FAQs",
  faqs: [
    {
      question: "What is AEO as a service?",
      answer: "AEO (answer engine optimisation) is the work of getting your answers picked by Google’s featured snippets, AI Overviews and voice assistants. It means question-style headings, short direct answers, FAQ schema and accurate facts. EyeLevel includes AEO in every SEO project, because the same pages serve both.",
    },
    {
      question: "What is generative engine optimization?",
      answer: "Generative engine optimization (GEO) gets your brand named and linked in AI answers from ChatGPT, Gemini, Perplexity and Copilot. It needs a site AI crawlers can read, pages that answer buyer questions clearly and mentions on sources AI tools trust. EyeLevel tracks your AI mentions every month.",
    },
    {
      question: "How much does SEO cost in Chennai?",
      answer: "It depends on the size of your website, how much needs fixing and rewriting, and how many locations and markets you want to cover. EyeLevel quotes each project after a free audit. Tell us about your business and we’ll share the quote after a short call.",
    },
    {
      question: "How do I get my business mentioned by ChatGPT?",
      answer: "Let ChatGPT’s search crawler, OAI-SearchBot, into your website, make sure Bing has indexed your pages, and answer buyers’ questions clearly on your own site. Then get listed and mentioned on directories, review sites and news sites. EyeLevel does all of this and checks the results every month.",
    },
    {
      question: "Can AI agents do SEO?",
      answer: "Partly. AI speeds up research, drafts and error checks, but it can’t check facts about your business, decide what your buyers need or earn links from trusted sites. EyeLevel uses AI for speed and people for strategy, writing and editing.",
    },
    {
      question: "Does Bing matter if everyone uses Google?",
      answer: "Yes. Microsoft Copilot runs on Bing’s index, and ChatGPT search uses it as one of its sources. If Bing can’t see your page, AI tools have a harder time finding it. EyeLevel sets up Bing Webmaster Tools, submits your sitemap and turns on IndexNow.",
    },
    {
      question: "Is SEO dead because of AI search?",
      answer: "No. AI tools still take their answers from web pages, and pages that already rank well get cited more often. What changed is the goal: along with ranking in the blue links, you want to be the source the AI quotes. That’s why EyeLevel does SEO, AEO and GEO as one job.",
    },
    {
      question: "Will AI-written content hurt my rankings?",
      answer: "Google doesn’t penalise content just because AI was used. It penalises low-value pages produced in bulk. At EyeLevel every page uses real facts about your business and gets a human edit.",
    },
    {
      question: "Do you work with businesses outside Chennai?",
      answer: "Yes. EyeLevel works with brands across India and abroad, including VERTX in the UAE. For local SEO, we set up and manage Google Business Profiles in any city you serve.",
    },
  ],
  form: {
    submitLabel: "Get a free AI visibility check",
    leadSource: "service-seo-aeo-geo",
    fields: [
      {
        label: "Website",
        type: "text",
        inShortForm: true,
      },
      {
        label: "City or market",
        type: "text",
      },
      {
        label: "Top 3 services you want to be found for",
        type: "text",
      },
    ],
    hideCompany: true,
  },
  finalCta: {
    heading: "Find out where you show up today",
    description: [
      "Share your website and the customers you want to reach. We’ll check Google, Bing and the AI tools for free, then walk you through what we find.",
      "Prefer WhatsApp? Message [+91 97890 99499](https://wa.me/919789099499), or [book a free 30-minute call](/booking).",
    ],
  },
  mobileBar: {
    whatsappMessage: "Hi, I’d like a free SEO and AI visibility check",
    ctaLabel: "Get a free check",
  },
  related: [
    {
      label: "Case studies",
      links: [
        {
          label: "Vilaasa Estates",
          href: "/case-studies/vilaasa-estates",
        },
        {
          label: "VOSO Sports",
          href: "/case-studies/voso-sports",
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
          label: "Web development",
          href: "/services/web-development",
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
          label: "AI search checker",
          href: "/tools/ai-search-checker/",
        },
        {
          label: "Google Business Profile audit",
          href: "/tools/google-business-profile-audit/",
        },
        {
          label: "Schema generator",
          href: "/tools/schema-generator/",
        },
        {
          label: "AI robots.txt generator",
          href: "/tools/ai-robots-txt-generator/",
        },
      ],
    },
  ],
};
