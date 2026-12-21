"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import WavyUnderline from "@/components/shared/WavyUnderline";

const ServicesCTA = () => {
  return (
    <section className="px-4 relative overflow-hidden bg-[#1a2f28] py-[100px]">
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-dela mb-6 uppercase text-primary">
            What shapes <WavyUnderline>the price?</WavyUnderline>
          </h2>

          <p
            className="text-base md:text-lg max-w-3xl mx-auto mb-6 font-bricolage"
            style={{ color: "rgba(248, 255, 232, 0.7)" }}
          >
            Every quote is built from what you need. The main things that change it are the number of services, how many channels or platforms, how much content each month, whether there&rsquo;s a build (a site, an app, an agent), and how many markets you sell in. We don&rsquo;t publish packages. Tell us what you need and we&rsquo;ll share the quote and schedule after a quick call.
          </p>

          <p
            className="text-base md:text-lg max-w-3xl mx-auto mb-10 font-bricolage"
            style={{ color: "rgba(248, 255, 232, 0.7)" }}
          >
            If you&rsquo;re unsure where to start, book a call. We&rsquo;ll tell you what we&rsquo;d focus on first.
          </p>

          <Link href="/booking">
            <Button className="group h-12 md:h-14 px-5 md:px-8 text-sm md:text-base font-semibold w-full sm:w-auto">
              <span>Book a free 30-minute call</span>
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesCTA;
