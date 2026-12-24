"use client";

import { useEffect, useRef, useState } from "react";
import ClientLottie, { type ClientLottieRef } from "./ClientLottie";

interface MascotProps {
  /** Path under /animations, without .json. */
  name: string;
  className?: string;
}

/**
 * A decorative mascot animation. The file loads only when the mascot is close
 * to the screen, plays only while it is visible, and stays on a still frame
 * for people who have reduced motion turned on.
 */
export function Mascot({ name, className = "" }: MascotProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const lottieRef = useRef<ClientLottieRef>(null);
  const isVisible = useRef(false);
  const [isNear, setIsNear] = useState(false);
  const [data, setData] = useState<unknown>(null);

  const sync = () => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) lottieRef.current?.goToAndStop(0, true);
    else if (isVisible.current) lottieRef.current?.play();
    else lottieRef.current?.pause();
  };

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsNear(true);
        near.disconnect();
      },
      { rootMargin: "600px 0px" },
    );
    const visible = new IntersectionObserver(([entry]) => {
      isVisible.current = entry.isIntersecting;
      sync();
    });
    near.observe(box);
    visible.observe(box);
    return () => {
      near.disconnect();
      visible.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!isNear) return;
    let cancelled = false;
    fetch(`/animations/${name}.json`)
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.json();
      })
      .then((json) => {
        if (!cancelled) setData(json);
      })
      .catch((err) => console.error(`Failed to load mascot ${name}:`, err));
    return () => {
      cancelled = true;
    };
  }, [isNear, name]);

  return (
    <div
      ref={boxRef}
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      {data ? (
        <ClientLottie
          lottieRef={lottieRef}
          animationData={data}
          autoplay={false}
          loop
          onDOMLoaded={sync}
        />
      ) : null}
    </div>
  );
}
