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
  name: "Eyelevel Growth Studio",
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
  name: "Eyelevel Growth Studio",
  publisher: { "@id": ORG_ID },
  inLanguage: "en",
};

export const homePageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://theeyelevelstudio.com/#homepage",
  url: "https://theeyelevelstudio.com/",
  name: "Marketing & Growth Agency for Global Brands",
  description:
    "Eyelevel Growth Studio is a full-service AI-powered marketing agency in Chennai. Real Estate, Healthcare, IT/SaaS, Automotive, Manufacturing. Book a free 30-min diagnostic.",
  isPartOf: { "@id": WEBSITE_ID },
  publisher: { "@id": ORG_ID },
  inLanguage: "en",
};

export const homeServicesSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Digital Marketing Services",
  provider: { "@id": ORG_ID },
  areaServed: "Global",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: [
      { "@type": "Service", name: "Education Marketing" },
      { "@type": "Service", name: "Sports Marketing" },
      { "@type": "Service", name: "Real Estate Marketing" },
      { "@type": "Service", name: "B2B Marketing" },
      { "@type": "Service", name: "FinTech Marketing" },
      { "@type": "Service", name: "Pickleball Marketing" },
    ],
  },
};

export const servicesListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Eyelevel Growth Studio — Marketing Services",
  description: "Six core digital marketing and growth services from one AI-powered studio in Chennai.",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Social Media Management", url: "https://theeyelevelstudio.com/services/social-media-management" },
    { "@type": "ListItem", position: 2, name: "Paid & Performance Marketing", url: "https://theeyelevelstudio.com/services/performance-marketing" },
    { "@type": "ListItem", position: 3, name: "AI & Video Production", url: "https://theeyelevelstudio.com/services/ai-and-video-production" },
    { "@type": "ListItem", position: 4, name: "Web & App Development", url: "https://theeyelevelstudio.com/services/website-and-app-development" },
    { "@type": "ListItem", position: 5, name: "Organic Marketing", url: "https://theeyelevelstudio.com/services/organic-marketing" },
    { "@type": "ListItem", position: 6, name: "Event Management", url: "https://theeyelevelstudio.com/services/event-management" },
  ],
};

export const industriesSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": "https://theeyelevelstudio.com/industries#webpage",
  name: "Industries We Serve",
  description:
    "Eyelevel serves SaaS companies, D2C brands, sports leagues, healthcare brands, and offshore clients. Specialised marketing for each vertical.",
  url: "https://theeyelevelstudio.com/industries",
  isPartOf: { "@id": WEBSITE_ID },
  publisher: { "@id": ORG_ID },
  inLanguage: "en",
};

export const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": "https://theeyelevelstudio.com/contact#webpage",
  name: "Contact Eyelevel Growth Studio",
  description: "Book a 30-minute diagnostic with Eyelevel Growth Studio.",
  url: "https://theeyelevelstudio.com/contact",
  isPartOf: { "@id": WEBSITE_ID },
  publisher: { "@id": ORG_ID },
  inLanguage: "en",
  mainEntity: { "@id": ORG_ID },
};

export const contactLocalBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Eyelevel Growth Studio",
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
  name: "About Eyelevel Growth Studio | Built From the Client Side",
  description:
    "Eyelevel is the extended marketing team built by a marketing head with 15 years client-side. Fractional CMO across India. Book a free 30-min diagnostic.",
  isPartOf: { "@id": WEBSITE_ID },
  publisher: { "@id": ORG_ID },
  inLanguage: "en",
  mainEntity: {
    "@type": "Organization",
    name: "Eyelevel Growth Studio",
    url: "https://theeyelevelstudio.com",
    description: "Full-service AI-powered growth studio in Chennai. The extended marketing team built by a marketing head who spent 15 years on the client side.",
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
  name: "Marketing Consultation Booking",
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
      name: "Consultation Booking",
    },
  },
};

export const blogPageSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Eyelevel Blog",
  url: "https://theeyelevelstudio.com/blog",
};

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What exactly is a growth studio? Is it just a trendy term for an agency?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. An agency charges you to push buttons. A Growth Studio builds the machine. We don't just execute tasks to fill a timesheet; we fuse strategy, creativity and code into a single system designed to generate revenue, not just noise.",
      },
    },
    {
      "@type": "Question",
      name: "Why shouldn't I just hire a traditional marketing firm?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Because you don't need more chaos; you need a direction. Traditional firms are great at spending budget on spray and pray tactics. We use the Rod of Growth to part the seas of complexity and build a single, clear path to Growth.",
      },
    },
    {
      "@type": "Question",
      name: "What results can I actually expect?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "If you want likes and brand love, hire a poet. If you want bankable growth, hire us. Our focus extends beyond vanity metrics like shares and follows to include what matters most: Leads, Sales, Profits.",
      },
    },
    {
      "@type": "Question",
      name: "Do you know my industry?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We specialize in Edu-Marketing, Sports, Real Estate, and B2B. But growth is a discipline, not a niche. We use a toolkit of Strategy, AI, and Automation that works across industries, selling anything from a pin to a plane.",
      },
    },
    {
      "@type": "Question",
      name: "How much does this cost?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on how fast you want to grow. We design unique solutions for unique demands and do not use cookie-cutter pricing. We start with a Growth Audit - if we can't make you money, we don't deserve yours.",
      },
    },
  ],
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
        text: faq.answer,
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
      name: "Eyelevel Growth Studio",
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
  name: "Eyelevel Growth Studio",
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

// Marketing Vertical Schema - for industry-specific pages
export const marketingVerticalSchema = (vertical: {
  name: string;
  description: string;
  url: string;
  image?: string;
  capabilities: string[];
}) => {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: vertical.name,
    description: vertical.description,
    url: vertical.url,
    image: vertical.image,
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Place", name: "Global" },
    serviceType: vertical.capabilities,
  };
};

// Service Schema - for individual service pages
export const serviceDetailSchema = (service: {
  name: string;
  description: string;
  url: string;
  image?: string;
  benefits: string[];
}) => {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    url: service.url,
    image: service.image,
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Place", name: "Global" },
    agg_rating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "50",
    },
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

export const organicMarketingSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Organic Marketing",
  description: "Traditional SEO plus AEO (AI Overviews, featured snippets) and GEO (ChatGPT, Gemini, Perplexity). We optimise for where buyers find answers now.",
  provider: { "@id": ORG_ID },
  areaServed: "India",
  url: "https://theeyelevelstudio.com/services/organic-marketing",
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

export const aiAndVideoProductionSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AI & Video Production",
  description: "AI handles production speed. Humans handle strategy and voice. Video, design, copy, and brand assets built with your brief, delivered with your tone.",
  provider: { "@id": ORG_ID },
  areaServed: "India",
  url: "https://theeyelevelstudio.com/services/ai-and-video-production",
};

export const websiteAndAppDevelopmentSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Web & App Development",
  description: "Fast, conversion-optimised websites built as sales tools, not brochures. Design, development, SEO, and copywriting from one studio. Chennai and India.",
  provider: { "@id": ORG_ID },
  areaServed: "India",
  url: "https://theeyelevelstudio.com/services/website-and-app-development",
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

export const realEstateIndustrySchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Real Estate Marketing",
  description: "Performance marketing, SEO, and content for real estate developers. Qualified site visits and bookings — not cheap form fills. Chennai's real estate marketing specialists.",
  provider: { "@id": ORG_ID },
  areaServed: "India",
  url: "https://theeyelevelstudio.com/industries/real-estate",
};

export const itSaaSIndustrySchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "IT and SaaS Marketing",
  description: "Demand gen, LinkedIn brand, and content that produces pipeline for B2B software companies. Performance marketing and SEO for IT and SaaS across India.",
  provider: { "@id": ORG_ID },
  areaServed: "India",
  url: "https://theeyelevelstudio.com/industries/it-saas",
};

export const healthcareIndustrySchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Healthcare Marketing",
  description: "Patient acquisition built on trust. SEO, social media, and performance marketing for specialty clinics and hospitals. Not product marketing — trust architecture.",
  provider: { "@id": ORG_ID },
  areaServed: "India",
  url: "https://theeyelevelstudio.com/industries/healthcare",
};

export const automotiveIndustrySchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Automotive Marketing",
  description: "Performance marketing for dealerships and component makers. Showroom footfall, test-drive bookings, and OEM mandate compliance — one studio, full attribution.",
  provider: { "@id": ORG_ID },
  areaServed: "India",
  url: "https://theeyelevelstudio.com/industries/automotive",
};

export const manufacturingB2BIndustrySchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Manufacturing and B2B Marketing",
  description: "LinkedIn, SEO, and content for Chennai and Coimbatore manufacturers. Your buyers moved online — we help them find you and choose you before the first call.",
  provider: { "@id": ORG_ID },
  areaServed: "India",
  url: "https://theeyelevelstudio.com/industries/manufacturing-b2b",
};
