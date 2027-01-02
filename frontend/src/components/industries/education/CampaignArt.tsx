import type { ReactNode } from "react";

export type CampaignId =
  "open" | "visit" | "demo" | "test" | "results" | "branch";

/** One drawing for each campaign. Letters name the fill: l lime, b butter, m mist, g green, d dark, n none. */
const drawings: Record<CampaignId, { box: string; art: ReactNode }> = {
  // a megaphone
  open: {
    box: "0 0 320 230",
    art: (
      <>
        <path className="g" d="M96 150l22 62h38l-20-66z" />
        <path className="b" d="M34 92h62v64H34a32 32 0 0 1 0-64z" />
        <path className="g" d="M96 92L222 30v188L96 156z" />
        <ellipse className="m" cx="222" cy="124" rx="22" ry="94" />
        <ellipse className="d" cx="224" cy="124" rx="9" ry="34" />
        <path className="n" d="M266 74l36-22M274 124h42M266 174l36 22" />
      </>
    ),
  },
  // the campus gate, open
  visit: {
    box: "0 0 260 170",
    art: (
      <>
        <path className="n" d="M4 166h252" />
        <path className="d" d="M66 166V76a64 58 0 0 1 128 0v90z" />
        <path className="l" d="M66 78l34 18v70H66zM194 78l-34 18v70h34z" />
        <rect className="m" x="34" y="56" width="32" height="110" />
        <rect className="m" x="194" y="56" width="32" height="110" />
        <rect className="b" x="28" y="42" width="44" height="16" rx="4" />
        <rect className="b" x="188" y="42" width="44" height="16" rx="4" />
        <path className="l" d="M130 18V2l30 8-30 8" />
      </>
    ),
  },
  // an open book
  demo: {
    box: "0 0 260 170",
    art: (
      <>
        <path className="b" d="M18 38h224v118H18z" />
        <path
          className="m"
          d="M130 42C104 20 66 16 30 24v116c36-8 74-4 100 16z"
        />
        <path
          className="l"
          d="M130 42c26-22 64-26 100-18v116c-36-8-74-4-100 16z"
        />
        <path
          className="n"
          d="M50 54c20-2 40 1 58 10M50 80c20-2 40 1 58 10M152 64c18-9 38-12 58-10M152 90c18-9 38-12 58-10"
        />
      </>
    ),
  },
  // a test paper and pencil
  test: {
    box: "0 0 260 170",
    art: (
      <>
        <path className="m" d="M58 6h104l30 30v130H58z" />
        <path className="l" d="M162 6l30 30h-30z" />
        <path
          className="n"
          d="M78 58l9 9 15-18M78 92l9 9 15-18M78 126l9 9 15-18M118 60h50M118 94h50M118 128h28"
        />
        <path className="b" d="M232 62l18 14-62 78-24 10 6-24z" />
      </>
    ),
  },
  // a graduation cap
  results: {
    box: "0 0 260 170",
    art: (
      <>
        <path className="g" d="M70 78v52c0 32 120 32 120 0V78z" />
        <path className="l" d="M130 14L10 68l120 54 120-54z" />
        <path className="n" d="M130 68l84 18v44" />
        <path className="b" d="M204 128h20l6 34h-32z" />
      </>
    ),
  },
  // a new building going up between the homes around it
  branch: {
    box: "0 0 460 210",
    art: (
      <>
        <path className="n" d="M4 206h452" />
        <path className="g" d="M16 206v-62l46-36 46 36v62z" />
        <rect className="m" x="48" y="156" width="28" height="50" />
        <path className="g" d="M352 206v-62l46-36 46 36v62z" />
        <rect className="m" x="384" y="156" width="28" height="50" />
        <rect className="m" x="138" y="92" width="184" height="114" />
        <path className="l" d="M126 92L230 48l104 44z" />
        <path className="d" d="M208 206v-44a22 22 0 0 1 44 0v44z" />
        <path
          className="l"
          d="M158 112h28v28h-28zM274 112h28v28h-28zM158 160h28v28h-28zM274 160h28v28h-28z"
        />
        <path
          className="b"
          d="M230 74c-20-24-28-34-28-46a28 26 0 0 1 56 0c0 12-8 22-28 46z"
        />
        <circle className="d" cx="230" cy="28" r="9" />
      </>
    ),
  },
};

export function CampaignArt({ id }: { id: CampaignId }) {
  const { box, art } = drawings[id];
  return (
    <svg className="art" viewBox={box} aria-hidden="true">
      {art}
    </svg>
  );
}
