"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

/** Short proof points shown between the hero paragraph and its button. */
export function HeroPoints({ points }: { points: string[] }) {
  return (
    <motion.ul
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.1 }}
      className="mb-10 flex flex-col gap-2.5 text-left md:flex-row md:flex-wrap md:justify-center md:gap-x-8"
    >
      {points.map((point) => (
        <li
          key={point}
          className="flex items-start gap-2.5 font-bricolage text-sm text-foreground/80 md:text-base"
        >
          <CheckCircle2
            className="mt-0.5 h-4 w-4 shrink-0 text-primary md:mt-1"
            aria-hidden="true"
          />
          <span>{point}</span>
        </li>
      ))}
    </motion.ul>
  );
}
