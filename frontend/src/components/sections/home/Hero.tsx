"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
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

      <div className="relative z-10 mx-auto w-full max-w-6xl text-center">
        <GreenButton>Full-service AI-powered growth studio, Chennai</GreenButton>
        {/* Slides in with CSS and never starts hidden, so the text shows
            before the page's scripts have loaded. */}
        <h1
          className="hero-rise font-dela uppercase leading-[0.95] tracking-tight text-primary"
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
                className="pointer-events-none absolute left-full top-1/2 ml-2 w-[min(118%,calc(50vw_-_34%_-_1rem))] origin-left -translate-x-[8%] -translate-y-1/2 scale-[1.2] sm:scale-[1.3]"
              />
            ) : null}
          </span>{" "}
          <span className="block whitespace-nowrap text-[min(calc((100vw-2rem)/11.6),6.1rem)]">
            your <WavyUnderline>ad agency</WavyUnderline>
          </span>
        </h1>

        <div
          className="hero-rise mt-10 flex flex-col items-center gap-8 md:mt-12"
        >
          <p className="max-w-[36ch] text-balance font-bricolage text-xl font-medium leading-snug text-foreground md:text-2xl lg:text-[1.75rem]">
            Not an agency you manage. Your extended marketing team. Built to
            grow you, not to bill you.
          </p>
          <Button asChild size="lg" className="group max-w-full shrink-0 whitespace-normal px-4 sm:px-8">
            <Link href="/booking">
              Book a free 30-min diagnostic
              <ArrowRight className="ml-2 h-5 w-5 motion-safe:transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
