const roundCoord = (value: number) => Number(value.toFixed(4)) || 0;

const buildStar18Path = () => {
  const points = 18;
  const outerRadius = 100;
  const innerRadius = 75;
  const cx = 100;
  const cy = 100;

  const segments: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const radius = i % 2 === 0 ? outerRadius : innerRadius;
    const angle = (Math.PI * i) / points - Math.PI / 2;
    const x = roundCoord(cx + radius * Math.cos(angle));
    const y = roundCoord(cy + radius * Math.sin(angle));
    segments.push(`${i === 0 ? "M" : "L"} ${x} ${y}`);
  }
  segments.push("Z");
  return segments.join(" ");
};

const STAR_18_PATH = buildStar18Path();

export const Star18 = ({ className }: { className?: string }) => {
  return (
    <svg viewBox="0 0 200 200" className={className}>
      <path d={STAR_18_PATH} fill="currentColor" />
    </svg>
  );
};
