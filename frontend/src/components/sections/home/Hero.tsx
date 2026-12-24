"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import ClientLottie, { type ClientLottieRef } from "@/components/shared/ClientLottie";
import GreenButton from "@/components/shared/GreenButton";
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
        <div className="w-fit">
          <GreenButton align="start">
            Full-service AI-powered growth studio, Chennai
          </GreenButton>
        </div>
        <motion.h1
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
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col items-start gap-8 md:mt-12 lg:flex-row lg:items-center lg:justify-between lg:gap-14"
        >
          <p className="max-w-[36ch] text-balance font-bricolage text-xl font-medium leading-snug text-foreground md:text-2xl lg:text-[1.75rem]">
            Not an agency you manage. Your extended marketing team. Built to
            grow you, not to bill you.
          </p>
          <Button asChild size="lg" className="group shrink-0">
            <Link href="/booking">
              Book a free 30-min diagnostic
              <ArrowRight className="ml-2 h-5 w-5 motion-safe:transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
