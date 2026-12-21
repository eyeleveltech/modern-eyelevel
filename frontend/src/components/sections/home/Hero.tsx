"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import ClientLottie, { type ClientLottieRef } from "@/components/shared/ClientLottie";
import { Star18 } from "@/components/shared/Star18";
import WavyUnderline from "@/components/shared/WavyUnderline";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const lottieRef = useRef<ClientLottieRef>(null);
  const [animationData, setAnimationData] = useState<unknown>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/animations/monster shoot_v5.json")
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled) setAnimationData(data);
      })
      .catch((err) => console.error("Failed to load animation:", err));
    return () => {
      cancelled = true;
    };
  }, []);

  const play = () => {
    lottieRef.current?.setSpeed(1.5);
    lottieRef.current?.goToAndPlay(0, true);
  };

  // Plays again each time the visitor scrolls back up to the hero.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    let hasLeft = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && hasLeft) play();
        hasLeft = !entry.isIntersecting;
      },
      { threshold: 0.4 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-secondary px-4 pb-14 pt-32 md:pb-20 md:pt-36 lg:flex lg:min-h-[min(100svh,58rem)] lg:flex-col lg:justify-center lg:pb-14 lg:pt-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-[24rem] w-[24rem] text-forest-dark/60 motion-safe:animate-[spin_120s_linear_infinite] md:h-[38rem] md:w-[38rem] lg:-right-32 lg:h-[50rem] lg:w-[50rem]"
      >
        <Star18 className="h-full w-full" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        {/* Brand line. Not a heading: the H1 below carries the page topic. */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="font-dela uppercase leading-[0.95] tracking-tight text-primary"
        >
          <span
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") play();
            }}
            className="relative inline-block text-[min(calc((100vw-2rem)/5),12.5rem)]"
          >
            Fire
            {animationData ? (
              <ClientLottie
                lottieRef={lottieRef}
                animationData={animationData}
                autoplay={false}
                loop={false}
                onDOMLoaded={play}
                aria-hidden="true"
                className="pointer-events-none absolute left-[84%] top-1/2 w-[118%] -translate-y-1/2"
              />
            ) : null}
          </span>{" "}
          <span className="block whitespace-nowrap text-[min(calc((100vw-2rem)/11.6),6.1rem)]">
            your <WavyUnderline>ad agency</WavyUnderline>
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 grid gap-6 md:mt-12 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-5">
            <h1 className="text-balance font-dela text-2xl leading-[1.18] text-foreground md:text-3xl">
              Digital marketing agency in Chennai for ads, AI video and tech
            </h1>
            <p className="mt-4 font-bricolage text-base font-semibold text-primary md:text-lg lg:mt-5">
              Not an agency you manage. Your extended marketing team.
            </p>
          </div>

          <div className="lg:col-span-7">
            <p className="max-w-[62ch] font-bricolage text-base leading-relaxed text-foreground/85 md:text-lg">
              EyeLevel Growth Studio is a Chennai agency that runs marketing and
              builds tech for brands in India and abroad. We plan and run your
              Google, Meta, LinkedIn and ChatGPT ads, manage your social media,
              make AI videos, get you found on Google and in AI answers, and
              build your websites, apps and AI agents. One team, one plan.
            </p>
            <div className="mt-7 flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg" className="group">
                <Link href="/booking">
                  Book a free 30-minute call
                  <ArrowRight className="ml-2 h-5 w-5 motion-safe:transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/case-studies">See our work</Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
