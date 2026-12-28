import d2cImage from "@/assets/pages/industries/d2c.webp";
import webDesign2Image from "@/assets/pages/services/web-design-2.webp";
import { clientBrands } from "@/data/clientBrands";
import type { ServicePageContent } from "@/types/serviceLanding";

export const webDevelopmentContent: ServicePageContent = {
  identity: {
    slug: "web-development",
    name: "Web development",
    eyebrow: "Web development",
  },
  seo: {
    title: "Web Development Company in Chennai | EyeLevel",
    description: "Shopify stores, Next.js and React sites, and WordPress builds by a Chennai team that also runs ads and SEO. We built VOSO Sports and Vilaasa Estates.",
    canonicalPath: "/services/web-development",
    keywords: [
      "web development company in Chennai",
      "website design company in Chennai",
      "ecommerce website development company in Chennai",
      "Shopify website development company in Chennai",
      "WordPress website development company in Chennai",
      "Next.js development company",
      "UI UX design agency",
    ],
    serviceTypes: [
      "Shopify Development",
      "E-commerce Website Development",
      "WordPress Development",
      "React and Next.js Development",
      "UI and UX Design",
    ],
    areaServed: [
      "Chennai",
      "India",
      "United Arab Emirates",
    ],
  },
  hero: {
    heading: "Web development company in Chennai",
    headingUnderline: "in Chennai",
    line: "Shopify stores, Next.js and React sites and WordPress builds, made to bring in leads.",
    video: "web-development",
    intro: {
      text: "EyeLevel Growth Studio is a web development and website design company in Chennai. We build Shopify stores, Next.js and React websites and WordPress sites for brands in India and the UAE. We built the VOSO Sports Shopify store, with AI product images for 150 colours, and the Vilaasa Estates property site for Dubai and India. We also run ads and SEO, so your site is built to bring in leads from launch.",
      points: [
        "Design, build, SEO and tracking from one team",
        "The code, domain and hosting sit in your name",
        "Fast pages, clean URLs and schema on every build",
      ],
    },
    ctaLabel: "Tell us what you need",
  },
  clients: {
    heading: "Clients we’ve built for",
    brands: [
      clientBrands.voso,
      clientBrands.vilaasa,
      clientBrands.vertx,
      clientBrands.pickabuuu,
      clientBrands.herWill,
      clientBrands.rightHospitals,
    ],
  },
  sections: [
    {
      kind: "checklist",
      id: "what-do-you-get-with-an-eyelevel",
      heading: "What do you get with an EyeLevel website?",
      items: [
        "Design first: wireframes and screens you approve before any code is written",
        "A site built on the platform that fits, not the one we happen to like",
        "GA4, Google Tag Manager, Meta Pixel, schema markup and a sitemap set up before launch",
        "Every old URL redirected on a redesign, so you keep your Google rankings",
        "Ad landing pages built for one job: turning paid clicks into enquiries",
        "Monthly care if you want it: updates, backups, uptime checks and small edits",
      ],
    },
    {
      kind: "features",
      features: [
        {
          id: "shopify-website-development-company-in-chennai",
          heading: "Shopify website development company in Chennai",
          paragraphs: [
            "Shopify is the quickest way to a store you can run yourself. We design the theme, set up product pages and collections, checkout, Razorpay or Stripe payments, Shiprocket shipping, WhatsApp order alerts, policies and product SEO.",
            "For VOSO Sports, a performance activewear brand from Tirupur, we designed and built vososports.com, shot the real garments and used AI to create on-model images for 16 products in 150 colours. We set up stock, payments, shipping, policies, SEO and tracking. [Read the VOSO Sports case study](/case-studies/voso-sports).",
          ],
          image: "/case-studies/voso-sports-short-thumb.jpg",
          wideImage: "/case-studies/voso-sports-thumb.jpg",
        },
        {
          id: "e-commerce-website-development",
          heading: "E-commerce website development",
          paragraphs: [
            "Not every store fits Shopify. For unusual pricing, subscriptions, B2B ordering or a very custom front end, we build on WooCommerce, or use Shopify as the backend with a Next.js front end (headless). We also migrate stores from Wix, old WooCommerce setups and other platforms without losing products, customers or order history.",
          ],
          image: d2cImage,
        },
        {
          id: "wordpress-website-development",
          heading: "WordPress website development",
          paragraphs: [
            "WordPress suits content-heavy sites your marketing team updates every week: service businesses, hospitals, schools and companies with a blog. We build custom themes, not page-builder clutter, so the site stays fast and easy to edit.",
          ],
          image: webDesign2Image,
        },
        {
          id: "react-and-next-js-website-development",
          heading: "React and Next.js website development",
          paragraphs: [
            "Next.js and React are the right pick when you need top speed, custom features or an app-like feel. They suit brands with heavy traffic, interactive tools or a headless store. Vilaasa Estates runs a custom build with a region switch, a currency switch for rupees, dollars and dirhams, OTP-verified enquiries and an admin dashboard. [Read the Vilaasa Estates case study](/case-studies/vilaasa-estates).",
          ],
          image: "/case-studies/vilaasa-estates-short-thumb.jpg",
          wideImage: "/case-studies/vilaasa-estates-thumb.jpg",
        },
        {
          id: "ui-and-ux-design",
          heading: "UI and UX design",
          paragraphs: [
            "Every build starts with design. We map the pages, sketch wireframes and design the screens, then test them on real phones. For Pickabuuu, a gift registry, we designed the brand and every screen of the website from one set of design rules. [Read the Pickabuuu case study](/case-studies/pickabuuu).",
          ],
          image: "/case-studies/pickabuuu-short-thumb.jpg",
          wideImage: "/case-studies/pickabuuu-thumb.jpg",
        },
      ],
    },
    {
      kind: "table",
      id: "shopify-wordpress-or-next-js-which-should",
      heading: "Shopify, WordPress or Next.js: which should you pick?",
      headingUnderline: "which should you pick?",
      columns: [
        "If you need",
        "We’d usually pick",
      ],
      rows: [
        [
          "An online store you can manage yourself",
          "Shopify",
        ],
        [
          "A content-heavy site your team updates every week",
          "WordPress",
        ],
        [
          "Top speed, custom features or an app-like feel",
          "Next.js (React)",
        ],
        [
          "A store with unusual logic or a very custom front end",
          "Shopify as the backend, Next.js in front (headless)",
        ],
      ],
      footerNote: "We’ll help you pick on the first call. If the simpler option does the job, we’ll say so.",
    },
    {
      kind: "process",
      heading: "How does a website project with EyeLevel work?",
      steps: [
        {
          title: "Discovery call",
          description: "What the site has to do, who it’s for and how you’ll judge it.",
        },
        {
          title: "Sitemap and design",
          description: "You approve wireframes and designs before any code is written.",
        },
        {
          title: "Build and test",
          description: "We build, connect your tools and test on real phones and slow 4G.",
        },
        {
          title: "Launch",
          description: "We go live, submit the site to Google and Bing, check tracking and train your team.",
        },
      ],
      closingCopy: "You get the full plan and schedule after the first call.",
    },
    {
      kind: "work",
      id: "sites-weve-built",
      heading: "Sites we’ve built",
      items: [
        {
          title: "VOSO Sports",
          description: "A Shopify store built from scratch, with AI product images for 16 products in 150 colours. [Case study](/case-studies/voso-sports).",
          image: "/case-studies/voso-sports-thumb.jpg",
          href: "/case-studies/voso-sports",
        },
        {
          title: "Vilaasa Estates",
          description: "A luxury real estate site for Dubai and India with live listings, three currencies, OTP-verified enquiries, site visit booking, a channel partner portal and an investor area. Search “Vilaasa Estates” on Google and it’s the first result. [Case study](/case-studies/vilaasa-estates).",
          image: "/case-studies/vilaasa-estates-thumb.jpg",
          href: "/case-studies/vilaasa-estates",
        },
        {
          title: "VERTX, UAE",
          description: "VERTX runs drone light shows. We built the website, set up SEO and the Google Business Profile, and run the ads. The site, the search listing and the ads all send people to one enquiry form.",
        },
        {
          title: "Pickabuuu",
          description: "Brand identity and the full website UI for an Indian wishlist and gift registry. [Case study](/case-studies/pickabuuu).",
          image: "/case-studies/pickabuuu-thumb.jpg",
          href: "/case-studies/pickabuuu",
        },
      ],
    },
    {
      kind: "story",
      id: "why-build-with-eyelevel",
      heading: "Why build with EyeLevel?",
      paragraphs: [
        "Most agencies build the site and hand it over. Then your ad agency complains about it. We do both, so landing pages, tracking and page speed are set up for the campaigns we’re going to run.",
      ],
      points: [
        {
          description: "The code, hosting, domain and admin logins sit in your name from the start.",
        },
        {
          description: "Pages are built for Google and AI search: clean HTML, schema and fast load times, so you can show up in ChatGPT and Perplexity answers as well as on Google and Bing.",
        },
        {
          description: "Design, build, SEO and ads sit with one team in Chennai.",
        },
      ],
      quote: {
        text: "“I spent 15 years on the client side managing agencies. The website was always the thing nobody owned. Here, we do.”",
        by: "Akmal Rahman",
      },
    },
    {
      kind: "cost",
      id: "how-much-does-it-cost-to-develop",
      heading: "How much does it cost to develop a website in Chennai?",
      paragraphs: [
        "Every site we build is scoped to the business, so we don’t publish rate cards. The quote depends on:",
      ],
      factors: [
        "How many pages and products you have",
        "Which platform fits",
        "What the site connects to: payments, shipping, CRM or WhatsApp",
        "How much design and content work is needed",
      ],
      after: [
        "Tell us what you need and we’ll come back with a fixed quote and a launch plan. No hourly billing.",
      ],
      cta: {
        label: "Tell us what you need",
        href: "#service-lead-form-final",
      },
    },
  ],
  faqHeading: "Website development FAQs",
  faqs: [
    {
      question: "How much does it cost to develop a website in Chennai?",
      answer: "It depends on pages, products, platform and integrations. A small WordPress site and a Shopify store with thousands of products are very different jobs. EyeLevel gives you a fixed quote and launch plan after a short discovery call. No hourly billing.",
    },
    {
      question: "Which Shopify development company is in Chennai?",
      answer: "EyeLevel Growth Studio is a Shopify development company in Chennai. We designed and built the VOSO Sports store, with AI product images for 150 colours, and we set up payments, shipping, SEO and tracking. We work with brands across India.",
    },
    {
      question: "Should I choose Shopify, WordPress or Next.js?",
      answer: "Shopify for selling online, WordPress if you publish content often, and Next.js if speed or custom features matter most. Plenty of brands combine them, like a Shopify backend with a Next.js front end. EyeLevel recommends one on the first call.",
    },
    {
      question: "Will my new website rank on Google?",
      answer: "A new site won’t rank on its own, but it can be built so nothing holds it back. EyeLevel sites launch with fast pages, clean URLs, schema, a sitemap and redirects in place. Rankings then come from content and links, which [our SEO team](/services/seo-aeo-geo) can run.",
    },
    {
      question: "Can you redesign my website without losing traffic?",
      answer: "Yes. We map every old URL to its new page with a 301 redirect, keep the content that already ranks, and watch rankings and Search Console after launch. This is the step most redesigns skip.",
    },
    {
      question: "Do I own the website after EyeLevel builds it?",
      answer: "Yes: the code, design files, domain and hosting accounts. EyeLevel sets them up in your name and hands over every login at launch.",
    },
    {
      question: "Do you offer website maintenance after launch?",
      answer: "Yes. Monthly care covers updates, backups, security checks, uptime alerts and small content changes. If you’d rather call us only when something comes up, that works too.",
    },
    {
      question: "Do you build websites for businesses outside Chennai?",
      answer: "Yes. EyeLevel works with brands across India and the UAE, including VOSO Sports in Tirupur and VERTX in the UAE. Calls happen on Google Meet and updates on WhatsApp.",
    },
  ],
  form: {
    submitLabel: "Tell us what you need",
    leadSource: "service-web-development",
    fields: [
      {
        label: "Current website (if any)",
        type: "text",
      },
      {
        label: "What do you need?",
        type: "select",
        options: [
          "Shopify store",
          "Next.js or React website",
          "WordPress website",
          "Redesign of my current site",
          "Not sure yet",
        ],
        inShortForm: true,
      },
      {
        label: "Budget range",
        type: "text",
        placeholder: "A rough range is fine",
      },
    ],
  },
  finalCta: {
    heading: "Ready to fix your website?",
    description: [
      "Tell us what you’re planning to build and what isn’t working on your site today. We’ll come back with a few questions and next steps.",
    ],
  },
  mobileBar: {
    whatsappMessage: "Hi, I’d like to talk about a website",
    ctaLabel: "Get a quote",
  },
  related: [
    {
      label: "Case studies",
      links: [
        {
          label: "VOSO Sports",
          href: "/case-studies/voso-sports",
        },
        {
          label: "Vilaasa Estates",
          href: "/case-studies/vilaasa-estates",
        },
        {
          label: "Pickabuuu",
          href: "/case-studies/pickabuuu",
        },
      ],
    },
    {
      label: "Services",
      links: [
        {
          label: "App development",
          href: "/services/app-development",
        },
        {
          label: "SEO, AEO and GEO",
          href: "/services/seo-aeo-geo",
        },
        {
          label: "Custom software and CRM",
          href: "/services/custom-software-development",
        },
      ],
    },
    {
      label: "Free tools",
      links: [
        {
          label: "Website and Shopify audit",
          href: "/tools/website-audit/",
        },
        {
          label: "Website and app cost calculator",
          href: "/tools/website-app-cost-calculator/",
        },
      ],
    },
  ],
};
