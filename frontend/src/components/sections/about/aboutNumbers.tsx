"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import WavyUnderline from "@/components/shared/WavyUnderline";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Shows the final number, then counts up to it once it scrolls into view. */
function CountUp({ value, start }: { value: number; start: boolean }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);
  const armed = useRef(false);

  useEffect(() => {
    if (reduce || value === 0 || !ref.current) return;
    // Only count up if the number starts off screen, so nothing jumps in view.
    if (ref.current.getBoundingClientRect().top > window.innerHeight) {
      armed.current = true;
      setShown(0);
    }
  }, [reduce, value]);

  useEffect(() => {
    if (!start || !armed.current) return;
    armed.current = false;
    const controls = animate(0, value, {
      duration: 1.1,
      ease: EASE,
      onUpdate: (latest) => setShown(Math.round(latest)),
    });
    return () => controls.stop();
  }, [start, value]);

  return (
    <>
      <span ref={ref} aria-hidden="true">
        {shown}
      </span>
      <span className="sr-only">{value}</span>
    </>
  );
}

/** 15 bars, rising like a career, lit one after another. */
function YearsVisual() {
  return (
    <motion.div
      variants={{ shown: { transition: { staggerChildren: 0.06 } } }}
      className="flex h-28 items-end gap-1.5 md:h-36 md:gap-2"
    >
      {Array.from({ length: 15 }, (_, i) => (
        <motion.span
          key={i}
          variants={{
            hidden: { scaleY: 0.15, opacity: 0.3 },
            shown: { scaleY: 1, opacity: 1 },
          }}
          transition={{ duration: 0.5, ease: EASE }}
          style={{ height: `${28 + i * 5.1}%` }}
          className="flex-1 origin-bottom rounded-full bg-primary transition-colors duration-300 group-hover:bg-primary/80 motion-reduce:!transform-none motion-reduce:!opacity-100"
        />
      ))}
    </motion.div>
  );
}

/** 12 blocks under one roof. */
function ServicesVisual() {
  return (
    <div className="w-full max-w-[22rem]">
      <svg
        viewBox="0 0 220 44"
        className="h-auto w-full overflow-visible transition-transform duration-500 ease-out group-hover:-translate-y-1.5 motion-reduce:transition-none"
        fill="none"
      >
        <motion.path
          d="M4 42 L110 4 L216 42"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-primary"
          variants={{ hidden: { pathLength: 0 }, shown: { pathLength: 1 } }}
          transition={{ duration: 0.9, ease: EASE }}
        />
      </svg>
      <motion.div
        variants={{
          shown: { transition: { staggerChildren: 0.05, delayChildren: 0.5 } },
        }}
        className="mt-2 grid grid-cols-[repeat(12,1fr)] gap-1.5 px-[6%]"
      >
        {Array.from({ length: 12 }, (_, i) => (
          <motion.span
            key={i}
            variants={{
              hidden: { y: 10, opacity: 0 },
              shown: { y: 0, opacity: 1 },
            }}
            transition={{ duration: 0.4, ease: EASE }}
            className="aspect-square rounded-[0.3rem] bg-primary motion-reduce:!transform-none motion-reduce:!opacity-100"
          />
        ))}
      </motion.div>
    </div>
  );
}

const STOPS = [
  [12, 70],
  [98, 30],
  [190, 62],
  [276, 22],
] as const;

/** A route joining four places. */
function CountriesVisual() {
  return (
    <svg viewBox="0 0 290 92" className="h-auto w-full max-w-[22rem] overflow-visible" fill="none">
      <motion.path
        d="M12 70 C 40 20, 70 22, 98 30 S 160 78, 190 62 S 250 14, 276 22"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeDasharray="2 7"
        strokeLinecap="round"
        className="text-primary/70"
        variants={{ hidden: { pathLength: 0 }, shown: { pathLength: 1 } }}
        transition={{ duration: 1.2, ease: EASE }}
      />
      {STOPS.map(([cx, cy], i) => (
        <motion.g
          key={cx}
          variants={{
            hidden: { scale: 0, opacity: 0 },
            shown: { scale: 1, opacity: 1 },
          }}
          transition={{ duration: 0.4, ease: EASE, delay: 0.2 + i * 0.3 }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
          className="motion-reduce:!transform-none motion-reduce:!opacity-100"
        >
          <circle
            cx={cx}
            cy={cy}
            r="14"
            className="fill-primary/15 transition-all duration-500 group-hover:fill-primary/30"
          />
          <circle cx={cx} cy={cy} r="7" className="fill-primary" />
        </motion.g>
      ))}
    </svg>
  );
}

/** You and the team, joined straight up. The one in between fades out. */
function DirectVisual() {
  return (
    <svg viewBox="0 0 300 64" className="h-auto w-full max-w-[30rem] overflow-visible" fill="none">
      <motion.line
        x1="22"
        y1="32"
        x2="278"
        y2="32"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        className="text-primary"
        variants={{ hidden: { pathLength: 0 }, shown: { pathLength: 1 } }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.7 }}
      />
      <motion.circle
        cx="150"
        cy="32"
        r="22"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeDasharray="5 6"
        className="fill-forest-deep text-primary/70"
        style={{ transformOrigin: "150px 32px" }}
        variants={{
          hidden: { scale: 1, opacity: 1 },
          shown: { scale: 0, opacity: 0 },
        }}
        transition={{ duration: 0.6, ease: EASE, delay: 0.3 }}
      />
      <circle cx="22" cy="32" r="14" className="fill-primary" />
      <circle cx="278" cy="32" r="14" className="fill-primary" />
    </svg>
  );
}

const stats: {
  value: number;
  meaning: string;
  visual: ReactNode;
  span: string;
}[] = [
  {
    value: 15,
    meaning: "Years our co-founder spent as a client-side marketing head",
    visual: <YearsVisual />,
    span: "lg:col-span-7",
  },
  {
    value: 12,
    meaning: "Services, from ads to apps, under one roof",
    visual: <ServicesVisual />,
    span: "lg:col-span-5",
  },
  {
    value: 4,
    meaning:
      "Countries where our co-founder has run marketing: India, the US, the UK and the UAE",
    visual: <CountriesVisual />,
    span: "lg:col-span-5",
  },
  {
    value: 0,
    meaning: "Account managers between you and the people doing the work",
    visual: <DirectVisual />,
    span: "lg:col-span-7",
  },
];

function StatPanel({ stat }: { stat: (typeof stats)[number] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  // Server and first browser render must match, so the still pose for reduced
  // motion is applied straight after the page loads.
  const [still, setStill] = useState(false);
  useEffect(() => setStill(Boolean(reduce)), [reduce]);

  return (
    <div
      ref={ref}
      className={`group flex min-h-[18rem] md:min-h-[22rem] flex-col justify-between gap-10 overflow-hidden rounded-3xl border border-white/10 bg-forest-deep p-7 transition-colors duration-300 hover:border-primary/30 md:p-10 ${stat.span}`}
    >
      <div>
        <dt className="font-dela text-[clamp(4.5rem,3rem+5vw,8rem)] leading-none text-primary">
          <CountUp value={stat.value} start={inView} />
        </dt>
        <dd className="type-spotlight mt-5 max-w-[30ch] text-foreground">
          {stat.meaning}
        </dd>
      </div>
      <motion.div
        key={still ? "still" : "moving"}
        aria-hidden="true"
        initial={still ? "shown" : "hidden"}
        animate={inView || still ? "shown" : "hidden"}
      >
        {stat.visual}
      </motion.div>
    </div>
  );
}

const Numbers = () => {
  return (
    <section className="relative bg-secondary section-pad">
      <div className="mx-auto max-w-6xl">
        <h2 className="type-section text-primary">
          EyeLevel in <WavyUnderline>numbers</WavyUnderline>
        </h2>

        <dl className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2 md:gap-5 lg:grid-cols-12">
          {stats.map((stat) => (
            <StatPanel key={stat.value} stat={stat} />
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Numbers;
