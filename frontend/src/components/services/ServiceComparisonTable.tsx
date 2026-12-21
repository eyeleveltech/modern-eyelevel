"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { RichText } from "./RichText";
import { ServiceSectionHeading } from "./ServiceSectionHeading";

export interface ServiceComparisonTableProps {
  id?: string;
  heading: string;
  intro?: string;
  caption?: string;
  columns: string[];
  rows: string[][];
  footerNote?: string;
  bgClass?: string;
  /**
   * Two-column tables only. "match" pairs a need with its answer, "versus"
   * weighs one option against the other.
   */
  variant?: "match" | "versus";
  /** Which side of a "match" is the headline. */
  emphasis?: "first" | "last";
  /** Column highlighted at first, when there are several options. */
  startWith?: number;
}

type LayoutProps = Pick<
  ServiceComparisonTableProps,
  "caption" | "columns" | "rows" | "emphasis" | "startWith"
>;

function MatchTable({ caption, columns, rows, emphasis }: LayoutProps) {
  const strong = "font-dela text-xl uppercase leading-snug text-primary md:text-2xl";
  const plain = "font-bricolage text-base leading-relaxed text-foreground/85 md:text-lg";

  return (
    <table role="table" className="block w-full text-left md:table md:table-fixed">
      {caption && <caption className="sr-only">{caption}</caption>}
      <thead role="rowgroup" className="sr-only md:not-sr-only md:table-header-group">
        <tr role="row">
          {columns.map((column) => (
            <th
              key={column}
              role="columnheader"
              scope="col"
              className="pb-4 font-bricolage text-base font-semibold text-foreground/70"
            >
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup" className="block border-t border-white/15 md:table-row-group">
        {rows.map((row) => (
          <tr
            key={row[0]}
            role="row"
            className="group block border-b border-white/15 py-5 transition-colors duration-300 md:table-row md:hover:bg-primary"
          >
            <th
              role="rowheader"
              scope="row"
              className={`block font-normal transition-colors duration-300 md:table-cell md:border-b md:border-white/15 md:py-7 md:pr-8 md:align-middle md:group-hover:text-forest-deep ${
                emphasis === "first" ? strong : plain
              } md:pl-0 md:group-hover:pl-6 md:[transition-property:color,padding]`}
            >
              {row[0]}
            </th>
            <td
              role="cell"
              className={`mt-2 block transition-colors duration-300 md:mt-0 md:table-cell md:border-b md:border-white/15 md:py-7 md:align-middle md:group-hover:text-forest-deep ${
                emphasis === "first" ? plain : strong
              }`}
            >
              <span className="flex items-center gap-4">
                <ArrowRight
                  aria-hidden="true"
                  className="hidden h-5 w-5 shrink-0 md:block"
                />
                {row[1]}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function VersusPanels({ columns, rows }: LayoutProps) {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {columns.map((column, colIdx) => (
        <div
          key={column}
          className={`rounded-[2rem] p-7 text-forest-deep md:p-10 ${
            colIdx === 0 ? "bg-card" : "bg-primary"
          }`}
        >
          <h3 className="text-balance font-dela text-xl uppercase leading-snug md:text-2xl">
            {column}
          </h3>
          <ul className="mt-6 divide-y divide-forest-deep/20 border-t border-forest-deep/20">
            {rows.map((row) => (
              <li
                key={row[colIdx]}
                className="py-5 font-bricolage text-lg leading-snug last:pb-0"
              >
                {row[colIdx]}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** Full table on desktop. On phones, pick one option to read at a time. */
function OptionsTable({
  caption,
  columns,
  rows,
  startWith = 1,
}: LayoutProps) {
  const [picked, setPicked] = useState(startWith);
  const options = columns.slice(1);

  return (
    <>
      <div className="mb-5 flex flex-wrap gap-2 md:hidden">
        {options.map((option, idx) => (
          <button
            key={option}
            type="button"
            aria-pressed={picked === idx + 1}
            onClick={() => setPicked(idx + 1)}
            className={`min-h-11 rounded-full border px-5 py-2 font-bricolage text-base font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-forest-deep ${
              picked === idx + 1
                ? "border-primary bg-primary text-forest-deep"
                : "border-white/30 text-foreground"
            }`}
          >
            {option}
          </button>
        ))}
      </div>

      <table className="w-full border-separate border-spacing-0 text-left font-bricolage text-base md:table-fixed">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead className="hidden md:table-header-group">
          <tr>
            {columns.map((column, idx) => (
              <th
                key={idx}
                scope="col"
                onPointerEnter={() => idx > 0 && setPicked(idx)}
                className={`px-6 py-6 align-bottom font-dela text-lg font-normal uppercase leading-snug transition-colors duration-300 lg:text-xl ${
                  idx > 0 && picked === idx
                    ? "rounded-t-3xl bg-primary text-forest-deep"
                    : "text-foreground"
                } ${idx === 0 ? "pl-0" : ""}`}
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIdx) => (
            <tr key={row[0]}>
              {row.map((cell, idx) => {
                const isPicked = picked === idx;
                const isLast = rowIdx === rows.length - 1;

                return idx === 0 ? (
                  <th
                    key={idx}
                    scope="row"
                    className="w-[38%] border-t border-white/15 py-5 pr-4 align-top font-semibold text-foreground md:w-auto md:py-6"
                  >
                    {cell}
                  </th>
                ) : (
                  <td
                    key={idx}
                    onPointerEnter={() => setPicked(idx)}
                    className={`border-t py-5 align-top leading-relaxed transition-colors duration-300 md:table-cell md:px-6 md:py-6 ${
                      isPicked
                        ? `border-white/15 text-foreground md:border-forest-deep/15 md:bg-primary md:font-medium md:text-forest-deep ${
                            isLast ? "md:rounded-b-3xl" : ""
                          }`
                        : "hidden border-white/15 text-foreground/80"
                    }`}
                  >
                    {cell}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export function ServiceComparisonTable({
  id,
  heading,
  intro,
  caption,
  columns,
  rows,
  footerNote,
  bgClass = "bg-forest-deep",
  variant = "match",
  emphasis = "last",
  startWith,
}: ServiceComparisonTableProps) {
  const Layout =
    columns.length > 2
      ? OptionsTable
      : variant === "versus"
        ? VersusPanels
        : MatchTable;

  return (
    <section
      id={id}
      className={`relative z-10 scroll-mt-20 px-4 py-16 md:py-28 ${bgClass}`}
    >
      <div className="mx-auto max-w-6xl">
        <ServiceSectionHeading heading={heading} intro={intro} />
        <div className="mt-10 md:mt-14">
          <Layout
            caption={caption}
            columns={columns}
            rows={rows}
            emphasis={emphasis}
            startWith={startWith}
          />
        </div>
        {footerNote && (
          <p className="mt-8 max-w-[65ch] font-bricolage text-base leading-relaxed text-foreground/80 md:text-lg">
            <RichText text={footerNote} />
          </p>
        )}
      </div>
    </section>
  );
}
