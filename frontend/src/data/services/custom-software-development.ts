import { clientBrands } from "@/data/clientBrands";
import type { ServicePageContent } from "@/types/serviceLanding";

export const customSoftwareDevelopmentContent: ServicePageContent = {
  identity: {
    slug: "custom-software-development",
    name: "Custom software and CRM",
    eyebrow: "Custom software and CRM",
  },
  seo: {
    title: "Custom Software Development Company in Chennai | EyeLevel",
    description: "Custom CRMs, internal tools, portals and dashboards built around how your team works. Chennai team, you own the code. We built Vilaasa’s admin and portals.",
    canonicalPath: "/services/custom-software-development",
    keywords: [
      "custom software development company in Chennai",
      "CRM development company in Chennai",
      "custom CRM development",
      "software development company in Chennai",
      "ERP software development company in Chennai",
      "custom CRM vs off-the-shelf",
    ],
    serviceTypes: [
      "Custom CRM Development",
      "Internal Tools",
      "Owner Dashboards",
      "Customer, Dealer and Partner Portals",
      "ERP-style Modules",
      "Business Automation",
      "SaaS Products and MVPs",
    ],
    areaServed: [
      "Chennai",
      "India",
      "United Arab Emirates",
    ],
  },
  hero: {
    heading: "Custom software development company in Chennai",
    headingUnderline: "in Chennai",
    line: "CRMs, internal tools, portals and dashboards built around how your team already works.",
    video: "custom-software-development",
    intro: {
      text: "EyeLevel Growth Studio is a custom software and CRM development company in Chennai. We build CRMs, internal tools, customer and dealer portals and owner dashboards for businesses across India and abroad. We turn the spreadsheets, WhatsApp groups and paper forms your business runs on into software with logins, history and reports. For Vilaasa Estates we built the admin dashboard, a channel partner portal and an investor area. You own the code and the data.",
      points: [
        "A clear quote before we write a line of code",
        "Regular demos, so you see the software take shape",
        "Connects to Tally, Zoho, Shopify, WhatsApp and your ad accounts",
      ],
    },
    ctaLabel: "Tell us what you need built",
  },
  clients: {
    heading: "Some of the brands we build for",
    brands: [
      clientBrands.vilaasa,
      clientBrands.voso,
      clientBrands.pickabuuu,
      clientBrands.daOne,
    ],
  },
  sections: [
    {
      kind: "story",
      id: "what-is-custom-software-and-when-does",
      heading: "What is custom software, and when does a business need it?",
      paragraphs: [
        "Custom software works the way your business already works. Your team doesn’t bend its process to fit someone else’s product. It makes sense when ready-made tools fit badly, licence fees rise as your team grows, or your data sits in five systems that don’t talk to each other. If an existing tool covers most of what you need, we’ll tell you.",
      ],
      mascot: "stacking-cards/blocks",
    },
    {
      kind: "explorer",
      id: "what-can-eyelevel-build",
      heading: "What can EyeLevel build?",
      items: [
        {
          title: "Custom CRM development",
          description: "Leads from every ad, form and WhatsApp chat land in one place. Stages follow how your team actually sells, follow-up reminders go out on time, and owners get a daily report they’ll actually read.",
          icon: "database",
        },
        {
          title: "Internal tools",
          description: "Quotation builders, approval flows, stock and order trackers, and field-staff apps with photo and location check-ins.",
          icon: "layers",
        },
        {
          title: "Owner dashboards",
          description: "Sales, collections, ad spend and team numbers on one screen, pulled every day from Tally, your CRM and your ad accounts.",
          icon: "bar-chart",
        },
        {
          title: "Customer, dealer and partner portals",
          description: "Your customers, dealers or brokers log in to place orders, track deliveries, download invoices, see listings or raise tickets.",
          icon: "users",
        },
        {
          title: "ERP-style modules",
          description: "Inventory, purchase, dispatch and billing modules built around your process, connected to Tally where you already keep accounts.",
          icon: "cart",
        },
        {
          title: "Automation between your tools",
          description: "Ads to CRM, CRM to accounting, orders to dispatch. Nobody copies data by hand.",
          icon: "refresh",
        },
        {
          title: "SaaS products and MVPs",
          description: "For founders, a first version you can sell and grow. Web first, then Android and iOS apps when you need them.",
          icon: "sparkles",
        },
      ],
    },
    {
      kind: "story",
      id: "custom-crms-for-different-ways-of-selling",
      heading: "Custom CRMs for different ways of selling",
      paragraphs: [
        "We don’t limit ourselves to one industry, but the way you sell changes the CRM.",
      ],
      points: [
        {
          title: "Real estate",
          description: "enquiries, site visits, broker and channel partner logins, and investor documents behind verification.",
        },
        {
          title: "Clinics and hospitals",
          description: "appointment enquiries from ads and WhatsApp, reminders and follow-ups.",
        },
        {
          title: "Distributors and manufacturers",
          description: "dealer orders, credit limits, dispatch status and Tally sync.",
        },
        {
          title: "Academies and education",
          description: "parent enquiries, trial classes, batches and fee follow-ups.",
        },
        {
          title: "D2C brands",
          description: "Shopify customers, repeat orders, COD confirmations and WhatsApp campaigns.",
        },
      ],
    },
    {
      kind: "table",
      id: "should-you-build-a-custom-crm-or",
      heading: "Should you build a custom CRM or use Zoho or HubSpot?",
      columns: [
        "Use Zoho, HubSpot or similar when",
        "Build custom when",
      ],
      rows: [
        [
          "They fit most of your process",
          "Your sales process is unusual (site visits, dealer networks, long B2B approvals)",
        ],
        [
          "Your team is small and per-user fees are low",
          "Per-user licence fees keep going up",
        ],
        [
          "You need something running quickly",
          "You need close links to your own systems, Tally or an older tool",
        ],
      ],
      footerNote: "We help either way. If Zoho or HubSpot is the better fit, we set it up, customise it and automate it for you.",
      variant: "versus",
    },
    {
      kind: "story",
      id: "is-ai-replacing-crm",
      heading: "Is AI replacing CRM?",
      paragraphs: [
        "No, but it’s changing what a CRM does. AI can now write call notes, score leads, draft follow-ups and answer “which campaign brought our best customers” in plain language. It still needs clean data in one place to work from, and that’s the CRM. We build CRMs with AI features where they save time, and we can add an [AI agent](/services/ai-agent-development) that updates the CRM for your team.",
      ],
      mascot: "magic wand",
    },
    {
      kind: "process",
      heading: "How does a custom software project work?",
      steps: [
        {
          title: "Workshop",
          description: "We sit with the people who will use the software and see how they work today.",
        },
        {
          title: "Scope, screens and quote",
          description: "Clickable screen designs, a written feature list and a quote.",
        },
        {
          title: "Build in sprints",
          description: "Regular demos. Your team tests each part as we build it.",
        },
        {
          title: "Launch, train and support",
          description: "We move your existing data across, train your team and stay on a monthly support plan for changes.",
        },
      ],
    },
    {
      kind: "case",
      id: "what-we-built-for-vilaasa-estates",
      heading: "What we built for Vilaasa Estates",
      paragraphs: [
        "Vilaasa sells luxury homes in Dubai and India. We built [vilaasaestates.com](/case-studies/vilaasa-estates) with a custom admin dashboard so the team adds projects, photos and brochures without a developer. We also built a channel partner portal for brokers and an investor area called the Vault, each with its own login, plus OTP verification before anyone can open floor plans and brochures. The sales team gets verified contacts instead of fake numbers.",
      ],
      image: "/case-studies/vilaasa-estates-thumb.jpg",
    },
    {
      kind: "story",
      id: "why-build-with-a-growth-studio",
      heading: "Why build with a growth studio?",
      paragraphs: [
        "Most software companies hand over the code and move on. We also run marketing. When we build your CRM, we connect it to your ad accounts from the start, so you can see which campaign brought in which sale. In our experience, that’s the first report most business owners ask for.",
      ],
      points: [
        {
          description: "The code, data and accounts belong to you from the start.",
        },
        {
          description: "Built with React, Next.js, Node.js, Python, PostgreSQL and Flutter, hosted on AWS, Google Cloud or Supabase.",
        },
        {
          description: "Every project comes with documentation, so another team can take over if you ever change partners.",
        },
      ],
      after: [
        "Akmal Rahman, our co-founder, spent 15 years on the client side across India, the US, the UK and the UAE, hiring and managing agencies. He started EyeLevel to be the partner he couldn’t find as a client.",
      ],
    },
    {
      kind: "cost",
      id: "how-much-does-it-cost-to-build",
      heading: "How much does it cost to build a custom CRM?",
      paragraphs: [
        "The cost depends on how many screens and user roles you need, how many systems the software connects to and whether you need mobile apps. Tell us what you want built, and we’ll put together a plan and a quote.",
      ],
      cta: {
        label: "Tell us what you need built",
        href: "#service-lead-form-final",
      },
    },
  ],
  faqHeading: "Questions people ask before they hire us",
  faqs: [
    {
      question: "How much does it cost to build a custom CRM?",
      answer: "It depends on user roles, screens, integrations and whether you need a mobile app. EyeLevel quotes after a short workshop, so you pay for what your process needs and nothing else.",
    },
    {
      question: "Which company is best for CRM development in Chennai?",
      answer: "Pick a team that has built software for a business like yours, puts the code in your name and will tell you if Zoho or HubSpot would do the job. EyeLevel Growth Studio builds custom CRMs in Chennai and connects them to your ads, WhatsApp and Tally.",
    },
    {
      question: "Should I build a custom CRM or use Zoho or HubSpot?",
      answer: "If Zoho or HubSpot covers most of your process, use it, and EyeLevel can set it up and automate it. A custom CRM makes sense when your sales process is unusual, per-user fees keep rising, or you need close links to your own systems.",
    },
    {
      question: "Is AI replacing CRM?",
      answer: "No. AI makes CRMs easier to use by writing notes, scoring leads and drafting follow-ups, but it needs a CRM’s clean data to work from. EyeLevel adds AI features to the CRMs we build where they save your team time.",
    },
    {
      question: "How long does it take to build a custom CRM?",
      answer: "It depends on the number of user roles, screens and integrations. EyeLevel shares the plan and schedule after the first workshop, and you see working demos throughout.",
    },
    {
      question: "Who owns the code and data?",
      answer: "You do. EyeLevel sets up the code repository, cloud account and domains in your company’s name, and every project comes with documentation.",
    },
    {
      question: "Can it connect to Tally?",
      answer: "Yes. EyeLevel can sync customer details, invoices and payments between your software and Tally, so sales and accounts work from the same numbers. We confirm your Tally version in the workshop.",
    },
    {
      question: "Do you build mobile apps too?",
      answer: "Yes. Most custom software starts as a web app that works on phones. When field staff or customers need an Android or iOS app, EyeLevel builds it with Flutter or React Native on the same backend.",
    },
    {
      question: "What happens after launch?",
      answer: "EyeLevel stays on a monthly support plan for fixes, small changes and updates. Bigger features are scoped and quoted separately, like the first build.",
    },
  ],
  form: {
    submitLabel: "Tell us what you need built",
    leadSource: "service-custom-software-development",
    fields: [
      {
        label: "What do you need?",
        type: "select",
        options: [
          "Custom CRM",
          "Internal tool",
          "Portal",
          "Dashboard",
          "SaaS or MVP",
          "Not sure yet",
        ],
        inShortForm: true,
      },
      {
        label: "Tools you use today",
        type: "text",
      },
    ],
  },
  finalCta: {
    heading: "What’s the spreadsheet your business can’t live without?",
    description: [
      "That’s often the best place to start. Book a free 30-minute call, and we’ll tell you honestly whether you need custom software, an existing product or a simple automation.",
    ],
  },
  mobileBar: {
    whatsappMessage: "Hi, I’d like to talk about custom software",
    ctaLabel: "Book a call",
    ctaHref: "/booking",
  },
  related: [
    {
      label: "Case study",
      links: [
        {
          label: "Vilaasa Estates",
          href: "/case-studies/vilaasa-estates",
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
          label: "AI agent development",
          href: "/services/ai-agent-development",
        },
        {
          label: "Web development",
          href: "/services/web-development",
        },
        {
          label: "App development",
          href: "/services/app-development",
        },
      ],
    },
    {
      label: "Free tools",
      links: [
        {
          label: "CRM requirements builder",
          href: "/tools/crm-requirements-builder/",
        },
      ],
    },
  ],
};
