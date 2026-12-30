import type { ServicePageContent } from "@/types/serviceLanding";

export const gameDevelopmentContent: ServicePageContent = {
  identity: {
    slug: "game-development",
    name: "Game development",
    eyebrow: "Game development",
  },
  seo: {
    title: "Game Development Company in Chennai, India | EyeLevel",
    description: "Mobile, browser and branded games built in Unity and HTML5, from concept and art to Play Store launch, by a Chennai studio. Tell us about your game.",
    canonicalPath: "/services/game-development",
    keywords: [
      "game development company in India",
      "game development company in Chennai",
      "Unity game development company in India",
      "mobile game development company",
      "HTML5 game development",
      "branded game development (advergames)",
    ],
    serviceTypes: [
      "Mobile Game Development",
      "Unity Game Development",
      "HTML5 Browser Games",
      "Branded Games",
      "Learning Games",
      "2D and 3D Game Art",
      "Game Porting",
    ],
    areaServed: [
      "Chennai",
      "India",
    ],
  },
  hero: {
    heading: "Game development company in Chennai",
    headingUnderline: "in Chennai",
    line: "Mobile, browser and branded games, from the first idea to the store launch.",
    video: "game-development",
    intro: {
      text: "EyeLevel Growth Studio is a game development company in Chennai, India. We make casual mobile games for Android and iOS, HTML5 browser games and branded games that businesses use in campaigns to collect leads. We handle the idea, art, code and store launch, and because we’re a marketing studio, our ads team can bring in the players too.",
      points: [
        "A rough playable prototype before we spend on art",
        "Unity for mobile, HTML5 for browser games and playable ads",
        "Player campaigns on Meta and Google from the same team",
      ],
    },
    ctaLabel: "Tell us about your game",
  },
  sections: [
    {
      kind: "explorer",
      id: "what-games-does-eyelevel-build",
      heading: "What games does EyeLevel build?",
      items: [
        {
          title: "Mobile game development (Android and iOS)",
          description: "Casual and hyper-casual games built in Unity, with AdMob ads or in-app purchases if you want the game to earn.",
          icon: "smartphone",
        },
        {
          title: "Unity game development",
          description: "One Unity project builds for Android and iOS, in 2D or 3D. It’s what we use for most mobile games.",
          icon: "gamepad",
        },
        {
          title: "HTML5 browser games and playable ads",
          description: "Games that load quickly in a browser and also run inside social ads as playable ads.",
          icon: "code",
        },
        {
          title: "Branded games for marketing (advergames)",
          description: "Short games for launches, festivals and contests. Players share their scores, and you collect leads.",
          icon: "target",
        },
        {
          title: "Learning games and gamified training",
          description: "For schools, edtech companies and company training teams.",
          icon: "graduation",
        },
        {
          title: "2D and 3D game art",
          description: "Characters, backgrounds, UI and a launch trailer. Our studio also makes [AI video](/services/ai-video-production), which helps for trailers and store videos.",
          icon: "image",
        },
        {
          title: "Porting and live updates",
          description: "Moving an existing game to new platforms, and adding levels and events after launch.",
          icon: "refresh",
        },
      ],
    },
    {
      kind: "table",
      id: "which-game-engine-should-you-use",
      heading: "Which game engine should you use?",
      columns: [
        "Engine",
        "Best for",
      ],
      rows: [
        [
          "Unity",
          "Mobile games, 2D and 3D, one build for Android and iOS",
        ],
        [
          "Phaser or PixiJS (HTML5)",
          "Browser games, playable ads, campaign games",
        ],
        [
          "Unreal Engine",
          "High-end 3D",
        ],
        [
          "Blender and Spine",
          "3D models and 2D animation",
        ],
      ],
      emphasis: "first",
    },
    {
      kind: "process",
      heading: "How does a game project run?",
      steps: [
        {
          title: "Concept",
          description: "The core idea, the game loop, who plays it, and how it earns or what the campaign needs.",
        },
        {
          title: "Prototype",
          description: "A rough playable build so you can feel the game before we spend on art.",
        },
        {
          title: "Production",
          description: "Art, levels, sound and features, with a playable build at the end of every sprint.",
        },
        {
          title: "Launch and updates",
          description: "Testing, store release, analytics, then new content based on how people play.",
        },
      ],
      closingCopy: "You get the full plan and schedule after the first call.",
    },
    {
      kind: "story",
      id: "who-do-we-make-games-for",
      heading: "Who do we make games for?",
      paragraphs: [
      ],
      points: [
        {
          description: "Brands running a launch, festival or contest that want people to play, share and leave their details",
        },
        {
          description: "Startups and founders with a casual game idea they want to test on the stores",
        },
        {
          description: "Schools, edtech companies and HR teams that want learning to feel like play",
        },
        {
          description: "Studios that need extra hands for art, porting or HTML5 versions",
        },
      ],
      layout: "columns",
    },
    {
      kind: "story",
      id: "why-make-your-game-with-eyelevel",
      heading: "Why make your game with EyeLevel?",
      paragraphs: [
        "A game with no players is a cost. We’re a marketing studio first, so we plan how to get players while we plan the game, not after launch. Our Meta campaigns for Da One Sports brought in 1,283 enquiries from one campaign, and the same team can run your launch.",
      ],
      points: [
        {
          description: "Branded games come with tracking for plays, shares and leads, so you see what the game did for the campaign.",
        },
        {
          description: "You play a rough prototype before we spend on art.",
        },
        {
          description: "The code, art and characters belong to you.",
        },
      ],
      mascot: "stacking-cards/gun",
    },
    {
      kind: "cost",
      id: "what-affects-the-cost-of-making-a",
      heading: "What affects the cost of making a game?",
      paragraphs: [
        "Every game is scoped on its own. Our free [cost calculator](/tools/website-app-cost-calculator/) gives you a rough range. Your exact quote depends on:",
      ],
      factors: [
        "The art style (2D or 3D)",
        "The number of levels",
        "The platforms",
        "Features such as multiplayer, leaderboards or in-app purchases",
      ],
      after: [
        "Tell us about the game and we’ll send a fixed quote and a production plan.",
      ],
      cta: {
        label: "Tell us about your game",
        href: "#service-lead-form-final",
      },
    },
  ],
  faqHeading: "Game development FAQs",
  faqs: [
    {
      question: "Which company is best for game development in India?",
      answer: "It depends on the game. Large studios suit big 3D titles. For casual mobile games, browser games and branded games for campaigns, a smaller studio that also handles marketing can be a better fit. EyeLevel Growth Studio in Chennai builds these and brings in players. Always play a studio’s past games before you hire.",
    },
    {
      question: "How much does it cost to make a game?",
      answer: "It depends on art style, level count, platforms and features. A branded browser game for a contest and a 3D mobile game with multiplayer are very different projects. EyeLevel sends a fixed quote and a production plan after a scoping call.",
    },
    {
      question: "Which game engine does EyeLevel use?",
      answer: "Unity for most mobile games, because one project builds for Android and iOS. HTML5 frameworks like Phaser for browser games and playable ads. We pick the engine on the first call.",
    },
    {
      question: "What is a branded game, and does it work for marketing?",
      answer: "A branded game, or advergame, is a short game built around a brand and used in a campaign. People play, share their score and often leave their details to enter a contest. It works best with a prize and a paid push behind it, which EyeLevel can run.",
    },
    {
      question: "Can you publish my game on the Play Store and App Store?",
      answer: "Yes. EyeLevel prepares the builds, listings, age-rating forms and screenshots, submits the game and handles review feedback. The developer accounts stay in your name.",
    },
    {
      question: "Can you add ads and in-app purchases to my game?",
      answer: "Yes. We set up ad networks such as Google AdMob and in-app purchases on both stores, balance how often ads appear so players don’t quit, and add analytics to show which levels and offers earn.",
    },
    {
      question: "Who owns the game after it’s built?",
      answer: "Your business owns the code, art, characters, music and game name. EyeLevel hands over the full project files at the end.",
    },
  ],
  form: {
    submitLabel: "Tell us about your game",
    leadSource: "service-game-development",
    fields: [
      {
        label: "What do you need?",
        type: "select",
        options: [
          "Mobile game",
          "Browser (HTML5) game",
          "Branded game for a campaign",
          "Game art or porting",
          "Not sure yet",
        ],
        inShortForm: true,
      },
      {
        label: "Platforms",
        type: "text",
      },
      {
        label: "Budget range",
        type: "text",
        placeholder: "A rough range is fine",
      },
    ],
  },
  finalCta: {
    heading: "Got a game idea? Let’s make it playable.",
    description: [
      "Tell us about the game and who it’s for. We’ll come back with a few questions and next steps.",
    ],
  },
  mobileBar: {
    whatsappMessage: "Hi, I’d like to talk about a game",
    ctaLabel: "Get a quote",
  },
  related: [
    {
      label: "Services",
      links: [
        {
          label: "App development",
          href: "/services/app-development",
        },
        {
          label: "AI video production",
          href: "/services/ai-video-production",
        },
        {
          label: "Performance marketing",
          href: "/services/performance-marketing",
        },
        {
          label: "Web development",
          href: "/services/web-development",
        },
      ],
    },
  ],
};
