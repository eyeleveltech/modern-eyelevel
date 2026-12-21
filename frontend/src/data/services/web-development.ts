import { clientBrands } from "@/data/clientBrands";
import type { ServiceLandingContent } from "@/types/serviceLanding";

export const webDevelopmentContent: ServiceLandingContent = {
  identity: {
    slug: "web-development",
    name: "Web development",
    category: "Technology",
    eyebrow: "Web development",
  },
  seo: {
    title: "Website Development Company in Chennai | EyeLevel",
    description:
      "Shopify stores, Next.js and React sites, and WordPress builds from a Chennai team that also runs your ads and SEO. Tell us what you need for a quote.",
    canonicalPath: "/services/web-development",
    dateModified: "2026-12-19",
  },
  schema: {
    serviceName: "Web Development",
    serviceDescription:
      "Shopify stores, Next.js and React sites, and WordPress builds from a Chennai team that also runs your ads and SEO. Tell us what you need for a quote.",
    serviceTypes: [
      "Shopify Development",
      "Next.js Development",
      "React Development",
      "WordPress Development",
      "Website Redesign and Migration",
      "Ad Landing Pages",
    ],
    areaServed: ["Chennai", "India", "United Arab Emirates"],
  },
  hero: {
    heading: "Website development company in Chennai",
    directAnswer:
      "EyeLevel Growth Studio is a website development company in Chennai. We build Shopify stores, Next.js and React websites, and WordPress sites for brands in India and the UAE. We also run your ads and SEO, so the site is built to bring in leads from the start. We built VERTX's website too.",
    ctaLabel: "Tell us what you need",
  },
  clients: {
    heading: "Clients we've built for",
    brands: [
      clientBrands.vertx,
      clientBrands.vilaasa,
      clientBrands.herWill,
      clientBrands.rightHospitals,
    ],
  },
  deliverables: {
    heading: "What do you get with an EyeLevel website?",
    items: [
      {
        title: "Shopify store",
        description:
          "A Shopify store with product pages, checkout, Razorpay or Stripe payments, Shiprocket and WhatsApp order alerts.",
        icon: "code",
      },
      {
        title: "Next.js or React site",
        description:
          "A Next.js or React site when you need speed or custom features. Good for brands with heavy traffic or a headless store.",
        icon: "zap",
      },
      {
        title: "WordPress site",
        description:
          "A WordPress site your marketing team can edit without calling a developer.",
        icon: "layers",
      },
      {
        title: "Redesigns and migrations",
        description:
          "Redesigns and migrations from Wix, old WordPress themes or WooCommerce. We redirect every old URL so you keep your Google rankings.",
        icon: "shield",
      },
      {
        title: "Ad landing pages",
        description:
          "Ad landing pages built for one job: turning paid clicks into enquiries.",
        icon: "target",
      },
      {
        title: "Tracking and SEO setup",
        description:
          "GA4, Google Tag Manager, Meta Pixel, schema markup and a sitemap, set up before launch.",
        icon: "bar-chart",
      },
      {
        title: "Monthly care",
        description:
          "Monthly care if you want it: updates, backups, uptime checks and small edits.",
        icon: "check",
      },
    ],
  },
  process: {
    heading: "How does a website project with EyeLevel work?",
    intro: "You get the full plan and schedule after the first call.",
    steps: [
      {
        stepNumber: 1,
        title: "Discovery call",
        description: "What the site has to do, who it's for, and how you'll judge it.",
      },
      {
        stepNumber: 2,
        title: "Sitemap and design",
        description: "You approve wireframes and designs before any code is written.",
      },
      {
        stepNumber: 3,
        title: "Build and test",
        description: "We build, connect your tools, and test on real phones and slow 4G.",
      },
      {
        stepNumber: 4,
        title: "Launch",
        description:
          "We go live, submit the site to Google and Bing, check tracking, and train your team.",
      },
    ],
  },
  optionalSections: [
    {
      id: "sites-we-built",
      placement: "after-process",
      heading: "Sites we built",
      layout: "split",
      items: [
        {
          title: "VERTX",
          description:
            "VERTX runs drone light shows in the UAE. We built their website, set up SEO and their Google Business Profile, and run their ads. The website, the search listing and the ads all send people to one enquiry form.",
        },
        {
          title: "Vilaasa Estates",
          description:
            "A luxury real estate website for Dubai and India, with live listings, prices in three currencies, OTP-verified enquiries and online site visit booking. [See the case study.](/case-studies/vilaasa-estates)",
        },
      ],
    },
    {
      id: "why-build-with-eyelevel",
      placement: "after-quote-factors",
      heading: "Why build with EyeLevel?",
      layout: "checklist",
      items: [
        {
          title: "Ads, SEO and site built together",
          description:
            "Most agencies build the site and hand it over. Then your ad agency complains about it. We do both, so the landing pages, tracking and page speed are set up for the campaigns we're going to run.",
        },
        {
          title: "In your name from the start",
          description:
            "The code, hosting, domain and admin logins sit in your name from the start.",
        },
        {
          title: "Built for Google and AI search",
          description:
            "And our pages are built for Google and for AI search: clean HTML, schema markup and fast load times, so you can show up in ChatGPT and Perplexity answers as well as on Google and Bing.",
        },
      ],
    },
  ],
  quoteFactors: {
    heading: "What shapes your quote?",
    intro:
      "Every site we build is scoped to the business, so we don't publish rate cards. The quote comes down to how many pages and products you have, which platform fits, and what it needs to connect to: payments, shipping, CRM or WhatsApp.",
    factorsInIntro: true,
    factors: [
      {
        title: "Pages and products",
        description: "How many pages and products you have",
      },
      {
        title: "Platform fit",
        description: "Which platform fits.",
      },
      {
        title: "Integrations",
        description: "What it needs to connect to: payments, shipping, CRM or WhatsApp",
      },
    ],
    closingCopy:
      "Tell us what you need and we'll come back with a fixed quote and a launch plan. No hourly billing.",
    ctaText: "Tell us what you need",
  },
  faqHeading: "Website development FAQs",
  faqs: [
    {
      question: "How much does a website cost with EyeLevel?",
      answer:
        "EyeLevel gives you a fixed website quote after a short discovery call. A small WordPress site and a Shopify store with thousands of products are very different jobs, so the price depends on pages, products, platform and integrations. You get the quote and a launch plan together. No hourly billing.",
    },
    {
      question: "Should I choose Shopify, WordPress or Next.js for my business?",
      answer:
        "Choose Shopify for selling online, WordPress if you publish content often, and Next.js if speed or custom features matter most. Plenty of brands combine them, for example a Shopify backend with a Next.js front end. EyeLevel recommends one on the first call based on your goals and budget.",
    },
    {
      question: "Will my new website rank on Google?",
      answer:
        "A new website won't rank on its own, but it can be built so nothing holds it back. EyeLevel sites launch with fast load times, clean URLs, schema markup, a sitemap and redirects in place. Rankings then come from content and links, which our SEO team can run for you.",
    },
    {
      question: "Can you redesign my website without losing traffic?",
      answer:
        "Yes, we can redesign your site and protect the traffic you already have. We map every old URL to its new page with a 301 redirect, keep the content that already ranks, and watch rankings and Search Console after launch. This is the step most redesigns skip, and it's why many sites lose traffic after a relaunch.",
    },
    {
      question: "Do I own the website after EyeLevel builds it?",
      answer:
        "Yes, your business owns it: the code, design files, domain and hosting accounts. EyeLevel sets them up in your name and hands over every login at launch. If you move to another team later, nothing is locked.",
    },
    {
      question: "Do you offer website maintenance after launch?",
      answer:
        "Yes, we offer monthly care after launch. EyeLevel's care plans cover plugin and theme updates, backups, security checks, uptime alerts and small content changes. If you'd rather call us only when something comes up, that works too.",
    },
    {
      question: "Do you build websites for businesses outside Chennai?",
      answer:
        "Yes, we build websites for businesses well outside Chennai. EyeLevel is based in Chennai and works with brands across India and the UAE, including VERTX. Calls happen on Google Meet and updates on WhatsApp, so location doesn't slow the project down.",
    },
  ],
  form: {
    messagePlaceholder: "Tell us what you're planning to build and what's not working on your site today...",
    submitLabel: "Tell us what you need",
    leadSource: "service-web-development",
    needQuestion: {
      label: "What do you need?",
      options: [
        "Shopify store",
        "Next.js or React website",
        "WordPress website",
        "Redesign of my current site",
        "Not sure yet",
      ],
    },
  },
  finalCta: {
    heading: "Ready to fix your website?",
    description:
      "Tell us what you're planning to build and what's not working on your site today. We'll get back to you with a few questions and next steps.",
    founderLine:
      "I spent 15 years on the client side managing agencies. The website was always the thing nobody owned. Here, we do.",
  },
};
