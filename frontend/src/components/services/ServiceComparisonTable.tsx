import GreenButton from "@/components/shared/GreenButton";

export interface ServiceComparisonTableProps {
  id?: string;
  eyebrow?: string;
  heading: string;
  intro?: string;
  caption?: string;
  columns: string[];
  rows: string[][];
  footerNote?: string;
  bgClass?: string;
}

export function ServiceComparisonTable({
  id,
  eyebrow,
  heading,
  intro,
  caption,
  columns,
  rows,
  footerNote,
  bgClass = "bg-forest-deep",
}: ServiceComparisonTableProps) {
  return (
    <section id={id} className={`relative z-10 px-4 py-16 md:py-20 ${bgClass}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          {eyebrow && <GreenButton>{eyebrow}</GreenButton>}
          <h2 className="font-dela text-2xl uppercase leading-tight text-primary sm:text-3xl md:text-4xl">
            {heading}
          </h2>
          {intro && (
            <p className="mx-auto mt-4 max-w-3xl font-bricolage text-base leading-relaxed text-foreground/80 md:text-lg">
              {intro}
            </p>
          )}
        </div>

        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-background/80">
          <table className="w-full min-w-[600px] border-collapse text-left font-bricolage text-sm md:text-base">
            {caption && (
              <caption className="sr-only">{caption}</caption>
            )}
            <thead>
              <tr className="border-b border-white/10 bg-white/5">
                {columns.map((column, idx) => (
                  <th
                    key={`${column}-${idx}`}
                    scope="col"
                    className="px-5 py-4 font-semibold text-primary"
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className="border-b border-white/10 last:border-b-0"
                >
                  {row.map((cell, cellIndex) =>
                    cellIndex === 0 ? (
                      <th
                        key={cellIndex}
                        scope="row"
                        className="px-5 py-4 align-top font-semibold text-foreground"
                      >
                        {cell}
                      </th>
                    ) : (
                      <td
                        key={cellIndex}
                        className="px-5 py-4 align-top leading-relaxed text-foreground/80"
                      >
                        {cell}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {footerNote && (
          <p className="mx-auto mt-5 max-w-4xl text-center font-bricolage text-sm leading-relaxed text-foreground/70 md:text-base">
            {footerNote}
          </p>
        )}
      </div>
    </section>
  );
}
