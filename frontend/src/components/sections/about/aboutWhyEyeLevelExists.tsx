"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import WavyUnderline from "@/components/shared/WavyUnderline";

const story = [
  "For 15 years, our co-founder was the client. He was the marketing head agencies came to with their pitches. He decided who got the budget, which plans got approved and which agency got fired.",
  "He saw the same thing again and again. Agencies built to bill, not to grow the client. Retainers that kept going whether or not anything moved. Reports that hid more than they showed.",
  "EyeLevel started with one question. What would an agency look like if the client built it? The answer: one team that owns the plan and the work, and gets judged on leads and sales.",
];

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.38, 1]);
  return (
    <motion.span style={{ opacity }} className="motion-reduce:!opacity-100">
      {children}{" "}
    </motion.span>
  );
}

/** Each paragraph lights up word by word as it moves up the screen. */
function StoryParagraph({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.88", "end 0.6"],
  });
  const words = text.split(" ");

  return (
    <p
      ref={ref}
      className="type-quote font-medium text-foreground"
    >
      {words.map((word, i) => (
        <Word
          key={i}
          progress={scrollYProgress}
          range={[i / words.length, (i + 1) / words.length]}
        >
          {word}
        </Word>
      ))}
    </p>
  );
}

const WhyEyeLevelExists = () => {
  return (
    <section className="relative bg-background section-pad">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <h2 className="type-section text-primary lg:sticky lg:top-32">
              Why does EyeLevel <WavyUnderline>exist?</WavyUnderline>
            </h2>
          </div>
          <div className="space-y-10 md:space-y-16 lg:col-span-7">
            {story.map((paragraph) => (
              <StoryParagraph key={paragraph} text={paragraph} />
            ))}
          </div>
        </div>

        <p className="type-section normal-case mt-16 border-t border-white/15 pt-10 text-foreground md:mt-24 md:pt-14">
          <span className="block">We&rsquo;re not your agency.</span>{" "}
          <span className="block text-balance text-primary">
            We&rsquo;re your extended marketing team.
          </span>
        </p>
      </div>
    </section>
  );
};

export default WhyEyeLevelExists;
