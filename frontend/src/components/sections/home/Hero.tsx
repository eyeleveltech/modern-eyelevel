"use client";

import { useState } from "react";
import Link from "next/link";
import { Mascot } from "@/components/shared/Mascot";
import s from "./Home.module.css";

/** Frames of the "enforce" animation where he fires. Each one puts a hole in a letter. */
const SHOTS = [236, 250, 264, 278];

const Hero = () => {
  const [holes, setHoles] = useState(0);
  const [isKicking, setIsKicking] = useState(false);

  const onFrame = (frame: number) => {
    setHoles(SHOTS.filter((shot) => frame >= shot).length);
    setIsKicking(SHOTS.some((shot) => frame >= shot && frame < shot + 5));
  };

  return (
    <section className={s.hero}>
      <p className={s.where}>Full-service AI-powered growth studio, Chennai</p>
      <Mascot
        name="home/enforce"
        poster="/home/mascots/enforce.webp"
        priority
        onFrame={onFrame}
        className={s.shooter}
      />
      <h1 aria-label="Fire your ad agency">
        <span className={`${s.fire} ${isKicking ? s.kick : ""}`}>
          {[..."Fire"].map((letter, idx) => (
            <i key={letter}>
              {letter}
              <svg
                viewBox="0 0 40 40"
                aria-hidden="true"
                className={`${s.hole} ${idx < holes ? s.hit : ""}`}
              >
                <path d="M20 1l4 8 9-4-3 9 9 5-9 4 4 9-9-3-4 10-5-9-9 4 4-9-10-5 10-4-4-9 9 4z" />
                <circle cx="20" cy="20" r="7.5" />
              </svg>
            </i>
          ))}
        </span>{" "}
        <span className={s.rest}>
          your ad{" "}
          <span className={s.agency}>
            agency
            <svg
              viewBox="0 0 400 12"
              preserveAspectRatio="none"
              aria-hidden="true"
              className={s.underline}
            >
              <path d="M2 7C70 2 130 3 200 6s130 5 198 0" />
            </svg>
          </span>
        </span>
      </h1>
      <p className={s.sub}>
        Not an agency you manage. Your extended marketing team. Built to grow
        you, not to bill you.
      </p>
      <div className={s.acts}>
        <Link href="/booking" className={s.btn}>
          Book a free 30-min diagnostic
        </Link>
        <a href="#work" className={s.txtlink}>
          See our work
        </a>
      </div>
    </section>
  );
};

export default Hero;
