"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface PersonPanelProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Tailwind `top-*` class: how far down the panel starts behind the person. */
  panelTop: string;
  imageClassName?: string;
  className?: string;
}

/**
 * A cut-out portrait standing in a green panel, head above its top edge.
 * The person rises slightly as the panel scrolls into view.
 */
export function PersonPanel({
  src,
  alt,
  width,
  height,
  panelTop,
  imageClassName = "w-full",
  className = "",
}: PersonPanelProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["9%", "0%"]);

  return (
    <div
      ref={ref}
      className={`relative mx-auto w-full max-w-[24rem] lg:max-w-none ${className}`}
    >
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 bottom-0 rounded-3xl border border-white/10 bg-gradient-to-b from-[#4f7a68] to-secondary ${panelTop}`}
      />
      {/* Clips the person to the panel's rounded base; the top stays open. */}
      <div className="relative overflow-hidden rounded-b-3xl">
        <motion.img
          loading="lazy"
          src={src}
          width={width}
          height={height}
          alt={alt}
          style={{ y }}
          className={`mx-auto h-auto motion-reduce:!transform-none ${imageClassName}`}
        />
      </div>
    </div>
  );
}
