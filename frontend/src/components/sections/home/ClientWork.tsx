"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServiceSectionHeading } from "@/components/services/ServiceSectionHeading";

const projects = [
  {
    client: "Tamil Nadu Pickleball Association",
    slug: "tnpa-social-media",
    text: "We ran Instagram through Season 2 of its TNPPL league, live from Express Avenue, Chennai. 3.7 million views on TNPA\u2019s own reels.",
  },
  {
    client: "Dinamalar at 75",
    slug: "dinamalar-ai-film",
    text: "We made a 23-minute AI film on the paper\u2019s founder from one stamp painting. It premiered at the 75th anniversary in Chennai.",
  },
  {
    client: "Da One Sports, Gwalior",
    slug: "da-one-sports",
    text: "We ran Meta lead ads for Shikhar Dhawan\u2019s new cricket centre. One campaign brought in 1,283 parent enquiries.",
  },
  {
    client: "Vilaasa Estates",
    slug: "vilaasa-estates",
    text: "We built a luxury property website for Dubai and India, with three currencies and OTP-verified enquiries.",
  },
];

/** Shows the still, and plays a short silent clip while the mouse is on it. */
function ProjectCard({ client, slug, text }: (typeof projects)[number]) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const start = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // play() is refused if the pointer leaves before the clip has loaded.
    videoRef.current?.play().catch(() => undefined);
  };
  const stop = () => {
    setIsPlaying(false);
    videoRef.current?.pause();
  };

  return (
    <Link
      href={`/case-studies/${slug}`}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") start();
      }}
      onPointerLeave={stop}
      onFocus={(event) => {
        if (event.currentTarget.matches(":focus-visible")) start();
      }}
      onBlur={stop}
      className="group block rounded-[2rem] outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-8 focus-visible:ring-offset-forest-deep"
    >
      <span className="relative block aspect-video overflow-hidden rounded-[2rem] bg-secondary">
        <img
          loading="lazy"
          src={`/case-studies/${slug}-thumb.jpg`}
          alt=""
          className="h-full w-full object-cover"
        />
        <video
          ref={videoRef}
          src={`/case-studies/previews/${slug}.mp4`}
          preload="none"
          muted
          loop
          playsInline
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setIsPlaying(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
            isPlaying ? "opacity-100" : "opacity-0"
          }`}
        />
      </span>
      <span className="mt-6 flex items-start justify-between gap-6">
        <span className="font-dela text-xl uppercase leading-snug text-primary md:text-2xl">
          {client}
        </span>
        <ArrowRight
          aria-hidden="true"
          className="mt-1 h-6 w-6 shrink-0 text-primary motion-safe:transition-transform motion-safe:duration-300 group-hover:translate-x-1.5"
        />
      </span>
      <span className="mt-3 block max-w-[55ch] font-bricolage text-base leading-relaxed text-foreground/80 md:text-lg">
        {text}
      </span>
    </Link>
  );
}

const ClientWork = () => {
  return (
    <section
      id="our-work"
      className="relative scroll-mt-8 bg-forest-deep px-4 py-16 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <ServiceSectionHeading
          heading="What have we done for clients?"
          intro="Here are some recent projects. Each one has the video and the full story behind it."
        />

        <ul className="mt-10 grid gap-12 md:mt-16 md:grid-cols-2 md:gap-x-10 md:gap-y-16 md:pb-20">
          {projects.map((project, idx) => (
            <li
              key={project.slug}
              className={idx % 2 === 1 ? "md:translate-y-20" : undefined}
            >
              <ProjectCard {...project} />
            </li>
          ))}
        </ul>

        <Link
          href="/case-studies"
          className="group mt-12 inline-flex items-center gap-2 font-bricolage text-lg font-semibold text-primary underline-offset-4 hover:underline md:-mt-6"
        >
          See all our work
          <ArrowRight
            aria-hidden="true"
            className="h-5 w-5 motion-safe:transition-transform group-hover:translate-x-1"
          />
        </Link>
      </div>
    </section>
  );
};

export default ClientWork;
