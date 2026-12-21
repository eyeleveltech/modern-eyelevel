"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import WavyUnderline from "@/components/shared/WavyUnderline";

const ContactWhatToExpect = () => {
  return (
    <section className="px-4 border-t border-white/5 py-[100px] bg-forest-deep">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl lg:text-5xl font-dela text-primary mb-16 text-center uppercase"
        >
          Prefer a call? Here&apos;s what the <WavyUnderline>30 minutes</WavyUnderline> looks like
        </motion.h2>

        <div className="grid lg:grid-cols-3 gap-8 md:gap-10">
          {[
            {
              num: "01",
              title: "We ask about your business, not your brief",
              body: "What you're trying to grow, what you've tried so far and what matters to your boss or board."
            },
            {
              num: "02",
              title: "We tell you what we see",
              body: "A straight read on where the gaps are. If something obvious is broken, we'll say so. This isn't a soft intro call."
            },
            {
              num: "03",
              title: "We talk about fit, honestly",
              body: "We're not the right studio for every business. If we're a good fit, we'll explain how we could work together and follow up with a written plan and quote."
            }
          ].map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.3 } }}
              animate={{ 
                boxShadow: ["0px 0px 0px rgba(226,254,165,0)", "0px 0px 25px rgba(226,254,165,0.06)", "0px 0px 0px rgba(226,254,165,0)"]
              }}
              transition={{ 
                duration: 0.5, 
                delay: i * 0.1,
                boxShadow: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: i * 1.5 }
              }}
              className="bg-background rounded-3xl p-6 md:p-8 border border-white/10 flex flex-col h-full group hover:border-primary/30 transition-colors duration-500 relative overflow-hidden"
            >
              {/* Background Running Number Effect */}
              <motion.div 
                animate={{ y: [0, -10, 0], opacity: [0.02, 0.06, 0.02] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: i * 1 }}
                className="absolute -bottom-2 -right-2 text-8xl md:text-[120px] font-dela text-white group-hover:text-primary transition-colors duration-500 z-0 pointer-events-none select-none"
              >
                {card.num}
              </motion.div>

              <div className="relative z-10 flex flex-col h-full">
                <h3 className="text-xl md:text-2xl font-dela mb-4 uppercase text-white group-hover:text-primary transition-colors duration-300">
                  {card.title}
                </h3>
                <p className="text-sm font-bricolage text-white/60 leading-relaxed flex-1 group-hover:text-white/80 transition-colors duration-300">
                  {card.body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/booking">
            <Button className="group h-12 md:h-14 px-5 md:px-8 text-sm md:text-base font-semibold w-full sm:w-auto">
              <span>Book a free 30-minute call</span>
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ContactWhatToExpect;
