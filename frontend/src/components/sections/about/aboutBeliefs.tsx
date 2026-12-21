"use client";

import { motion } from "framer-motion";
import WavyUnderline from "@/components/shared/WavyUnderline";

const pillars = [
  {
    number: "01",
    title: "The person who plans it has sat in your chair",
    body: "We've been on the client side. We know what your boss will ask when you present the marketing plan.",
  },
  {
    number: "02",
    title: "The same people plan it and do it",
    body: "The team that puts your strategy together also handles the shoots, ads and development work.",
  },
  {
    number: "03",
    title: "We count what you count",
    body: "Leads, sales and cost per lead. Reach and impressions are on the report too, but they're not the score.",
  },
];

const Beliefs = () => {
  return (
    <section className="px-4 relative bg-background py-[100px]">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="flex justify-center">
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6"
              style={{
                backgroundColor: "rgba(226, 254, 165, 0.1)",
                border: "1px solid rgba(226, 254, 165, 0.2)",
              }}
            >
              <span className="text-sm font-medium font-bricolage text-primary">
                Our Beliefs
              </span>
            </div>
          </div>
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-dela uppercase text-primary text-center">
            What do we <WavyUnderline>believe?</WavyUnderline>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {pillars.map((pillar, index) => (
            <div key={pillar.number} className="relative flex">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col gap-4 rounded-2xl p-6 md:p-8 h-full min-h-[200px] relative z-10 w-full bg-primary/10 border-2 border-primary/10 hover:border-primary/30 hover:bg-primary/15 transition-all duration-300 group"
              >
                <h3 className="text-lg font-dela uppercase text-white leading-snug group-hover:text-primary transition-colors">
                  {pillar.title}
                </h3>

                <p
                  className="text-sm font-bricolage leading-relaxed"
                  style={{ color: "rgba(248, 255, 232, 0.7)" }}
                >
                  {pillar.body}
                </p>
              </motion.div>

              {index < pillars.length - 1 && (
                <>
                  {/* Mobile connector */}
                  <div className="md:hidden absolute left-1/2 top-full -translate-x-1/2 w-[2px] h-5 bg-primary" />

                  {/* Desktop connector */}
                  <div className="hidden md:block absolute top-1/2 left-full -translate-y-1/2 w-5 h-[2px] bg-primary" />
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Beliefs;
