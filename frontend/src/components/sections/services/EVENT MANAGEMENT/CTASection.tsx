"use client";

import { useRef } from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import EnhancedFooter from "@/components/layout/EnhancedFooter";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Layers, FileText, Sparkles, RefreshCcw, PenTool } from "lucide-react";
import WavyUnderline from "@/components/shared/WavyUnderline";
import { ServiceLeadFormCard } from "@/components/services/ServiceLeadFormCard";
import { AnimatedHeroHeading } from "@/components/shared/AnimatedHeroHeading";
import GreenButton from "@/components/shared/GreenButton";
import { Button } from "@/components/ui/button";
import { Star18 } from "@/components/shared/Star18";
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
      <section className="px-4 bg-background relative z-10 py-[100px]">
        <div className="max-w-5xl mx-auto text-center flex flex-col items-center">
          <motion.h2
            {...scrollAnimProps}
            className="font-dela uppercase text-primary text-2xl md:text-4xl lg:text-5xl mb-6"
          >
            Tell us about <WavyUnderline>your event</WavyUnderline>
          </motion.h2>

          <motion.p
            {...scrollAnimProps}
            className="font-bricolage text-foreground text-lg mb-10"
          >
            Tell us what kind of event you&apos;re planning, the city and roughly how many guests you expect. We&apos;ll share our ideas and a quote.
          </motion.p>

          <motion.div
            {...scrollAnimProps}
            className="flex flex-col sm:flex-row items-center gap-6"
          >
            <Link href="/booking">
              <Button className="h-12 px-6 lg:h-14 lg:px-8 text-sm lg:text-base font-semibold rounded-full">
                Book a free 30-minute call
              </Button>
            </Link>
            <a
              href="/services"
              className="font-bricolage font-medium text-primary hover:text-primary/80 transition-colors flex items-center gap-2"
            >
              See all services <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>

          <p className="mt-8 font-bricolage text-foreground/80">
            Prefer WhatsApp? Message{" "}
            <a
              href="https://wa.me/919789099499"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary underline underline-offset-4 transition-colors hover:text-primary/80"
            >
              +91 97890 99499
            </a>
            , or book a free 30-minute call.
          </p>

          <ServiceLeadFormCard
            serviceSlug="event-management"
            config={{
              messagePlaceholder: "What kind of event, which city and roughly how many guests...",
              submitLabel: "Plan my event",
              leadSource: "service-event-management",
            }}
          />
        </div>
      </section>
 
    </>
  );
};
