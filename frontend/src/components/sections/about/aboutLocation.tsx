"use client";

import { motion } from "framer-motion";
import GreenButton from "@/components/shared/GreenButton";
import WavyUnderline from "@/components/shared/WavyUnderline";

const Location = () => {
  return (
    <section className="px-4 relative bg-background py-[100px]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto text-center"
      >
        <GreenButton>Our office</GreenButton>
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-dela uppercase text-primary">
          Where is EyeLevel <WavyUnderline>based?</WavyUnderline>
        </h2>
        <p
          className="text-base md:text-lg max-w-2xl mx-auto mt-8 font-bricolage leading-relaxed"
          style={{ color: "rgba(248, 255, 232, 0.8)" }}
        >
          Our office is in Ekkatuthangal, Chennai. We work with brands across
          India and abroad, including the UAE. Most of our work happens over
          calls, WhatsApp and shared dashboards. If you&apos;re in Chennai, book
          an appointment and meet us at the office.
        </p>
      </motion.div>
    </section>
  );
};

export default Location;
