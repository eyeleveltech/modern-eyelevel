"use client";

import Link from "next/link";
import Header from "@/components/layout/Header";
import EnhancedFooter from "@/components/layout/EnhancedFooter";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import GreenButton from "@/components/shared/GreenButton";
import WavyUnderline from "@/components/shared/WavyUnderline";
import problemImage from "@/assets/pages/industries/itsaas_problem_realistic.png";
import { motion } from "framer-motion";
import { itSaaSIndustrySchema, breadcrumbSchema } from "@/hooks/schemas";

export const HeroSection = () => {
  return (
    <>
      {/* Hero */}
        <section className="px-4 text-center bg-secondary min-h-[65vh] lg:min-h-[95vh] flex flex-col justify-center relative overflow-hidden pt-40 pb-[100px]">
          <div className="max-w-5xl mx-auto relative z-10 w-full">
            <GreenButton>Industries / IT and SaaS</GreenButton>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="font-dela text-3xl md:text-5xl lg:text-6xl mb-8 leading-tight uppercase text-primary"
            >
              <span className="block mb-4 md:mb-6">Your product solves a real problem</span>{" "}
              <span className="text-[#E2FEA5] block">Your <WavyUnderline>marketing </WavyUnderline>should too</span>
            </motion.h1>
            <div className="w-20 h-1 opacity-50 bg-primary my-8 rounded-full mx-auto"></div>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="font-bricolage text-sm md:text-lg lg:text-xl max-w-3xl mx-auto mb-12 leading-relaxed text-foreground/80"
            >
              Demand gen, LinkedIn brand, and content that produces pipeline <span className="whitespace-nowrap">— not just traffic.</span>
            </motion.p>
            <Link href="/booking" className="w-full sm:w-auto block sm:inline-block">
              <Button
                size="lg"
                className="group w-full sm:w-auto px-6 py-6 md:px-10 md:py-7 text-sm md:text-lg flex justify-center items-center"
              >
                Book a free 30-min diagnostic
                <ArrowRight className="ml-2 md:ml-3 w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1.5 transition-transform shrink-0" />
              </Button>
            </Link>
          </div>
        </section>
    </>
  );
};
