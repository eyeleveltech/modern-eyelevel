import { clientBrands } from "@/data/clientBrands";
import type { ServiceLandingContent } from "@/types/serviceLanding";

export const seoAeoGeoContent: ServiceLandingContent = {
  identity: {
    slug: "seo-aeo-geo",
    name: "SEO, AEO and GEO",
    category: "Marketing",
    eyebrow: "SEO · AEO · GEO · Chennai, working with brands in India and abroad",
  },
  seo: {
    title: "SEO, AEO & GEO Agency in India | EyeLevel Studio",
    description:
      "Get found on Google, Bing, ChatGPT, Perplexity and AI Overviews. EyeLevel, a Chennai agency, fixes your site, content and listings. Ask for an audit.",
    canonicalPath: "/services/seo-aeo-geo",
    dateModified: "2026-12-19",
  },
  schema: {
    serviceName: "SEO, AEO and GEO",
    serviceDescription:
      "Get found on Google, Bing, ChatGPT, Perplexity and AI Overviews. EyeLevel, a Chennai agency, fixes your site, content and listings. Ask for an audit.",
    serviceTypes: [
      "Search Engine Optimisation (SEO)",
      "Answer Engine Optimisation (AEO)",
      "Generative Engine Optimisation (GEO)",
      "Local SEO",
    ],
    areaServed: ["Chennai", "India", "United Arab Emirates"],
  },
  hero: {
    heading: "SEO, AEO and GEO agency in India",
    directAnswer:
      "EyeLevel Growth Studio is a Chennai agency that helps businesses get found on Google and Bing and mentioned in AI answers from ChatGPT, Gemini, Perplexity and Google AI Overviews. We fix technical issues on your website, rewrite pages so AI tools can quote them, and build your presence on the listings and sites these tools check.",
    highlights: [
      "One team handles Google, Bing and AI visibility",
      "Every page rewritten by people, not pasted from a tool",
      "Monthly report showing where AI tools mention you",
    ],
    ctaLabel: "Get a free visibility audit",
    secondaryLink: { label: "See what's included", href: "#service-deliverables" },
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
  mobileBar: {
    whatsappMessage: "Hi, I'd like a free SEO and AI visibility audit",
    ctaLabel: "Get a free audit",
  },
  optionalSections: [
    {
      id: "where-customers-find-you",
      placement: "after-hero",
      heading: "Where will customers find you?",
      intro: "Your buyers look in eight places before they pick up the phone. We work on all eight.",
      outro: [
        "Want a paid spot inside ChatGPT while the organic work builds? Look at our [ChatGPT ads service](/services/chatgpt-ads).",
      ],
      layout: "grid",
      items: [
        {
          title: "Google Search",
          description:
            "We go after the search terms that bring enquiries, not keywords that only look good in a report.",
        },
        {
          title: "Google AI Overviews and AI Mode",
          description:
            "We write pages so Google can pick up your answers for its summaries.",
        },
        {
          title: "ChatGPT search",
          description:
            "ChatGPT searches the web with its own crawler, OAI-SearchBot, and also uses Bing's index. We make sure both can reach your site. ([OpenAI's crawler docs](https://developers.openai.com/api/docs/bots))",
        },
        {
          title: "Bing and Microsoft Copilot",
          description:
            "We set up Bing Webmaster Tools and IndexNow so new pages get picked up quickly, and use Bing's AI performance report to see when Copilot cites you.",
        },
        {
          title: "Perplexity, Gemini and Claude",
          description:
            "Clear pages these tools can quote, plus mentions on the sites they trust.",
        },
        {
          title: "Google Business Profile and Maps",
          description:
            "For \"near me\" searches. We keep your categories, services, photos, posts and reviews up to date.",
        },
        {
          title: "Apple Maps and Bing Places",
          description:
            "Smaller, but plenty of iPhone and Windows searches start here.",
        },
        {
          title: "Directories and review sites",
          description:
            "Clutch, GoodFirms, JustDial, IndiaMART or whichever sites your buyers use. We keep your name, address and service wording the same everywhere, because AI tools check them against each other.",
        },
      ],
    },
    {
      id: "why-work-with-eyelevel-seo",
      placement: "after-process",
      heading: "Why work with EyeLevel on SEO, AEO and GEO?",
      intro:
        "Akmal spent 15 years on the client side, across India, the US, the UK and the UAE. He paid agencies for SEO reports full of good rankings that never turned into phone calls. At EyeLevel, we report on enquiries first.",
      layout: "checklist",
      items: [
        {
          title: "Connected to paid search data",
          description:
            "We run Google and Meta ads for clients too, so we know which search terms bring buyers and which only bring traffic.",
        },
        {
          title: "Human-written content",
          description:
            "Content is written by people who've listened to how you sell, then checked against our style rules. No bulk AI articles.",
        },
        {
          title: "One team in Chennai",
          description:
            "Website fixes, content, listings and reporting sit with one team in Chennai. Your work doesn't go down a chain of freelancers.",
        },
      ],
    },
  ],
  deliverables: {
    heading: "What's included in SEO, AEO and GEO with EyeLevel?",
    items: [
      {
        title: "Full visibility audit",
        description:
          "A full audit of your website, where you stand on Google and Bing, and how ChatGPT, Gemini and Perplexity describe your business today",
        icon: "search",
      },
      {
        title: "Technical fixes",
        description:
          "Technical fixes: speed, mobile, broken links, redirects, sitemaps, robots.txt and access for AI crawlers",
        icon: "zap",
      },
      {
        title: "Schema markup",
        description:
          "Schema markup (Organization, Service, FAQ, Product, LocalBusiness) checked so it matches what's on each page",
        icon: "code",
      },
      {
        title: "Keyword and question research",
        description:
          "Keyword and question research: what buyers type into Google and what they ask ChatGPT",
        icon: "target",
      },
      {
        title: "Page rewrites",
        description:
          "Page rewrites that put the answer in the first two lines, with real facts and a named author",
        icon: "layers",
      },
      {
        title: "New pages and articles",
        description: "New pages and articles for questions your site doesn't answer yet",
        icon: "sparkles",
      },
      {
        title: "llms.txt file",
        description: "An llms.txt file that lists your key pages for AI tools",
        icon: "shield",
      },
      {
        title: "Search Console & Bing Webmaster Tools",
        description: "Google Search Console and Bing Webmaster Tools set up and watched",
        icon: "bar-chart",
      },
      {
        title: "Business listings",
        description: "Google Business Profile, Bing Places and Apple Business Connect set up and kept active",
        icon: "check",
      },
      {
        title: "Mentions and links",
        description: "Mentions and links from relevant websites, directories and media",
        icon: "share",
      },
      {
        title: "Monthly reporting",
        description: "A monthly report on rankings, traffic, leads and AI citations",
        icon: "bar-chart",
      },
    ],
  },
  process: {
    heading: "How does an SEO, AEO and GEO project work?",
    intro: "Five steps. You see the plan before we change anything on your website.",
    steps: [
      {
        stepNumber: 1,
        title: "Free audit call",
        description:
          "We check your website and put your buyers' questions into ChatGPT, Gemini and Perplexity. You see where you show up, and where a competitor shows up instead.",
      },
      {
        stepNumber: 2,
        title: "Plan",
        description:
          "A list of the fixes and pages you need, with the ones most likely to bring enquiries at the top. You get the quote and schedule with it.",
      },
      {
        stepNumber: 3,
        title: "Fix the base",
        description:
          "Technical issues, crawler access, schema, Search Console, Bing Webmaster Tools and your business listings.",
      },
      {
        stepNumber: 4,
        title: "Content and mentions",
        description:
          "We rewrite your key pages, add new ones for missing questions, and earn mentions on sites AI tools trust.",
      },
      {
        stepNumber: 5,
        title: "Track and improve",
        description:
          "A monthly report and a call to go through it. We keep what works and change what doesn't.",
      },
    ],
  },
  quoteFactors: {
    heading: "What does SEO, AEO and GEO cost?",
    intro: "We quote each project after the audit. These are the things that change the scope:",
    factors: [
      {
        title: "Website size & rewrites",
        description: "How many pages your website has, and how many need rewriting",
      },
      {
        title: "Technical fixes",
        description: "How many technical issues need fixing",
      },
      {
        title: "Locations & profiles",
        description: "How many locations or Google Business Profiles you run",
      },
      {
        title: "Markets & languages",
        description: "How many markets and languages you want to show up in",
      },
      {
        title: "Search competition",
        description: "How much competition there is for your search terms",
      },
    ],
    closingCopy: "Tell us what you need and we'll share the quote and schedule after a quick call.",
    ctaText: "Get a free visibility audit",
  },
  faqHeading: "SEO, AEO and GEO FAQs",
  faqs: [
    {
      question: "What is the difference between SEO, AEO and GEO?",
      answer:
        "SEO helps your pages rank on Google and Bing. AEO helps your answers get picked for featured snippets, AI Overviews and voice search. GEO helps your brand get named in AI chat answers from ChatGPT, Gemini and Perplexity. EyeLevel handles all three together, because the base is the same: a site search bots can read, clear answers and mentions from trusted sources.",
    },
    {
      question: "How do I get my business mentioned by ChatGPT?",
      answer:
        "ChatGPT names businesses it can find and trust. Let its search crawler, OAI-SearchBot, into your website, make sure Bing has indexed your pages, and answer buyers' questions clearly on your own site. Then get listed and mentioned on sources ChatGPT reads, like directories, review sites and news sites. EyeLevel does all of this and checks the results every month.",
    },
    {
      question: "Does Bing matter if everyone uses Google?",
      answer:
        "Yes. Microsoft Copilot runs on Bing's index, and ChatGPT search uses it as one of its sources. If Bing can't see your page, AI tools have a harder time finding it too. EyeLevel sets up Bing Webmaster Tools, submits your sitemap, turns on IndexNow and watches Bing's AI performance report for citations.",
    },
    {
      question: "Is SEO dead because of AI search?",
      answer:
        "No. AI tools still take their answers from web pages, and research on Google AI Overviews shows that pages already ranking well get cited more often. What changed is the goal. Along with ranking in the blue links, you want your site to be the source the AI quotes. That's why EyeLevel does SEO, AEO and GEO as one job.",
    },
    {
      question: "How do you measure AI visibility?",
      answer:
        "Every month, EyeLevel checks a fixed set of your buyers' questions in ChatGPT, Gemini, Perplexity and Google AI Overviews, and records whether you get named or linked. We add Bing's AI citation report and GA4 visits from AI tools, then match those visits to form leads, so you see enquiries and not just mentions.",
    },
    {
      question: "How much does SEO, AEO and GEO cost?",
      answer:
        "EyeLevel quotes each project after a free audit, so you pay for the work your site needs and nothing else. The cost comes down to the size of your website, how much needs fixing and rewriting, and how many locations and markets you want to cover. Tell us about your business and we'll share the quote after a short call.",
    },
    {
      question: "Will AI-written content hurt my rankings?",
      answer:
        "Google doesn't penalise content just because AI was used. It penalises low-value pages produced in bulk, as its own guidance explains ([Google Search Central](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)). At EyeLevel, every page uses real facts about your business and gets a human edit, so it reads like someone who knows your business wrote it.",
    },
    {
      question: "Do you work with businesses outside Chennai?",
      answer:
        "Yes. EyeLevel is based in Chennai and works with brands across India and abroad, including VERTX in the UAE. Most of the work happens remotely. For local SEO, we set up and manage Google Business Profiles in any city you serve.",
    },
  ],
  form: {
    messagePlaceholder: "Share your website and which customers you want to reach...",
    submitLabel: "Get a free visibility audit",
    leadSource: "service-seo-aeo-geo",
  },
  finalCta: {
    heading: "Find out where you show up today",
    description:
      "Share your website and tell us which customers you want to reach. We'll check Google, Bing and the AI tools, then walk you through what we find. Prefer WhatsApp? Message [+91 97890 99499](https://wa.me/919789099499), or [book a free 30-minute call](/booking).",
  },
};
