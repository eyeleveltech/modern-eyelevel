"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, type MotionValue } from "framer-motion";
import ClientLottie, { type ClientLottieRef } from "@/components/shared/ClientLottie";
import { ServiceSectionHeading } from "@/components/services/ServiceSectionHeading";

interface Step {
  animation: string;
  title: string;
  description: string;
  /** Only these frames are shown. Left out when the whole animation is. */
  frames?: number[];
}

const steps: Step[] = [
  {
    animation: "stare",
    title: "We stare",
    description:
      "We study your ads, website, social pages and sales data to find where you\u2019re losing leads.",
  },
  {
    animation: "plan",
    title: "We plan",
    description:
      "One plan with the channels, the budget split and the numbers we\u2019ll be judged on. You approve it before we spend anything.",
  },
  {
    animation: "execute",
    title: "We execute",
    description:
      "We shoot, design, build and launch. The people who made the plan are the people doing the work.",
    // The drawing cuts the mascot off at the right edge in the other frames.
    frames: [
      20, 23, 27, 30, 33, 37, 40, 43, 47, 50, 53, 57, 60, 63, 67, 80, 83, 90,
      93, 97, 107, 110, 113, 117, 120, 123, 127, 130, 133, 137, 140,
    ],
  },
  {
    animation: "enforce",
    title: "We enforce",
    description:
      "We stop what isn\u2019t working and spend more on what is. Every month, we show you the numbers.",
  },
];

function StepMascot({
  animation,
  frames,
  index,
  progress,
  shouldLoad,
  isActive,
  reduceMotion,
}: {
  animation: string;
  frames?: number[];
  index: number;
  progress: MotionValue<number>;
  shouldLoad: boolean;
  isActive: boolean;
  reduceMotion: boolean;
}) {
  const lottieRef = useRef<ClientLottieRef>(null);
  const [data, setData] = useState<unknown>(null);

  useEffect(() => {
    if (!shouldLoad) return;
    const controller = new AbortController();
    fetch(`/animations/home/${animation}.json`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.json();
      })
      .then(setData)
      .catch((err) => {
        if (!controller.signal.aborted) console.error(`Failed to load ${animation}:`, err);
      });
    return () => controller.abort();
  }, [animation, shouldLoad]);

  const seek = useCallback((value: number) => {
    const player = lottieRef.current;
    if (!player || !isActive) return;
    const total = player.getDuration(true);
    if (!total) return;
    const fraction = reduceMotion ? 0.25 : Math.min(1, Math.max(0, value * steps.length - index));
    const at = Math.round(fraction * ((frames?.length ?? total) - 1));
    player.goToAndStop(frames ? frames[at] : at, true);
  }, [frames, index, isActive, reduceMotion]);

  const sync = useCallback(() => seek(progress.get()), [progress, seek]);
  useMotionValueEvent(progress, "change", seek);
  useEffect(sync, [sync]);

  return data ? (
    <div className={`absolute inset-0 motion-safe:transition-opacity motion-safe:duration-150 ${isActive ? "opacity-100" : "opacity-0"}`}>
      <ClientLottie
        lottieRef={lottieRef}
        animationData={data}
        autoplay={false}
        loop={false}
        onDOMLoaded={sync}
        className="h-full w-full"
      />
    </div>
  ) : null;
}

const ProcessSection = () => {
  const listRef = useRef<HTMLOListElement>(null);
  const [isNear, setIsNear] = useState(false);
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion() === true;
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 0.65", "end 0.65"],
  });

  const syncStep = useCallback((progress: number) => {
    setActive(Math.min(steps.length - 1, Math.floor(progress * steps.length)));
  }, []);
  useMotionValueEvent(scrollYProgress, "change", syncStep);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsNear(true);
        near.disconnect();
      },
      { rootMargin: "900px 0px" },
    );
    near.observe(list);
    return () => near.disconnect();
  }, []);

  return (
    <section className="relative bg-forest-deep px-4 py-16 text-foreground md:py-28">
      <div className="mx-auto max-w-6xl">
        <ServiceSectionHeading heading="How do we work with you?" underline="work" />

        <div className="mt-8 lg:mt-14 lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:gap-[8%]">
          <div aria-hidden="true" className="sticky top-0 z-10 self-start bg-forest-deep pb-3 pt-2 lg:top-[12svh] lg:bg-transparent">
            <div className="relative isolate mx-auto grid h-[clamp(8rem,32svh,16rem)] place-items-center lg:h-[clamp(15rem,49svh,29rem)]">
              <div className="absolute aspect-square h-[84%] rounded-full border border-dashed border-primary/25" />
              <div className="absolute aspect-square h-[66%] rounded-full border border-primary/20 bg-[radial-gradient(circle,hsl(var(--primary)/0.14),transparent_72%)]" />
              <div className="relative h-full w-full">
                {steps.map((step, index) => (
                  <StepMascot
                    key={step.animation}
                    animation={step.animation}
                    frames={step.frames}
                    index={index}
                    progress={scrollYProgress}
                    shouldLoad={isNear}
                    isActive={active === index}
                    reduceMotion={reduceMotion}
                  />
                ))}
              </div>
            </div>
            <div className="flex items-center gap-4 font-mono text-xs tabular-nums text-primary">
              <span>{String(active + 1).padStart(2, "0")}</span>
              <div className="h-px flex-1 bg-primary/20">
                <motion.div className="h-full origin-left bg-primary" style={{ scaleX: reduceMotion ? (active + 1) / steps.length : scrollYProgress }} />
              </div>
              <span>{String(steps.length).padStart(2, "0")}</span>
            </div>
          </div>

          <ol ref={listRef} className="grid auto-rows-fr">
            {steps.map((step, index) => {
              const isActive = active === index;

              return (
                <li
                  key={step.animation}
                  aria-current={isActive ? "step" : undefined}
                  className="grid min-h-[clamp(13rem,45svh,25rem)] content-center border-t border-primary/20 py-8 lg:min-h-[clamp(17rem,54svh,32rem)] lg:py-12"
                >
                  <div className="grid grid-cols-[2rem_minmax(0,1fr)] items-baseline gap-x-3 sm:grid-cols-[3rem_minmax(0,1fr)]">
                    <span aria-hidden="true" className={`font-mono text-sm tabular-nums ${isActive ? "text-primary" : "text-foreground/65"}`}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className={`type-feature leading-tight motion-safe:transition-colors motion-safe:duration-300 ${isActive ? "text-primary" : "text-foreground"}`}>
                      {step.title}
                    </h3>
                    <p className="type-body col-start-2 mt-4 max-w-[35ch] text-foreground/85">
                      {step.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
