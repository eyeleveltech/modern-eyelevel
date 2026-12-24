/** The three greens a section can sit on. Neighbours never share one. */
export type Surface = "bg-background" | "bg-secondary" | "bg-forest-deep";

/** The green for a panel, so it stands out from the section behind it. */
export function panelOn(surface: Surface): Surface {
  return surface === "bg-forest-deep" ? "bg-secondary" : "bg-forest-deep";
}

/**
 * Greens for a page's sections, top to bottom. The strip above the first one is
 * `bg-secondary` and the FAQs below the last one are `bg-background`.
 */
export function surfacesFor(count: number): Surface[] {
  const cycle: Surface[] = ["bg-forest-deep", "bg-background", "bg-secondary"];
  const surfaces = Array.from({ length: count }, (_, idx) => cycle[idx % 3]);
  if (surfaces[count - 1] === "bg-background") {
    surfaces[count - 1] = "bg-secondary";
  }
  return surfaces;
}
