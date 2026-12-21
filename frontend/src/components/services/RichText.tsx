import type { ReactNode } from "react";
import Link from "next/link";

const LINK_PATTERN = /\[([^\]]+)\]\(([^)\s]+)\)/g;
const LINK_CLASS = {
  dark: "font-medium text-primary underline underline-offset-4 transition-colors hover:text-primary/80",
  light:
    "font-semibold text-forest-deep underline underline-offset-4 transition-colors hover:text-forest-deep/70",
} as const;

/** Background the text sits on: dark green, or a cream/lime panel. */
export type RichTextTone = keyof typeof LINK_CLASS;

/** Removes `[label](href)` markup, for places that need plain text (JSON-LD). */
export function stripLinks(text: string): string {
  return text.replace(LINK_PATTERN, "$1");
}

/** Renders copy that may contain `[label](href)` links. */
export function RichText({
  text,
  tone = "dark",
}: {
  text: string;
  tone?: RichTextTone;
}) {
  const linkClass = LINK_CLASS[tone];
  const nodes: ReactNode[] = [];
  let cursor = 0;

  for (const match of text.matchAll(LINK_PATTERN)) {
    const [raw, label, href] = match;
    const start = match.index ?? 0;
    if (start > cursor) nodes.push(text.slice(cursor, start));

    nodes.push(
      href.startsWith("/") || href.startsWith("#") ? (
        <Link key={start} href={href} className={linkClass}>
          {label}
        </Link>
      ) : (
        <a
          key={start}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          {label}
        </a>
      ),
    );
    cursor = start + raw.length;
  }

  if (cursor < text.length) nodes.push(text.slice(cursor));
  return <>{nodes}</>;
}
