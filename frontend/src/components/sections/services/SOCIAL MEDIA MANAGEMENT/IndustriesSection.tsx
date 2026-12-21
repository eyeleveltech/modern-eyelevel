"use client";

import { useRef } from "react";
import Header from "@/components/layout/Header";
import EnhancedFooter from "@/components/layout/EnhancedFooter";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Calendar, Edit3, Users, UserPlus, PieChart } from "lucide-react";
import WavyUnderline from "@/components/shared/WavyUnderline";
import { AnimatedHeroHeading } from "@/components/shared/AnimatedHeroHeading";
import GreenButton from "@/components/shared/GreenButton";
import { Star18 } from "@/components/shared/Star18";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CardsParallax } from "@/components/shared/CardsParallax";

import tnpaImg from "@/assets/pages/industries/pickleball.webp";
import herWillImg from "@/assets/pages/services/social-media-management.webp";
import rightHospitalsImg from "@/assets/pages/homepage/healthcare.webp";

interface iCardItem {
  title: string;
  description: string;
  tag: string;
  src: string;
  link: string;
  color: string;
  textColor: string;
}

const parallaxItems: iCardItem[] = [
  {
    title: "Tamil Nadu Pickleball Association",
    description: "We ran TNPA’s Instagram through Season 2 of its TNPPL league, including live coverage from Express Avenue Mall. TNPA’s own reels drew 3.7 million views between April and December 2026.",
    tag: "Tamil Nadu Pickleball Association",
    src: tnpaImg,
    link: "#",
    color: "#1a2f28",
    textColor: "#F8FFE8",
  },
  {
    title: "Her Will",
    description: "We shot 24 reels for their social media and ads, and built landing pages around the new creative.",
    tag: "Her Will",
    src: herWillImg,
    link: "#",
    color: "#2a4f44",
    textColor: "#F8FFE8",
  },
  {
    title: "Right Hospitals, Chennai",
    description: "We made a doctor-led brand film and content built on patient trust.",
    tag: "Right Hospitals, Chennai",
    src: rightHospitalsImg,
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
    {/* Section 5: stacked cards */}
      < section className="px-4 py-20 bg-secondary relative z-10" >
        <div className="max-w-5xl mx-auto text-center flex flex-col items-center">


          <motion.h2
            {...scrollAnimProps}
            className="font-dela uppercase text-primary text-2xl md:text-4xl lg:text-5xl mb-12"
          >
            Client <WavyUnderline className="text-white">stories</WavyUnderline>
          </motion.h2>

          <motion.div
            {...scrollAnimProps}
            className="w-full max-w-3xl mx-auto"
          >
            <CardsParallax items={parallaxItems} />
          </motion.div>

          <Link
            href="/case-studies/tnpa-social-media"
            className="mt-8 flex items-center gap-2 font-bricolage font-medium text-primary transition-colors hover:text-primary/80"
          >
            See the Tamil Nadu Pickleball Association case study
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section >
 
    </>
  );
};
