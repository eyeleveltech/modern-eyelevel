"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Mascot } from "@/components/shared/Mascot";

const LETTERS = ["h", "i", "r", "e"];
/** The labels he drops on the letters, one set for each time he crosses. */
const LABELS = [
  ["Ads", "SEO", "Social", "Events"],
  ["Web", "Video", "Apps", "Games"],
  ["Agents", "ChatGPT", "Bots", "CRM"],
];
const CROSSING_MS = 6800;
const TURN_MS = 350;

const ServicesHero = () => {
  const stageRef = useRef<HTMLDivElement>(null);
  const walkerRef = useRef<HTMLDivElement>(null);

  // He walks along HIRE and drops a service label on each letter as he passes.
  useEffect(() => {
    const stage = stageRef.current;
    const walker = walkerRef.current;
    if (!stage || !walker) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const letters = [...stage.querySelectorAll<HTMLElement>(".fire i")];
    const tags = [...stage.querySelectorAll<HTMLElement>(".tag")];
    let half = 0;
    let centres: number[] = [];
    let x = 0;
    let direction = 1;
    let crossing = 1;
    let wait = 0;
    let last = 0;
    let isVisible = true;
    let frame = 0;

    const measure = () => {
      const middle = window.innerWidth / 2;
      const width = walker.offsetWidth;
      const end = letters[letters.length - 1].getBoundingClientRect().right;
      half = Math.min(end - middle, middle - width / 2) - width * 0.12;
      centres = letters.map((letter) => {
        const box = letter.getBoundingClientRect();
        const centre = box.left + box.width / 2 - middle;
        return Math.max(-half, Math.min(half, centre));
      });
    };

    const dropLabel = (index: number) => {
      const tag = tags[index];
      tag.dataset.t = LABELS[crossing % LABELS.length][index];
      tag.classList.remove("pop");
      void tag.offsetWidth; // Restarts the animation.
      tag.classList.add("pop");
    };

    const step = (elapsed: number) => {
      if (wait > 0) {
        wait -= elapsed;
        return;
      }
      const before = x;
      x += (direction * elapsed * half * 2) / CROSSING_MS;
      centres.forEach((centre, index) => {
        if ((before - centre) * (x - centre) <= 0 && before !== x) {
          dropLabel(index);
        }
      });
      if (Math.abs(x) >= half) {
        x = direction * half;
        direction = -direction;
        crossing += 1;
        wait = TURN_MS;
      }
      walker.style.transform = `translateX(${x.toFixed(1)}px) scaleX(${direction})`;
    };

    const tick = (time: number) => {
      const elapsed = last ? Math.min(50, time - last) : 0;
      last = time;
      if (isVisible) step(elapsed);
      frame = requestAnimationFrame(tick);
    };

    measure();
    x = -half;
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    observer.observe(stage);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", measure);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="hero2 h1 hire">
      <div className="stage" ref={stageRef}>
        <div className="walk">
          <div className="mon" ref={walkerRef}>
            <Mascot
              name="home/box"
              poster="/home/mascots/box.webp"
              priority
              className="absolute inset-0"
            />
          </div>
        </div>
        <h1>
          <span className="fire">
            {LETTERS.map((letter, index) => (
              <i key={letter}>
                {letter}
                <b
                  className="tag"
                  data-t={LABELS[0][index]}
                  aria-hidden="true"
                />
              </i>
            ))}
          </span>{" "}
          <span className="rest">
            the whole{" "}
            <span className="ag">
              team
              <svg
                className="ul"
                viewBox="0 0 400 12"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M2 7C70 2 130 3 200 6s130 5 198 0" />
              </svg>
            </span>
          </span>{" "}
          <span className="kw">
            Digital marketing, AI video and technology services
          </span>
        </h1>
        <p className="sub">
          Hire us for one service or combine several. One Chennai team plans and
          does the work for all 12.
        </p>
        <div className="acts">
          <Link className="btn" href="/booking">
            Book a free 30-minute call
          </Link>
          <a className="txtlink" href="#agentic-ai">
            See all 12 services
          </a>
        </div>
      </div>
    </div>
  );
};

export default ServicesHero;
