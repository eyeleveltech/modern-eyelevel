"use client";

import { useEffect, useRef } from "react";

const SOURCE = "/animations/about-hero.json";
const FPS = 30;
/** Frames 0–179 play once (peek and wave). Frames 180–419 repeat. */
const LOOP_START = 180;
const LOOP_END = 420;
/** The eye stays on its own path until the wave is under way. */
const TRACK_FROM = 52;
/** Centre of the eye and how far the pupil can move, in artwork units. */
const EYE_X = 428;
const EYE_Y = 246;

/**
 * The mascot peeks over the About headline, waves, then rests its hands on the
 * letters. Its eye follows the pointer, or the last tap on touch screens.
 * With reduced motion it shows one still pose.
 */
export function AboutHeroMascot({ className = "" }: { className?: string }) {
  const boxRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cancelled = false;
    let movie: import("lottie-web").AnimationItem | null = null;
    let raf = 0;
    let ready = false;
    let paused = reduced.matches;
    let onScreen = true;
    let frame = paused ? LOOP_START : 0;
    let last = performance.now();
    let tracking = false;
    let manual = false;
    let px = 0;
    let py = 0;
    let x = EYE_X;
    let y = EYE_Y;
    let touchTimer: ReturnType<typeof setTimeout> | undefined;
    let iris: SVGGraphicsElement | null = null;

    const steer = (event: PointerEvent) => {
      if (!ready || paused) return;
      if (event.pointerType === "touch" && event.type === "pointermove") return;
      px = event.clientX;
      py = event.clientY;
      tracking = true;
      clearTimeout(touchTimer);
      if (event.pointerType === "touch") {
        touchTimer = setTimeout(() => (tracking = false), 1700);
      }
    };
    const leave = (event: PointerEvent) => {
      if (event.pointerType !== "touch") tracking = false;
    };
    const stopTracking = () => (tracking = false);
    const resetClock = () => (last = performance.now());
    const onReducedChange = () => {
      if (!reduced.matches) return;
      paused = true;
      frame = LOOP_START;
      iris?.style.removeProperty("transform");
      movie?.goToAndStop(frame, true);
    };

    const tick = (time: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.max(0, Math.min((time - last) / 1000, 0.08));
      last = time;
      if (!movie || paused || !onScreen || document.hidden) return;

      frame += FPS * dt;
      if (frame >= LOOP_END) frame = LOOP_START + (frame - LOOP_END);
      movie.goToAndStop(frame, true);
      if (!iris) return;

      const raw = iris.transform.baseVal.numberOfItems
        ? iris.transform.baseVal.getItem(0).matrix
        : null;
      if (!raw) return;
      if (frame < TRACK_FROM || (!manual && !tracking)) {
        x = raw.e;
        y = raw.f;
        return;
      }

      let tx = raw.e;
      let ty = raw.f;
      if (tracking) {
        const matrix = (iris.parentNode as SVGGraphicsElement | null)?.getScreenCTM();
        if (!matrix) return;
        const point = new DOMPoint(px, py).matrixTransform(matrix.inverse());
        const dx = point.x - EYE_X;
        const dy = point.y - EYE_Y;
        const length = Math.hypot(dx, dy, 248);
        tx = EYE_X + (34 * dx) / length;
        ty = EYE_Y + (29 * dy) / length;
        manual = true;
      }
      const mix = 1 - Math.exp(-dt * (tracking ? 14 : 8));
      x += (tx - x) * mix;
      y += (ty - y) * mix;
      iris.style.transform = `translate(${x}px, ${y}px)`;
      if (!tracking && Math.hypot(x - tx, y - ty) < 0.18) {
        manual = false;
        iris.style.removeProperty("transform");
      }
    };

    const visible = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      resetClock();
    });
    visible.observe(box);

    window.addEventListener("pointermove", steer, { passive: true });
    window.addEventListener("pointerdown", steer, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("blur", stopTracking);
    document.addEventListener("visibilitychange", resetClock);
    reduced.addEventListener("change", onReducedChange);

    import("lottie-web/build/player/lottie_light")
      .then(({ default: lottie }) => {
        if (cancelled) return;
        movie = lottie.loadAnimation({
          container: box,
          renderer: "svg",
          loop: false,
          autoplay: false,
          path: SOURCE,
          rendererSettings: { preserveAspectRatio: "xMidYMax meet" },
        });
        movie.addEventListener("DOMLoaded", () => {
          if (cancelled || !movie) return;
          ready = true;
          movie.goToAndStop(frame, true);
          iris = box.querySelector<SVGGraphicsElement>("#eye-gaze");
          resetClock();
          raf = requestAnimationFrame(tick);
        });
      })
      .catch((err) => console.error("Failed to load the About mascot:", err));

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      clearTimeout(touchTimer);
      visible.disconnect();
      window.removeEventListener("pointermove", steer);
      window.removeEventListener("pointerdown", steer);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("blur", stopTracking);
      document.removeEventListener("visibilitychange", resetClock);
      reduced.removeEventListener("change", onReducedChange);
      movie?.destroy();
    };
  }, []);

  return (
    <span
      ref={boxRef}
      aria-hidden="true"
      className={`pointer-events-none block aspect-[910/740] overflow-hidden leading-none [&_svg]:block ${className}`}
    />
  );
}
