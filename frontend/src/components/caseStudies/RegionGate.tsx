"use client";

import { useState } from "react";

const REGIONS = [
  {
    side: "g1",
    label: "International",
    place: "Dubai",
    text: "Off-plan homes from developers like EMAAR, DAMAC and Ellington",
  },
  {
    side: "g2",
    label: "Domestic",
    place: "India",
    text: "Villas, farmland and franchise units",
  },
];

/** The region choice from the first screen of vilaasaestates.com. */
export function RegionGate() {
  const [picked, setPicked] = useState("");
  return (
    <div className="gate">
      {REGIONS.map(({ side, label, place, text }) => (
        <button
          key={place}
          type="button"
          className={side}
          aria-pressed={picked === place}
          onClick={() => setPicked(place)}
        >
          <b>{label}</b>
          <span>{place}</span>
          <em>{text}</em>
        </button>
      ))}
    </div>
  );
}
