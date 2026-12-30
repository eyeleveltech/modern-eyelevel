import {
  Bot,
  Braces,
  Calculator,
  CalendarDays,
  Clapperboard,
  ListChecks,
  MapPin,
  MessageSquareText,
  MessagesSquare,
  MonitorCheck,
  QrCode,
  ScanSearch,
  ScrollText,
  ShieldCheck,
  Smartphone,
  Target,
  Ticket,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

export interface FreeTool {
  name: string;
  line: string;
  icon: LucideIcon;
}

/**
 * The free tools at /tools, by address. They run on their own small server, so
 * link to them with a normal <a>. Names and lines match the tools' own pages.
 */
export const freeTools = {
  "website-app-cost-calculator": {
    name: "Website and app cost calculator",
    line: "Plan a website, store, app or software and download your requirements.",
    icon: Calculator,
  },
  "crm-requirements-builder": {
    name: "CRM requirements builder",
    line: "List what your CRM must do, then score three options in Excel.",
    icon: ListChecks,
  },
  "ai-readiness-check": {
    name: "AI readiness check",
    line: "Find the first job to give an AI agent and the hours it could save.",
    icon: Bot,
  },
  "video-brief-maker": {
    name: "Video brief maker",
    line: "Turn your idea into a brief with a shot plan.",
    icon: Clapperboard,
  },
  "event-budget-planner": {
    name: "Event budget planner",
    line: "Start from a ready list and download the budget in Excel.",
    icon: Ticket,
  },
  "website-audit": {
    name: "Website and Shopify audit",
    line: "Get a plain list of what to fix on your website or Shopify store.",
    icon: MonitorCheck,
  },
  "google-business-profile-audit": {
    name: "Google Business Profile audit",
    line: "Score your Google Maps listing and see what to fix first.",
    icon: MapPin,
  },
  "ai-search-checker": {
    name: "AI search checker",
    line: "See if ChatGPT, Perplexity and Google’s AI can read your page.",
    icon: ScanSearch,
  },
  "ai-robots-txt-generator": {
    name: "AI robots.txt generator",
    line: "Choose which AI bots can read your site and get the file.",
    icon: ShieldCheck,
  },
  "schema-generator": {
    name: "Schema generator",
    line: "Fill in a form and get JSON-LD code for your page.",
    icon: Braces,
  },
  "ads-cost-calculator": {
    name: "Google and Meta ads cost calculator",
    line: "Work out your budget, leads and break-even ROAS.",
    icon: TrendingUp,
  },
  "google-ads-audit": {
    name: "Google Ads audit",
    line: "Answer 16 questions and see where your ad money leaks.",
    icon: Target,
  },
  "chatgpt-ads-checker": {
    name: "ChatGPT ads checker",
    line: "Preview your ad, check the limits, and test your landing page.",
    icon: MessageSquareText,
  },
  "whatsapp-marketing-cost-calculator": {
    name: "WhatsApp marketing cost calculator",
    line: "See the monthly bill for WhatsApp offers, updates, OTPs and replies.",
    icon: MessagesSquare,
  },
  "whatsapp-link-generator": {
    name: "WhatsApp link and QR generator",
    line: "Make a chat link, a QR code and a website button.",
    icon: QrCode,
  },
  "social-media-calendar-maker": {
    name: "Social media calendar maker",
    line: "Get a month of post ideas in a sheet you can edit.",
    icon: CalendarDays,
  },
  "reel-safe-zone-checker": {
    name: "Reel safe zone checker",
    line: "See what app buttons will cover on your reel or story.",
    icon: Smartphone,
  },
  teleprompter: {
    name: "Teleprompter",
    line: "Read your script while you record. Works in the browser.",
    icon: ScrollText,
  },
} satisfies Record<string, FreeTool>;

export type FreeToolSlug = keyof typeof freeTools;

/** Every tool, in the same four groups as the tools page. The footer lists them. */
export const freeToolGroups: { title: string; slugs: FreeToolSlug[] }[] = [
  {
    title: "Plan a project",
    slugs: [
      "website-app-cost-calculator",
      "crm-requirements-builder",
      "ai-readiness-check",
      "video-brief-maker",
      "event-budget-planner",
    ],
  },
  {
    title: "Website and Google",
    slugs: [
      "website-audit",
      "google-business-profile-audit",
      "ai-search-checker",
      "ai-robots-txt-generator",
      "schema-generator",
    ],
  },
  {
    title: "Ads",
    slugs: ["ads-cost-calculator", "google-ads-audit", "chatgpt-ads-checker"],
  },
  {
    title: "WhatsApp and social media",
    slugs: [
      "whatsapp-marketing-cost-calculator",
      "whatsapp-link-generator",
      "social-media-calendar-maker",
      "reel-safe-zone-checker",
      "teleprompter",
    ],
  },
];
