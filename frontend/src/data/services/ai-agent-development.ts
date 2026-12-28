import saasImage from "@/assets/pages/services/whatsappMarketing/saas.webp";
import { clientBrands } from "@/data/clientBrands";
import type { ServicePageContent } from "@/types/serviceLanding";

export const aiAgentDevelopmentContent: ServicePageContent = {
  identity: {
    slug: "ai-agent-development",
    name: "AI agent development",
    eyebrow: "AI agent development",
  },
  seo: {
    title: "AI Agent Development Company in Chennai, India | EyeLevel",
    description: "We build AI agents that answer WhatsApp leads, handle support and update your CRM. Chennai team, clients across India, and you own the code. Book a call.",
    canonicalPath: "/services/ai-agent-development",
    keywords: [
      "AI agent development company in India",
      "AI agent development company in Chennai",
      "AI automation agency in Chennai",
      "WhatsApp AI agent for business",
      "AI chatbot development company in Chennai",
      "AI companies in Chennai",
    ],
    serviceTypes: [
      "WhatsApp AI Agents",
      "Customer Support Agents",
      "AI Voice Agents",
      "Sales Assistants",
      "Internal Knowledge Agents",
      "Operations Agents",
    ],
    areaServed: [
      "Chennai",
      "India",
      "United Arab Emirates",
    ],
  },
  hero: {
    heading: "AI agent development company in Chennai",
    headingUnderline: "in Chennai",
    line: "AI agents that reply to WhatsApp leads, handle support and update your CRM. You own the code.",
    video: "ai-agent-development",
    intro: {
      text: "EyeLevel Growth Studio is an AI agent development company in Chennai. We build AI agents for businesses across India and abroad that reply to WhatsApp leads straight away, handle customer support and update your CRM without anyone typing. We also run the Meta and Google ads that bring those leads in, so the agent is built around where your enquiries come from. You own the code, the data and every login.",
      points: [
        "Works with WhatsApp, Gmail, Zoho, HubSpot, Shopify and your own systems",
        "See the agent working on your own past conversations before it goes live",
        "The team that runs your ads also builds the agent that answers your leads",
      ],
    },
    ctaLabel: "Tell us what you want automated",
  },
  clients: {
    heading: "Some of the brands we work with",
    brands: [
      clientBrands.daOne,
      clientBrands.vilaasa,
      clientBrands.voso,
      clientBrands.rightHospitals,
    ],
  },
  sections: [
    {
      kind: "story",
      id: "what-is-an-ai-agent-and-how",
      heading: "What is an AI agent, and how is it different from a chatbot?",
      paragraphs: [
        "An AI agent reads a message, works out what needs to happen next and then does it inside your existing tools. It can reply to a WhatsApp lead, check an order, update your CRM or book a meeting. A chatbot follows a script. An AI agent works more like a junior member of your team.",
      ],
      points: [
        {
          title: "It reads messy requests",
          description: "Voice notes, half-typed questions, screenshots. The customer doesn’t have to pick from a menu.",
        },
        {
          title: "It does the actual step",
          description: "It connects to your CRM, calendar, stock or billing system and finishes the task your team would do by hand.",
        },
        {
          title: "It hands over when it should",
          description: "If something is sensitive or unclear, it passes the chat to your team, so the customer doesn’t repeat themselves.",
        },
      ],
      mascot: "expert",
    },
    {
      kind: "story",
      id: "who-hires-an-ai-agent-development-company",
      heading: "Who hires an AI agent development company?",
      paragraphs: [
        "Businesses where people spend hours on the same replies and data entry every day:",
      ],
      points: [
        {
          description: "Sales teams that can’t reply to every ad lead within minutes",
        },
        {
          description: "D2C and e-commerce brands answering “where is my order” all day",
        },
        {
          description: "Clinics, academies and service businesses booking appointments over WhatsApp",
        },
        {
          description: "Real estate teams qualifying enquiries before a site visit",
        },
        {
          description: "Companies whose staff keep asking the same policy and pricing questions internally",
        },
      ],
      layout: "columns",
    },
    {
      kind: "story",
      id: "whatsapp-ai-agent-for-business",
      heading: "WhatsApp AI agent for business",
      paragraphs: [
        "Most Indian buyers would rather message than fill a form. A WhatsApp AI agent replies to every enquiry from your ads, website and Instagram as it arrives, asks your qualifying questions, and books a call or site visit. If a lead goes quiet, it follows up on the schedule you set. Every conversation and lead lands in your CRM with the campaign it came from.",
        "You need the WhatsApp Business API for this, not the regular WhatsApp Business app. EyeLevel sets it up on your own number through an approved provider and handles Meta verification.",
      ],
      image: saasImage,
    },
    {
      kind: "explorer",
      id: "which-ai-agents-can-eyelevel-build",
      heading: "Which AI agents can EyeLevel build?",
      items: [
        {
          title: "WhatsApp lead agent",
          description: "First reply, qualifying questions, booking and follow-ups for every lead from your ads, site and Instagram.",
          icon: "message",
        },
        {
          title: "Customer support agent",
          description: "Order status, returns, FAQs, appointment changes and complaint logging with photos. It answers only from your own documents and systems.",
          icon: "users",
        },
        {
          title: "AI voice agent",
          description: "Picks up calls after hours and makes reminder, payment and feedback calls in English, Tamil, Hindi and other Indian languages.",
          icon: "phone",
        },
        {
          title: "Sales assistant for your team",
          description: "Prepares quotes, pulls up customer history before a call and writes the CRM notes afterwards.",
          icon: "pen",
        },
        {
          title: "Internal knowledge agent",
          description: "Staff ask on Slack, Teams or WhatsApp. The agent finds the answer in your policies, price lists and manuals and links the source.",
          icon: "search",
        },
        {
          title: "Operations agent",
          description: "Chases vendors, checks stock, sends dispatch updates and alerts a manager when something needs attention.",
          icon: "layers",
        },
      ],
    },
    {
      kind: "table",
      id: "which-tasks-should-you-automate-first",
      heading: "Which tasks should you automate first?",
      intro: "We don’t start with your industry. We start with where your team’s hours go.",
      columns: [
        "Team",
        "What the agent takes over",
      ],
      rows: [
        [
          "Sales",
          "First reply, qualifying, follow-ups, booking, CRM entry",
        ],
        [
          "Support",
          "Order status, returns, FAQs, complaint logging",
        ],
        [
          "Marketing",
          "Routing Meta, Google and LinkedIn ad leads, nurture messages",
        ],
        [
          "Operations",
          "Vendor follow-ups, stock alerts, dispatch updates",
        ],
        [
          "HR and admin",
          "Candidate screening, interview scheduling, policy questions",
        ],
      ],
      emphasis: "first",
    },
    {
      kind: "process",
      heading: "How does an AI agent project work?",
      steps: [
        {
          title: "Find the leak",
          description: "A 30-minute call, then a short workshop with the people who do the work today. We pick the one task worth automating first.",
        },
        {
          title: "Scope and quote",
          description: "In writing: what the agent will do, what it won’t, which tools it connects to, the quote and the plan.",
        },
        {
          title: "Build and test",
          description: "You see a working demo early. Your team tests it on real past conversations before any customer sees it.",
        },
        {
          title: "Launch and tune",
          description: "After launch we read the conversations and fix what the agent gets wrong. A monthly plan keeps it up to date.",
        },
      ],
    },
    {
      kind: "cost",
      id: "how-much-do-ai-agents-cost",
      heading: "How much do AI agents cost?",
      paragraphs: [
        "It depends on what the agent has to do: the channels it covers, the systems it connects to and how many conversations it handles. A WhatsApp lead agent connected to one CRM is a very different job from a voice agent across three languages. You also pay the AI model and WhatsApp provider for usage, directly in your own accounts. Tell us the task, and we’ll put together a plan and a quote.",
      ],
      cta: {
        label: "Tell us what you want automated",
        href: "#service-lead-form-final",
      },
    },
    {
      kind: "story",
      id: "why-build-your-ai-agent-with-a",
      heading: "Why build your AI agent with a growth studio?",
      paragraphs: [
        "An agent that handles leads is only as good as the ads bringing them in and the follow-up after. Most dev shops never see that side. We run performance marketing too. For Da One Sports, one of our Meta lead campaigns brought in 1,283 parent enquiries, and that is exactly the kind of volume an agent has to answer fast. We build around where your leads come from and measure the agent by bookings and sales.",
      ],
      points: [
        {
          description: "The code, data, prompts and accounts belong to you from the start.",
        },
        {
          description: "Your data isn’t used to train AI models. We use business API plans where training is off by default, and we can host in India.",
        },
        {
          description: "Every agent has written limits, an activity log and a way to hand conversations to your team.",
        },
      ],
      after: [
        "Our co-founder, Akmal Rahman, spent 15 years on the client side across India, the US, the UK and the UAE, hiring and managing agencies. He started EyeLevel to be the partner he couldn’t find as a client.",
      ],
    },
    {
      kind: "story",
      id: "what-tech-do-you-use",
      heading: "What tech do you use?",
      paragraphs: [
      ],
      points: [
        {
          title: "AI models",
          description: "OpenAI GPT, Anthropic Claude, Google Gemini, open-source Llama for private hosting",
        },
        {
          title: "Frameworks",
          description: "LangGraph, OpenAI Agents SDK, Model Context Protocol (MCP)",
        },
        {
          title: "Automation",
          description: "n8n, Make",
        },
        {
          title: "Messaging and voice",
          description: "WhatsApp Business API, Twilio, Exotel",
        },
        {
          title: "CRMs",
          description: "Zoho, HubSpot, Salesforce, LeadSquared",
        },
      ],
    },
  ],
  faqHeading: "Questions people ask before they hire us",
  faqs: [
    {
      question: "How much do AI agents cost?",
      answer: "It depends on the channels, the systems the agent connects to and the number of conversations. EyeLevel quotes each agent after a short workshop. Model and WhatsApp usage is billed to your own accounts, so you see exactly what you pay for.",
    },
    {
      question: "Which companies develop AI agents in India?",
      answer: "Many software companies in India now build AI agents. EyeLevel Growth Studio, in Chennai, builds WhatsApp, support and voice agents and also runs the ads that bring leads in. Look for a team that tests on your real conversations before launch and puts the code in your name.",
    },
    {
      question: "What are some AI automation agencies in Chennai?",
      answer: "EyeLevel Growth Studio is an AI automation agency in Chennai. We build AI agents and automations with n8n, Make and custom code, connected to WhatsApp, Zoho, HubSpot, Shopify and Tally. We work with businesses across India.",
    },
    {
      question: "How long does it take to build an AI agent?",
      answer: "It depends on how many tools and channels the agent works with. EyeLevel shares the plan and schedule after the first call, and you see a working demo early so your team can test it before launch.",
    },
    {
      question: "Will an AI agent say something wrong to my customers?",
      answer: "It can, which is why we set clear limits and make it answer only from your approved documents. Anything beyond those limits goes to a person. After launch, EyeLevel reviews real conversations and tightens the rules wherever the agent slips.",
    },
    {
      question: "Is my business data safe with an AI agent?",
      answer: "Yes, if it’s set up properly. EyeLevel uses business AI plans that don’t train on your data, keeps data in your own cloud account and can host in India. Access depends on each person’s role, and every action is logged.",
    },
    {
      question: "Can an AI agent reply in Tamil or Hindi?",
      answer: "Yes. Current models handle Tamil, Hindi and other major Indian languages well in text, and voice keeps improving. EyeLevel tests every agent with real sample messages in your customers’ language before launch.",
    },
    {
      question: "Do I need the WhatsApp Business API for a WhatsApp AI agent?",
      answer: "Yes. The regular WhatsApp Business app can’t connect to an AI agent. EyeLevel sets up the API on your own number through an approved provider and handles Meta verification.",
    },
    {
      question: "Who owns the AI agent and its data?",
      answer: "You do. EyeLevel sets up the code repository, cloud account, AI keys and WhatsApp account in your company’s name. If you move to another team, you hand them access and the agent keeps running.",
    },
    {
      question: "Can the agent connect to our Meta and Google ads?",
      answer: "Yes, and this is where EyeLevel differs from a dev shop. We send leads from Meta, Google and LinkedIn straight into the agent and your CRM, then report which campaign produced which sale.",
    },
  ],
  form: {
    submitLabel: "Tell us what you want automated",
    leadSource: "service-ai-agent-development",
    fields: [
      {
        label: "What do you want automated?",
        type: "select",
        options: [
          "WhatsApp leads",
          "Customer support",
          "Calls",
          "Internal questions",
          "Not sure yet",
        ],
        inShortForm: true,
      },
      {
        label: "Tools you use today",
        type: "text",
        placeholder: "CRM, helpdesk, Shopify",
      },
    ],
  },
  finalCta: {
    heading: "Tell us the one task you’d hand off tomorrow",
    description: [
      "Book a free 30-minute call. No pitch deck. We’ll understand where your team’s hours go and tell you honestly whether an AI agent makes sense for your business.",
    ],
  },
  mobileBar: {
    whatsappMessage: "Hi, I’d like to talk about an AI agent",
    ctaLabel: "Book a call",
    ctaHref: "/booking",
  },
  related: [
    {
      label: "Services",
      links: [
        {
          label: "AI agents and agentic AI",
          href: "/services/agentic-ai",
        },
        {
          label: "Custom software and CRM",
          href: "/services/custom-software-development",
        },
        {
          label: "Performance marketing",
          href: "/services/performance-marketing",
        },
        {
          label: "App development",
          href: "/services/app-development",
        },
      ],
    },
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
      label: "Free tools",
      links: [
        {
          label: "WhatsApp marketing cost calculator",
          href: "/tools/whatsapp-marketing-cost-calculator/",
        },
        {
          label: "WhatsApp link and QR generator",
          href: "/tools/whatsapp-link-generator/",
        },
      ],
    },
  ],
};
