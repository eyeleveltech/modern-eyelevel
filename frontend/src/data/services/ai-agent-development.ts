import { clientBrands } from "@/data/clientBrands";
import type { ServiceLandingContent } from "@/types/serviceLanding";

export const aiAgentDevelopmentContent: ServiceLandingContent = {
  identity: {
    slug: "ai-agent-development",
    name: "AI agent development",
    category: "Technology",
    eyebrow: "WhatsApp agents · Support agents · Voice agents",
  },
  seo: {
    title: "AI Agent Development Company in Chennai | EyeLevel",
    description:
      "We build AI agents that answer leads on WhatsApp, handle support and update your CRM. Chennai team, and you own the code. Book a free call.",
    canonicalPath: "/services/ai-agent-development",
    dateModified: "2026-12-19",
  },
  schema: {
    serviceName: "AI Agent Development",
    serviceDescription:
      "We build AI agents that answer leads on WhatsApp, handle support and update your CRM. Chennai team, and you own the code. Book a free call.",
    serviceTypes: [
      "WhatsApp Lead Agents",
      "Customer Support Agents",
      "Voice Agents",
      "Sales Assistants",
      "Internal Knowledge Agents",
      "Operations Agents",
    ],
    areaServed: ["Chennai", "India", "United Arab Emirates"],
  },
  hero: {
    heading: "AI agent development company in Chennai",
    directAnswer:
      "At EyeLevel Growth Studio, we build AI agents for businesses in India and abroad. They reply to WhatsApp leads straight away, handle customer support and update your CRM without anyone typing. You own the code, the data and every login. Book a free 30-minute call to see what fits.",
    highlights: [
      "Works with WhatsApp, Gmail, Zoho, HubSpot, Shopify and your own systems",
      "See the agent working on your own conversations before it goes live",
      "The team that runs your ads also builds the agent that answers your leads",
    ],
    ctaLabel: "Tell us what you want automated",
    ctaNote: "or [WhatsApp us on +91 97890 99499](https://wa.me/919789099499)",
  },
  clients: {
    heading: "Some of the brands we work with",
    brands: [
      clientBrands.rightHospitals,
      clientBrands.herWill,
      clientBrands.vertx,
      clientBrands.vilaasa,
      clientBrands.tnpa,
      clientBrands.daOne,
    ],
  },
  optionalSections: [
    {
      id: "what-is-an-ai-agent",
      placement: "after-hero",
      heading: "What is an AI agent, and how is it different from a chatbot?",
      intro:
        "An AI agent reads a message, works out what needs to happen next and then does it inside your existing tools. It can reply to a WhatsApp lead, check an order, update your CRM or book a meeting. A chatbot follows a script. An AI agent works like a junior member of your team.",
      layout: "grid",
      items: [
        {
          title: "Reads messy requests",
          description:
            "Voice notes, half-typed questions, screenshots. The agent understands what the customer wants without making them pick from a menu.",
        },
        {
          title: "Does the actual step",
          description:
            "It connects to your CRM, calendar, stock or billing system and finishes the task your team would otherwise do by hand.",
        },
        {
          title: "Hands over to a person when it should",
          description:
            "If something is sensitive or unclear, the agent passes it to your team with the full chat. Your customer doesn't have to explain everything again.",
        },
      ],
    },
    {
      id: "why-build-ai-agent-with-growth-studio",
      placement: "after-process",
      heading: "Why build your AI agent with a growth studio?",
      intro:
        "An agent that handles leads is only as good as the ads bringing them in and the follow-up after. Most dev shops never see that side. We run performance marketing too, so we build the agent around where your leads come from and measure it by bookings and sales.",
      outro: [
        "Our co-founder, Akmal Rahman, spent 15 years on the client side across India, the US, the UK and the UAE, hiring and managing agencies. He started EyeLevel to be the agency partner he couldn't find as a client.",
      ],
      layout: "checklist",
      items: [
        {
          title: "Full ownership",
          description: "The code, data, prompts and accounts belong to you from the start.",
        },
        {
          title: "Business data protection",
          description:
            "Your data isn't used to train AI models. We use business API plans where training is off by default ([OpenAI's business data policy](https://openai.com/enterprise-privacy/)), and we can host in India.",
        },
        {
          title: "Clear limits and handover",
          description:
            "Every agent has written limits, an activity log and a way to pass conversations to your team.",
        },
      ],
    },
    {
      id: "ai-agent-tech-stack",
      placement: "after-proof",
      heading: "What tech do you use?",
      layout: "grid",
      items: [
        {
          title: "AI models",
          description:
            "OpenAI GPT, Anthropic Claude, Google Gemini, open-source Llama for private hosting",
        },
        {
          title: "Frameworks",
          description:
            "LangGraph, OpenAI Agents SDK, Model Context Protocol (MCP)",
        },
        {
          title: "Automation",
          description:
            "n8n, Make",
        },
        {
          title: "Messaging and voice",
          description:
            "WhatsApp Business API, Twilio, Exotel",
        },
        {
          title: "CRMs",
          description:
            "Zoho, HubSpot, Salesforce, LeadSquared",
        },
      ],
    },
  ],
  deliverables: {
    heading: "Which AI agents can EyeLevel build?",
    items: [
      {
        title: "WhatsApp lead agent",
        description:
          "Replies to every enquiry from your ads, website and Instagram as it comes in. It asks your qualifying questions and books a call or site visit. If a lead goes quiet, it follows up on the schedule you set.",
        icon: "bot",
      },
      {
        title: "Customer support agent",
        description:
          "Handles order status, returns, FAQs, appointment changes and complaint logging with photos. It answers only from your own documents and systems.",
        icon: "shield",
      },
      {
        title: "Voice agent",
        description:
          "Picks up calls after business hours and makes reminder, payment and feedback calls in English, Tamil, Hindi and other Indian languages.",
        icon: "sparkles",
      },
      {
        title: "Sales assistant for your team",
        description:
          "Prepares quotes, pulls up customer history before a call and writes the CRM notes afterwards. Your salespeople get more time to sell.",
        icon: "target",
      },
      {
        title: "Internal knowledge agent",
        description:
          "Your staff ask a question on Slack, Teams or WhatsApp. The agent finds the answer in your policies, price lists and manuals, and links the source.",
        icon: "search",
      },
      {
        title: "Operations agent",
        description:
          "Chases vendors, checks stock, sends dispatch updates and alerts a manager when something needs attention.",
        icon: "zap",
      },
    ],
  },
  process: {
    heading: "How does an AI agent project work?",
    steps: [
      {
        stepNumber: 1,
        title: "Find the leak",
        description:
          "A 30-minute call, then a short workshop with the people who handle the work today. Together, we pick the one task worth automating first.",
      },
      {
        stepNumber: 2,
        title: "Scope and quote",
        description:
          "Everything in writing: what the agent will do, what it won't, which tools it connects to, the quote and the plan.",
      },
      {
        stepNumber: 3,
        title: "Build and test",
        description:
          "You see a working demo early. Your team tests it on real past conversations before any customer sees it.",
      },
      {
        stepNumber: 4,
        title: "Launch and tune",
        description:
          "After launch, we read the conversations and fix what the agent gets wrong. A monthly plan keeps it up to date after that.",
      },
    ],
  },
  quoteFactors: {
    heading: "What shapes the cost of an AI agent?",
    intro:
      "The cost depends on what the agent needs to do: the channels it covers, the systems it connects to and how many conversations it handles.",
    factorsInIntro: true,
    factors: [
      {
        title: "Channels covered",
        description: "The channels it covers.",
      },
      {
        title: "Systems connected",
        description: "The systems it connects to.",
      },
      {
        title: "Conversation volume",
        description: "How many conversations it handles.",
      },
    ],
    closingCopy:
      "Tell us what you want to automate. We'll put together a plan and a quote for your business.",
    ctaText: "Book a free 30-minute call",
  },
  faqHeading: "Questions people ask before they hire us",
  faqs: [
    {
      question: "How long does it take to build an AI agent?",
      answer:
        "It depends on how many tools and channels the agent works with. EyeLevel shares the plan and schedule after the first call, and you see a working demo early, so your team can test it on real conversations before launch.",
    },
    {
      question: "Will an AI agent say something wrong to my customers?",
      answer:
        "It can. That's why we set clear limits on what the agent may say and make it answer only from your approved documents. Anything beyond those limits goes to a person. After launch, EyeLevel reviews real conversations and tightens the rules wherever the agent slips.",
    },
    {
      question: "Is my business data safe with an AI agent?",
      answer:
        "Yes, if it's set up properly. EyeLevel uses business AI plans that don't train on your data, keeps your data in your own cloud account and can host in India. Access depends on each person's role, and every action the agent takes is logged for you to review.",
    },
    {
      question: "Can an AI agent reply in Tamil or Hindi?",
      answer:
        "Yes. Current AI models work well with Tamil, Hindi and other major Indian languages in text, and voice keeps improving. Before launch, EyeLevel tests every agent with real sample messages in your customers' language.",
    },
    {
      question: "Do I need the WhatsApp Business API for a WhatsApp AI agent?",
      answer:
        "Yes. The regular WhatsApp Business app can't connect to an AI agent. EyeLevel sets up the WhatsApp Business API on your own number through an approved provider and takes care of Meta verification for you.",
    },
    {
      question: "Who owns the AI agent and its data?",
      answer:
        "You do. From the start, EyeLevel sets up the code repository, cloud account, AI keys and WhatsApp account in your company's name. If you move to another team later, you hand them access and the agent keeps running.",
    },
    {
      question: "Can the agent connect to our Meta and Google ads?",
      answer:
        "Yes, and this is where EyeLevel differs from a dev shop. We run performance marketing too, so we send leads from Meta, Google and LinkedIn straight into the agent and your CRM, then report which campaign produced which sale.",
    },
  ],
  form: {
    messagePlaceholder: "Tell us the one task you'd hand off tomorrow...",
    submitLabel: "Book a free 30-minute call",
    leadSource: "service-ai-agent-development",
  },
  finalCta: {
    heading: "Tell us the one task you'd hand off tomorrow",
    description:
      "Book a free 30-minute call. No pitch deck. We'll understand where your team's hours go and tell you honestly whether an AI agent makes sense for your business.",
  },
};
