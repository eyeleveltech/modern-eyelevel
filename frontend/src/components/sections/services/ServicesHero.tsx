"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import GreenButton from "@/components/shared/GreenButton";
import { Star18 } from "@/components/shared/Star18";
import { mountMagician } from "./servicesMagician";
import styles from "./ServicesMagician.module.css";

const TEETH = [0, 45, 90, 135, 180, 225, 270, 315];
const BARS = [24, 37, 29, 48, 60];

/**
 * Services hero. The magician sits on the gear that stands in for the "O" of
 * "video": hover, tap or tab to a part of the headline to see a growth chart,
 * a spinning gear or floating code.
 */
const ServicesHero = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const controller = new AbortController();
    const { signal } = controller;

    Promise.all([
      import("lottie-web/build/player/lottie_light"),
      fetch("/animations/services-magician.json", { signal }).then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.json();
      }),
    ])
      .then(([{ default: lottie }, data]) => {
        if (!signal.aborted) mountMagician(section, data, lottie, signal);
      })
      .catch((err) => {
        if (!signal.aborted) console.error("Failed to load the magician:", err);
      });

    return () => controller.abort();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`${styles.section} relative overflow-hidden px-4 pb-16 pt-28 text-center md:pb-20 lg:flex lg:min-h-[min(100svh,56rem)] lg:flex-col lg:justify-center lg:pb-10 lg:pt-24`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 text-secondary/70 md:h-[42rem] md:w-[42rem] lg:h-[50rem] lg:w-[50rem]"
      >
        <Star18 className="h-full w-full motion-safe:animate-[spin_120s_linear_infinite]" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl">
        <GreenButton>What we do</GreenButton>

        <h1 className={`${styles.headline} font-dela uppercase tracking-tight text-primary`}>
          <button type="button" data-act="0" className={styles.phrase}>
            <span className="block md:inline">Digital </span>
            <span className="block md:inline">marketing,</span>
          </button>{" "}
          <span className={styles.stage}>
            <span className={styles.video}>
              <span className={styles.magician} aria-hidden="true">
                <span data-mg-actor className={styles.actor} />
                <span data-act="3" className={styles.hat} />
              </span>

              <svg className={styles.chart} viewBox="0 -12 160 84" aria-hidden="true">
                {BARS.map((height, i) => (
                  <rect
                    key={height}
                    x={2 + i * 34}
                    y={70 - height}
                    width="19"
                    height={height}
                    rx="3"
                  />
                ))}
                <path d="M1 35L43 17L78 26L147 -5M130 -8L147 -5L138 9" pathLength={1} />
              </svg>
              <svg className={`${styles.code} ${styles.codeLeft}`} viewBox="0 0 72 48" aria-hidden="true">
                <path d="M20 8L4 24L20 40M43 5L29 43M52 8L68 24L52 40" />
              </svg>
              <svg className={`${styles.code} ${styles.codeRight}`} viewBox="0 0 72 48" aria-hidden="true">
                <path d="M20 8L4 24L20 40M43 5L29 43M52 8L68 24L52 40" />
              </svg>

              <button type="button" data-act="1" className={styles.phrase}>
                AI vide
                <span className={styles.letterO}>
                  o
                  <svg className={styles.gear} viewBox="-40 -40 80 80" aria-hidden="true">
                    <g id="mg-gear" fill="currentColor">
                      <circle r="31.5" />
                      {TEETH.map((angle) => (
                        <path
                          key={angle}
                          transform={`rotate(${angle})`}
                          d="M-11 -28L-9 -35Q-8 -38 -5 -38L5 -38Q8 -38 9 -35L11 -28Z"
                        />
                      ))}
                    </g>
                    <circle id="mg-hole" className={styles.hole} r="12" />
                    <path
                      id="mg-play"
                      className={styles.play}
                      opacity="0"
                      d="M-7 -10Q-7 -14 -3 -12L12 -2Q15 0 12 2L-3 12Q-7 14 -7 10Z"
                    />
                  </svg>
                </span>
              </button>
            </span>{" "}
            and{" "}
          </span>
          <button type="button" data-act="2" className={`${styles.phrase} ${styles.technology}`}>
            <span className="block md:inline">technology </span>
            <span className="block md:inline">services</span>
            <svg className={styles.underline} viewBox="0 0 800 12" aria-hidden="true">
              <path id="mg-line" d="M2 7Q200 1 400 6T798 6" pathLength={1} />
            </svg>
          </button>
        </h1>

        <p className="type-body mx-auto mt-9 max-w-[56rem] text-foreground/85">
          EyeLevel Growth Studio offers 12 services: our star service, AI agents
          and agentic AI, plus three groups covering marketing, AI and video,
          and technology. You can hire us for one, like Meta ads or a Shopify
          store, or combine several that work together. Our Chennai team plans
          and does the work for every service.
        </p>
        <Button asChild size="lg" className="group mt-6">
          <Link href="/booking">
            Book a free 30-minute call
            <ArrowRight className="ml-2 h-5 w-5 motion-safe:transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>

        <svg id="mg-fx" className={styles.sparkles} aria-hidden="true" />
      </div>
    </section>
  );
};

export default ServicesHero;
