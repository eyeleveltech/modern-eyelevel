import type { ServiceLandingContent } from "@/types/serviceLanding";

export const gameDevelopmentContent: ServiceLandingContent = {
  identity: {
    slug: "game-development",
    name: "Game development",
    category: "Technology",
    eyebrow: "Game development",
  },
  seo: {
    title: "Game Development Company in India | EyeLevel",
    description:
      "Mobile, browser and branded games built in Unity and HTML5, from concept and art to Play Store launch. Chennai studio. Tell us about your game.",
    canonicalPath: "/services/game-development",
    dateModified: "2026-12-19",
  },
  schema: {
    serviceName: "Game Development",
    serviceDescription:
      "Mobile, browser and branded games built in Unity and HTML5, from concept and art to Play Store launch. Chennai studio. Tell us about your game.",
    serviceTypes: [
      "Mobile Game Development",
      "HTML5 Browser Games",
      "Branded Games",
      "Learning Games",
      "2D and 3D Game Art",
      "Game Porting",
    ],
    areaServed: ["Chennai", "India"],
  },
  hero: {
    heading: "Game development company in India",
    directAnswer:
      "EyeLevel Growth Studio is a game development company in Chennai, India. We make mobile games for Android and iOS, HTML5 browser games, and branded games that businesses use in campaigns to collect leads. We handle the idea, art, code and store launch. Our ads team can bring in the players too.",
    ctaLabel: "Tell us what you need",
  },
  deliverables: {
    heading: "What games does EyeLevel build?",
    items: [
      {
        title: "Casual mobile games",
        description:
          "Casual mobile games for Android and iOS, built in Unity, with AdMob ads or in-app purchases if you want the game to earn.",
        icon: "gamepad",
      },
      {
        title: "HTML5 browser games",
        description:
          "HTML5 browser games that load quickly and also run inside social ads as playable ads.",
        icon: "zap",
      },
      {
        title: "Branded games",
        description:
          "Branded games for launches, festivals and contests. Players share their scores. You collect leads.",
        icon: "target",
      },
      {
        title: "Learning games",
        description:
          "Learning games and gamified training for schools, edtech and company teams.",
        icon: "sparkles",
      },
      {
        title: "2D and 3D game art",
        description:
          "2D and 3D game art: characters, backgrounds, UI and a launch trailer.",
        icon: "layers",
      },
      {
        title: "Porting and live updates",
        description:
          "Porting an existing game to new platforms, and adding levels and events after launch.",
        icon: "code",
      },
    ],
  },
  process: {
    heading: "How does a game project run?",
    intro: "You get the full plan and schedule after the first call.",
    steps: [
      {
        stepNumber: 1,
        title: "Concept",
        description:
          "We work out the core idea, the game loop, who plays it, and how it earns or what the campaign needs.",
      },
      {
        stepNumber: 2,
        title: "Prototype",
        description:
          "A rough playable build so you can feel the game before we spend on art.",
      },
      {
        stepNumber: 3,
        title: "Production",
        description:
          "Art, levels, sound and features, with a playable build at the end of every sprint.",
      },
      {
        stepNumber: 4,
        title: "Launch and updates",
        description:
          "Testing, store release, analytics, then new content based on how people play.",
      },
    ],
  },
  optionalSections: [
    {
      id: "why-make-game-with-eyelevel",
      placement: "after-quote-factors",
      heading: "Why make your game with EyeLevel?",
      layout: "checklist",
      items: [
        {
          title: "Player acquisition planned upfront",
          description:
            "A game with no players is a cost. We're a marketing studio first, so we plan how to get players while we plan the game, not after launch.",
        },
        {
          title: "Tracking, prototype and ownership",
          description:
            "Branded games come with tracking for plays, shares and leads, so you can see what the game did for the campaign. You'll play a rough prototype before we spend on art. The code, art and characters belong to you.",
        },
      ],
    },
  ],
  quoteFactors: {
    heading: "What shapes your quote?",
    intro:
      "Every game is scoped on its own, so we don't publish rate cards. The quote comes down to the art style (2D or 3D), the number of levels, the platforms and features like multiplayer or in-app purchases.",
    factorsInIntro: true,
    factors: [
      {
        title: "Art style",
        description: "The art style (2D or 3D).",
      },
      {
        title: "Number of levels",
        description: "The number of levels.",
      },
      {
        title: "Platforms and features",
        description: "The platforms and features like multiplayer or in-app purchases.",
      },
    ],
    closingCopy:
      "Tell us about the game and we'll send a fixed quote and a production plan.",
    ctaText: "Tell us what you need",
  },
  faqHeading: "Game development FAQs",
  faqs: [
    {
      question: "How much does it cost to make a game with EyeLevel?",
      answer:
        "EyeLevel gives you a fixed game quote after a scoping call, because a branded browser game for a contest and a 3D mobile game with multiplayer are very different projects. The price depends on art style, level count, platforms and features. You get a fixed quote and a production plan together.",
    },
    {
      question: "Which game engine does EyeLevel use?",
      answer:
        "EyeLevel uses Unity for most mobile games because one project builds for both Android and iOS. For browser games and playable ads we use HTML5 frameworks like Phaser. We pick the engine on the first call based on platform, budget and the look you want.",
    },
    {
      question: "What is a branded game, and does it work for marketing?",
      answer:
        "A branded game, or advergame, is a short game built around a brand or product and used in a campaign. People play, share their score and often leave their details to enter a contest. It works best with a prize and a paid push behind it, which EyeLevel can run.",
    },
    {
      question: "Can you publish my game on the Play Store and App Store?",
      answer:
        "Yes, we publish games on both stores. EyeLevel prepares the builds, store listings, age-rating forms and screenshots, submits the game, and handles any review feedback from Google or Apple. The developer accounts stay in your name.",
    },
    {
      question: "Can you add ads and in-app purchases to my game?",
      answer:
        "Yes, we can add both. We set up ad networks such as Google AdMob and in-app purchases on both stores, then balance how often ads appear so players don't quit. EyeLevel also adds analytics so you can see which levels and offers earn.",
    },
    {
      question: "Who owns the game after it's built?",
      answer:
        "Your business owns the game: the code, art, characters, music and game name, and EyeLevel hands over the full project files at the end.",
    },
  ],
  form: {
    messagePlaceholder: "Tell us about the game and who it's for...",
    submitLabel: "Tell us what you need",
    leadSource: "service-game-development",
    needQuestion: {
      label: "What do you need?",
      options: [
        "Mobile game",
        "Browser (HTML5) game",
        "Branded game for a campaign",
        "Game art or porting",
        "Not sure yet",
      ],
    },
  },
  finalCta: {
    heading: "Got a game idea? Let's make it playable.",
    description:
      "Tell us about the game and who it's for. We'll get back to you with a few questions and next steps.",
  },
};
