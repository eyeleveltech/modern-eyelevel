import type { ServiceLandingContent } from "@/types/serviceLanding";

export const customSoftwareDevelopmentContent: ServiceLandingContent = {
  identity: {
    slug: "custom-software-development",
    name: "Custom software and CRM",
    category: "Technology",
    eyebrow: "Custom CRM · Internal tools · SaaS and portals",
  },
  seo: {
    title: "Custom Software & CRM Development in Chennai | EyeLevel",
    description:
      "Custom CRMs, internal tools and business software built around how your team works. Chennai team, and you own the code. Book a free call.",
    canonicalPath: "/services/custom-software-development",
    dateModified: "2026-12-19",
  },
  schema: {
    serviceName: "Custom Software & CRM Development",
    serviceDescription:
      "Custom CRMs, internal tools and business software built around how your team works. Chennai team, and you own the code. Book a free call.",
    serviceTypes: [
      "Custom CRM",
      "Internal Tools",
      "Owner Dashboards",
      "Customer and Dealer Portals",
      "Business Automation",
      "SaaS Products and MVPs",
    ],
    areaServed: ["Chennai", "India", "United Arab Emirates"],
  },
  hero: {
    heading: "Custom software and CRM development company in Chennai",
    directAnswer:
      "At EyeLevel Growth Studio, we build custom CRMs, internal tools and business software for companies in India and abroad. We turn the spreadsheets, WhatsApp groups and paper forms your business runs on into software with logins, history and reports. You own the code and the data. Book a free 30-minute call.",
    highlights: [
      "A clear quote before we write a line of code",
      "Regular demos, so you see the software take shape",
      "Connects to Tally, Zoho, Shopify, WhatsApp and your ad accounts",
    ],
    ctaLabel: "Tell us what you need built",
    ctaNote: "or [WhatsApp us on +91 97890 99499](https://wa.me/919789099499)",
  },
  optionalSections: [
    {
      id: "what-custom-software-means",
      placement: "after-hero",
      heading: "What does custom software mean for a business like yours?",
      intro:
        "Custom software works the way your business already works. Your team doesn't bend its process to fit someone else's product. It makes sense when ready-made tools fit badly, licence fees rise as your team grows, or your data sits in five systems that don't talk to each other. If an existing tool covers most of what you need, we'll tell you.",
      layout: "checklist",
      items: [
        {
          title: "Fits your process",
          description: "Your team doesn't bend its process to fit someone else's product.",
        },
        {
          title: "Predictable ownership",
          description:
            "Makes sense when ready-made tools fit badly or per-user licence fees rise as your team grows.",
        },
        {
          title: "Connected systems",
          description:
            "Brings together data that currently sits in five systems that don't talk to each other.",
        },
      ],
    },
    {
      id: "why-build-custom-software-with-growth-studio",
      placement: "after-process",
      heading: "Why build with a growth studio?",
      intro:
        "Most software companies hand over the code and move on. We also run marketing. When we build your CRM, we wire it to your ad accounts from the start, so you can see which campaign brought in which sale. In our experience, that's the first report most business owners ask for.",
      outro: [
        "Our co-founder, Akmal Rahman, spent 15 years on the client side across India, the US, the UK and the UAE, hiring and managing agencies. He started EyeLevel to be the agency partner he couldn't find as a client.",
      ],
      layout: "checklist",
      items: [
        {
          title: "Ownership from the start",
          description: "The code, data and accounts belong to you from the start.",
        },
        {
          title: "Our tech stack",
          description:
            "Built with React, Next.js, Node.js, Python, PostgreSQL and Flutter, hosted on AWS, Google Cloud or Supabase.",
        },
        {
          title: "Documented handover",
          description:
            "Every project comes with documentation, so another team can take over if you ever change partners.",
        },
      ],
    },
  ],
  deliverables: {
    heading: "What can EyeLevel build?",
    items: [
      {
        title: "Custom CRM",
        description:
          "Leads from every ad, form and WhatsApp chat land in one place. Stages follow how your team actually sells, follow-up reminders go out on time, and owners get a daily report they'll actually read.",
        icon: "database",
      },
      {
        title: "Internal tools",
        description:
          "Quotation builders, approval flows, stock and order trackers, and field-staff apps with photo and location check-ins.",
        icon: "layers",
      },
      {
        title: "Owner dashboards",
        description:
          "Sales, collections, ad spend and team numbers on one screen, pulled every day from Tally, your CRM and your ad accounts.",
        icon: "bar-chart",
      },
      {
        title: "Customer and dealer portals",
        description:
          "Your customers or dealers log in to place orders, track deliveries, download invoices and raise tickets.",
        icon: "shield",
      },
      {
        title: "Automation between your tools",
        description:
          "Ads to CRM, CRM to accounting, orders to dispatch. Nobody copies data by hand any more.",
        icon: "zap",
      },
      {
        title: "SaaS products and MVPs",
        description:
          "For founders, a first version you can sell and grow. Web first, then Android and iOS apps when you need them.",
        icon: "code",
      },
    ],
  },
  process: {
    heading: "How does a custom software project work?",
    steps: [
      {
        stepNumber: 1,
        title: "Workshop",
        description:
          "We sit with the people who'll use the software and see how they do the work today.",
      },
      {
        stepNumber: 2,
        title: "Scope, screens and quote",
        description: "Clickable screen designs, a written feature list and a quote.",
      },
      {
        stepNumber: 3,
        title: "Build in sprints",
        description: "Regular demos. Your team tests each part as we build it.",
      },
      {
        stepNumber: 4,
        title: "Launch, train and support",
        description:
          "We move your existing data across, train your team and stay on a monthly support plan for changes.",
      },
    ],
  },
  quoteFactors: {
    heading: "What shapes the cost of custom software?",
    intro:
      "The cost depends on how many screens and user roles you need, how many systems the software connects to, and whether you need mobile apps.",
    factorsInIntro: true,
    factors: [
      {
        title: "Screens and user roles",
        description: "How many screens and user roles you need.",
      },
      {
        title: "System integrations",
        description: "How many systems the software connects to.",
      },
      {
        title: "Mobile apps",
        description: "Whether you need mobile apps.",
      },
    ],
    closingCopy:
      "Tell us what you want built. We'll put together a plan and a quote for your business.",
    ctaText: "Book a free 30-minute call",
  },
  faqHeading: "Questions people ask before they hire us",
  faqs: [
    {
      question: "How long does it take to build a custom CRM?",
      answer:
        "It depends on the number of user roles, screens and integrations your business needs. EyeLevel shares the plan and schedule after the first workshop. You see working demos throughout, so your team can start using parts of the CRM before the full launch.",
    },
    {
      question: "Should I build a custom CRM or use Zoho or HubSpot?",
      answer:
        "If Zoho or HubSpot covers most of your process, use it, and EyeLevel can set it up and automate it for you. A custom CRM makes sense when your sales process is unusual, per-user licence fees keep going up, or you need close links to your own systems. We'll recommend the right option on the first call.",
    },
    {
      question: "Who owns the code and data?",
      answer:
        "You do. EyeLevel sets up the code repository, cloud account and domains in your company's name from the start, and every project comes with documentation. If you move to another team, they can take over without disrupting your software.",
    },
    {
      question: "Can it connect to Tally?",
      answer:
        "Yes. EyeLevel can sync customer details, invoices and payments between your software and Tally, so your sales and accounts teams work from the same numbers. In the workshop, we confirm your Tally version and the best way to connect it.",
    },
    {
      question: "Do you build mobile apps too?",
      answer:
        "Yes. Most custom software starts as a web app that also works on phones. When your field staff or customers need a dedicated Android or iOS app, EyeLevel builds it with Flutter or React Native on the same backend.",
    },
    {
      question: "What happens after launch?",
      answer:
        "EyeLevel stays with you on a monthly support plan that covers fixes, small changes and updates. Bigger features are scoped and quoted separately, the same way as the first build.",
    },
  ],
  form: {
    messagePlaceholder: "Tell us what spreadsheet or workflow you want to replace...",
    submitLabel: "Book a free 30-minute call",
    leadSource: "service-custom-software-development",
  },
  finalCta: {
    heading: "What's the spreadsheet your business can't live without?",
    description:
      "That's often the best place to start. Book a free 30-minute call, and we'll tell you honestly whether you need custom software, an existing product or a simple automation.",
  },
};
