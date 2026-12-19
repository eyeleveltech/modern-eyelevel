import type { FaqEntry } from "@/hooks/schemas";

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
  | "check";

export interface ServiceIdentityContent {
  slug: string;
  name: string;
  category: string;
  eyebrow: string;
}

export interface ServiceSeoContent {
  title: string;
  description: string;
  canonicalPath: string;
  keywords?: string[];
  ogImage?: string;
  datePublished?: string;
  dateModified?: string;
}

export interface ServiceSchemaContent {
  serviceName: string;
  serviceDescription: string;
  serviceTypes?: string[];
  areaServed?: string | string[];
}

export interface ServiceHeroContent {
  heading: string;
  headingUnderline?: string;
  /** Concise 40–60 word direct-answer summary rendered verbatim in server HTML. */
  directAnswer: string;
  highlights?: string[];
  ctaLabel: string;
  ctaHref?: string;
}

export interface ServiceDeliverableItem {
  title: string;
  description: string;
  icon?: ServiceIconName;
  tags?: string[];
}

export interface ServiceDeliverablesContent {
  heading: string;
  headingUnderline?: string;
  intro?: string;
  items: ServiceDeliverableItem[];
}

export interface ServiceProcessStep {
  stepNumber?: number | string;
  title: string;
  description: string;
}

export interface ServiceProcessContent {
  heading: string;
  headingUnderline?: string;
  intro?: string;
  steps: ServiceProcessStep[];
}

export interface ServiceClientLogo {
  name: string;
  src: string;
  alt: string;
}

export interface ServiceResultItem {
  value: string;
  label: string;
  clientName?: string;
  context?: string;
}

export interface ServiceTestimonialItem {
  quote: string;
  author: string;
  role?: string;
  company: string;
}

export interface ServiceProofContent {
  eyebrow?: string;
  heading?: string;
  headingUnderline?: string;
  logos?: ServiceClientLogo[];
  results?: ServiceResultItem[];
  testimonials?: ServiceTestimonialItem[];
}

export interface ServiceQuoteFactor {
  title: string;
  description: string;
}

export interface ServiceQuoteFactorsContent {
  eyebrow?: string;
  heading: string;
  headingUnderline?: string;
  intro: string;
  factors: ServiceQuoteFactor[];
  closingCopy?: string;
  ctaText: string;
  ctaHref?: string;
}

export type ServiceOptionalSectionPlacement =
  | "after-hero"
  | "after-deliverables"
  | "after-process"
  | "after-proof"
  | "after-quote-factors";

export interface ServiceOptionalSectionItem {
  title: string;
  description: string;
  badge?: string;
}

export interface ServiceOptionalSection {
  id: string;
  placement: ServiceOptionalSectionPlacement;
  eyebrow?: string;
  heading: string;
  headingUnderline?: string;
  intro?: string;
  layout?: "grid" | "split" | "checklist";
  items: ServiceOptionalSectionItem[];
}

export interface ServiceFormQuestion {
  label: string;
  options: readonly string[];
}

export interface ServiceFormConfig {
  budgetOptional: boolean;
  budgetOptions?: string[];
  messagePlaceholder: string;
  submitLabel: string;
  leadSource: string;
  needQuestion?: ServiceFormQuestion;
}

export interface ServiceFinalCtaContent {
  eyebrow?: string;
  heading: string;
  headingUnderline?: string;
  description: string;
}

export interface ServiceAuthorContent {
  name?: string;
  title?: string;
  profileUrl?: string;
  lastUpdated?: string;
  lastUpdatedLabel?: string;
}

export interface ServiceLandingContent {
  identity: ServiceIdentityContent;
  seo: ServiceSeoContent;
  schema: ServiceSchemaContent;
  hero: ServiceHeroContent;
  deliverables: ServiceDeliverablesContent;
  process: ServiceProcessContent;
  proof?: ServiceProofContent;
  quoteFactors: ServiceQuoteFactorsContent;
  faqs: FaqEntry[];
  form: ServiceFormConfig;
  finalCta: ServiceFinalCtaContent;
  author?: ServiceAuthorContent;
  optionalSections?: ServiceOptionalSection[];
}
