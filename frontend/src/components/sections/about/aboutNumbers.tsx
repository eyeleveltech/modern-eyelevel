"use client";

import { motion, animate, useInView } from "framer-motion";
import WavyUnderline from "@/components/shared/WavyUnderline";
import { useEffect, useRef, useState } from "react";

const stats = [
  {
    stat: "15",
    title: "Years our co-founder spent as a client-side marketing head",
  },
  {
    stat: "11",
    title: "Services, from ads to apps, under one roof",
  },
  {
    stat: "4",
    title: "Countries where our co-founder has run marketing: India, the US, the UK and the UAE",
  },
  {
    stat: "0",
    title: "Account managers between you and the people doing the work",
  },
];

const AnimatedCounter = ({ value, duration = 1.5 }: { value: string; duration?: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [displayValue, setDisplayValue] = useState("0");

  useEffect(() => {
    if (!inView) return;

    // Parse the number and optional suffix
    const numericMatch = value.match(/^(\d+)(.*)$/);
    if (!numericMatch) {
      setDisplayValue(value);
      return;
    }

    const targetNumber = parseInt(numericMatch[1], 10);
    const suffix = numericMatch[2] || "";

    // For "0", count down from 10 to 0 for a playful effect.
    // Otherwise, count up from 0 to target.
    const startValue = targetNumber === 0 ? 10 : 0;

    const controls = animate(startValue, targetNumber, {
      duration: duration,
      ease: "easeOut",
      onUpdate: (latest) => {
        setDisplayValue(Math.round(latest) + suffix);
      },
    });

    return () => controls.stop();
  }, [inView, value, duration]);

  return <span ref={ref}>{displayValue}</span>;
};

const Numbers = () => {
  return (
    <section className="px-4 relative bg-secondary py-[100px]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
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
                The Numbers
              </span>
            </div>
          </div>

          <h2 className="text-3xl md:text-5xl lg:text-6xl font-dela uppercase text-center leading-tight">
            <span className="text-primary block md:inline">EyeLevel in </span>
            <span className="text-white block md:inline"><WavyUnderline>numbers</WavyUnderline></span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 md:gap-0 relative">
          {stats.map((item, index) => (
            <motion.div
              key={item.stat}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative flex flex-col items-center justify-start text-center px-4 md:px-8 py-8 md:py-4 min-h-[100px]"
            >
              {/* Vertical divider line for desktop */}
              {index > 0 && (
                <div className="hidden md:block absolute left-0 top-4 bottom-4 w-[1px] bg-primary/10" />
              )}

              {/* Horizontal divider line for mobile */}
              {index > 0 && (
                <div className="block md:hidden w-1/2 h-[1px] bg-primary/10 mb-8 mx-auto" />
              )}

              <span className="text-4xl md:text-6xl font-bricolage text-primary leading-none mb-4"
              >
                <AnimatedCounter value={item.stat} />
              </span>

              {/* Short green line below number */}
              <div className="w-8 h-[2px] bg-primary/30 mb-5" />

              <h3 className="text-base md:text-lg font-bricolage font-semibold text-white">
                {item.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Numbers;
