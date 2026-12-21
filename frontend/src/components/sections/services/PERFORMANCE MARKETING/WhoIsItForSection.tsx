"use client";

import { motion } from "framer-motion";
import WavyUnderline from "@/components/shared/WavyUnderline";

export const WhoIsItForSection = () => {
  const scrollAnimProps = {
    whileInView: { opacity: 1, y: 0 },
    initial: { opacity: 0, y: 30 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <>
    <section className="px-4 bg-background relative z-10 overflow-hidden py-[100px]">
      <div className="max-w-5xl mx-auto text-center flex flex-col items-center">
        <motion.h2
          {...scrollAnimProps}
          className="font-dela uppercase text-primary text-2xl md:text-4xl lg:text-5xl mb-8"
        >
          Who we <WavyUnderline>work with</WavyUnderline>
        </motion.h2>

        <motion.p
          {...scrollAnimProps}
          className="text-lg font-bricolage text-foreground max-w-3xl mx-auto text-center leading-relaxed"
        >
          Any business that can count a lead or a sale. Our clients today include hospitals, D2C brands, B2B companies, event and sports properties, and service businesses across India, the UAE and the US. We don&rsquo;t tie ourselves to one industry. What decides results is the same everywhere: clean tracking, regular creative testing and honest reporting.
        </motion.p>
      </div>
    </section>
 
    </>
  );
};
