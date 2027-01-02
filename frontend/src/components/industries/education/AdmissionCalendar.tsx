"use client";

import { useEffect, useState } from "react";
import {
  admissionMonths,
  phases,
  seasons,
  type PhaseId,
} from "@/data/industries/education";

const short = (month: string) => month.slice(0, 3);
const compactMonths = [
  "Au", "Se", "Oc", "No", "De", "Ja", "Fe", "Mr", "Ap", "My", "Jn", "Jl",
];

/** The phases of one institute with the months each one covers. */
const withMonths = (spans: (typeof seasons)[number]["spans"]) => {
  let start = 0;
  return spans.map(({ phase, months }) => {
    const first = start;
    const last = start + months - 1;
    start += months;
    return {
      phase,
      first,
      last,
      months,
      name: phases.find(({ id }) => id === phase)!.name,
      dates:
        first === last
          ? short(admissionMonths[first])
          : `${short(admissionMonths[first])} to ${short(admissionMonths[last])}`,
    };
  });
};

const rows = seasons.map(({ name, spans }) => ({
  name,
  spans: withMonths(spans),
}));

/** The admission year. Picking a month marks what each institute should be doing then. */
export function AdmissionCalendar() {
  const [month, setMonth] = useState<number | null>(null);

  // Opens on today's month. Set after loading, because the page is built earlier.
  useEffect(() => {
    setMonth((new Date().getMonth() + 5) % 12);
  }, []);

  const isOn = (span: { first: number; last: number }) =>
    month !== null && span.first <= month && month <= span.last;
  const activePhases = new Set<PhaseId>(
    rows.flatMap(({ spans }) => spans.filter(isOn).map(({ phase }) => phase)),
  );

  return (
    <>
      <div className="year">
        <div className="months" role="group" aria-label="Pick a month">
          {admissionMonths.map((name, index) => (
            <button
              key={name}
              type="button"
              aria-label={name}
              aria-pressed={month === index}
              onClick={() => setMonth(index)}
            >
              <span>{short(name)}</span>
              <span className="compact-month">{compactMonths[index]}</span>
            </button>
          ))}
        </div>
        {rows.map(({ name, spans }) => (
          <div className="season" key={name}>
            <h3>{name}</h3>
            <ul>
              {spans.map((span) => (
                <li
                  key={span.first}
                  className={`ph-${span.phase}${isOn(span) ? " on" : ""}`}
                  data-months={span.months}
                  style={{ gridColumn: `span ${span.months}` }}
                >
                  <b>{span.name}</b>
                  <span>{span.dates}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="phases">
        {phases.map(({ id, name, text }) => (
          <div
            key={id}
            className={`ph-${id}${activePhases.has(id) ? " on" : ""}`}
          >
            <h3>{name}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </>
  );
}
