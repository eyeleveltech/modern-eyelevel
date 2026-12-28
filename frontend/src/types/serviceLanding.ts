import type { FreeToolSlug } from "@/data/freeTools";
import type { ClientBrand } from "@/data/clientBrands";
import type { AgentIconName } from "@/data/serviceCatalog";
import type { FaqEntry } from "@/hooks/schemas";

/**
 * Content for the 12 service pages. Each page is a hero, a list of sections in
 * the order they appear on screen, the FAQs and a closing form.
 * Text may contain `[label](href)` links.
 */

export type ServiceIconName =
  | "sparkles"
  | "video"
  | "code"
  | "smartphone"
  | "gamepad"
  | "bot"
  | "database"
  | "search"
  | "target"
  | "share"
  | "calendar"
  | "layers"
  | "zap"
  | "shield"
  | "bar-chart"
  | "check"
  | "message"
  | "phone"
  | "users"
  | "map-pin"
  | "pen"
  | "image"
  | "award"
  | "graduation"
  | "cart"
  | "refresh";

export interface ServiceIdentityContent {
  slug: string;
  name: string;
  eyebrow: string;
}

export interface ServiceSeoContent {
  title: string;
  description: string;
  canonicalPath: string;
  keywords: string[];
  /** For the page's Service data in search results. */
  serviceTypes: string[];
  areaServed: string[];
  /** Listed as an offer catalogue in the page's Service data. */
  offers?: string[];
}

export interface ServiceCta {
  label: string;
  href: string;
}

export interface ServiceHeroContent {
  /** Four to six words. */
  heading: string;
  headingUnderline?: string;
  /** One or two short sentences under the heading. */
  line: string;
  /**
   * A silent loop from public/service-videos, shown beside the text. Without
   * one the hero shows the short enquiry form.
   */
  video?: string;
  /** The longer introduction, in its own section under the hero. */
  intro?: { text: string; points: string[] };
  ctaLabel: string;
  /** Where the button goes. The enquiry form by default. */
  ctaHref?: string;
}

export interface ServiceClientStripContent {
  heading: string;
  brands: ClientBrand[];
}

export interface ServiceMobileBarContent {
  whatsappMessage: string;
  ctaLabel: string;
  /** Where the button goes. The form at the top of the page by default. */
  ctaHref?: string;
}

export interface ServicePoint {
  title?: string;
  description: string;
}

interface SectionBase {
  id: string;
  heading: string;
  headingUnderline?: string;
}

/** A heading with its story, and an optional list. */
export interface ServiceStoryContent extends SectionBase {
  paragraphs: string[];
  /** Line just above the list. */
  pointsIntro?: string;
  points?: ServicePoint[];
  /** Paragraphs below the list. */
  after?: string[];
  quote?: { text: string; by: string };
  /** "columns" lays the list out side by side under the heading. */
  layout?: "split" | "columns";
  /** Mascot animation shown under the heading. */
  mascot?: string;
  /** Photo shown under the heading. */
  image?: string;
}

export interface ServiceExplorerContent extends SectionBase {
  intro?: string;
  items: { title: string; description: string; icon: ServiceIconName }[];
}

export interface ServiceChecklistContent extends SectionBase {
  items: string[];
  outro?: string;
}

export interface ServiceFeature extends SectionBase {
  paragraphs: string[];
  details?: { title: string; description: string }[];
  image?: string;
  /** Landscape version of a tall image, for phones and tablets. */
  wideImage?: string;
}

export interface ServiceProcessContent {
  heading: string;
  headingUnderline?: string;
  intro?: string;
  steps: { title?: string; description: string }[];
  closingCopy?: string;
  ctaText?: string;
  ctaHref?: string;
}

export interface ServiceTableContent extends SectionBase {
  intro?: string;
  columns: string[];
  rows: string[][];
  footerNote?: string;
  variant?: "match" | "versus";
  emphasis?: "first" | "last";
  startWith?: number;
}

export interface ServiceWorkItem {
  title: string;
  description: string;
  image?: string;
  /** Its case study. */
  href?: string;
}

export interface ServiceWorkContent extends SectionBase {
  items: ServiceWorkItem[];
}

/** One project told in full. */
export interface ServiceCaseContent extends SectionBase {
  paragraphs: string[];
  image: string;
  othersIntro?: string;
  others?: ServicePoint[];
}

export interface ServiceShowcaseContent extends SectionBase {
  items: { title: string; description: string; image: string }[];
}

export interface ServiceCostContent extends SectionBase {
  paragraphs: string[];
  /** What changes the quote. */
  factors?: string[];
  /** Paragraphs shown above the button when there is a list. */
  after?: string[];
  cta: ServiceCta;
}

export interface ServiceFounderNoteContent extends SectionBase {
  quote: string;
  attribution: string;
}

/** Cards that jump to each agent's section. */
export interface ServiceAgentIndexContent extends SectionBase {
  items: {
    targetId: string;
    name: string;
    icon: AgentIconName;
    description: string;
  }[];
}

export interface ServiceAgentsContent {
  items: {
    id: string;
    name: string;
    icon: AgentIconName;
    intro: string;
    points: string[];
    after?: string[];
    whoDecides: string;
  }[];
}

/** A process that passes between agents and people. */
export interface ServiceRelayContent extends SectionBase {
  intro: string;
  steps: { text: string; icon: AgentIconName | "person" }[];
  outro: string;
}

export type ServiceSection =
  | ({ kind: "agentIndex" } & ServiceAgentIndexContent)
  | ({ kind: "agents" } & ServiceAgentsContent)
  | ({ kind: "relay" } & ServiceRelayContent)
  | ({ kind: "story" } & ServiceStoryContent)
  | { kind: "pair"; stories: [ServiceStoryContent, ServiceStoryContent] }
  | ({ kind: "explorer" } & ServiceExplorerContent)
  | ({ kind: "checklist" } & ServiceChecklistContent)
  | { kind: "features"; features: ServiceFeature[] }
  | ({ kind: "process" } & ServiceProcessContent)
  | ({ kind: "table" } & ServiceTableContent)
  | ({ kind: "work" } & ServiceWorkContent)
  | ({ kind: "case" } & ServiceCaseContent)
  | ({ kind: "showcase" } & ServiceShowcaseContent)
  | ({ kind: "cost" } & ServiceCostContent)
  | ({ kind: "founder" } & ServiceFounderNoteContent);

export interface ServiceFormField {
  label: string;
  type: "text" | "select" | "multi";
  options?: string[];
  placeholder?: string;
  /** Also asked in the short form beside the page heading. */
  inShortForm?: boolean;
}

export interface ServiceFormConfig {
  submitLabel: string;
  leadSource: string;
  /** The page's own questions, after name, phone and email. All optional. */
  fields?: ServiceFormField[];
  /** Set when the page does not ask for a company name. */
  hideCompany?: boolean;
  /**
   * Shows a message box. It is required on pages that have no questions of
   * their own.
   */
  messagePlaceholder?: string;
}

export interface ServiceFinalCtaContent {
  heading: string;
  headingUnderline?: string;
  /** One paragraph per entry. */
  description: string[];
}

export interface ServiceLinkGroup {
  label: string;
  links: ServiceCta[];
}

export interface ServicePageContent {
  identity: ServiceIdentityContent;
  seo: ServiceSeoContent;
  hero: ServiceHeroContent;
  clients?: ServiceClientStripContent;
  sections: ServiceSection[];
  faqHeading: string;
  faqs: FaqEntry[];
  form: ServiceFormConfig;
  finalCta: ServiceFinalCtaContent;
  mobileBar: ServiceMobileBarContent;
  /** Free tools that suit this service, best one first. */
  tools?: FreeToolSlug[];
  related: ServiceLinkGroup[];
}
