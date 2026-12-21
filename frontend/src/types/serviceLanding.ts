import type { ClientBrand } from "@/data/clientBrands";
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
  secondaryLink?: { label: string; href: string };
  /** Short line under the button. May contain `[label](href)` links. */
  ctaNote?: string;
}

export interface ServiceClientStripContent {
  heading: string;
  brands: ClientBrand[];
}

export interface ServiceMobileBarContent {
  whatsappMessage: string;
  ctaLabel: string;
}

export interface ServiceDeliverableItem {
  title: string;
  description?: string;
  /** Shown as a checklist when the item covers several things. */
  points?: string[];
  icon?: ServiceIconName;
  tags?: string[];
}

export interface ServiceDeliverablesContent {
  heading: string;
  headingUnderline?: string;
  intro?: string;
  items: ServiceDeliverableItem[];
  /** Paragraph shown below the items. May contain `[label](href)` links. */
  outro?: string;
}

export interface ServiceProcessStep {
  stepNumber?: number | string;
  title?: string;
  description: string;
}

export interface ServiceProcessContent {
  heading: string;
  headingUnderline?: string;
  intro?: string;
  steps: ServiceProcessStep[];
  closingCopy?: string;
  ctaText?: string;
  ctaHref?: string;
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
  /** The intro already names every factor, so they are not listed again. */
  factorsInIntro?: boolean;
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
  title?: string;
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
  /** Line shown just above the items. */
  itemsIntro?: string;
  layout?: "grid" | "split" | "checklist";
  items: ServiceOptionalSectionItem[];
  /** Paragraphs shown below the items. May contain `[label](href)` links. */
  outro?: string[];
}

export interface ServiceFormQuestion {
  label: string;
  options: readonly string[];
}

export interface ServiceFormConfig {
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
  founderLine?: string;
}

export interface ServiceLandingContent {
  identity: ServiceIdentityContent;
  seo: ServiceSeoContent;
  schema: ServiceSchemaContent;
  hero: ServiceHeroContent;
  deliverables: ServiceDeliverablesContent;
  process: ServiceProcessContent;
  clients?: ServiceClientStripContent;
  mobileBar?: ServiceMobileBarContent;
  proof?: ServiceProofContent;
  quoteFactors: ServiceQuoteFactorsContent;
  faqHeading?: string;
  faqs: FaqEntry[];
  form: ServiceFormConfig;
  finalCta: ServiceFinalCtaContent;
  optionalSections?: ServiceOptionalSection[];
}
