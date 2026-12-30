"use client";

import { useState } from "react";

const YEARS = [1950, 1955, 1960, 1965, 1970, 1975, 1980, 1985];

/** The approved portraits of T.V. Ramasubbaiyer, five years apart. */
export function AgeSlider() {
  const [index, setIndex] = useState(0);
  return (
    <div className="age">
      <div
        className="face"
        role="img"
        aria-label="Eight reconstructed black-and-white portraits of T.V. Ramasubbaiyer, from 1950 to 1985, made from his India Post stamp painting."
      >
        {YEARS.map((year, position) => (
          <img
            key={year}
            className={position === index ? "on" : undefined}
            src={`/case-studies/img/din-${year}.webp`}
            width={308}
            height={300}
            alt=""
            loading="lazy"
          />
        ))}
        <output htmlFor="portrait-year">{YEARS[index]}</output>
      </div>
      <div>
        <div className="tx">
          <h3>Built the face from the stamp.</h3>
          <p>
            We took face references from the stamp painting and made a character
            reference sheet for him. Before any scene was shot, Dinamalar
            approved a straight-facing portrait of him for every five years from
            1950 to 1985.
          </p>
        </div>
        <label htmlFor="portrait-year">Move through the years</label>
        <input
          type="range"
          id="portrait-year"
          min={0}
          max={YEARS.length - 1}
          step={1}
          value={index}
          aria-valuetext={String(YEARS[index])}
          onChange={(event) => setIndex(Number(event.target.value))}
        />
        <ol aria-hidden="true">
          {YEARS.map((year) => (
            <li key={year}>{year}</li>
          ))}
        </ol>
        <p className="cap">
          The age sheet Dinamalar approved before production, 1950 to 1985.
        </p>
      </div>
    </div>
  );
}
