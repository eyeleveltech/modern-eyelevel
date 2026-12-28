import { clientBrands } from "@/data/clientBrands";
import type { ServicePageContent } from "@/types/serviceLanding";

export const appDevelopmentContent: ServicePageContent = {
  identity: {
    slug: "app-development",
    name: "App development",
    eyebrow: "App development",
  },
  seo: {
    title: "Mobile App Development Company in Chennai | EyeLevel",
    description: "Android and iOS apps built in Flutter, React Native or native code and published on Google Play and the App Store. Chennai team. Tell us your app idea.",
    canonicalPath: "/services/app-development",
    keywords: [
      "mobile app development company in Chennai",
      "app development company in Chennai",
      "Android app development company in Chennai",
      "iOS app development company in Chennai",
      "Flutter app development company in Chennai",
      "React Native development company",
    ],
    serviceTypes: [
      "Android App Development",
      "iOS App Development",
      "Flutter App Development",
      "React Native App Development",
      "Apps for Shopify Stores",
      "App UI and UX Design",
    ],
    areaServed: [
      "Chennai",
      "India",
      "United Arab Emirates",
    ],
  },
  hero: {
    heading: "Mobile app development company in Chennai",
    headingUnderline: "in Chennai",
    line: "Android and iOS apps, designed, built and published, with install campaigns from the same team.",
    video: "app-development",
    intro: {
      text: "EyeLevel Growth Studio is a mobile app development company in Chennai. We design and build Android and iOS apps in Flutter, React Native or native Kotlin and Swift for businesses across India, and publish them on Google Play and the App Store. Getting downloads is where most apps get stuck, so the same studio that builds your app runs the install campaigns after launch. Our Meta campaigns have brought clients like Da One Sports over a thousand leads from a single campaign.",
      points: [
        "A clickable prototype on your phone before any code",
        "One codebase for Android and iOS when that’s the smart choice",
        "Install campaigns on Google and Meta from launch",
      ],
    },
    ctaLabel: "Tell us what you need",
  },
  clients: {
    heading: "Clients we’ve worked with",
    brands: [
      clientBrands.voso,
      clientBrands.vilaasa,
      clientBrands.pickabuuu,
      clientBrands.daOne,
    ],
  },
  sections: [
    {
      kind: "checklist",
      id: "what-do-you-get-with-an-eyelevel",
      heading: "What do you get with an EyeLevel app?",
      items: [
        "A clickable prototype you can try on your own phone before we write code",
        "Android and iOS apps from one Flutter or React Native codebase, or native apps if you need heavy camera, AR or sensor features",
        "Logins, Razorpay or Stripe payments, push notifications and an admin panel",
        "Apps for your Shopify store or website, with products, orders and customers in sync",
        "Play Store and App Store listings, screenshots, privacy forms and submission handled by us",
        "Firebase analytics and crash reports from the first build",
        "Monthly support for OS updates, fixes and new features",
      ],
    },
    {
      kind: "explorer",
      id: "app-development-services",
      heading: "App development services",
      items: [
        {
          title: "Android app development",
          description: "Kotlin or Flutter apps for Google Play, tested on the budget and mid-range phones most Indians use.",
          icon: "smartphone",
        },
        {
          title: "iOS app development",
          description: "Swift or Flutter apps for the App Store, built to Apple’s review rules from the start.",
          icon: "phone",
        },
        {
          title: "Flutter app development",
          description: "One Flutter codebase for Android and iOS. The usual choice for business apps that need to launch on both stores.",
          icon: "layers",
        },
        {
          title: "React Native app development",
          description: "The right pick when your website already runs on React or Next.js and you want to share code and developers.",
          icon: "code",
        },
        {
          title: "Apps for Shopify stores and websites",
          description: "An app on top of your store, with push notifications, saved carts and faster checkout.",
          icon: "cart",
        },
        {
          title: "App UI and UX design",
          description: "Wireframes, screens and a clickable prototype, designed by the same team that designed the [Pickabuuu](/case-studies/pickabuuu) brand and website UI.",
          icon: "pen",
        },
      ],
    },
    {
      kind: "table",
      id: "native-or-cross-platform-which-is-right",
      heading: "Native or cross-platform: which is right for you?",
      columns: [
        "If you need",
        "We’d usually pick",
      ],
      rows: [
        [
          "One app on Android and iOS on a sensible budget",
          "Flutter or React Native",
        ],
        [
          "Heavy camera, AR, Bluetooth or top-end graphics",
          "Native: Kotlin for Android, Swift for iOS",
        ],
        [
          "Code shared with a React or Next.js website",
          "React Native",
        ],
        [
          "Backend, logins and data",
          "Firebase, Supabase or Node.js",
        ],
      ],
      footerNote: "In India, Android ran on 94.75% of mobile devices in November 2026, against 5.2% for iOS (StatCounter). That’s why many Indian brands launch on Android first. If you sell to premium customers or overseas, plan for iOS from the start.",
    },
    {
      kind: "process",
      heading: "How does an app project run?",
      steps: [
        {
          title: "Scope",
          description: "Who will use the app, what it must do at launch and what can wait for version two.",
        },
        {
          title: "Design",
          description: "Wireframes, then a clickable prototype on your phone.",
        },
        {
          title: "Build in sprints",
          description: "At the end of every sprint you get a test build to try.",
        },
        {
          title: "Test, publish, grow",
          description: "Device testing, store submission, then install campaigns on Google and Meta.",
        },
      ],
      closingCopy: "You get the full plan and schedule after the first call.",
    },
    {
      kind: "cost",
      id: "what-affects-the-cost-of-a-mobile",
      heading: "What affects the cost of a mobile app?",
      paragraphs: [
        "Every app is scoped on its own, so we don’t publish rate cards. The quote depends on:",
      ],
      factors: [
        "The number of screens",
        "Which platforms you launch on",
        "Features such as logins, payments, maps and chat",
        "The backend and admin panel",
        "Integrations with your store, CRM or other systems",
      ],
      after: [
        "Tell us the idea and we’ll send a fixed quote and a release plan. The Google Play and Apple developer accounts are opened in your company’s name, so the listings belong to you.",
      ],
      cta: {
        label: "Tell us what you need",
        href: "#service-lead-form-final",
      },
    },
    {
      kind: "story",
      id: "why-build-your-app-with-eyelevel",
      heading: "Why build your app with EyeLevel?",
      paragraphs: [
        "Most apps don’t fail because of bad code. They fail because nobody downloads them. We run performance marketing in the same studio, so an install campaign is ready when your app goes live, and we track installs through to sign-ups and orders.",
      ],
      points: [
        {
          description: "You see a working build at the end of every sprint.",
        },
        {
          description: "The code, store accounts and user data are yours.",
        },
        {
          description: "If a mobile website would do the job for less, we’ll tell you before you spend on an app.",
        },
      ],
      quote: {
        text: "“We’d rather talk you out of an app than build one nobody opens.”",
        by: "Akmal Rahman",
      },
    },
  ],
  faqHeading: "App development FAQs",
  faqs: [
    {
      question: "Which app development company is the best in Chennai?",
      answer: "The best one is the team that has built something like your app and will still be around after launch. EyeLevel Growth Studio builds Android and iOS apps in Chennai, puts the code and store accounts in your name, and runs the install campaigns too. Ask any company for a working build of a past app before you sign.",
    },
    {
      question: "How much does it cost to develop an app in Chennai?",
      answer: "It depends on screens, platforms, features and the backend. A simple booking app and a marketplace with payments and chat are very different builds. EyeLevel sends a fixed quote and a release plan after a short scoping call.",
    },
    {
      question: "Should I build my app for Android, iOS or both?",
      answer: "Start with Android if you sell in India and can fund only one platform: it runs on about 95% of phones here (StatCounter, November 2026). Build both if your customers are premium or overseas. With Flutter or React Native, EyeLevel can ship both from one codebase.",
    },
    {
      question: "What is the difference between a native app and a cross-platform app?",
      answer: "A native app uses separate code for each platform (Kotlin for Android, Swift for iOS). A cross-platform app uses one codebase for both (Flutter or React Native). Cross-platform is quicker and cheaper for most business apps. Native suits heavy graphics, AR and deep hardware features.",
    },
    {
      question: "Is Flutter good for business apps?",
      answer: "Yes. Flutter gives you one codebase for Android and iOS with smooth, consistent screens, and it suits most business, booking and e-commerce apps. EyeLevel recommends native only when the app leans heavily on the camera, AR or special hardware.",
    },
    {
      question: "Will EyeLevel publish my app on the Play Store and App Store?",
      answer: "Yes. We prepare the listing, screenshots, privacy details and content rating, submit the build and fix anything Apple or Google flag. The developer accounts are in your company’s name.",
    },
    {
      question: "Can you turn my website or Shopify store into an app?",
      answer: "Yes. EyeLevel connects the app to your store or backend, so products, prices, orders and accounts stay in sync. Shoppers get push notifications, saved carts and faster checkout.",
    },
    {
      question: "Do you maintain the app after launch?",
      answer: "Yes. Android and iOS release new versions regularly, and store rules change with them. Monthly support covers OS updates, bug fixes, crash monitoring and small features.",
    },
    {
      question: "Who owns the app and the source code?",
      answer: "Your business owns the app, source code, design files, store accounts and user data. EyeLevel hands over the repository and all logins at launch.",
    },
  ],
  form: {
    submitLabel: "Tell us what you need",
    leadSource: "service-app-development",
    fields: [
      {
        label: "What do you need?",
        type: "select",
        options: [
          "Android app",
          "iOS app",
          "Both",
          "App for my website or Shopify store",
          "Not sure yet",
        ],
        inShortForm: true,
      },
      {
        label: "Do you have designs already?",
        type: "select",
        options: [
          "Yes",
          "No",
        ],
      },
      {
        label: "Budget range",
        type: "text",
        placeholder: "A rough range is fine",
      },
    ],
  },
  finalCta: {
    heading: "Have an app idea? Let’s scope it.",
    description: [
      "Send us the idea in a few lines. We’ll come back with a few questions and next steps.",
    ],
  },
  mobileBar: {
    whatsappMessage: "Hi, I’d like to talk about an app",
    ctaLabel: "Get a quote",
  },
  related: [
    {
      label: "Services",
      links: [
        {
          label: "Web development",
          href: "/services/web-development",
        },
        {
          label: "Custom software and CRM",
          href: "/services/custom-software-development",
        },
        {
          label: "Performance marketing",
          href: "/services/performance-marketing",
        },
        {
          label: "Game development",
          href: "/services/game-development",
        },
      ],
    },
    {
      label: "Case study",
      links: [
        {
          label: "Pickabuuu",
          href: "/case-studies/pickabuuu",
        },
      ],
    },
    {
      label: "Free tools",
      links: [
        {
          label: "Website and app cost calculator",
          href: "/tools/website-app-cost-calculator/",
        },
      ],
    },
  ],
};
