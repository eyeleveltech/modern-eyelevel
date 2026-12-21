"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Search, Target, MousePointerClick, LineChart } from "lucide-react";
import WavyUnderline from "@/components/shared/WavyUnderline";

export const IncludesSection = () => {
  const scrollAnimProps = {
    whileInView: { opacity: 1, y: 0 },
    initial: { opacity: 0, y: 30 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <>
    <section className="px-4 sm:px-10 md:px-20 bg-background relative z-10 py-20 md:py-[100px]">
      <motion.h2
        {...scrollAnimProps}
        className="font-dela text-center uppercase text-primary text-2xl md:text-4xl lg:text-5xl mb-12"
      >
            What you get when EyeLevel <WavyUnderline>runs your ads</WavyUnderline>
      </motion.h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full">

        {/* Box 1 (wide) */}
        <motion.div
          {...scrollAnimProps}
          className="lg:col-span-2 bg-secondary/30 backdrop-blur-md rounded-3xl p-6 md:p-8 lg:p-10 border border-white/5 group relative overflow-hidden flex flex-col justify-start min-h-[280px] transition-all duration-300 hover:border-primary/30"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/10 transition-colors duration-500" />

          <Search className="w-10 h-10 text-primary mb-6 transition-colors duration-300 group-hover:text-primary" />
          <h3 className="font-dela text-xl md:text-2xl lg:text-3xl text-foreground mb-3 transition-colors duration-300 group-hover:text-primary">STRATEGY &amp; SETUP</h3>
          <ul className="list-disc list-inside font-bricolage text-sm md:text-base lg:text-lg text-foreground/80 space-y-2 max-w-xl">
              <li>
                <span>An audit of your current Google, Meta and LinkedIn accounts, with a written list of fixes in order of priority</span>
              </li>
              <li>
                <span>A media plan that splits your budget by platform and funnel stage, with a target cost per lead or ROAS</span>
              </li>
              <li>
                <span>Campaign setup: account structure, audiences, keywords and negative keywords, bidding</span>
              </li>
            </ul>
        </motion.div>

        {/* Box 2 (square) */}
        <motion.div
          {...scrollAnimProps}
          transition={{ delay: 0.1 }}
          className="lg:col-span-1 bg-secondary/30 backdrop-blur-md rounded-3xl p-6 md:p-8 lg:p-10 border border-white/5 group relative overflow-hidden flex flex-col justify-start min-h-[280px] transition-all duration-300 hover:border-primary/30"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          <Target className="w-10 h-10 text-primary mb-6 transition-colors duration-300 group-hover:text-primary" />
          <h3 className="font-dela text-xl md:text-2xl text-foreground mb-3 transition-colors duration-300 group-hover:text-primary">CREATIVE &amp; LANDING</h3>
          <ul className="list-disc list-inside font-bricolage text-sm md:text-base lg:text-lg text-foreground/80 space-y-2 max-w-xl">
              <li>
                <span>Ad creative made in-house: static ads, carousels, 9:16 reels and copy for each platform</span>
              </li>
              <li>
                <span>A landing page built for the ad, with the form above the fold and a WhatsApp button</span>
              </li>
            </ul>
        </motion.div>

        {/* Box 3 (full width) */}
        <motion.div
          {...scrollAnimProps}
          transition={{ delay: 0.2 }}
          className="lg:col-span-3 bg-primary/5 backdrop-blur-md rounded-3xl p-6 md:p-8 lg:p-10 border border-primary/20 group relative overflow-hidden flex flex-col justify-start min-h-[280px] transition-all duration-300 hover:border-primary/30"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          <LineChart className="w-10 h-10 text-primary mb-6 transition-colors duration-300 group-hover:text-primary" />
          <h3 className="font-dela text-xl md:text-2xl lg:text-3xl text-foreground mb-3 transition-colors duration-300 group-hover:text-primary">TRACKING &amp; ANALYSIS</h3>
          <ul className="list-disc list-inside font-bricolage text-sm md:text-base lg:text-lg text-foreground/80 space-y-2 max-w-xl">
              <li>
                <span>Conversion tracking with GA4, Google Tag Manager, Meta Pixel with Conversions API, Google enhanced conversions and the LinkedIn Insight Tag</span>
              </li>
              <li>
                <span>Leads sent to your CRM, Google Sheet or WhatsApp with the campaign, ad and keyword attached</span>
              </li>
              <li>
                <span>Weekly optimisation of bids, budgets, search terms and creative</span>
              </li>
              <li>
                <span>A live dashboard and a monthly call to review results</span>
              </li>
            </ul>
        </motion.div>

      </div>

      <motion.p
        {...scrollAnimProps}
        className="mt-10 text-center font-bricolage text-lg text-foreground"
      >
        Need video ads?{" "}
        <Link
          href="/services/ai-video-production"
          className="font-medium text-primary underline underline-offset-4 transition-colors hover:text-primary/80"
        >
          See AI video production.
        </Link>
      </motion.p>
    </section>
 
    </>
  );
};
