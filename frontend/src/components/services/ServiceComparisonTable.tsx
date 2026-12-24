"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { ServiceTableContent } from "@/types/serviceLanding";
import { RichText } from "./RichText";
import { ServiceSectionHeading } from "./ServiceSectionHeading";
import { panelOn, type Surface } from "./surfaces";

interface TableProps {
  table: ServiceTableContent;
  surface: Surface;
}

const ROW_HOVER: Record<Surface, string> = {
  "bg-background": "md:hover:bg-forest-deep",
  "bg-secondary": "md:hover:bg-forest-deep",
  "bg-forest-deep": "md:hover:bg-secondary",
};

const PICKED_COLUMN: Record<Surface, string> = {
  "bg-background": "md:bg-forest-deep",
  "bg-secondary": "md:bg-forest-deep",
  "bg-forest-deep": "md:bg-secondary",
};

function MatchTable({ table, surface }: TableProps) {
  const { heading, columns, rows, emphasis } = table;
  const strong = "type-item text-primary";
  const plain = "font-bricolage text-base leading-relaxed text-foreground/85 md:text-lg";

  return (
    <table role="table" className="block w-full text-left md:table md:table-fixed">
      <caption className="sr-only">{heading}</caption>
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
            className={`group block border-b border-white/15 py-5 transition-colors duration-300 md:table-row ${ROW_HOVER[surface]}`}
          >
            <th
              role="rowheader"
              scope="row"
              className={`block font-normal transition-colors duration-300 md:table-cell md:border-b md:border-white/15 md:py-7 md:pr-8 md:align-middle ${
                emphasis === "first" ? strong : plain
              } md:pl-0 md:group-hover:pl-6 md:[transition-property:color,padding]`}
            >
              {row[0]}
            </th>
            <td
              role="cell"
              className={`mt-2 block transition-colors duration-300 md:mt-0 md:table-cell md:border-b md:border-white/15 md:py-7 md:align-middle ${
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

function VersusPanels({ table, surface }: TableProps) {
  const { columns, rows } = table;

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {columns.map((column, colIdx) => (
        <div
          key={column}
          className={`rounded-[2rem] border p-7 text-foreground md:p-10 ${
            colIdx === 0
              ? "border-white/20"
              : `border-transparent ${panelOn(surface)}`
          }`}
        >
          <h3 className="type-item text-primary">
            {column}
          </h3>
          <ul className="mt-6 divide-y divide-white/15 border-t border-white/15">
            {rows.map((row) => (
              <li
                key={row[colIdx]}
                className="type-body py-5 last:pb-0"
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
function OptionsTable({ table, surface }: TableProps) {
  const { heading, columns, rows, startWith = 1 } = table;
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
        <caption className="sr-only">{heading}</caption>
        <thead className="hidden md:table-header-group">
          <tr>
            {columns.map((column, idx) => (
              <th
                key={idx}
                scope="col"
                onPointerEnter={() => idx > 0 && setPicked(idx)}
                className={`px-6 py-6 align-bottom font-dela text-lg font-normal uppercase leading-snug transition-colors duration-300 lg:text-xl ${
                  idx > 0 && picked === idx
                    ? `rounded-t-3xl text-primary ${panelOn(surface)}`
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
                        ? `border-white/15 text-foreground md:font-medium ${PICKED_COLUMN[surface]} ${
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

export function ServiceComparisonTable({ table, surface }: TableProps) {
  const Layout =
    table.columns.length > 2
      ? OptionsTable
      : table.variant === "versus"
        ? VersusPanels
        : MatchTable;

  return (
    <section
      id={table.id}
      className={`section-pad relative z-10 scroll-mt-20 ${surface}`}
    >
      <div className="mx-auto max-w-6xl">
        <ServiceSectionHeading
          heading={table.heading}
          underline={table.headingUnderline}
          intro={table.intro}
        />
        <div className="mt-10 md:mt-14">
          <Layout table={table} surface={surface} />
        </div>
        {table.footerNote && (
          <p className="type-body mt-8 max-w-[65ch] text-foreground/85">
            <RichText text={table.footerNote} />
          </p>
        )}
      </div>
    </section>
  );
}
