/** The way from a film to the campus gate, drawn from the text beside it. */
export function PathDrawing() {
  return (
    <svg className="path" viewBox="0 0 1180 250" aria-hidden="true">
      <path
        className="road"
        d="M40 214C200 214 190 176 330 176S500 214 620 214 780 176 900 176s120 38 250 38"
      />
      {/* the film they watch */}
      <g transform="translate(30 34)">
        <rect className="f" width="196" height="122" rx="16" />
        <circle className="l" cx="98" cy="61" r="32" />
        <path className="k" d="M89 45l26 16-26 16z" />
        <path className="s" d="M70 122l-22 46M126 122l22 46" />
      </g>
      {/* the ad they click */}
      <g transform="translate(352 6)">
        <rect className="f" width="98" height="164" rx="18" />
        <rect className="m" x="12" y="20" width="74" height="60" rx="8" />
        <path className="t" d="M16 98h66M16 113h44" />
        <rect className="l" x="16" y="126" width="66" height="22" rx="11" />
        <path className="w" d="M68 134l0 44 11-10 8 18 11-5-8-17 15-1z" />
      </g>
      {/* the call they get */}
      <g transform="translate(610 22)">
        <path
          className="f"
          d="M22 0h132a22 22 0 0 1 22 22v68a22 22 0 0 1-22 22H82l-36 34v-34H22A22 22 0 0 1 0 90V22A22 22 0 0 1 22 0z"
        />
        <path
          className="l"
          d="M58 28c7-6 13-5 17 2l7 13c3 6 1 10-4 14l-4 3c5 10 12 17 22 22l4-5c4-5 8-6 13-3l12 8c7 5 7 11 1 17-8 8-18 9-29 4-24-9-42-27-50-51-3-10-1-17 11-24z"
          transform="translate(-4 -14)"
        />
      </g>
      {/* the day they walk in */}
      <g transform="translate(884 0)">
        <path className="m" d="M20 82L125 20l105 62z" />
        <rect className="c" x="32" y="82" width="186" height="104" />
        <path className="f" d="M96 186v-56a29 29 0 0 1 58 0v56z" />
        <rect className="l" x="48" y="102" width="30" height="34" rx="4" />
        <rect className="l" x="172" y="102" width="30" height="34" rx="4" />
        <circle className="l" cx="125" cy="58" r="11" />
        <path className="s" d="M10 186h230" />
      </g>
    </svg>
  );
}
