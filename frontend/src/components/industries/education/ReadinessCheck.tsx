"use client";

import { useState } from "react";
import { readinessChecks, readinessMessage } from "@/data/industries/education";

/** The checklist updates the score and the advice alongside it. */
export function ReadinessCheck() {
  const [ticked, setTicked] = useState<ReadonlySet<number>>(() => new Set());

  const toggle = (index: number) =>
    setTicked((current) => {
      const next = new Set(current);
      if (!next.delete(index)) next.add(index);
      return next;
    });

  return (
    <div className="wrap g">
      <div className="score">
        <h2>Is your institute ready for admissions?</h2>
        <p>Tick what you already have.</p>
        <div className="readiness-card">
          <div className="board" role="status" aria-atomic="true">
            <p className="count">
              <b>{ticked.size}</b> of {readinessChecks.length}
            </p>
            <p>{readinessMessage(ticked.size)}</p>
          </div>
          <progress
            aria-label="Admissions readiness"
            value={ticked.size}
            max={readinessChecks.length}
          />
        </div>
        <a className="btn" href="#form">
          Plan my admissions
        </a>
      </div>
      <div className="checks">
        {readinessChecks.map((check, index) => (
          <label key={check}>
            <input
              type="checkbox"
              checked={ticked.has(index)}
              onChange={() => toggle(index)}
            />
            <span>{check}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
