import { clientBrands } from "@/data/clientBrands";
import type { ServiceLandingContent } from "@/types/serviceLanding";

export const appDevelopmentContent: ServiceLandingContent = {
  identity: {
    slug: "app-development",
    name: "App development",
    category: "Technology",
    eyebrow: "App development",
  },
  seo: {
    title: "Mobile App Development Company in Chennai | EyeLevel",
    description:
      "Android and iOS apps built in Flutter, React Native or native code, published on Google Play and the App Store. Chennai team. Tell us your idea today.",
    canonicalPath: "/services/app-development",
    dateModified: "2026-12-19",
  },
  schema: {
    serviceName: "Mobile App Development",
    serviceDescription:
      "Android and iOS apps built in Flutter, React Native or native code, published on Google Play and the App Store. Chennai team. Tell us your idea today.",
    serviceTypes: [
      "Android App Development",
      "iOS App Development",
      "Flutter Development",
      "React Native Development",
      "Shopify Store Mobile Apps",
    ],
    areaServed: ["Chennai", "India", "United Arab Emirates"],
  },
  hero: {
    heading: "Mobile app development company in Chennai",
    directAnswer:
      "EyeLevel Growth Studio builds Android and iOS apps from our Chennai studio. We design your app, build it in Flutter, React Native or native Kotlin and Swift, and publish it on Google Play and the App Store. Getting downloads is where most apps get stuck, so our ads team runs install campaigns after launch.",
    ctaLabel: "Tell us what you need",
  },
  clients: {
    heading: "Clients we've worked with",
    brands: [
      clientBrands.rightHospitals,
      clientBrands.herWill,
      clientBrands.vertx,
      clientBrands.vilaasa,
      clientBrands.tnpa,
      clientBrands.daOne,
    ],
  },
  deliverables: {
    heading: "What do you get with an EyeLevel app?",
    items: [
      {
        title: "Clickable prototype",
        description:
          "A clickable prototype you can try on your own phone before we write any code.",
        icon: "layers",
      },
      {
        title: "Cross-platform or native build",
        description:
          "Android and iOS apps from one Flutter or React Native codebase, or native apps if you need heavy camera, AR or sensor features.",
        icon: "smartphone",
      },
      {
        title: "Logins, payments & admin",
        description:
          "Logins, Razorpay or Stripe payments, push notifications and an admin panel.",
        icon: "shield",
      },
      {
        title: "Website & Shopify sync",
        description:
          "Apps for your Shopify store or website, with products, orders and customers kept in sync.",
        icon: "code",
      },
      {
        title: "Store submission",
        description:
          "We handle Play Store and App Store listings, screenshots, privacy forms and submission.",
        icon: "check",
      },
      {
        title: "Analytics and crash reports",
        description: "Firebase analytics and crash reports from the first build.",
        icon: "bar-chart",
      },
      {
        title: "Monthly support",
        description: "Monthly support for OS updates, fixes and new features.",
        icon: "zap",
      },
    ],
  },
  process: {
    heading: "How does an app project run?",
    intro: "You get the full plan and schedule after the first call.",
    steps: [
      {
        stepNumber: 1,
        title: "Scope",
        description:
          "We work out who will use the app, what it must do at launch, and what can wait for version two.",
      },
      {
        stepNumber: 2,
        title: "Design",
        description: "Wireframes, then a clickable prototype on your phone.",
      },
      {
        stepNumber: 3,
        title: "Build in sprints",
        description:
          "At the end of every sprint you get a test build to try and give feedback on.",
      },
      {
        stepNumber: 4,
        title: "Test, publish, grow",
        description:
          "Device testing, store submission, then install campaigns on Google and Meta.",
      },
    ],
  },
  optionalSections: [
    {
      id: "why-build-app-with-eyelevel",
      placement: "after-quote-factors",
      heading: "Why build your app with EyeLevel?",
      layout: "checklist",
      items: [
        {
          title: "Install campaigns ready at launch",
          description:
            "Most apps don't fail because of bad code. They fail because nobody downloads them. We run performance marketing in the same studio, so an install campaign is ready the day your app goes live.",
        },
        {
          title: "Sprint builds and honest advice",
          description:
            "You'll see a working build at the end of every sprint. And if a mobile website would do the job for less, we'll tell you before you spend on an app.",
        },
      ],
    },
  ],
  quoteFactors: {
    heading: "What shapes your quote?",
    intro:
      "Every app is scoped on its own, so we don't publish rate cards. The quote comes down to the number of screens, which platforms you launch on, the features (logins, payments, maps, chat) and the backend.",
    factorsInIntro: true,
    factors: [
      {
        title: "Number of screens",
        description: "The number of screens.",
      },
      {
        title: "Platforms",
        description: "Which platforms you launch on.",
      },
      {
        title: "Features and backend",
        description: "The features (logins, payments, maps, chat) and the backend.",
      },
    ],
    closingCopy:
      "Tell us the idea and we'll send a fixed quote and a release plan. The Google Play and Apple developer accounts are opened in your company's name, so the listings belong to you.",
    ctaText: "Tell us what you need",
  },
  faqHeading: "App development FAQs",
  faqs: [
    {
      question: "How much does app development cost with EyeLevel?",
      answer:
        "EyeLevel gives you a fixed app quote after a short scoping call, because a simple booking app and a marketplace with payments and live chat are very different builds. The price depends on screens, platforms, features and the backend. You get a fixed quote and a release plan together.",
    },
    {
      question: "Should I build my app for Android, iOS or both?",
      answer:
        "Start with Android if you're selling in India and can fund only one platform: it runs on about 95% of phones here (StatCounter, November 2026). Build both if your customers are premium or overseas. With Flutter or React Native, EyeLevel can ship both from one codebase for a small extra cost.",
    },
    {
      question: "What is the difference between a native app and a cross-platform app?",
      answer:
        "A native app uses separate code for each platform, while a cross-platform app uses one codebase for both. Native means Kotlin for Android and Swift for iOS; cross-platform means Flutter or React Native. Cross-platform is quicker to build and cheaper for most business apps. Native suits heavy graphics, AR and deep hardware features.",
    },
    {
      question: "Will EyeLevel publish my app on the Play Store and App Store?",
      answer:
        "Yes, we publish your app on both stores. We prepare the listing, screenshots, privacy details and content rating, submit the build, and fix anything Apple or Google flag in review. The developer accounts are opened in your company's name so the apps stay yours.",
    },
    {
      question: "Can you turn my website or Shopify store into an app?",
      answer:
        "Yes, we can build an app on top of your existing website or Shopify store. EyeLevel connects the app to your store or backend, so products, prices, orders and customer accounts stay in sync. Shoppers get push notifications, saved carts and faster checkout, and you manage everything from the dashboard you already use.",
    },
    {
      question: "Do you maintain the app after launch?",
      answer:
        "Yes, we offer monthly app support after launch. Android and iOS release new versions regularly, and store rules change with them. EyeLevel's monthly support covers OS updates, bug fixes, crash monitoring and small features, so the app keeps working and stays listed.",
    },
    {
      question: "Who owns the app and the source code?",
      answer:
        "Your business owns the app and its source code, along with the design files, store accounts and user data. EyeLevel hands over the code repository and all logins at launch.",
    },
  ],
  form: {
    messagePlaceholder: "Send us the idea in a few lines...",
    submitLabel: "Tell us what you need",
    leadSource: "service-app-development",
    needQuestion: {
      label: "What do you need?",
      options: [
        "Android app",
        "iOS app",
        "Both",
        "App for my website or Shopify store",
        "Not sure yet",
      ],
    },
  },
  finalCta: {
    heading: "Have an app idea? Let's scope it.",
    description:
      "Send us the idea in a few lines. We'll get back to you with a few questions and next steps.",
    founderLine: "We'd rather talk you out of an app than build one nobody opens.",
  },
};
