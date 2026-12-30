import { forwardRef, useEffect, useImperativeHandle, useRef, type RefObject } from "react";
import type { Mood } from "@/lib/growth-monster/monster";

export type Point = [number, number];
export interface MascotHandle {
  /** Climb up from behind the edge and wave. `late` skips the start of the climb. */
  peek: (delay?: number, late?: boolean) => void;
  wave: () => void;
}

/** Frames of the About page artwork: climb from 0, wave from 53, then rest (180 to 420 repeats). 46 is half hidden. */
const FPS = 30;
const WAVE = 53;
const REST = 180;
const END = 420;
const HIDE = 46;
/** Centre of the eye, in artwork units. */
const EX = 428;
const EY = 246;

type Art = [typeof import("lottie-web").default, object];
let art: Promise<Art> | undefined;
const loadArt = () =>
  (art ??= Promise.all([
    import("lottie-web/build/player/lottie_light").then((m) => m.default),
    fetch("/animations/about-hero.json").then((r) => {
      if (!r.ok) throw new Error(`The mascot answered ${r.status}`);
      return r.json();
    }),
  ]).catch((err) => {
    art = undefined;
    throw err;
  }));

interface Props {
  /** Plays only while true. The artwork loads the first time it turns true. */
  active: boolean;
  /** With a mood it acts out the chat and never stops. Without one it settles after a few seconds. */
  mood?: Mood;
  /** Where the visitor is typing. The eye follows this before the pointer. */
  caret?: RefObject<Point | null>;
}

/** The EyeLevel mascot resting its hands on the edge of its parent, with an eye that follows the visitor. */
export const PeekMascot = forwardRef<MascotHandle, Props>(function PeekMascot({ active, mood, caret }, handle) {
  const box = useRef<HTMLSpanElement>(null);
  const now = useRef({ active, mood });
  now.current = { active, mood };
  const player = useRef<{ wake: () => void; play: (from: number, delay?: number) => void }>();
  const started = useRef(false);
  started.current ||= active;
  const wanted = started.current;

  useImperativeHandle(handle, () => ({
    peek: (delay = 0, late = false) => player.current?.play(late ? 20 : 0, delay),
    wave: () => player.current?.play(WAVE),
  }));

  useEffect(() => {
    if (!wanted) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let gone = false;
    let movie: import("lottie-web").AnimationItem | undefined;
    let raf = 0;
    let last = 0;
    let frame = 0;
    let drawn = -1;
    let delay = 0;
    let resting = false;
    let pointer: Point | null = null;
    let iris: SVGGraphicsElement | null = null;
    let x = EX;
    let y = EY;

    const lookAt = (t: number): Point | null => {
      const { mood } = now.current;
      if (mood === "thinking") return [EX + Math.sin(t * 2.1) * 26, EY - 24 + Math.cos(t * 4.2) * 4];
      if (mood === "talking") return [EX + 8 + Math.sin(t * 3.4) * 12, EY + 27];
      if (mood === "sorry") return [EX, EY + 8];
      const target = caret?.current ?? pointer;
      const matrix = target && (iris?.parentNode as SVGGraphicsElement | null)?.getScreenCTM();
      if (!matrix) return null;
      const p = new DOMPoint(...target).matrixTransform(matrix.inverse());
      const length = Math.hypot(p.x - EX, p.y - EY, 248);
      return [EX + (34 * (p.x - EX)) / length, EY + (29 * (p.y - EY)) / length];
    };

    const tick = (time: number) => {
      raf = 0;
      if (!movie || !now.current.active || still.matches) return;
      const dt = Math.max(0, Math.min((time - last) / 1000, 0.08));
      last = time;
      const hiding = now.current.mood === "sorry";
      let settled = false;
      delay -= dt;
      if (delay <= 0) {
        if (hiding) frame += (HIDE - frame) * (1 - Math.exp(-dt * 9));
        else if (!resting) frame += FPS * dt;
        if (frame >= END) {
          frame = REST;
          resting = !now.current.mood;
        }
        if (Math.floor(frame) !== drawn) {
          drawn = Math.floor(frame);
          movie.goToAndStop(drawn, true);
        }
        const own = iris?.transform.baseVal.numberOfItems ? iris.transform.baseVal.getItem(0).matrix : null;
        if (iris && own) {
          const [tx, ty] = ((frame >= WAVE || hiding) && lookAt(time / 1000)) || [own.e, own.f];
          const mix = 1 - Math.exp(-dt * 13);
          x += (tx - x) * mix;
          y += (ty - y) * mix;
          iris.style.transform = `translate(${x}px, ${y}px)`;
          settled = Math.hypot(tx - x, ty - y) < 0.2;
        }
      }
      if (!(resting && settled)) raf = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (raf || !movie || still.matches || !now.current.active) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const play = (from: number, wait = 0) => {
      if (still.matches) return;
      frame = from;
      drawn = -1;
      delay = wait;
      resting = false;
      movie?.goToAndStop(from, true);
      wake();
    };
    const steer = (event: PointerEvent) => {
      pointer = [event.clientX, event.clientY];
      wake();
    };
    const onStill = () => {
      if (still.matches) movie?.goToAndStop(REST, true);
      else wake();
    };
    player.current = { wake, play };

    window.addEventListener("pointermove", steer, { passive: true });
    window.addEventListener("pointerdown", steer, { passive: true });
    still.addEventListener("change", onStill);

    loadArt()
      .then(([lottie, animationData]) => {
        if (gone || !box.current) return;
        movie = lottie.loadAnimation({
          container: box.current,
          renderer: "svg",
          loop: false,
          autoplay: false,
          animationData: structuredClone(animationData), // the player changes what it is given
          rendererSettings: { preserveAspectRatio: "xMidYMax meet" },
        });
        movie.goToAndStop(still.matches ? REST : frame, true);
        iris = box.current.querySelector<SVGGraphicsElement>("#eye-gaze");
        wake();
      })
      .catch((err) => console.error("Failed to load the chat mascot:", err)); // the chat works without it

    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", steer);
      window.removeEventListener("pointerdown", steer);
      still.removeEventListener("change", onStill);
      movie?.destroy();
      player.current = undefined;
    };
  }, [wanted, caret]);

  useEffect(() => player.current?.wake(), [active, mood]);

  return <span ref={box} className="gm-peek" aria-hidden="true" />;
});
