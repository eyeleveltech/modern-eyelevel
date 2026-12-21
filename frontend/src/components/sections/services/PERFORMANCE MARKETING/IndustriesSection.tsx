"use client";

import { motion } from "framer-motion";
import WavyUnderline from "@/components/shared/WavyUnderline";
import { CardsParallax } from "@/components/shared/CardsParallax";

import googleAdsImg from "@/assets/pages/services/performance-marketing-1.webp";
import metaAdsImg from "@/assets/pages/services/performance-marketing-2.webp";
import linkedinAdsImg from "@/assets/pages/services/linkedinb2b_3.webp";

interface iCardItem {
  title: string;
  subtitle?: string;
  description: string;
  tag: string;
  src: string;
  link: string;
  color: string;
  textColor: string;
}

const parallaxItems: iCardItem[] = [
  {
    title: "Google Ads",
    description: "Google Ads reaches people who are already searching. When someone types “knee replacement hospital in Chennai” or “buy linen kurta online”, your ad can show up at that moment. We run Search, Performance Max, Shopping, YouTube and Demand Gen campaigns. Works best for: high-intent leads, ecommerce sales, local walk-ins and calls.",
    tag: "Google Ads",
    src: googleAdsImg,
    link: "#",
    color: "#1a2f28",
    textColor: "#F8FFE8",
  },
  {
    title: "Meta ads",
    subtitle: "(Facebook, Instagram, WhatsApp)",
    description: "Meta ads create demand people didn’t know they had. Meta finds buyers by behaviour and interest, and most of the result comes down to the creative. We shoot and edit reels in-house, so we can test new ideas every week without waiting on a production house. We run lead form ads, click-to-WhatsApp ads and Advantage+ sales campaigns. Works best for: D2C brands, consumer services, local leads, WhatsApp conversations.",
    tag: "Meta ads",
    src: metaAdsImg,
    link: "#",
    color: "#2a4f44",
    textColor: "#F8FFE8",
  },
  {
    title: "LinkedIn Ads",
    description: "LinkedIn reaches decision makers by job title, company and industry. Clicks cost more than on Meta, so we use LinkedIn when one deal is worth a lot. We run Lead Gen Form ads, Thought Leader Ads from your founder’s profile and Conversation Ads. Every lead goes straight to your CRM. Works best for: B2B, SaaS, enterprise services, hiring.",
    tag: "LinkedIn Ads",
    src: linkedinAdsImg,
    link: "#",
    color: "#1a2f28",
    textColor: "#F8FFE8",
  },
];

export const IndustriesSection = () => {
  const scrollAnimProps = {
    whileInView: { opacity: 1, y: 0 },
    initial: { opacity: 0, y: 30 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <>
    <section className="px-4 py-20 bg-secondary relative z-10">
      <div className="max-w-5xl mx-auto text-center flex flex-col items-center">
        <motion.h2
          {...scrollAnimProps}
          className="font-dela uppercase text-primary text-2xl md:text-4xl lg:text-5xl mb-6"
        >
          Which ad platform is <WavyUnderline className="text-white">right for you?</WavyUnderline>
        </motion.h2>

        <motion.p
          {...scrollAnimProps}
          className="mx-auto mb-12 max-w-3xl font-bricolage text-lg leading-relaxed text-foreground"
        >
          For most brands, two of these three are enough. We&rsquo;ll tell you which ones on the first call.
        </motion.p>

        <div className="w-full">
          <CardsParallax items={parallaxItems} />
        </div>
      </div>
    </section>
 
    </>
  );
};
