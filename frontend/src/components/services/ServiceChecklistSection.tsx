import { Check } from "lucide-react";
import type { ServiceChecklistContent } from "@/types/serviceLanding";
import { RichText } from "./RichText";
import { ServiceSectionHeading } from "./ServiceSectionHeading";
import { panelOn, type Surface } from "./surfaces";

/** Everything included, in one panel that is quick to scan. */
export function ServiceChecklistSection({
  checklist,
  surface,
}: {
  checklist: ServiceChecklistContent;
  surface: Surface;
}) {
  return (
    <section
      id={checklist.id}
      className={`section-pad relative z-10 scroll-mt-20 ${surface}`}
    >
      <div className="mx-auto max-w-6xl">
        <ServiceSectionHeading
          heading={checklist.heading}
          underline={checklist.headingUnderline}
        />
        <ul
          className={`mt-10 grid rounded-3xl px-6 py-3 md:mt-14 md:grid-cols-2 md:gap-x-14 md:p-10 lg:px-12 ${panelOn(surface)}`}
        >
          {checklist.items.map((item, idx) => (
            <li
              key={item}
              className={`group flex items-start gap-4 border-white/15 py-5 ${
                idx > 0 ? "border-t" : ""
              } ${idx === 1 ? "md:border-t-0" : ""}`}
            >
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-primary text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-forest-deep"
              >
                <Check className="h-4 w-4" strokeWidth={2.5} />
              </span>
              <p className="type-body font-medium text-foreground">
                <RichText text={item} />
              </p>
            </li>
          ))}
        </ul>
        {checklist.outro && (
          <p className="type-body mt-8 max-w-[65ch] text-foreground/85">
            <RichText text={checklist.outro} />
          </p>
        )}
      </div>
    </section>
  );
}
