"use client";

import { useEffect, useRef, useState } from "react";
import { Mascot } from "@/components/shared/Mascot";

/** demo: he plays by himself. live: the visitor plays. over: he hit a block. */
type Mode = "demo" | "live" | "over";

const newRun = (blocks: [number, number]) => ({
  blocks,
  height: 0,
  speed: 0,
  score: 0,
});

/** A small real game for the game development service. Sizes are in cqw. */
export function JumpGame() {
  const boxRef = useRef<HTMLDivElement>(null);
  const run = useRef(newRun([70, 130]));
  const modeRef = useRef<Mode>("demo");
  const [mode, setMode] = useState<Mode>("demo");
  const [score, setScore] = useState(0);

  const changeMode = (next: Mode) => {
    modeRef.current = next;
    setMode(next);
  };

  const jump = () => {
    if (run.current.height <= 0) run.current.speed = 88;
  };

  const tap = () => {
    if (modeRef.current === "live") return jump();
    run.current = newRun([85, 145]);
    setScore(0);
    changeMode("live");
  };

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const player = box.querySelector<HTMLElement>(".run");
    const blocks = box.querySelectorAll<HTMLElement>(".blk");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let isVisible = false;
    let last = 0;
    let frame = 0;

    const step = (seconds: number) => {
      const state = run.current;
      if (state.height > 0 || state.speed > 0) {
        state.speed -= 230 * seconds;
        state.height = Math.max(0, state.height + state.speed * seconds);
        if (!state.height) state.speed = 0;
      }
      const live = modeRef.current === "live";
      const pace = live ? 34 + Math.min(26, state.score * 1.6) : 32;
      state.blocks.forEach((position, index) => {
        let next = position - pace * seconds;
        if (next < -9) {
          state.score += 1;
          setScore(state.score);
          const other = state.blocks[1 - index];
          next = Math.max(other, 60) + 44 + Math.random() * 24;
        }
        state.blocks[index] = next;
        if (!live && next < 38 && next > 33) jump();
        if (live && next < 27 && next + 8 > 19 && state.height < 7) {
          changeMode("over");
        }
      });
      if (player)
        player.style.transform = `translateY(${(-state.height).toFixed(2)}cqw)`;
      blocks.forEach((block, index) => {
        block.style.transform = `translateX(${state.blocks[index].toFixed(2)}cqw)`;
      });
    };

    const tick = (time: number) => {
      const seconds = last ? Math.min(40, time - last) / 1000 : 0;
      last = time;
      // With reduced motion on, nothing moves until the visitor starts a game.
      const paused =
        modeRef.current === "over" || (still && modeRef.current === "demo");
      if (isVisible && !paused) step(seconds);
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      last = 0;
      if (isVisible) frame = requestAnimationFrame(tick);
    });
    observer.observe(box);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="im p-game" ref={boxRef}>
      <i className="cl" />
      <i className="cl b" />
      <div className="run">
        <Mascot
          name="home/box"
          poster="/home/mascots/box.webp"
          className="mon"
        />
      </div>
      <i className="blk" />
      <i className="blk" />
      <span className="score" aria-hidden="true">
        {score}
      </span>
      {mode !== "live" && (
        <span className="tip">
          {mode === "over" ? "Tap to try again" : "Tap to play"}
        </span>
      )}
      <button
        type="button"
        aria-label="Play: tap to jump over the blocks"
        onClick={tap}
      />
    </div>
  );
}
