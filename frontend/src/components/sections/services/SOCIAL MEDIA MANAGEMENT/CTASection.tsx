"use client";

import { useRef } from "react";
import Header from "@/components/layout/Header";
import EnhancedFooter from "@/components/layout/EnhancedFooter";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Calendar, Edit3, Users, UserPlus, PieChart } from "lucide-react";
import WavyUnderline from "@/components/shared/WavyUnderline";
import { ServiceLeadFormCard } from "@/components/services/ServiceLeadFormCard";
import { AnimatedHeroHeading } from "@/components/shared/AnimatedHeroHeading";
import GreenButton from "@/components/shared/GreenButton";
import { Star18 } from "@/components/shared/Star18";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CardsParallax } from "@/components/shared/CardsParallax";

export const CTASection = () => {
  const scrollAnimProps = {
    whileInView: { opacity: 1, y: 0 },
    initial: { opacity: 0, y: 30 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <>
    {/* Section 6 — CTA band */}
      < section className="px-4 py-20 bg-background relative z-10" >
        <div className="max-w-5xl mx-auto text-center flex flex-col items-center">
          <motion.h2
            {...scrollAnimProps}
            className="font-dela uppercase text-primary text-2xl md:text-4xl lg:text-5xl mb-6"
          >
            Send us your handles. We&rsquo;ll tell you what&rsquo;s working and <WavyUnderline>what isn&rsquo;t.</WavyUnderline>
          </motion.h2>

          <motion.p
            {...scrollAnimProps}
            className="font-bricolage text-foreground text-lg mb-10"
          >
            A free 30-minute call. We look at your last 30 posts before we talk.
          </motion.p>

          <motion.div
            {...scrollAnimProps}
            className="flex flex-col sm:flex-row items-center gap-6"
          >
            <a
              href="/booking"
              className="inline-flex items-start justify-start gap-2 group px-5 sm:px-10 py-4 bg-primary text-secondary font-bricolage font-medium text-sm md:text-lg rounded-full hover:bg-primary/90 transition-colors w-full sm:w-auto"
            >
              Book a free 30-minute call
            </a>
            <a
              href="/services"
              className="font-bricolage font-medium text-primary hover:text-primary/80 transition-colors flex items-center gap-2"
            >
              See all services <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>

          <ServiceLeadFormCard
            serviceSlug="social-media-management"
            config={{
              messagePlaceholder: "Send us your handles and tell us what you want from social media...",
              submitLabel: "Get a free audit",
              leadSource: "service-social-media-management",
            }}
          />
        </div>
      </section >
 
    </>
  );
};
