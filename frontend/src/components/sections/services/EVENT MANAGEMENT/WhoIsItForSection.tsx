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

export const WhoIsItForSection = () => {
  const scrollAnimProps = {
    whileInView: { opacity: 1, y: 0 },
    initial: { opacity: 0, y: 30 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <>
    {/* Section 3 — Who it is for */}
      <section className="px-4 bg-secondary relative z-10 overflow-hidden py-[100px]">
        <div className="max-w-5xl mx-auto text-center flex flex-col items-center">
          <motion.h2
            {...scrollAnimProps}
            className="font-dela uppercase text-primary text-2xl md:text-4xl lg:text-5xl mb-8"
          >
            What does an event management company do?
          </motion.h2>

          <motion.p
            {...scrollAnimProps}
            className="text-lg font-bricolage text-foreground max-w-3xl mx-auto text-center leading-relaxed"
          >
            An event management company plans your event, makes the bookings and runs everything on the day, leaving you free to host your guests. That usually covers the venue, vendors, stage, sound, branding, staff, guest flow and a back-up plan if something goes wrong.
          </motion.p>

          <motion.p
            {...scrollAnimProps}
            className="mt-5 text-lg font-bricolage text-foreground max-w-3xl mx-auto text-center leading-relaxed"
          >
            At EyeLevel, we also handle the part most event companies pass on to someone else: getting people to attend and bringing sponsors on board. We put together the sponsor deck, run ads to sell tickets or drive registrations, and film the event so you have content to use long after the day is over.
          </motion.p>
        </div>
      </section>
 
    </>
  );
};
