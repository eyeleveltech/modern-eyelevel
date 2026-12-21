"use client";

import { useEffect, useRef, useState } from "react";
import ClientLottie, { type ClientLottieRef } from "@/components/shared/ClientLottie";
import { ServiceSectionHeading } from "@/components/services/ServiceSectionHeading";

const steps = [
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
  },
  {
    animation: "enforce",
    title: "We enforce",
    description:
      "We stop what isn\u2019t working and spend more on what is. Every month, we show you the numbers.",
  },
];

const STEP_MS = 3200;

function StepMascot({
  animation,
  shouldLoad,
  isActive,
}: {
  animation: string;
  shouldLoad: boolean;
  isActive: boolean;
}) {
  const lottieRef = useRef<ClientLottieRef>(null);
  const [data, setData] = useState<unknown>(null);

  useEffect(() => {
    if (!shouldLoad) return;
    let cancelled = false;
    fetch(`/animations/home/${animation}.json`)
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.json();
      })
      .then((json) => {
        if (!cancelled) setData(json);
      })
      .catch((err) => console.error(`Failed to load ${animation}:`, err));
    return () => {
      cancelled = true;
    };
  }, [animation, shouldLoad]);

  const sync = () => {
    if (isActive) lottieRef.current?.play();
    else lottieRef.current?.pause();
  };
  useEffect(sync);

  return data ? (
    <ClientLottie
      lottieRef={lottieRef}
      animationData={data}
      autoplay={false}
      loop
      onDOMLoaded={sync}
      aria-hidden="true"
      className="h-full w-full"
    />
  ) : null;
}

/**
 * The mascot acts out each step. The steps play through once when the section
 * comes into view; after that, whichever step you point at or tap plays.
 */
const ProcessSection = () => {
  const listRef = useRef<HTMLOListElement>(null);
  const [isNear, setIsNear] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [canMove, setCanMove] = useState(false);
  const [active, setActive] = useState(0);
  const [isAuto, setIsAuto] = useState(true);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    setCanMove(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsNear(true);
        near.disconnect();
      },
      { rootMargin: "600px 0px" },
    );
    const inView = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.25 },
    );
    near.observe(list);
    inView.observe(list);
    return () => {
      near.disconnect();
      inView.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!isAuto || !isInView || !canMove) return;
    const timer = window.setTimeout(() => {
      if (active < steps.length - 1) {
        setActive(active + 1);
      } else {
        setActive(0);
        setIsAuto(false);
      }
    }, STEP_MS);
    return () => window.clearTimeout(timer);
  }, [active, canMove, isAuto, isInView]);

  const choose = (idx: number) => {
    setIsAuto(false);
    setActive(idx);
  };

  return (
    <section className="relative bg-card px-4 py-16 text-forest-deep md:py-28">
      <div className="mx-auto max-w-6xl">
        <ServiceSectionHeading
          heading="How do we work with you?"
          underline="work"
          tone="light"
        />

        <ol
          ref={listRef}
          className="mt-10 grid gap-8 sm:grid-cols-2 md:mt-14 lg:grid-cols-4 lg:gap-5"
        >
          {steps.map((step, idx) => {
            const isActive = active === idx;

            return (
              <li
                key={step.title}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") choose(idx);
                }}
                onClick={() => choose(idx)}
                className="grid grid-cols-[7.5rem_minmax(0,1fr)] items-center gap-5 sm:block"
              >
                <div
                  className={`flex h-36 items-center justify-center overflow-hidden rounded-[1.5rem] p-3 transition-colors duration-500 sm:h-64 sm:rounded-[2rem] sm:p-6 ${
                    isActive ? "bg-primary" : "bg-forest-deep/[0.06]"
                  }`}
                >
                  <StepMascot
                    animation={step.animation}
                    shouldLoad={isNear}
                    isActive={isActive && isInView && canMove}
                  />
                </div>
                <div className="sm:mt-6">
                  <h3 className="font-dela text-xl uppercase leading-snug md:text-2xl lg:text-xl xl:text-2xl">
                    {idx + 1}. {step.title}
                  </h3>
                  <p className="mt-2 max-w-[45ch] font-bricolage text-base leading-relaxed text-forest-deep/80">
                    {step.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default ProcessSection;
