"use client";

import { useEffect, useRef } from "react";

const MAX_LOOK = 11;

/**
 * The EyeLevel mascot peeking over the enquiry form. Its eye follows the
 * pointer, and looks down at whichever field you are filling in.
 */
export function PeekingMascot({
  className = "",
  gaze,
}: {
  className?: string;
  /** Direction to look in (-1 to 1 each way), instead of at the pointer. */
  gaze?: { x: number; y: number };
}) {
  const svgRef = useRef<SVGSVGElement>(null);
  const irisRef = useRef<SVGGElement>(null);

  const isGuided = Boolean(gaze);

  useEffect(() => {
    if (isGuided) return;
    let frame = 0;

    const lookAt = (x: number, y: number) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = svgRef.current?.getBoundingClientRect();
        if (!box || !irisRef.current) return;
        const dx = x - (box.left + box.width / 2);
        const dy = y - (box.top + box.height * 0.55);
        const distance = Math.hypot(dx, dy) || 1;
        const reach = Math.min(1, distance / 160) * MAX_LOOK;
        irisRef.current.style.transform = `translate(${(dx / distance) * reach}px, ${(dy / distance) * reach}px)`;
      });
    };

    const onPointerMove = (event: PointerEvent) =>
      lookAt(event.clientX, event.clientY);
    const onFocusIn = (event: FocusEvent) => {
      if (!(event.target instanceof HTMLElement)) return;
      const box = event.target.getBoundingClientRect();
      lookAt(box.left + box.width / 2, box.top + box.height / 2);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("focusin", onFocusIn);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("focusin", onFocusIn);
    };
  }, [isGuided]);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 140 104"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <g fill="none" stroke="#0a0a0a" strokeWidth="4" strokeLinecap="round">
        <path d="M62 22C58 12 50 7 43 8" />
        <path d="M76 21C79 11 87 5 95 7" />
      </g>
      <path
        d="M12 110C12 52 32 20 70 20s58 32 58 90Z"
        fill="#FFD91A"
        stroke="#0a0a0a"
        strokeWidth="4"
      />
      <g className="peeking-mascot-eye">
        <circle cx="70" cy="62" r="29" fill="#fff" stroke="#0a0a0a" strokeWidth="4" />
        <g
          ref={irisRef}
          style={
            gaze && {
              transform: `translate(${gaze.x * MAX_LOOK}px, ${gaze.y * MAX_LOOK}px)`,
            }
          }
          className={`motion-safe:transition-transform motion-safe:ease-out ${
            gaze ? "motion-safe:duration-500" : "motion-safe:duration-150"
          }`}
        >
          <circle cx="70" cy="62" r="15" fill="#5B3417" />
          <circle cx="70" cy="62" r="9" fill="#0a0a0a" />
          <circle cx="75" cy="56" r="4" fill="#fff" />
        </g>
      </g>
    </svg>
  );
}
