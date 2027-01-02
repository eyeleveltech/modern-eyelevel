"use client";

import { ChevronRight } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { institutes } from "@/data/industries/education";
import { Photo } from "./Photo";

/** The selected institute opens beside the list. All four panels stay in the HTML. */
export function InstituteTabs() {
  const [active, setActive] = useState(0);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent) => {
    const last = institutes.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowDown: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      ArrowUp: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabsRef.current[next]?.focus();
  };

  return (
    <div className="explorer">
      <div
        className="choices"
        role="tablist"
        aria-label="Type of institute"
        aria-orientation="vertical"
        onKeyDown={onKeyDown}
      >
        {institutes.map(({ id, name }, index) => (
          <button
            key={id}
            ref={(element) => {
              tabsRef.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`tab-${id}`}
            aria-controls={`panel-${id}`}
            aria-selected={active === index}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
          >
            {name}
            <ChevronRight aria-hidden="true" />
          </button>
        ))}
      </div>
      {institutes.map((institute, index) => (
        <article
          key={institute.id}
          className="institute"
          role="tabpanel"
          id={`panel-${institute.id}`}
          aria-labelledby={`tab-${institute.id}`}
          tabIndex={0}
          hidden={active !== index}
        >
          <Photo
            name={institute.image}
            alt={institute.alt}
            sizes="(max-width: 860px) 92vw, (max-width: 1280px) 52vw, 650px"
          />
          <div className="institute-copy">
            <h3>{institute.question}</h3>
            <dl>
              <div>
                <dt>Who decides</dt>
                <dd>{institute.whoDecides}</dd>
              </div>
              <div>
                <dt>What we show</dt>
                <dd>
                  <ul>
                    {institute.whatWeShow.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div>
                <dt>Where we show it</dt>
                <dd>{institute.whereWeShow}</dd>
              </div>
            </dl>
          </div>
        </article>
      ))}
    </div>
  );
}
