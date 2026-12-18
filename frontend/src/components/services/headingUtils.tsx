import type { ReactNode } from "react";
import WavyUnderline from "@/components/shared/WavyUnderline";

export function buildHeroHeadingWords(
  heading: string,
  underline?: string,
): ReactNode[] {
  const trimmed = heading.trim();
  if (!trimmed) return [];

  const target = underline?.trim();
  if (target) {
    const idx = trimmed.toLowerCase().indexOf(target.toLowerCase());
    if (idx !== -1) {
      const before = trimmed.slice(0, idx).trim();
      const matched = trimmed.slice(idx, idx + target.length);
      const after = trimmed.slice(idx + target.length).trim();

      const words: ReactNode[] = [];
      if (before) words.push(...before.split(/\s+/));
      words.push(<WavyUnderline key="hero-underline">{matched}</WavyUnderline>);
      if (after) words.push(...after.split(/\s+/));
      return words;
    }
  }

  return trimmed.split(/\s+/);
}

export function renderHeadingWithUnderline(
  heading: string,
  underline?: string,
  underlineColor?: string,
): ReactNode {
  const target = underline?.trim();
  if (!target) return heading;

  const idx = heading.toLowerCase().indexOf(target.toLowerCase());
  if (idx === -1) return heading;

  const before = heading.slice(0, idx);
  const matched = heading.slice(idx, idx + target.length);
  const after = heading.slice(idx + target.length);

  return (
    <>
      {before}
      <WavyUnderline color={underlineColor}>{matched}</WavyUnderline>
      {after}
    </>
  );
}
