/**
 * The "Who We Grow" menu: one page for each industry EyeLevel works with.
 * To add an industry, build its page in src/app/who-we-grow/ and list it here.
 * The menu and the sitemap both read from this list.
 */
export interface Industry {
  name: string;
  href: string;
  /** The short line under the name in the menu. */
  summary: string;
  /** The day the page's content last changed, for the sitemap. */
  updated: string;
}

export const industries: Industry[] = [
  {
    name: "Education",
    href: "/who-we-grow/education",
    summary: "Preschools, schools, colleges, coaching",
    updated: "2026-12-31",
  },
];
