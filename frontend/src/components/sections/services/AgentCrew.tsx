"use client";

import Link from "next/link";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { agents, starService } from "@/data/serviceCatalog";
import { AddToList } from "./PickList";

const INK = {
  stroke: "#0a0a0a",
  strokeWidth: 6,
  strokeLinejoin: "round",
  strokeLinecap: "round",
} as const;

/** Body colour and the thing each robot holds, by agent id. */
const ROBOTS: Record<string, { colour: string; holds: ReactNode }> = {
  "hr-and-recruitment-agent": {
    colour: "#fff",
    holds: (
      <>
        <rect
          x="146"
          y="120"
          width="46"
          height="60"
          rx="6"
          fill="#fff"
          {...INK}
        />
        <circle cx="169" cy="138" r="6" fill="#0a0a0a" />
        <path d="M158 156h22M158 167h14" {...INK} />
      </>
    ),
  },
  "ai-crm-agent": {
    colour: "#9fd06a",
    holds: (
      <>
        <rect
          x="138"
          y="132"
          width="58"
          height="40"
          rx="8"
          fill="#e2fea5"
          {...INK}
        />
        <path d="M150 147h34M150 159h18" {...INK} />
      </>
    ),
  },
  "lead-generation-agent": {
    colour: "#fcfac2",
    holds: (
      <>
        <rect
          x="138"
          y="130"
          width="58"
          height="42"
          rx="7"
          fill="#fff"
          {...INK}
        />
        <path d="M141 135l26 20 26-20" fill="none" {...INK} />
      </>
    ),
  },
  "finance-operations-agent": {
    colour: "#8fc7b0",
    holds: (
      <>
        <circle cx="168" cy="150" r="26" fill="#ffd21f" {...INK} />
        <path
          d="M158 140h20M158 149h20M160 140c16 0 16 17 0 17l14 10"
          fill="none"
          {...INK}
          strokeWidth={4.5}
        />
      </>
    ),
  },
  "social-media-marketing-agent": {
    colour: "#fff",
    holds: (
      <path
        d="M168 176c-34-22-28-46-12-46 8 0 12 8 12 8s4-8 12-8c16 0 22 24-12 46z"
        fill="#ff5a4d"
        {...INK}
      />
    ),
  },
  "seo-aeo-and-geo-agent": {
    colour: "#9fd06a",
    holds: (
      <>
        <path d="M176 164l16 18" {...INK} />
        <circle cx="164" cy="146" r="22" fill="#cdefff" {...INK} />
      </>
    ),
  },
};

const MOUTHS = [
  <path key="smile" d="M80 126q20 12 40 0" fill="none" {...INK} />,
  <path key="line" d="M84 128h32" {...INK} />,
  <path
    key="open"
    d="M84 122h32q-2 16-16 16t-16-16z"
    fill="#0a0a0a"
    {...INK}
  />,
];

function Robot({ id, index }: { id: string; index: number }) {
  const { colour, holds } = ROBOTS[id];
  return (
    <svg
      className="bot"
      viewBox="0 0 210 226"
      aria-hidden="true"
      style={{ "--d": `${index * -0.7}s` } as CSSProperties}
    >
      <g className="bb">
        {index % 2 === 0 ? (
          <>
            <path d="M100 38V16" {...INK} />
            <circle cx="100" cy="12" r="8" fill="#ffd21f" {...INK} />
          </>
        ) : (
          <>
            <path d="M72 40L60 16M128 40l12-24" {...INK} />
            <circle cx="59" cy="13" r="7" fill="#ffd21f" {...INK} />
            <circle cx="141" cy="13" r="7" fill="#ffd21f" {...INK} />
          </>
        )}
        <path d="M62 166q-26 4-28 28M138 166q16 2 26-10" fill="none" {...INK} />
        <rect
          x="60"
          y="150"
          width="80"
          height="58"
          rx="18"
          fill={colour}
          {...INK}
        />
        <circle cx="100" cy="178" r="7" fill="#0a0a0a" />
        <rect
          x="30"
          y="38"
          width="140"
          height="106"
          rx="38"
          fill={colour}
          {...INK}
        />
        <g className="ey">
          <circle cx="100" cy="86" r="29" fill="#fff" {...INK} />
          <g className="pu">
            <circle cx="100" cy="86" r="14" fill="#0a0a0a" />
            <circle cx="105" cy="80" r="4.5" fill="#fff" />
          </g>
        </g>
        {MOUTHS[index % MOUTHS.length]}
        {holds}
      </g>
      <path d="M80 208v14M120 208v14" {...INK} />
    </svg>
  );
}

const AgentCrew = () => {
  const crewRef = useRef<HTMLUListElement>(null);

  // The robots look at the pointer.
  useEffect(() => {
    const crew = crewRef.current;
    if (!crew) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const pupils = [...crew.querySelectorAll<SVGGElement>(".pu")];
    const look = (event: PointerEvent) => {
      const box = crew.getBoundingClientRect();
      if (box.bottom < 0 || box.top > window.innerHeight) return;
      for (const pupil of pupils) {
        const eye = pupil.parentElement?.getBoundingClientRect();
        if (!eye) continue;
        const x = event.clientX - eye.left - eye.width / 2;
        const y = event.clientY - eye.top - eye.height / 2;
        const distance = Math.hypot(x, y) || 1;
        const reach = Math.min(11, distance / 12) / distance;
        pupil.style.transform = `translate(${(x * reach).toFixed(1)}px, ${(y * reach).toFixed(1)}px)`;
      }
    };
    window.addEventListener("pointermove", look, { passive: true });
    return () => window.removeEventListener("pointermove", look);
  }, []);

  return (
    <section className="sheet limebg round crew" id="agentic-ai">
      <div className="wrap">
        <div className="head">
          <h2>{starService.name}</h2>
          <p>{starService.intro}</p>
        </div>
        <ul className="agents" ref={crewRef}>
          {agents.map(({ id, name, whatItDoes }, index) => (
            <li key={id}>
              <Link href={`${starService.href}#${id}`}>
                <Robot id={id} index={index} />
                <span className="step">
                  <b>{name}</b>
                  <span>{whatItDoes}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="acts">
          <Link className="btn" href={starService.href}>
            See {starService.name}
          </Link>
          <AddToList name={starService.name} />
        </div>
      </div>
    </section>
  );
};

export default AgentCrew;
