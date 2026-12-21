"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import WavyUnderline from "@/components/shared/WavyUnderline";
import { ServiceLeadFormCard } from "@/components/services/ServiceLeadFormCard";
import { Button } from "@/components/ui/button";

export const CTASection = () => {
  const scrollAnimProps = {
    whileInView: { opacity: 1, y: 0 },
    initial: { opacity: 0, y: 30 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <>
    <section className="px-4 bg-background relative z-10 py-[100px]">
      <div className="max-w-5xl mx-auto text-center flex flex-col items-center">
        <motion.h2
          {...scrollAnimProps}
          className="font-dela uppercase text-primary text-2xl md:text-4xl lg:text-5xl mb-6"
        >
          Send us your ad account. We&rsquo;ll tell you <WavyUnderline>what we&rsquo;d fix.</WavyUnderline>
        </motion.h2>

        <motion.p
          {...scrollAnimProps}
          className="font-bricolage text-foreground text-lg mb-10"
        >
          30 minutes, no pitch deck. If ads aren&apos;t the right move for you yet, we&apos;ll say so.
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

          <ServiceLeadFormCard
            serviceSlug="performance-marketing"
            config={{
              messagePlaceholder: "Tell us about your ad accounts and what you want from them...",
              submitLabel: "Get a free review",
              leadSource: "service-performance-marketing",
            }}
          />
      </div>
    </section>
 
    </>
  );
};
