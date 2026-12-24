// The 12 EyeLevel services, in the order and groups used by the website
// content doc: the star service, then the 11 in their three groups. Home page, services hub and footer all read from this list,
// so a rename or new service only needs changing here.

export type ServiceGroup = "Marketing" | "AI and video" | "Technology";

export interface CatalogService {
  name: string;
  slug: string;
  href: string;
  group: ServiceGroup;
  /** One-line summary used on the home page ("What does EyeLevel do?"). */
  summary: string;
  /** "What you get" text used in the services hub tables. */
  whatYouGet: string;
  /** The same "What you get" text, split into short points for the home page panel. */
  features: string[];
}

const service = (
  name: string,
  slug: string,
  group: ServiceGroup,
  summary: string,
  whatYouGet: string,
  features: string[],
): CatalogService => ({
  name,
  slug,
  href: `/services/${slug}`,
  group,
  summary,
  whatYouGet,
  features,
});

/** Shown first wherever services are listed, with a "Star service" label. */
export const starService = {
  name: "AI agents and agentic AI",
  href: "/services/agentic-ai",
  summary:
    "AI agents for HR, CRM, lead generation, finance, social media and SEO, working inside the tools you already use.",
  intro:
    "AI agents that do the repeat work in your business while your people make the decisions. Start with one agent, or connect several to run a full process.",
};

export type AgentIconName =
  | "users"
  | "database"
  | "target"
  | "receipt"
  | "share"
  | "search";

/** The six agents. Each id is its section on the star service page. */
export const agents: {
  id: string;
  name: string;
  icon: AgentIconName;
  whatItDoes: string;
}[] = [
  {
    id: "hr-and-recruitment-agent",
    name: "HR and recruitment agent",
    icon: "users",
    whatItDoes: "Sorts CVs, books interviews, answers policy questions",
  },
  {
    id: "ai-crm-agent",
    name: "AI CRM agent",
    icon: "database",
    whatItDoes: "Keeps records updated and follow-ups on track",
  },
  {
    id: "lead-generation-agent",
    name: "Lead generation agent",
    icon: "target",
    whatItDoes: "Replies to enquiries, qualifies them, books calls",
  },
  {
    id: "finance-operations-agent",
    name: "Finance operations agent",
    icon: "receipt",
    whatItDoes: "Reads invoices, matches payments, drafts reminders",
  },
  {
    id: "social-media-marketing-agent",
    name: "Social media marketing agent",
    icon: "share",
    whatItDoes: "Drafts posts, fills the calendar, sorts comments",
  },
  {
    id: "seo-aeo-and-geo-agent",
    name: "SEO, AEO and GEO agent",
    icon: "search",
    whatItDoes: "Checks your site and tracks AI answers",
  },
];

export const serviceCatalog: CatalogService[] = [
  service(
    "Performance marketing",
    "performance-marketing",
    "Marketing",
    "Google, Meta and LinkedIn ads set up to bring leads, with tracking you can check.",
    "Google, Meta and LinkedIn ads, landing pages and conversion tracking, judged on cost per lead and sales",
    ["Google, Meta and LinkedIn ads", "Landing pages", "Conversion tracking", "Judged on cost per lead and sales"],
  ),
  service(
    "ChatGPT ads",
    "chatgpt-ads",
    "Marketing",
    "Ads inside ChatGPT answers, planned and run by us.",
    "Campaign setup, ad copy and lead tracking for ads that show inside ChatGPT",
    ["Campaign setup", "Ad copy", "Lead tracking"],
  ),
  service(
    "Social media management",
    "social-media-management",
    "Marketing",
    "Strategy, shoots, posting and a monthly report.",
    "Strategy, content calendar, shoots, reels, posting, community replies and a monthly report",
    ["Strategy and content calendar", "Shoots and reels", "Posting and community replies", "Monthly report"],
  ),
  service(
    "SEO, AEO and GEO",
    "seo-aeo-geo",
    "Marketing",
    "Get found on Google and Bing, and named in ChatGPT, Gemini and Perplexity answers.",
    "Technical fixes, content and listings so you rank on Google and Bing and get named in AI answers",
    ["Technical fixes", "Content and listings", "Rank on Google and Bing", "Get named in AI answers"],
  ),
  service(
    "Event management",
    "event-management",
    "Marketing",
    "Launches, leagues and brand events in Chennai, planned and run end to end.",
    "Brand launches, leagues and corporate events planned, branded and run on the day",
    ["Brand launches", "Leagues", "Corporate events", "Planned, branded and run on the day"],
  ),
  service(
    "AI video production",
    "ai-video-production",
    "AI and video",
    "Ad films, reels and product videos made with AI tools and edited by people.",
    "Ad films, reels, product videos and AI presenters, scripted and edited by people, cut for every platform",
    ["Ad films and reels", "Product videos", "AI presenters", "Scripted and edited by people"],
  ),
  service(
    "Web development",
    "web-development",
    "Technology",
    "Shopify, WordPress and React or Next.js websites that load fast and track every lead.",
    "Shopify, WordPress and React or Next.js websites with lead forms, GA4 and fast load times",
    ["Shopify, WordPress and React or Next.js", "Lead forms", "GA4", "Fast load times"],
  ),
  service(
    "App development",
    "app-development",
    "Technology",
    "Android and iOS apps.",
    "Android and iOS apps, from first screens to store launch",
    ["Android apps", "iOS apps", "From first screens to store launch"],
  ),
  service(
    "Game development",
    "game-development",
    "Technology",
    "Mobile and web games, including branded games for campaigns.",
    "Mobile and web games, including branded games for campaigns and events",
    ["Mobile games", "Web games", "Branded games for campaigns and events"],
  ),
  service(
    "AI agent development",
    "ai-agent-development",
    "Technology",
    "Custom WhatsApp, support and voice agents that answer your customers.",
    "Custom WhatsApp, support and voice agents for your customers",
    ["WhatsApp agents", "Support agents", "Voice agents"],
  ),
  service(
    "Custom software and CRM",
    "custom-software-development",
    "Technology",
    "CRMs, dashboards and internal tools built around how your team works.",
    "CRMs, dashboards and internal tools built for how your team actually works",
    ["CRMs", "Dashboards", "Internal tools"],
  ),
];

export const serviceGroups: ServiceGroup[] = ["Marketing", "AI and video", "Technology"];

export const servicesInGroup = (group: ServiceGroup) =>
  serviceCatalog.filter((s) => s.group === group);
