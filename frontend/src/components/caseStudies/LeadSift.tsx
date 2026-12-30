"use client";

import { useState, type CSSProperties } from "react";

/**
 * One entry for each of the 225 trial leads. 0 means the child is based in
 * Gwalior. The other 72 drop out, each after its own delay in milliseconds.
 */
const LEADS = [
  0, 531, 0, 0, 0, 547, 663, 0, 0, 0, 0, 482, 0, 0, 0, 351, 0, 148, 0, 0, 689,
  0, 200, 68, 0, 0, 422, 207, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 650, 0, 647, 451,
  0, 282, 188, 0, 0, 0, 364, 0, 0, 0, 0, 446, 0, 602, 0, 0, 328, 649, 0, 0, 571,
  0, 0, 203, 331, 0, 103, 63, 234, 0, 284, 596, 0, 630, 243, 125, 339, 0, 0, 0,
  0, 0, 0, 181, 0, 0, 0, 0, 0, 297, 0, 0, 470, 0, 0, 0, 26, 0, 43, 365, 0, 0,
  84, 0, 0, 292, 0, 691, 0, 0, 0, 0, 334, 0, 0, 18, 0, 0, 330, 295, 0, 0, 0, 0,
  0, 0, 329, 156, 0, 0, 667, 0, 0, 0, 420, 0, 0, 635, 0, 0, 0, 0, 0, 696, 0, 0,
  0, 0, 0, 0, 79, 0, 300, 0, 632, 0, 0, 196, 0, 0, 0, 454, 0, 0, 0, 0, 0, 0,
  299, 0, 0, 0, 0, 0, 139, 0, 0, 0, 256, 0, 0, 390, 0, 0, 613, 0, 162, 0, 339,
  586, 0, 9, 372, 45, 0, 0, 465, 0, 0, 0, 0, 173, 0, 0, 0, 0, 0, 0, 0, 373, 371,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
];
const LOCAL_LEADS = LEADS.filter((delay) => delay === 0).length;

export function LeadSift() {
  const [localOnly, setLocalOnly] = useState(false);
  return (
    <div className={localOnly ? "sift loc" : "sift"}>
      <div className="seg" role="group" aria-label="What to count">
        <button
          type="button"
          aria-pressed={!localOnly}
          onClick={() => setLocalOnly(false)}
        >
          On the dashboard
        </button>
        <button
          type="button"
          aria-pressed={localOnly}
          onClick={() => setLocalOnly(true)}
        >
          Based in Gwalior
        </button>
      </div>
      <div className="balls" aria-hidden="true">
        {LEADS.map((delay, index) =>
          delay ? (
            <i
              key={index}
              className="x"
              style={{ "--d": `${delay}ms` } as CSSProperties}
            />
          ) : (
            <i key={index} />
          ),
        )}
      </div>
      <p className="cnt" aria-live="polite">
        <b>{localOnly ? LOCAL_LEADS : LEADS.length}</b>
        <span>
          {localOnly ? "based in Gwalior" : "leads from the April trial"}
        </span>
      </p>
    </div>
  );
}
