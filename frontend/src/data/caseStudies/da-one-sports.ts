import type { CaseStudy } from "@/types/caseStudy";

export const daOneSports: CaseStudy = {
  slug: "da-one-sports",
  name: "Da One Sports, Gwalior",
  cardText:
    "Meta lead ads for the launch of Shikhar Dhawan’s first High Performance Centre.",
  tags: ["Performance marketing"],
  seo: {
    title: "Da One Sports: 57% lower cost per local enquiry",
    description:
      "See how EyeLevel rebuilt Meta lead ads for Shikhar Dhawan’s cricket centre in Gwalior and cut the cost per confirmed local enquiry by 57%.",
  },
  updated: "2026-12-30",
  breadcrumb: "Da One Sports",
  heading: "How Da One Sports cut the true cost of a local enquiry by 57%",
  summary:
    "The trial campaign for Shikhar Dhawan’s first High Performance Centre looked healthy on the dashboard, until we counted only the families based in Gwalior. A third of the leads fell away. EyeLevel Growth Studio rebuilt the targeting and creative around local families, and the next campaign cut the cost per confirmed local enquiry by 57%.",
  // No video until the new film is ready: the old one shows different figures.
  shareImage: "/case-studies/da-one-sports-thumb.jpg",
  faqs: [
    {
      question: "How do you calculate the cost per local lead on Meta ads?",
      answer:
        "Divide the campaign spend by the number of leads who confirm they are in your service area. Meta reports cost per lead across everyone who submits the form, so you need a location question and a clean lead sheet. For Da One Sports, that calculation showed that a third of the trial leads were outside the market.",
    },
    {
      question: "Why do Meta ads bring leads from outside the target city?",
      answer:
        "It usually comes down to three things: location settings that include people interested in a place, a radius wider than customers will travel, and an offer that appeals to people anywhere. The first two can be corrected in the ad set. The third needs a new creative.",
    },
  ],
  servicesUsed: [
    {
      label: "Performance marketing for lead generation",
      href: "/services/performance-marketing",
    },
    {
      label: "How we ran Instagram for TNPA",
      href: "/case-studies/tnpa-social-media",
    },
  ],
  cta: {
    heading: "How many of your leads could actually visit you?",
    line: "If your centre, school or clinic depends on people who can travel to it, the lead count on your dashboard is only half the answer. Bring us one campaign, and we will look at its targeting, form and creative with you and show you where the gap is likely to be.",
    button: "Book a lead quality review",
    source: "case-study-da-one-sports",
  },
};
