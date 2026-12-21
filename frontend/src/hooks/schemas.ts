import { stripLinks } from "@/components/services/RichText";
export const ORG_ID = "https://theeyelevelstudio.com/#organization";
export const WEBSITE_ID = "https://theeyelevelstudio.com/#website";

export type WebPageSchemaInput = {
  url: string;
  name: string;
  description?: string;
  type?: "WebPage" | "CollectionPage" | "AboutPage" | "ContactPage";
  id?: string;
  mainEntity?: Record<string, unknown>;
};

export const webPageSchema = ({
  url,
  name,
  description,
  type = "WebPage",
  id,
  mainEntity,
}: WebPageSchemaInput) => ({
  "@context": "https://schema.org",
  "@type": type,
  "@id": id ?? `${url}#webpage`,
  url,
  name,
  ...(description ? { description } : {}),
  isPartOf: { "@id": WEBSITE_ID },
  publisher: { "@id": ORG_ID },
  inLanguage: "en",
  ...(mainEntity ? { mainEntity } : {}),
});

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  "@id": ORG_ID,
  name: "EyeLevel Growth Studio",
  url: "https://theeyelevelstudio.com",
  logo: "https://theeyelevelstudio.com/logo.png",
  email: "hello@eyelevelstudio.in",
  telephone: "+919789099499",
  address: {
    "@type": "PostalAddress",
    streetAddress: "43, 2nd Cross Street, 2nd Main Road Navarathna Garden",
    addressLocality: "Ekkatuthangal",
    addressRegion: "Tamil Nadu",
    postalCode: "600032",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 13.0224363,
    longitude: 80.2010678,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:30",
      closes: "18:00",
    },
  ],
  sameAs: [
    "https://www.linkedin.com/company/theeyelevelstudio",
    "https://www.instagram.com/theeyelevelstudio",
    "https://www.youtube.com/@theeyelevelstudio",
    "https://x.com/Eye_Levelstudio",
  ],
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: "https://theeyelevelstudio.com/",
  name: "EyeLevel Growth Studio",
  publisher: { "@id": ORG_ID },
  inLanguage: "en",
};

export const homePageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://theeyelevelstudio.com/#homepage",
  url: "https://theeyelevelstudio.com/",
  name: "Digital Marketing Agency in Chennai | EyeLevel Studio",
  description:
    "EyeLevel Growth Studio in Chennai runs your ads, social media, AI videos, SEO and websites as one team. For brands in India and abroad. Book a free call.",
  isPartOf: { "@id": WEBSITE_ID },
  publisher: { "@id": ORG_ID },
  inLanguage: "en",
};

export const homeServicesSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Digital marketing, AI video and technology services",
  provider: { "@id": ORG_ID },
  areaServed: "Global",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: [
      { "@type": "Service", name: "Performance marketing", url: "https://theeyelevelstudio.com/services/performance-marketing" },
      { "@type": "Service", name: "ChatGPT ads", url: "https://theeyelevelstudio.com/services/chatgpt-ads" },
      { "@type": "Service", name: "Social media management", url: "https://theeyelevelstudio.com/services/social-media-management" },
      { "@type": "Service", name: "SEO, AEO and GEO", url: "https://theeyelevelstudio.com/services/seo-aeo-geo" },
      { "@type": "Service", name: "Event management", url: "https://theeyelevelstudio.com/services/event-management" },
      { "@type": "Service", name: "AI video production", url: "https://theeyelevelstudio.com/services/ai-video-production" },
      { "@type": "Service", name: "Web development", url: "https://theeyelevelstudio.com/services/web-development" },
      { "@type": "Service", name: "App development", url: "https://theeyelevelstudio.com/services/app-development" },
      { "@type": "Service", name: "Game development", url: "https://theeyelevelstudio.com/services/game-development" },
      { "@type": "Service", name: "AI agent development", url: "https://theeyelevelstudio.com/services/ai-agent-development" },
      { "@type": "Service", name: "Custom software and CRM", url: "https://theeyelevelstudio.com/services/custom-software-development" },
    ],
  },
};

export const servicesListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "EyeLevel Growth Studio services",
  description: "11 services in three groups: marketing, AI and video, and technology.",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Performance marketing", url: "https://theeyelevelstudio.com/services/performance-marketing" },
    { "@type": "ListItem", position: 2, name: "ChatGPT ads", url: "https://theeyelevelstudio.com/services/chatgpt-ads" },
    { "@type": "ListItem", position: 3, name: "Social media management", url: "https://theeyelevelstudio.com/services/social-media-management" },
    { "@type": "ListItem", position: 4, name: "SEO, AEO and GEO", url: "https://theeyelevelstudio.com/services/seo-aeo-geo" },
    { "@type": "ListItem", position: 5, name: "Event management", url: "https://theeyelevelstudio.com/services/event-management" },
    { "@type": "ListItem", position: 6, name: "AI video production", url: "https://theeyelevelstudio.com/services/ai-video-production" },
    { "@type": "ListItem", position: 7, name: "Web development", url: "https://theeyelevelstudio.com/services/web-development" },
    { "@type": "ListItem", position: 8, name: "App development", url: "https://theeyelevelstudio.com/services/app-development" },
    { "@type": "ListItem", position: 9, name: "Game development", url: "https://theeyelevelstudio.com/services/game-development" },
    { "@type": "ListItem", position: 10, name: "AI agent development", url: "https://theeyelevelstudio.com/services/ai-agent-development" },
    { "@type": "ListItem", position: 11, name: "Custom software and CRM", url: "https://theeyelevelstudio.com/services/custom-software-development" },
  ],
};

export const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": "https://theeyelevelstudio.com/contact#webpage",
  name: "Contact EyeLevel Growth Studio",
  description: "Call +91 97890 99499, email us or send a message to EyeLevel Growth Studio in Chennai. Or book a free 30-minute call about your marketing or build.",
  url: "https://theeyelevelstudio.com/contact",
  isPartOf: { "@id": WEBSITE_ID },
  publisher: { "@id": ORG_ID },
  inLanguage: "en",
  mainEntity: { "@id": ORG_ID },
};

export const contactLocalBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "EyeLevel Growth Studio",
  url: "https://theeyelevelstudio.com",
  telephone: "+919789099499",
  email: "hello@eyelevelstudio.in",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chennai",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  areaServed: "Chennai",
  serviceType: "Digital Marketing Agency",
};

export const aboutPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": "https://theeyelevelstudio.com/about#webpage",
  url: "https://theeyelevelstudio.com/about",
  name: "About EyeLevel Growth Studio | Chennai Marketing Agency",
  description:
    "EyeLevel Growth Studio is a Chennai marketing and tech agency started by a marketing head who spent 15 years as the client. Meet the founders and team.",
  isPartOf: { "@id": WEBSITE_ID },
  publisher: { "@id": ORG_ID },
  inLanguage: "en",
  mainEntity: {
    "@type": "Organization",
    name: "EyeLevel Growth Studio",
    url: "https://theeyelevelstudio.com",
    description: "EyeLevel Growth Studio is a digital marketing and technology agency in Chennai, India, founded by Mohammad Jameel and Akmal Rahman.",
    founder: [
      { "@type": "Person", name: "Mohammad Jameel", jobTitle: "Founder" },
      {
        "@type": "Person",
        name: "Akmal Rahman",
        jobTitle: "Co-Founder",
        url: "https://akmalrahman.com",
      },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    email: "hello@eyelevelstudio.in",
    telephone: "+91-97890-99499",
  },
};

export const bookingPageSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Free 30-minute call",
  provider: {
    "@id": ORG_ID,
  },
  potentialAction: {
    "@type": "ReserveAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: "https://theeyelevelstudio.com/booking",
    },
    result: {
      "@type": "Reservation",
      name: "Free 30-minute call",
    },
  },
};

export const blogPageSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "EyeLevel Blog",
  url: "https://theeyelevelstudio.com/blog",
};

export type FaqEntry = {
  question: string;
  answer: string;
};

export const faqPageSchema = (
  faqs: FaqEntry[],
  options?: { url?: string; id?: string },
) => {
  const url = options?.url;
  const id = options?.id ?? (url ? `${url}#faq` : undefined);

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    ...(id ? { "@id": id } : null),
    ...(url ? { url } : null),
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: stripLinks(faq.answer),
      },
    })),
  };
};

export const jobPostingSchema = (job: {
  title: string;
  description: string;
  url: string;
  datePosted?: string | null;
  validThrough?: string | null;
  employmentType?: string | null;
  location?: string | null;
  workMode?: string | null;
}) => {
  const isRemote = /remote/i.test(job.workMode || "");
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    "@id": `${job.url}#jobposting`,
    title: job.title,
    description: job.description,
    url: job.url,
    hiringOrganization: {
      "@id": ORG_ID,
      "@type": "Organization",
      name: "EyeLevel Growth Studio",
      sameAs: "https://theeyelevelstudio.com",
    },
    ...(job.datePosted ? { datePosted: job.datePosted } : {}),
    ...(job.validThrough ? { validThrough: job.validThrough } : {}),
    ...(job.employmentType ? { employmentType: job.employmentType } : {}),
    ...(isRemote ? { jobLocationType: "TELECOMMUTE" } : {}),
    ...(job.location
      ? {
          jobLocation: {
            "@type": "Place",
            address: {
              "@type": "PostalAddress",
              addressLocality: job.location,
            },
          },
        }
      : {}),
  };
};

// Local Business Schema - for local SEO (Chennai-based)
export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": ORG_ID,
  name: "EyeLevel Growth Studio",
  address: {
    "@type": "PostalAddress",
    streetAddress: "43, 2nd Cross Street, 2nd Main Road Navarathna Garden",
    addressLocality: "Ekkatuthangal",
    addressRegion: "Tamil Nadu",
    postalCode: "600032",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 13.0224363,
    longitude: 80.2010678,
  },
  telephone: "+919789099499",
  email: "hello@eyelevelstudio.in",
  url: "https://theeyelevelstudio.com",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:30",
      closes: "18:00",
    },
  ],
};

// Breadcrumb Schema - dynamic builder
export const breadcrumbSchema = (items: Array<{ name: string; url: string }>) => {
  const itemListElement = items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: item.url,
  }));

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement,
  };
};

export const performanceMarketingSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Paid & Performance Marketing",
  description: "EyeLevel runs Google, Meta and LinkedIn ads for brands in India, the UAE and the US. Flat monthly fee, tracking set up first, leads traced to sales.",
  provider: { "@id": ORG_ID },
  areaServed: "India",
  url: "https://theeyelevelstudio.com/services/performance-marketing",
};

export const socialMediaManagementSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Social Media Management",
  description: "Strategy, shoots, reels, posting, replies and reports. EyeLevel runs social media for brands in India, the UAE and the US. You approve, we do the rest.",
  provider: { "@id": ORG_ID },
  areaServed: "India",
  url: "https://theeyelevelstudio.com/services/social-media-management",
};

export const eventManagementSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Event Management",
  description: "Sports leagues, corporate events, launches and summits, planned and run by one team in Chennai. Sponsors, branding and content too. Ask for a quote.",
  provider: { "@id": ORG_ID },
  areaServed: "India",
  url: "https://theeyelevelstudio.com/services/event-management",
};

