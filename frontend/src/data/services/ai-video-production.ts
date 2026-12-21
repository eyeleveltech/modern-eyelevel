import { clientBrands } from "@/data/clientBrands";
import type { ServiceLandingContent } from "@/types/serviceLanding";

export const aiVideoProductionContent: ServiceLandingContent = {
  identity: {
    slug: "ai-video-production",
    name: "AI video production",
    category: "AI and video",
    eyebrow: "AI video production · Chennai · working with brands across India and the UAE",
  },
  seo: {
    title: "AI Video Production Agency in India | EyeLevel Studio",
    description:
      "AI ad films, product videos and UGC-style ads from a Chennai studio. Scripts written by people, every shot made with AI. Tell us your brief for a quote.",
    canonicalPath: "/services/ai-video-production",
    dateModified: "2026-12-19",
  },
  schema: {
    serviceName: "AI Video Production",
    serviceDescription:
      "AI ad films, product videos and UGC-style ads from a Chennai studio. Scripts written by people, every shot made with AI. Tell us your brief for a quote.",
    serviceTypes: [
      "AI Ad Films",
      "Product Videos",
      "UGC-style Ads",
      "Explainers and Motion Graphics",
      "AI Presenter Videos",
      "Monthly Reels",
    ],
    areaServed: ["Chennai", "India", "United Arab Emirates"],
  },
  hero: {
    heading: "AI video production agency in India",
    directAnswer:
      "EyeLevel Growth Studio is a Chennai-based agency that makes AI ad films, product videos and UGC-style ads for brands in India and abroad. We write the script, create every shot with AI tools and edit it for Reels, YouTube and Meta. Before we render anything, you see the storyboard.",
    highlights: [
      "Script, AI production and editing under one roof",
      "Videos in 9:16, 1:1 and 16:9 from a single project",
      "We run ads too, so we write scripts with sales in mind",
    ],
    ctaLabel: "Get a quote for your video",
    secondaryLink: { label: "Watch our work", href: "/case-studies" },
  },
  clients: {
    heading: "Brands we've made work for",
    brands: [
      clientBrands.rightHospitals,
      clientBrands.herWill,
      clientBrands.vertx,
      clientBrands.pickabuuu,
    ],
  },
  mobileBar: {
    whatsappMessage: "Hi, I'd like a quote for an AI video",
    ctaLabel: "Get a quote",
  },
  optionalSections: [
    {
      id: "what-is-ai-video-production",
      placement: "after-hero",
      heading: "What is AI video production?",
      intro:
        "AI video production uses generative AI tools to create ads and brand films without cameras, sets or film crews. We generate the characters, locations and product shots, animate them, add voiceovers and edit everything into a finished video. AI creates the visuals. Our team makes the creative decisions. At EyeLevel, a strategist writes the script, a director plans each shot and an editor puts the film together. The finished video should sound like your brand, not like a demo of an AI tool.",
      itemsIntro: "What changes for you:",
      layout: "checklist",
      items: [
        {
          title: "No shoot days to coordinate",
          description: "No shoot days to schedule or coordinate",
        },
        {
          title: "No location fees or reshoots",
          description: "No location fees, travel or reshoots",
        },
        {
          title: "Test more hooks",
          description:
            "Test five or ten versions of a hook for much less than organising five or ten shoots",
        },
      ],
    },
    {
      id: "included-in-every-ai-video",
      placement: "after-deliverables",
      heading: "What's included in every AI video project",
      layout: "checklist",
      items: [
        {
          description:
            "A script written for the platform your video will run on",
        },
        {
          description:
            "A frame-by-frame storyboard for your approval before rendering",
        },
        {
          description:
            "Consistent characters and product look across every scene",
        },
        {
          description:
            "Music and AI or human voiceovers in English, Tamil and Hindi",
        },
        {
          description:
            "Editing, captions and sound design handled by an editor",
        },
        {
          description:
            "Final video files in 9:16, 1:1 and 16:9",
        },
        {
          description:
            "Two rounds of revisions",
        },
        {
          description:
            "Full commercial rights to the final video",
        },
      ],
    },
    {
      id: "why-choose-eyelevel-ai-video",
      placement: "after-process",
      heading: "Why brands choose EyeLevel for AI video",
      intro:
        "Our co-founder, Akmal, spent 15 years on the client side across India, the US, the UK and the UAE. He briefed agencies and saw good marketing budgets spent on videos people barely remembered. That's why he started EyeLevel.",
      layout: "checklist",
      items: [
        {
          title: "Ad-first creative",
          description:
            "We also manage Meta and Google ads for clients. We know which hooks make people stop scrolling and which ones they skip.",
        },
        {
          title: "Multiple hooks per script",
          description:
            "We write scripts with three or more hooks, so you have options to test before you scale.",
        },
        {
          title: "Produced in Chennai",
          description:
            "Scripting, production and editing happen in our Chennai studio. We don't pass your project down a chain of freelancers.",
        },
      ],
    },
  ],
  deliverables: {
    heading: "AI videos we make",
    items: [
      {
        title: "AI ad films",
        description:
          "Story-driven ads of 15 to 60 seconds for Meta, YouTube and OTT. We create realistic characters and keep their faces consistent across shots.",
        icon: "video",
      },
      {
        title: "Product videos",
        description:
          "Show your product on a kitchen counter, at the beach or inside a showroom. No studio booking required.",
        icon: "sparkles",
      },
      {
        title: "UGC-style ads",
        description:
          "Creator-style product reviews and demos, produced in batches so you can test multiple hooks at once.",
        icon: "target",
      },
      {
        title: "Explainers and motion graphics",
        description:
          "For SaaS, fintech and healthcare products that need more explaining than a single line of copy.",
        icon: "layers",
      },
      {
        title: "AI presenter videos",
        description:
          "Use the same presenter across training videos, onboarding content and different language versions.",
        icon: "zap",
      },
      {
        title: "Monthly Reels",
        description: "A set of Reels, Shorts and Stories built around your content calendar.",
        icon: "calendar",
      },
    ],
  },
  process: {
    heading: "How does an AI video project work?",
    intro: "We follow four steps. You approve each one before we move to the next.",
    steps: [
      {
        stepNumber: 1,
        title: "Discovery call",
        description:
          "We discuss your product, who buys it and where the video will run. After the call, we share a quote and a delivery plan.",
      },
      {
        stepNumber: 2,
        title: "Script and storyboard",
        description:
          "Our team writes the script and shows you every frame as a still image. We start animating only after your approval.",
      },
      {
        stepNumber: 3,
        title: "Production",
        description:
          "We create the characters and scenes, animate each shot and add voiceovers, music and captions.",
      },
      {
        stepNumber: 4,
        title: "Review and delivery",
        description:
          "You review the video, we make the revisions and share the final files in every format.",
      },
    ],
  },
  quoteFactors: {
    heading: "What shapes the cost of an AI video?",
    intro: "We quote separately for each AI video project. Your scope depends on a few things:",
    factors: [
      {
        title: "Length and scenes",
        description: "The length of the video and the number of scenes",
      },
      {
        title: "Characters",
        description:
          "The number of characters, and whether they need to look the same across a series",
      },
      {
        title: "Versions for testing",
        description: "How many versions you need to test different hooks, offers or languages",
      },
      {
        title: "Voiceovers, music and versions",
        description: "What you need for voiceovers, music and regional versions",
      },
    ],
    closingCopy:
      "Tell us about your product and where you plan to run the ad. We'll work out a quote for you.",
    ctaText: "Get a quote for your video",
  },
  faqHeading: "AI video production FAQs",
  faqs: [
    {
      question: "What does an AI video production agency do?",
      answer:
        "An AI video production agency makes ads and brand videos with generative AI tools instead of cameras and film crews. Writers, directors and editors still matter: AI creates the frames, people decide what the video says. At EyeLevel, we handle scripting, storyboarding, AI generation, voiceovers and editing in one place.",
    },
    {
      question: "How much does an AI video cost?",
      answer:
        "The cost of an AI video depends on its length, the number of characters and scenes, and how many versions you want to test. Every brief has different requirements, which is why EyeLevel quotes per project. Share your product details and tell us where you plan to run the ad. We'll work out a quote.",
    },
    {
      question: "Do I get to see the video before it's made?",
      answer:
        "Yes, you review the script and a frame-by-frame storyboard before we start animating. At EyeLevel, you approve how each scene looks before it goes into production. That way you know what to expect from the final video, and revisions stay small.",
    },
    {
      question: "Is AI video good enough for ads and TV?",
      answer:
        "AI video is good enough for most ads. Current AI tools can create realistic people, products and locations for ads on Meta, YouTube and OTT. They still struggle with a celebrity's exact likeness and long dialogue scenes, so for those briefs we recommend a traditional shoot.",
    },
    {
      question: "Do AI videos need to be labelled on YouTube and Meta?",
      answer:
        "Yes, AI videos need a label when they show realistic people, places or events that didn't happen. YouTube requires creators to disclose realistic AI-generated content (see [YouTube's policy](https://support.google.com/youtube/answer/14328491)), and Meta applies AI labels in some cases. At EyeLevel, we handle the disclosure settings when we hand over your videos or run your ads.",
    },
    {
      question: "Who owns an AI video made by EyeLevel?",
      answer:
        "You own the AI video EyeLevel creates for your brand once the project is paid for. You get full commercial rights to the finished video, along with the script and the assets we create for it. We only feature your video in our portfolio if you give us permission.",
    },
    {
      question: "Can you make AI videos in Tamil, Hindi and other languages?",
      answer:
        "Yes, EyeLevel makes AI videos with voiceovers and on-screen text in English, Tamil and Hindi. We can create regional versions from the same master film, changing the voiceover and text for each language. This is often the cheapest way to run the same ad across different states.",
    },
    {
      question: "Which AI tools do you use?",
      answer:
        "We use Google Veo, Kling, Seedance, Higgsfield, ElevenLabs and ChatGPT image generation, picking whichever suits each shot. The tools keep changing. Our process for scripting, storyboarding and editing doesn't, and that's how we keep results consistent.",
    },
  ],
  form: {
    messagePlaceholder: "Share your product details and where the ad will run...",
    submitLabel: "Get a quote for your video",
    leadSource: "service-ai-video-production",
  },
  finalCta: {
    heading: "Tell us what you're selling",
    description:
      "Share your product details and tell us where the ad will run. We'll get back to you with a creative idea and a quote. Prefer WhatsApp? Message us on [+91 97890 99499](https://wa.me/919789099499) or [book a free 30-minute call](/booking).",
  },
};
