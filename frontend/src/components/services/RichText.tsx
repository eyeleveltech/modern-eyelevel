import type { ReactNode } from "react";
import Link from "next/link";

const LINK_PATTERN = /\[([^\]]+)\]\(([^)\s]+)\)/g;
const LINK_CLASS =
  "font-medium text-primary underline underline-offset-4 transition-colors hover:text-primary/80";

/** Removes `[label](href)` markup, for places that need plain text (JSON-LD). */
export function stripLinks(text: string): string {
  return text.replace(LINK_PATTERN, "$1");
}

/** Renders copy that may contain `[label](href)` links. */
export function RichText({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  let cursor = 0;

  for (const match of text.matchAll(LINK_PATTERN)) {
    const [raw, label, href] = match;
    const start = match.index ?? 0;
    if (start > cursor) nodes.push(text.slice(cursor, start));

    nodes.push(
      href.startsWith("/tools/") ? (
        // The free tools are a separate program, so they need a full page load.
        <a key={start} href={href} className={LINK_CLASS}>
          {label}
        </a>
      ) : href.startsWith("/") || href.startsWith("#") ? (
        <Link key={start} href={href} className={LINK_CLASS}>
          {label}
        </Link>
      ) : (
        <a
          key={start}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={LINK_CLASS}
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
