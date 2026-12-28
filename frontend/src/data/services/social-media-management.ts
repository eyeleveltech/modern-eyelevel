import socialMediaManagementImage from "@/assets/pages/services/social-media-management.webp";
import { clientBrands } from "@/data/clientBrands";
import type { ServicePageContent } from "@/types/serviceLanding";

export const socialMediaManagementContent: ServicePageContent = {
  identity: {
    slug: "social-media-management",
    name: "Social media management",
    eyebrow: "Social media management",
  },
  seo: {
    title: "Social Media Marketing Agency in Chennai | EyeLevel",
    description: "Strategy, shoots, reels, posting, replies and reports from one Chennai team. TNPA’s reels drew 3.7 million views with us. Get a free social media audit.",
    canonicalPath: "/services/social-media-management",
    keywords: [
      "social media marketing agency in Chennai",
      "social media marketing company in Chennai",
      "social media management company in Chennai",
      "Instagram marketing agency in Chennai",
      "social media content creation agency",
      "social media strategy services",
    ],
    serviceTypes: [
      "Social Media Strategy",
      "Content Creation",
      "Posting and Scheduling",
      "Community Management",
      "Influencer Marketing",
      "Live Event Coverage",
    ],
    areaServed: [
      "Chennai",
      "India",
      "United Arab Emirates",
      "United States",
    ],
  },
  hero: {
    heading: "Social media marketing agency in Chennai",
    headingUnderline: "in Chennai",
    line: "Strategy, shoots, reels, posting and replies from one Chennai team. You approve the calendar first.",
    intro: {
      text: "EyeLevel Growth Studio is a social media marketing agency and social media management company in Chennai. We run the whole thing for brands in India, the UAE and the US: strategy, content calendars, shoots and reels, design, posting, replies, influencer tie-ups and monthly reports. For the Tamil Nadu Pickleball Association, TNPA’s own reels drew 3.7 million views. You approve the calendar. We handle the rest.",
      points: [
        "In-house camera crew, editors and designers",
        "You approve the calendar before the month starts",
        "Reports that put enquiries ahead of likes",
      ],
    },
    ctaLabel: "Get a free social media audit",
  },
  clients: {
    heading: "Brands whose social we’ve run",
    brands: [
      clientBrands.tnpa,
      clientBrands.herWill,
      clientBrands.rightHospitals,
      clientBrands.daOne,
    ],
  },
  sections: [
    {
      kind: "story",
      id: "what-does-social-media-management-include",
      heading: "What does social media management include?",
      paragraphs: [
        "Social media management means looking after your brand’s accounts: deciding what to post, making the content, publishing it, replying to people and reporting on what happened. At EyeLevel one team does all of it. You don’t coordinate a designer, a videographer and a freelancer who does the posting.",
      ],
      image: socialMediaManagementImage,
    },
    {
      kind: "explorer",
      id: "social-media-services-we-offer",
      heading: "Social media services we offer",
      items: [
        {
          title: "Social media strategy",
          description: "Who you’re talking to, what to say, which platforms matter and which three competitors to watch. You get it as a short strategy document at the start.",
          icon: "target",
        },
        {
          title: "Content creation and shoots",
          description: "Our camera crew comes to you and shoots in batches, so a single day covers a large set of posts. When a shoot isn’t practical, we make [AI video](/services/ai-video-production).",
          icon: "video",
        },
        {
          title: "Reels, carousels and design",
          description: "Reels, carousels, statics and stories made for each platform, not one file resized five times.",
          icon: "pen",
        },
        {
          title: "Posting and scheduling",
          description: "Captions, hashtags and alt text for each platform, posted when your audience is active.",
          icon: "calendar",
        },
        {
          title: "Community management",
          description: "Replies to comments and DMs during working hours. Sales enquiries go to your team with the full chat.",
          icon: "message",
        },
        {
          title: "Influencer and creator collaborations",
          description: "Creators and celebrity tie-ups when a campaign needs more reach.",
          icon: "users",
        },
        {
          title: "Live event coverage",
          description: "Same-day reels and stories from your event, the way we covered TNPPL Season 2 live from Express Avenue Mall.",
          icon: "zap",
        },
        {
          title: "Paid boosts",
          description: "When a post deserves more reach, our [performance marketing](/services/performance-marketing) team runs it as an ad, tracked like any other campaign.",
          icon: "bar-chart",
        },
      ],
    },
    {
      kind: "story",
      id: "which-platforms-do-you-manage",
      heading: "Which platforms do you manage?",
      paragraphs: [
        "Instagram, Facebook, LinkedIn, YouTube and X. Most brands don’t need all five. A D2C brand may do best on Instagram and YouTube Shorts. A B2B company usually gets more from LinkedIn, often through the founder’s profile rather than the company page. We’ll also tell you which platforms to skip.",
      ],
      points: [
        {
          title: "Instagram",
          description: "reels, carousels, stories, highlights, collabs",
        },
        {
          title: "Facebook",
          description: "community, local reach, events",
        },
        {
          title: "LinkedIn",
          description: "company page and founder personal branding",
        },
        {
          title: "YouTube",
          description: "Shorts, long-form videos, podcast episodes",
        },
        {
          title: "X",
          description: "founder and brand updates, where your audience is active",
        },
      ],
      layout: "columns",
    },
    {
      kind: "checklist",
      id: "what-you-get-each-month",
      heading: "What you get each month",
      items: [
        "A strategy document at the start: audience, content pillars, tone of voice and a review of three competitors",
        "A monthly content calendar for you to approve before the month starts",
        "Posts, reels and stories in the mix agreed in your plan",
        "On-site shoot days with our crew, or AI video when a shoot isn’t practical",
        "Captions, hashtags and alt text for each platform",
        "Posting and scheduling on the platforms you’ve chosen",
        "Replies to comments and DMs during working hours, with an agreed way to pass sales enquiries to your team",
        "Influencer and creator collaborations when a campaign needs them",
        "A monthly report and a review call",
      ],
    },
    {
      kind: "process",
      heading: "How do we take over your social media?",
      steps: [
        {
          title: "Audit and kick-off",
          description: "We look at your last 30 posts, review your competitors, talk through your goals and set up account access.",
        },
        {
          title: "Strategy and first calendar",
          description: "You get the strategy document and the first month’s calendar for approval.",
        },
        {
          title: "First shoot day",
          description: "We shoot in batches so there’s always something ready to post.",
        },
        {
          title: "Posting starts",
          description: "Your posts go live and we start replying to comments and DMs.",
        },
        {
          title: "Every month after that",
          description: "Report, review call, next calendar. If a format isn’t working, we drop it. If it works, we do more of it.",
        },
      ],
      closingCopy: "We share the plan and schedule for your brand after the first call.",
      ctaText: "Book a free 30-minute call",
      ctaHref: "/booking",
    },
    {
      kind: "story",
      id: "how-do-you-measure-if-social-media",
      heading: "How do you measure if social media is working?",
      paragraphs: [
        "We look at three things. Reach and engagement tell us if people see your content and react. Profile visits, link clicks and DMs tell us if they’re interested enough to take the next step. Enquiries and sales that start on social tell us if it’s bringing in business.",
        "Likes are easy to get and easy to fake, so we never report them on their own. Every link we post carries UTM tags, so social traffic shows up properly in GA4. When a DM turns into an enquiry, we record where it came from.",
      ],
    },
    {
      kind: "story",
      id: "what-is-the-3-3-3-rule",
      heading: "What is the 3-3-3 rule for social media?",
      headingUnderline: "3-3-3 rule",
      paragraphs: [
        "People use the “3-3-3 rule” in a few ways. The common one: a post has about 3 seconds to stop the scroll, the first 3 lines of the caption decide if people read on, and you should test about 3 versions of an idea before giving up on it. We don’t follow any rule blindly, but we do plan every reel around the first 3 seconds and test hooks before we decide what works.",
      ],
      mascot: "home/stare",
    },
    {
      kind: "case",
      id: "how-we-ran-instagram-for-the-tamil",
      heading: "How we ran Instagram for the Tamil Nadu Pickleball Association",
      paragraphs: [
        "We ran TNPA’s Instagram from April to December 2026. The account went from 3 posts a month to 210 in September, when we covered Cavin’s TNPPL Season 2 live from Express Avenue Mall in Chennai. TNPA’s own 414 posts drew 3.7 million views. [Read the TNPA case study](/case-studies/tnpa-social-media).",
      ],
      image: "/case-studies/tnpa-social-media-thumb.jpg",
      othersIntro: "Other brands:",
      others: [
        {
          title: "Her Will",
          description: "We shot 24 reels for their social media and ads, and built landing pages around the new creative.",
        },
        {
          title: "Right Hospitals, Chennai",
          description: "A doctor-led brand film and content built on patient trust.",
        },
      ],
    },
    {
      kind: "story",
      id: "who-we-work-with",
      heading: "Who we work with",
      paragraphs: [
        "Brands that want social media to bring in business, not just a full feed. We’ve worked with hospitals, D2C brands, sports leagues and B2B companies in India, the UAE and the US. The content changes for each brand. The way we run it stays the same.",
      ],
    },
    {
      kind: "cost",
      id: "what-decides-the-cost-of-social-media",
      heading: "What decides the cost of social media management?",
      paragraphs: [
        "We quote after a short call and a look at your accounts. It comes down to:",
      ],
      factors: [
        "How many platforms we manage",
        "How many posts and reels you need",
        "How many shoot days are involved",
        "Whether you need community management and influencer work",
      ],
      after: [
        "Paid boosts are separate, and you pay the platform directly.",
      ],
      cta: {
        label: "Book a free 30-minute call",
        href: "/booking",
      },
    },
    {
      kind: "founder",
      id: "a-note-from-akmal",
      heading: "A note from Akmal",
      quote: "“I spent 15 years on the client side, managing agencies in India, the US, the UK and the UAE. I kept seeing the same thing: plenty of posts, good-looking reports, no new business. So we plan content around what your sales team needs people to hear. And when we report, enquiries come first.”",
      attribution: "Akmal Rahman, EyeLevel Growth Studio",
    },
  ],
  faqHeading: "Questions people ask before hiring a social media agency",
  faqs: [
    {
      question: "What does a social media management agency do?",
      answer: "It looks after your brand’s accounts end to end: strategy, content calendars, shoots, design, captions, posting, replies and monthly reports. EyeLevel does all of it with an in-house team in Chennai, so one team owns the results instead of three freelancers.",
    },
    {
      question: "How much does a social media agency charge?",
      answer: "It depends on the number of platforms, posts and reels, shoot days, and whether community management and influencer work are included. EyeLevel quotes each brand after a free 30-minute call and a look at your accounts. Paid boosts are separate and paid directly to the platform.",
    },
    {
      question: "Is EyeLevel a social media agency or a social media company?",
      answer: "Both words mean the same thing here. EyeLevel Growth Studio is a social media marketing agency and social media management company in Chennai, with its own crew, editors and designers.",
    },
    {
      question: "How many posts a month does my brand need?",
      answer: "Three to five posts a week on your main platform works for most brands, with at least half as reels or short videos. Posting more is pointless if quality drops. EyeLevel sets the number at the strategy stage.",
    },
    {
      question: "Do you shoot the content or do we send it?",
      answer: "We shoot it. EyeLevel has its own camera crew and editors and plans shoots so one day covers a big batch of posts. If you already have photos or videos, we use those too. When a shoot isn’t practical, we make AI video.",
    },
    {
      question: "Will you reply to comments and DMs?",
      answer: "Yes, during working hours, as part of community management. We agree how to respond with you at the start. Sales enquiries and complaints go to your team with the full conversation.",
    },
    {
      question: "Can you manage LinkedIn for our founder?",
      answer: "Yes. A founder’s profile often reaches more buyers than the company page. EyeLevel sits with the founder, turns those conversations into posts that sound like them, and handles posting and replies. The founder approves every post.",
    },
    {
      question: "When does social media start bringing enquiries?",
      answer: "Organic social takes time. We get the strategy right, build a bank of content, and enquiries grow with your audience. Boosting your best posts can bring enquiries sooner. EyeLevel reviews results with you every month.",
    },
    {
      question: "Do you also run ads on our posts?",
      answer: "Yes. EyeLevel’s performance marketing team can run your best posts as Meta and LinkedIn ads, with tracking so you can see what each boost brings in. Ad spend is paid directly to the platform.",
    },
  ],
  form: {
    submitLabel: "Get a free social media audit",
    leadSource: "service-social-media-management",
    fields: [
      {
        label: "Instagram or LinkedIn handle",
        type: "text",
        placeholder: "@yourbrand",
        inShortForm: true,
      },
      {
        label: "Platforms you want managed",
        type: "multi",
        options: [
          "Instagram",
          "Facebook",
          "LinkedIn",
          "YouTube",
          "X",
        ],
      },
      {
        label: "Monthly budget",
        type: "text",
        placeholder: "A rough range is fine",
      },
    ],
  },
  finalCta: {
    heading: "Send us your handles. We’ll tell you what’s working and what isn’t.",
    description: [
      "A free 30-minute call. We look at your last 30 posts before we talk.",
    ],
  },
  mobileBar: {
    whatsappMessage: "Hi, I’d like help with our social media",
    ctaLabel: "Get a free audit",
  },
  related: [
    {
      label: "Case study",
      links: [
        {
          label: "Tamil Nadu Pickleball Association",
          href: "/case-studies/tnpa-social-media",
        },
      ],
    },
    {
      label: "Services",
      links: [
        {
          label: "AI agents and agentic AI",
          href: "/services/agentic-ai",
        },
        {
          label: "Event management",
          href: "/services/event-management",
        },
        {
          label: "AI video production",
          href: "/services/ai-video-production",
        },
        {
          label: "Performance marketing",
          href: "/services/performance-marketing",
        },
      ],
    },
    {
      label: "Free tools",
      links: [
        {
          label: "Social media calendar maker",
          href: "/tools/social-media-calendar-maker/",
        },
        {
          label: "Reel safe zone checker",
          href: "/tools/reel-safe-zone-checker/",
        },
      ],
    },
  ],
};
