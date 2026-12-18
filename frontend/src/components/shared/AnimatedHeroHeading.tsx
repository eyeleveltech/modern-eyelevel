"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedHeroHeadingProps {
  words: React.ReactNode[];
  as?: "h1" | "h2" | "h3" | "div";
  className?: string;
}

export const AnimatedHeroHeading: React.FC<AnimatedHeroHeadingProps> = ({
  words,
  as: Tag = "div",
  className,
}) => {
  return (
    <Tag
      className={cn(
        "-mt-4 md:-mt-6 font-dela text-3xl md:text-5xl lg:text-6xl uppercase text-primary leading-[1.15] pt-6 pb-2 tracking-tight flex flex-wrap justify-center gap-x-4 gap-y-2 lg:gap-y-4",
        className,
      )}
    >
      {words.map((word, i) => (
        <React.Fragment key={i}>
          {i > 0 ? " " : null}
          <span className="overflow-hidden -mt-4 -mb-6 px-1 -mx-1">
            <motion.span
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.5, ease: [0.33, 1, 0.68, 1] }}
              className="block pt-4 pb-6"
            >
              {word}
            </motion.span>
          </span>
        </React.Fragment>
      ))}
    </Tag>
  );
};
