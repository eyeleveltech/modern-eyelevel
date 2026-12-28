import type { ServicePageContent } from "@/types/serviceLanding";

export const agenticAiContent: ServicePageContent = {
  identity: {
    slug: "agentic-ai",
    name: "AI agents and agentic AI",
    eyebrow: "AI agents · Agentic AI",
  },
  seo: {
    title: "Agentic AI Company in Chennai | AI Agents | EyeLevel",
    description: "AI agents for HR, CRM, lead generation, finance, social media and SEO, built by a Chennai team and connected to the tools you already use. Book a call.",
    canonicalPath: "/services/agentic-ai",
    keywords: [
      "agentic AI company in Chennai",
      "agentic AI services in India",
      "agentic AI development company in India",
      "AI agents for business",
      "AI recruitment agent",
      "AI CRM",
      "lead generation AI agent",
      "AI agent for finance teams",
      "AI social media agent",
      "AI SEO agent",
      "agentic AI vs AI agents",
    ],
    serviceTypes: [
      "AI agents",
      "Agentic AI",
    ],
    areaServed: [
      "Chennai",
      "India",
    ],
    offers: [
      "HR and recruitment agent",
      "AI CRM agent",
      "Lead generation agent",
      "Finance operations agent",
      "Social media marketing agent",
      "SEO, AEO and GEO agent",
    ],
  },
  hero: {
    heading: "Agentic AI company in Chennai",
    headingUnderline: "in Chennai",
    line: "We build AI agents that do the repeat work in HR, sales, finance and marketing, inside the tools you already use. Your people approve what matters.",
    video: "ai-agent-development",
    ctaLabel: "Book a free 30-minute call",
    ctaHref: "/booking",
  },
  sections: [
    {
      kind: "story",
      id: "what-does-eyelevel-build",
      heading: "What does EyeLevel build?",
      paragraphs: [
        "EyeLevel Growth Studio is an agentic AI company in Chennai. We build single AI agents that handle one job, and agentic AI systems where several agents work together on a full process. We do both for businesses across India and abroad. You can start with one agent and add more when it has earned its place.",
      ],
    },
    {
      kind: "agentIndex",
      id: "which-ai-agent-does-your-team-need",
      heading: "Which AI agent does your team need?",
      items: [
        {
          targetId: "hr-and-recruitment-agent",
          name: "HR and recruitment agent",
          icon: "users",
          description: "Sorting CVs, scheduling interviews, answering policy questions",
        },
        {
          targetId: "ai-crm-agent",
          name: "AI CRM agent",
          icon: "database",
          description: "Updating records, writing call notes, reminding people to follow up",
        },
        {
          targetId: "lead-generation-agent",
          name: "Lead generation agent",
          icon: "target",
          description: "Replying to enquiries, qualifying them, booking calls",
        },
        {
          targetId: "finance-operations-agent",
          name: "Finance operations agent",
          icon: "receipt",
          description: "Reading invoices, matching payments, drafting reminders",
        },
        {
          targetId: "social-media-marketing-agent",
          name: "Social media marketing agent",
          icon: "share",
          description: "Content ideas, first drafts, scheduling, sorting comments",
        },
        {
          targetId: "seo-aeo-and-geo-agent",
          name: "SEO, AEO and GEO agent",
          icon: "search",
          description: "Site checks, content briefs, tracking AI answers",
        },
      ],
    },
    {
      kind: "agents",
      items: [
        {
          id: "hr-and-recruitment-agent",
          name: "HR and recruitment agent",
          icon: "users",
          intro: "Hiring is mostly admin. Someone opens 200 CVs, sends the same message to 30 people and tries to find a slot that suits three interviewers.",
          points: [
            "Reads every CV against the job requirements you wrote, and explains why it put someone on the shortlist",
            "Messages candidates on email or WhatsApp and books interviews in your calendar",
            "Sends reminders and collects interview feedback in one place",
            "Answers staff questions on leave, policies and onboarding from your own HR documents",
          ],
          whoDecides: "Your HR team. The agent sorts and schedules. A person decides who gets interviewed, hired or turned down.",
        },
        {
          id: "ai-crm-agent",
          name: "AI CRM agent",
          icon: "database",
          intro: "Most CRMs go stale for a simple reason. Nobody has time to update them.",
          points: [
            "Creates and updates contacts and deals from calls, emails and WhatsApp chats",
            "Writes the call summary and the next step after every conversation",
            "Flags deals that have gone quiet and drafts the follow-up",
            "Answers plain questions like “which campaign brought our best leads last month?”",
          ],
          after: [
            "It works with Zoho, HubSpot, Salesforce and LeadSquared. No CRM yet? We can build one around how you sell. See [custom software and CRM](/services/custom-software-development).",
          ],
          whoDecides: "Your sales team. They approve follow-ups until they’re happy to let the agent send the simple ones.",
        },
        {
          id: "lead-generation-agent",
          name: "Lead generation agent",
          icon: "target",
          intro: "Leads go cold while your team is in a meeting. This agent picks up every enquiry from your ads, website, WhatsApp and Instagram.",
          points: [
            "Replies to the enquiry and asks your qualifying questions",
            "Scores the lead on budget, need and location, using rules you set",
            "Books the call or site visit and passes the lead to the right person",
            "Researches companies that match your best customers and prepares a list for your sales team",
          ],
          after: [
            "We also run Google, Meta and LinkedIn ads. For Da One Sports, one Meta lead campaign brought in 1,283 parent enquiries. That’s the kind of volume this agent is built to answer.",
          ],
          whoDecides: "Your sales team. The agent passes on anyone who asks for a person, a discount or something outside its rules.",
        },
        {
          id: "finance-operations-agent",
          name: "Finance operations agent",
          icon: "receipt",
          intro: "Finance teams spend hours moving numbers from one place to another. An agent can do the moving, and your accountant can do the checking.",
          points: [
            "Reads vendor bills and invoices, pulls out the details and flags anything that doesn’t match the purchase order",
            "Matches bank entries to invoices and lists what’s left",
            "Drafts payment reminders for customers who are late",
            "Puts together collection, expense and cash position reports from Tally, Zoho Books or your ERP",
          ],
          whoDecides: "Your finance team. The agent never releases a payment. It prepares the work and a person approves it.",
        },
        {
          id: "social-media-marketing-agent",
          name: "Social media marketing agent",
          icon: "share",
          intro: "A good social media team shouldn’t spend its day resizing posts and copying captions.",
          points: [
            "Suggests content ideas from your past posts, your products and what people ask you",
            "Writes first drafts of captions in your brand’s voice, in English, Tamil or Hindi",
            "Fills the content calendar and schedules posts once they’re approved",
            "Sorts comments and DMs, answers the simple ones and sends sales enquiries to the lead agent",
            "Pulls the monthly numbers into one report",
          ],
          whoDecides: "Your marketing team, or ours. Nothing goes live without approval. If you’d like us to run the full thing, see [social media management](/services/social-media-management).",
        },
        {
          id: "seo-aeo-and-geo-agent",
          name: "SEO, AEO and GEO agent",
          icon: "search",
          intro: "Search has moved past ten blue links. Your customers ask Google, ChatGPT, Gemini and Perplexity. This agent keeps watch on all of them.",
          points: [
            "Checks your site for broken pages, missing titles, slow pages and schema errors",
            "Finds the questions your customers are asking and turns them into content briefs",
            "Tracks whether AI tools mention your brand, and which competitors they name instead",
            "Suggests updates for old pages that are losing traffic",
          ],
          whoDecides: "An SEO person checks every change before it goes on your site. See [SEO, AEO and GEO](/services/seo-aeo-geo) for the full service.",
        },
      ],
    },
    {
      kind: "table",
      id: "ai-agents-vs-agentic-ai",
      heading: "AI agents vs agentic AI: what’s the difference?",
      intro: "An AI agent does one job. Agentic AI is the bigger system, where one or more agents plan the steps, share information and finish a longer process with less hand-holding.",
      columns: [
        "",
        "AI agent",
        "Agentic AI",
      ],
      rows: [
        [
          "What it handles",
          "One job",
          "A full process with several steps",
        ],
        [
          "Example",
          "Replies to a new lead and books a call",
          "Replies to the lead, updates the CRM, prepares the quote, follows up and reports which ad it came from",
        ],
        [
          "How it works",
          "Follows a goal inside clear limits",
          "Breaks a goal into steps and passes work between agents",
        ],
        [
          "Good for",
          "Your first project",
          "Teams that already trust one or two agents",
        ],
      ],
      footerNote: "Most businesses should start with one agent. Once it works, we connect the next one.",
    },
    {
      kind: "relay",
      id: "how-do-several-agents-work-together",
      heading: "How do several agents work together?",
      intro: "Here’s one example, from ad click to payment.",
      steps: [
        {
          text: "The lead generation agent replies to an enquiry from your Meta ad and books a call.",
          icon: "target",
        },
        {
          text: "The AI CRM agent writes the call notes and creates the deal.",
          icon: "database",
        },
        {
          text: "Your salesperson closes the sale.",
          icon: "person",
        },
        {
          text: "The finance agent drafts the invoice and your accountant approves it.",
          icon: "receipt",
        },
        {
          text: "The AI CRM agent marks the campaign that brought the sale, so your next ad budget goes to the right place.",
          icon: "database",
        },
      ],
      outro: "Your team steps in where judgement is needed. The agents carry the information between those points.",
    },
    {
      kind: "process",
      heading: "How do we build your AI agents?",
      steps: [
        {
          title: "Pick the job",
          description: "We sit with the people who do the work and choose one task that eats the most hours.",
        },
        {
          title: "Set the rules",
          description: "We write down what the agent can do, what it can’t, and when it must ask a person.",
        },
        {
          title: "Build and test",
          description: "We connect it to your tools and test it on your real past work before it touches anything live.",
        },
        {
          title: "Launch with approvals on",
          description: "The agent prepares and your team approves. You loosen the approvals only when you’re comfortable.",
        },
        {
          title: "Review and improve",
          description: "We read the logs, fix mistakes and tell you honestly if an agent isn’t worth keeping.",
        },
      ],
    },
    {
      kind: "checklist",
      id: "how-do-you-keep-ai-agents-safe",
      heading: "How do you keep AI agents safe?",
      items: [
        "Each agent gets only the access it needs for its job.",
        "Every action is logged, so you can see what it did and why.",
        "Money, hiring decisions and public posts always need a person’s approval.",
        "We use business AI plans where your data isn’t used to train the models by default.",
        "The accounts, code and data are in your company’s name.",
      ],
    },
    {
      kind: "story",
      id: "why-build-ai-agents-with-eyelevel",
      heading: "Why build AI agents with EyeLevel?",
      paragraphs: [
        "We’re a marketing and technology team under one roof. We run ads, social media and SEO for clients, so we know that work before we automate it. We also build websites, apps and CRMs, so connecting the agent to your systems stays with the same team.",
        "Our co-founder, Akmal Rahman, spent 15 years as a client-side marketing head. He built EyeLevel to be the partner he wanted as a client. So we start with one job and make it work before we suggest a second.",
      ],
      mascot: "expert",
    },
  ],
  faqHeading: "Questions people ask about AI agents and agentic AI",
  faqs: [
    {
      question: "What is the difference between AI agents and agentic AI?",
      answer: "An AI agent handles one job, like replying to leads. Agentic AI is a system where one or more agents plan and complete a longer process, like taking a lead from first message to invoice. EyeLevel builds both, and usually starts with a single agent.",
    },
    {
      question: "Which company offers agentic AI in Chennai?",
      answer: "Several technology companies in Chennai offer agentic AI services. EyeLevel Growth Studio is one of them. We build AI agents for HR, CRM, lead generation, finance operations, social media and SEO, and we also run the marketing that brings the leads in.",
    },
    {
      question: "How much do AI agents cost in India?",
      answer: "It depends on the job, the tools the agent connects to and how much work it handles. AI model and messaging usage is billed to your own accounts, so you can see it. Tell EyeLevel what you want handled and we’ll send a written quote after a call.",
    },
    {
      question: "Which AI agent should I start with?",
      answer: "Start where your team loses the most hours on work that follows clear rules. For many businesses that’s lead replies or CRM updates. EyeLevel helps you pick the first one on a free 30-minute call.",
    },
    {
      question: "Can AI agents replace my HR or finance team?",
      answer: "No. An agent can sort CVs, match invoices and send reminders. Your people still decide who to hire and what to pay. EyeLevel sets up every HR and finance agent so a person approves those decisions.",
    },
    {
      question: "Will AI agents work with the software we already use?",
      answer: "In most cases, yes. EyeLevel connects agents to tools like Zoho, HubSpot, Salesforce, Tally, Google Workspace, Microsoft 365, WhatsApp and Shopify. If a tool has no way to connect, we’ll tell you before you commit.",
    },
    {
      question: "What happens when an AI agent makes a mistake?",
      answer: "It will make some, so we plan for it. New agents launch with approvals switched on, every action is logged and anything unusual goes to a person. EyeLevel reviews the logs and corrects the rules.",
    },
    {
      question: "Can AI agents work in Tamil and Hindi?",
      answer: "Yes. EyeLevel can set up agents to read and reply in English, Tamil, Hindi and other Indian languages. We test each one with real messages from your customers or staff before launch.",
    },
  ],
  form: {
    submitLabel: "Book a free 30-minute call",
    leadSource: "service-agentic-ai",
    fields: [
      {
        label: "Which agent are you interested in?",
        type: "select",
        options: [
          "HR and recruitment",
          "AI CRM",
          "Lead generation",
          "Finance operations",
          "Social media",
          "SEO, AEO and GEO",
          "Something else",
        ],
      },
      {
        label: "Tools you use today",
        type: "text",
      },
    ],
  },
  finalCta: {
    heading: "Which job would you hand over first?",
    description: [
      "Tell us the task your team is tired of doing. We’ll tell you if an AI agent can take it, and if it can’t, we’ll say that too.",
      "[Book a free 30-minute call](/booking) or WhatsApp us on [+91 97890 99499](https://wa.me/919789099499)",
    ],
  },
  mobileBar: {
    whatsappMessage: "Hi, I’d like to talk about AI agents",
    ctaLabel: "Book a call",
    ctaHref: "/booking",
  },
  related: [
    {
      label: "Services",
      links: [
        {
          label: "AI agent development",
          href: "/services/ai-agent-development",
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
          label: "Social media management",
          href: "/services/social-media-management",
        },
        {
          label: "SEO, AEO and GEO",
          href: "/services/seo-aeo-geo",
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
          label: "AI readiness check",
          href: "/tools/ai-readiness-check/",
        },
      ],
    },
  ],
};
