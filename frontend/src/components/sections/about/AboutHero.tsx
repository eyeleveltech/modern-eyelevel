"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import WavyUnderline from "@/components/shared/WavyUnderline";
import { Button } from "@/components/ui/button";
import { AboutHeroMascot } from "./AboutHeroMascot";

const EASE = [0.22, 1, 0.36, 1] as const;

const AboutHero = () => {
  return (
    <section
      className="relative overflow-hidden bg-secondary px-4 pb-16 pt-44 md:pb-24 md:pt-60 lg:pt-[19rem]"
    >
      <div className="mx-auto max-w-6xl">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="font-dela text-[min(calc((100vw-2rem)/11.6),6.1rem)] uppercase leading-[1.05] tracking-tight text-primary"
        >
          {/* The mascot peeks over "EyeLevel" and rests its hands on the letters. */}
          <span className="relative inline-block whitespace-nowrap">
            <AboutHeroMascot className="absolute bottom-[calc(100%-0.2em)] left-[45%] z-10 w-[40%] translate-y-[6.3%] md:left-[54%] md:w-[24.3%]" />
            About EyeLevel
          </span>{" "}
          <span className="block whitespace-nowrap">
            <WavyUnderline>Growth Studio</WavyUnderline>
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: EASE }}
          className="mt-10 grid gap-6 md:mt-14 lg:grid-cols-12 lg:gap-12"
        >
          <p className="type-feature normal-case text-foreground lg:col-span-5">
            Built from the client side
          </p>
          <div className="lg:col-span-7">
            <p className="type-body max-w-[62ch] text-foreground/85">
              EyeLevel Growth Studio is a digital marketing and technology
              agency in Chennai, India, founded by Mohammad Jameel and Akmal
              Rahman. Akmal spent 15 years as a client-side marketing head,
              hiring and firing agencies. EyeLevel runs ads, social media, AI
              video, SEO and events, and builds websites, apps and AI agents for
              brands in India and abroad.
            </p>
            <Button asChild size="lg" className="group mt-7 w-full sm:w-auto">
              <Link href="/booking">
                Book a free 30-minute call
                <ArrowRight className="ml-2 h-5 w-5 motion-safe:transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutHero;
