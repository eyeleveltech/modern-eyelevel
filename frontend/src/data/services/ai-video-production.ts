import { clientBrands } from "@/data/clientBrands";
import type { ServicePageContent } from "@/types/serviceLanding";

export const aiVideoProductionContent: ServicePageContent = {
  identity: {
    slug: "ai-video-production",
    name: "AI video production",
    eyebrow: "AI video production",
  },
  seo: {
    title: "AI Video Production Company in Chennai | EyeLevel",
    description: "AI ad films, product videos and UGC-style ads made in Chennai for brands across India. We made Dinamalar’s 23-minute AI film. Share your brief.",
    canonicalPath: "/services/ai-video-production",
    keywords: [
      "AI video production company in Chennai",
      "AI video production company in India",
      "AI video agency in Chennai",
      "AI ad film makers in Chennai",
      "AI video ads agency",
      "AI video creation agency",
      "AI commercial video production",
      "AI marketing video agency",
    ],
    serviceTypes: [
      "AI Ad Films",
      "AI Documentaries and Brand Films",
      "AI Product Videos",
      "UGC-style AI Ads",
      "Explainer and Motion Graphics Videos",
      "Monthly Reels and Shorts",
    ],
    areaServed: [
      "Chennai",
      "India",
      "United Arab Emirates",
    ],
  },
  hero: {
    heading: "AI video production company in Chennai",
    headingUnderline: "in Chennai",
    line: "AI ad films, product videos and UGC-style ads, scripted, made and edited in one Chennai studio.",
    intro: {
      text: "EyeLevel Growth Studio is an AI video production company in Chennai, making AI ad films, product videos and UGC-style ads for brands across India. For Dinamalar’s 75th anniversary, we made a 23-minute AI film on the paper’s founder from a single stamp painting. We write the script, create every shot with AI and edit it for Reels, YouTube and Meta. You see the storyboard before we render anything.",
      points: [
        "Script, AI production and editing in one Chennai studio",
        "One project gives you 9:16, 1:1 and 16:9 versions",
        "We run ads too, so every script is written to sell",
      ],
    },
    ctaLabel: "Get a quote for your video",
  },
  clients: {
    heading: "Brands we’ve made work for",
    brands: [
      clientBrands.dinamalar,
      clientBrands.herWill,
      clientBrands.voso,
      clientBrands.rightHospitals,
      clientBrands.vertx,
      clientBrands.pickabuuu,
    ],
  },
  sections: [
    {
      kind: "story",
      id: "what-is-ai-video-production",
      heading: "What is AI video production?",
      pointsIntro: "What changes for you:",
      paragraphs: [
        "AI video production means making ads and brand films with generative AI tools instead of cameras, sets and film crews. We generate the characters, locations and product shots, animate them, add voiceovers and music, and edit everything into a finished video.",
        "AI makes the frames. People make the decisions. At EyeLevel, a strategist writes the script, a director plans every shot and an editor cuts the film. The finished video should sound like your brand, not like a demo of an AI tool.",
      ],
      points: [
        {
          description: "No shoot days to plan around",
        },
        {
          description: "No location fees, travel or reshoots",
        },
        {
          description: "You can test five or ten versions of a hook for much less than five or ten shoots",
        },
      ],
      mascot: "photo click",
    },
    {
      kind: "explorer",
      id: "which-ai-videos-can-eyelevel-make-for",
      heading: "Which AI videos can EyeLevel make for you?",
      items: [
        {
          title: "AI ad films",
          description: "Story-driven ads of 15 to 60 seconds for Meta, YouTube and OTT. We build realistic characters and keep their faces the same from the first shot to the last.",
          icon: "sparkles",
        },
        {
          title: "AI documentaries and brand films",
          description: "Longer films about a founder, an anniversary or a brand story. This is what we made for Dinamalar: 23 minutes, built from one painted portrait.",
          icon: "video",
        },
        {
          title: "AI product videos and product photography",
          description: "Your product on a kitchen counter, on a beach or inside a showroom, without booking a studio. For VOSO Sports we shot the real garments and used AI to create on-model images for 16 products in 150 colours.",
          icon: "cart",
        },
        {
          title: "UGC-style AI ads",
          description: "Creator-style reviews and demos, made in batches so you can test several hooks at once.",
          icon: "users",
        },
        {
          title: "Explainer and motion graphics videos",
          description: "For SaaS, fintech and healthcare products that need more explaining than one line of copy.",
          icon: "layers",
        },
        {
          title: "AI presenter and training videos",
          description: "The same presenter across training videos, onboarding content and language versions.",
          icon: "graduation",
        },
        {
          title: "Monthly Reels and Shorts",
          description: "A set of Reels, Shorts and Stories every month, built around your content calendar.",
          icon: "calendar",
        },
      ],
    },
    {
      kind: "checklist",
      id: "what-do-you-get-in-every-ai",
      heading: "What do you get in every AI video project?",
      items: [
        "A script written for the platform the video will run on",
        "A frame-by-frame storyboard for your approval before rendering",
        "The same characters and product look in every scene",
        "Music, plus AI or human voiceovers in English, Tamil and Hindi",
        "Editing, captions and sound design by a human editor",
        "Final files in 9:16, 1:1 and 16:9",
        "Two rounds of revisions",
        "Full commercial rights to the final video",
      ],
    },
    {
      kind: "story",
      id: "who-hires-an-ai-video-production-company",
      heading: "Who hires an AI video production company?",
      paragraphs: [
      ],
      points: [
        {
          description: "D2C and e-commerce brands that need fresh ad creative every month and can’t shoot that often.",
        },
        {
          description: "Media houses and legacy brands marking an anniversary or telling a founder’s story when there’s little old footage to work with.",
        },
        {
          description: "Startups and SaaS companies that need an explainer or launch film fast.",
        },
        {
          description: "Agencies and in-house teams that have the strategy but need production help.",
        },
        {
          description: "Brands advertising across states that want one film in several languages.",
        },
      ],
      layout: "columns",
    },
    {
      kind: "process",
      heading: "How does an AI video project work?",
      intro: "Four steps. You approve each one before we start the next.",
      steps: [
        {
          title: "Discovery call",
          description: "We talk about your product, who buys it and where the video will run. After the call, we share a quote and a delivery plan.",
        },
        {
          title: "Script and storyboard",
          description: "We write the script and show you every frame as a still. We animate only after you approve.",
        },
        {
          title: "Production",
          description: "We build the characters and scenes, animate each shot and add voiceover, music and captions.",
        },
        {
          title: "Review and delivery",
          description: "You review the cut, we make the changes and send the final files in every format.",
        },
      ],
    },
    {
      kind: "table",
      id: "ai-video-or-a-traditional-shoot-which",
      heading: "AI video or a traditional shoot: which one do you need?",
      intro: "AI video wins on speed, cost and the number of versions you can test. A traditional shoot is still better when you need a real doctor, founder or celebrity on camera.",
      columns: [
        "",
        "AI video",
        "Traditional shoot",
      ],
      rows: [
        [
          "Locations",
          "Any, generated",
          "Booked, paid, permits",
        ],
        [
          "Versions for A/B tests",
          "Cheap to add",
          "Each one costs extra",
        ],
        [
          "People on screen",
          "Generated characters",
          "Real actors or your team",
        ],
        [
          "Reshoots",
          "Re-generate the shot",
          "Book the crew again",
        ],
        [
          "Best for",
          "Performance ads, product films, brand stories with no footage",
          "Testimonials, doctors and founders, live events",
        ],
      ],
      footerNote: "We do both. Our crew shot Brigade’s Nebula and Stellaris homes on camera. If your brief needs a camera, we’ll tell you on the call.",
      startWith: 1,
    },
    {
      kind: "work",
      id: "our-work",
      heading: "AI videos we’ve made",
      items: [
        {
          title: "Dinamalar at 75: a 23-minute AI film on the founder",
          description: "Dinamalar wanted a film on its founder, T.V. Ramasubbaiyer, for its 75th anniversary. There were no usable photographs of him, only the painting on his India Post stamp. From that one face we built a character, aged him across 35 years and recreated every decade of his life. The film was screened at the anniversary celebration in Chennai. [Read the Dinamalar case study](/case-studies/dinamalar-ai-film).",
          image: "/case-studies/dinamalar-ai-film-thumb.jpg",
          href: "/case-studies/dinamalar-ai-film",
        },
        {
          title: "VOSO Sports: AI product images for a Shopify store",
          description: "VOSO Sports makes performance activewear in Tirupur. We photographed the real garments, then used AI to create on-model images for every colour, 16 products in 150 colours, and built the Shopify store around them. [Read the VOSO Sports case study](/case-studies/voso-sports).",
          image: "/case-studies/voso-sports-thumb.jpg",
          href: "/case-studies/voso-sports",
        },
        {
          title: "Her Will: an AI comparison ad for Instagram",
          description: "Her Will needed a comparison ad for SLIM 90 that would stop people scrolling. We made a short vertical film entirely with AI: characters, every frame, animation, voiceover and the edit for Meta ads.",
        },
      ],
    },
    {
      kind: "story",
      id: "why-do-brands-choose-eyelevel-for-ai",
      heading: "Why do brands choose EyeLevel for AI video?",
      paragraphs: [
        "Our co-founder, Akmal Rahman, spent 15 years on the client side across India, the US, the UK and the UAE. He briefed agencies and watched good budgets go into videos nobody remembered. That’s why he started EyeLevel.",
      ],
      points: [
        {
          description: "We run Meta and Google ads for clients, so we know which hooks stop the scroll and which get skipped.",
        },
        {
          description: "Every script comes with three or more hooks to test before you scale.",
        },
        {
          description: "Scripting, production and editing happen in our Chennai studio. Your project doesn’t go down a chain of freelancers.",
        },
        {
          description: "We have made a 23-minute AI film, not just 15-second clips. Long-form work is where character consistency gets hard, and we’ve done it.",
        },
      ],
      layout: "columns",
    },
    {
      kind: "cost",
      id: "what-decides-the-cost-of-an-ai",
      heading: "What decides the cost of an AI video?",
      paragraphs: [
        "We quote each AI video project on its own. The things that change the scope:",
      ],
      factors: [
        "The length of the video and the number of scenes",
        "The number of characters, and whether they must look the same across a series",
        "How many versions you need for different hooks, offers or languages",
        "Voiceover, music and regional versions",
      ],
      after: [
        "Tell us about your product and where the ad will run. We’ll work out a quote.",
      ],
      cta: {
        label: "Get a quote for your video",
        href: "#service-lead-form-final",
      },
    },
  ],
  faqHeading: "AI video production FAQs",
  faqs: [
    {
      question: "Who are some AI video makers in Chennai?",
      answer: "EyeLevel Growth Studio is an AI video production company in Chennai. We made Dinamalar’s 23-minute AI film on its founder, AI product images for VOSO Sports and AI ads for D2C brands. Script, AI production and editing happen in one studio, and we work with brands across India and the UAE.",
    },
    {
      question: "What does an AI video production company do?",
      answer: "An AI video production company makes ads and brand films with generative AI tools instead of cameras and crews. Writers, directors and editors still matter: AI makes the frames, people decide what the video says. At EyeLevel we handle the script, storyboard, AI generation, voiceover and edit in one place.",
    },
    {
      question: "How much does an AI video cost?",
      answer: "It depends on the length, the number of characters and scenes, and how many versions you want to test. Every brief is different, so EyeLevel quotes per project. Share your product and where the ad will run, and we’ll send a quote.",
    },
    {
      question: "Can AI create video ads?",
      answer: "Yes. Current AI tools can create realistic people, products and places for ads on Meta, YouTube and OTT. They still struggle with a celebrity’s exact likeness and long dialogue scenes, so for those we recommend a shoot. EyeLevel writes the script and edits every AI ad, so it reads like an ad and not like a tech demo.",
    },
    {
      question: "Do I get to see the video before it’s made?",
      answer: "Yes. You review the script and a frame-by-frame storyboard before we animate anything. You approve how each scene looks first, so you know what the final video will be and revisions stay small.",
    },
    {
      question: "Do AI videos need to be labelled on YouTube and Meta?",
      answer: "Yes, when they show realistic people, places or events that didn’t happen. YouTube asks creators to disclose realistic AI content, and Meta applies AI labels in some cases. EyeLevel sets the disclosure options when we hand over your videos or run your ads.",
    },
    {
      question: "Who owns an AI video made by EyeLevel?",
      answer: "You do, once the project is paid for. You get full commercial rights to the finished video, the script and the assets we made for it. We show your video in our portfolio only with your permission.",
    },
    {
      question: "Can you make AI videos in Tamil, Hindi and other languages?",
      answer: "Yes. EyeLevel makes AI videos with voiceover and on-screen text in English, Tamil and Hindi. We make regional versions from one master film by changing the voice and text, which is often the cheapest way to run one ad across several states.",
    },
    {
      question: "Which AI tools do you use?",
      answer: "Google Veo, Kling, Seedance, Higgsfield, ElevenLabs and ChatGPT image generation, picked shot by shot. The tools keep changing. Our process for scripting, storyboarding and editing doesn’t, and that keeps results consistent.",
    },
  ],
  form: {
    submitLabel: "Get a quote for your video",
    leadSource: "service-ai-video-production",
    fields: [
      {
        label: "What do you need?",
        type: "select",
        options: [
          "AI ad film",
          "Product video or images",
          "UGC-style ads",
          "Brand film or documentary",
          "Not sure yet",
        ],
        inShortForm: true,
      },
      {
        label: "Monthly ad budget",
        type: "text",
        placeholder: "A rough range is fine",
      },
    ],
    messagePlaceholder: "What are you selling, and where will the video run?",
  },
  finalCta: {
    heading: "Tell us what you’re selling",
    description: [
      "Share your product and where the ad will run. We’ll come back with a creative idea and a quote.",
      "Prefer WhatsApp? Message us on [+91 97890 99499](https://wa.me/919789099499) or [book a free 30-minute call](/booking).",
    ],
  },
  mobileBar: {
    whatsappMessage: "Hi, I’d like a quote for an AI video",
    ctaLabel: "Get a quote",
  },
  related: [
    {
      label: "Case studies",
      links: [
        {
          label: "Dinamalar AI film",
          href: "/case-studies/dinamalar-ai-film",
        },
        {
          label: "VOSO Sports",
          href: "/case-studies/voso-sports",
        },
      ],
    },
    {
      label: "Services",
      links: [
        {
          label: "Performance marketing",
          href: "/services/performance-marketing",
        },
        {
          label: "Social media management",
          href: "/services/social-media-management",
        },
      ],
    },
    {
      label: "Free tools",
      links: [
        {
          label: "Video brief maker",
          href: "/tools/video-brief-maker/",
        },
        {
          label: "Teleprompter",
          href: "/tools/teleprompter/",
        },
      ],
    },
  ],
};
