"use client";

import { useRef } from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import EnhancedFooter from "@/components/layout/EnhancedFooter";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Layers, FileText, Sparkles, RefreshCcw, PenTool } from "lucide-react";
import WavyUnderline from "@/components/shared/WavyUnderline";
import { AnimatedHeroHeading } from "@/components/shared/AnimatedHeroHeading";
import GreenButton from "@/components/shared/GreenButton";
import { Button } from "@/components/ui/button";
import { Star18 } from "@/components/shared/Star18";
import { CardsParallax } from "@/components/shared/CardsParallax";

import leaguesImg from "@/assets/pages/industries/pickleball.webp";
import corporateImg from "@/assets/pages/services/meeting.webp";
import launchesImg from "@/assets/pages/services/content-production-3.webp";
import conferencesImg from "@/assets/content/works/galleries/b2b/b2b-gallery-2.jpg";
import meetupsImg from "@/assets/content/works/galleries/b2b/b2b-gallery-1.jpg";
import campusImg from "@/assets/content/works/galleries/education/edu-gallery-1.jpg";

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
    title: "Sports leagues and tournaments",
    description: "Team auctions, fixtures, venue management, live production and fan content. We ran TNPPL Season 2, a 12-team pickleball league at Express Avenue Mall, from start to finish.",
    tag: "Sports leagues and tournaments",
    src: leaguesImg,
    link: "#",
    color: "#1a2f28",
    textColor: "#F8FFE8",
  },
  {
    title: "Corporate events",
    description: "Annual days, offsites, award nights, dealer and partner meets.",
    tag: "Corporate events",
    src: corporateImg,
    link: "#",
    color: "#2a4f44",
    textColor: "#F8FFE8",
  },
  {
    title: "Product and brand launches",
    description: "We look at a launch as a marketing campaign with a live event at its centre. Our team plans both.",
    tag: "Product and brand launches",
    src: launchesImg,
    link: "#",
    color: "#1a2f28",
    textColor: "#F8FFE8",
  },
  {
    title: "Conferences and summits",
    description: "Speakers, agendas, registrations, badges, sponsor booths and recap content.",
    tag: "Conferences and summits",
    src: conferencesImg,
    link: "#",
    color: "#2a4f44",
    textColor: "#F8FFE8",
  },
  {
    title: "Community meetups",
    description: "Smaller, carefully planned evenings for founders, clients or professional communities. Good guests, good conversations, no fuss.",
    tag: "Community meetups",
    src: meetupsImg,
    link: "#",
    color: "#1a2f28",
    textColor: "#F8FFE8",
  },
  {
    title: "Campus and institutional events",
    description: "College fests, convocations and open days.",
    tag: "Campus and institutional events",
    src: campusImg,
    link: "#",
    color: "#2a4f44",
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
      <section id="events-we-run" className="scroll-mt-20 px-4 bg-secondary relative z-10 py-[100px]">
        <div className="max-w-5xl mx-auto text-center flex flex-col items-center">


          <motion.h2
            {...scrollAnimProps}
            className="font-dela uppercase text-primary text-2xl md:text-4xl lg:text-5xl mb-12"
          >
            Events <WavyUnderline className="text-white">we run</WavyUnderline>
          </motion.h2>

          <div className="w-full">
            <CardsParallax items={parallaxItems} />
          </div>
        </div>
      </section>
 
    </>
  );
};
