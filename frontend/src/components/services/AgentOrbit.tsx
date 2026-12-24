"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { agents } from "@/data/serviceCatalog";
import { agentIcons } from "./agentIcons";
import { PeekingMascot } from "./PeekingMascot";

const RADIUS = 41;
const round = (value: number) => Number(value.toFixed(3));

const nodes = agents.map((agent, idx) => {
  const angle = (idx / agents.length) * Math.PI * 2 - Math.PI / 2;
  return {
    ...agent,
    x: round(Math.cos(angle)),
    y: round(Math.sin(angle)),
  };
});

interface AgentOrbitProps {
  className?: string;
  /** Lights this agent instead of passing the work round the ring. */
  active?: number | null;
}

/**
 * The six agents around the mascot. The work passes from one to the next and
 * the mascot watches it go round. Decorative: the page lists the agents in text.
 */
export function AgentOrbit({ className = "", active = null }: AgentOrbitProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [turn, setTurn] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const held = active ?? hovered;

  useEffect(() => {
    const box = boxRef.current;
    if (!box || reduce || held !== null) return;
    let timer: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer);
      if (entry.isIntersecting) {
        timer = window.setInterval(() => setTurn((now) => now + 1), 1500);
      }
    });
    observer.observe(box);
    return () => {
      window.clearInterval(timer);
      observer.disconnect();
    };
  }, [reduce, held]);

  const current = held ?? turn % nodes.length;

  return (
    <div
      ref={boxRef}
      aria-hidden="true"
      className={`relative aspect-square select-none ${className}`}
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" fill="none">
        <circle
          cx="50"
          cy="50"
          r={RADIUS}
          stroke="currentColor"
          strokeWidth="0.5"
          strokeDasharray="1.2 2.2"
          strokeLinecap="round"
          className="text-primary/45"
        />
        {nodes.map((node, idx) => (
          <line
            key={node.id}
            x1={50 + node.x * 21}
            y1={50 + node.y * 21}
            x2={50 + node.x * RADIUS}
            y2={50 + node.y * RADIUS}
            stroke="currentColor"
            strokeWidth="0.7"
            strokeLinecap="round"
            className={`transition-colors duration-500 ${
              idx === current ? "text-primary" : "text-primary/15"
            }`}
          />
        ))}
      </svg>

      <div className="absolute inset-[27%] overflow-hidden rounded-full border border-primary/30 bg-background">
        <PeekingMascot
          gaze={nodes[current]}
          className="absolute inset-x-[12%] bottom-0 w-[76%]"
        />
      </div>

      {nodes.map((node, idx) => {
        const Icon = agentIcons[node.icon];
        const isCurrent = idx === current;

        return (
          <span
            key={node.id}
            onPointerEnter={() => setHovered(idx)}
            onPointerLeave={() => setHovered(null)}
            style={{
              left: `${round(50 + node.x * RADIUS)}%`,
              top: `${round(50 + node.y * RADIUS)}%`,
            }}
            className={`absolute flex h-[17%] w-[17%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 transition-[background-color,color,border-color,scale] duration-500 ease-out ${
              isCurrent
                ? "border-primary bg-primary text-forest-deep [scale:1.14]"
                : "border-primary/35 bg-forest-deep text-primary"
            }`}
          >
            <Icon className="h-[44%] w-[44%]" strokeWidth={1.75} />
          </span>
        );
      })}
    </div>
  );
}
