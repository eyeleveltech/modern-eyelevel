import { CheckCircle2 } from "lucide-react";
import GreenButton from "@/components/shared/GreenButton";
import type { ServiceOptionalSection } from "@/types/serviceLanding";
import { renderHeadingWithUnderline } from "./headingUtils";

interface ServiceOptionalSectionsProps {
  sections: ServiceOptionalSection[];
}

export function ServiceOptionalSections({
  sections,
}: ServiceOptionalSectionsProps) {
  if (!sections.length) return null;

  return (
    <>
      {sections.map((section) => {
        if (!section.items.length) return null;

        return (
          <section
            key={section.id}
            id={section.id}
            className="relative z-10 bg-forest-deep px-4 py-16 md:py-[100px]"
          >
            <div className="mx-auto max-w-6xl">
              <div className="mb-12 text-center md:mb-14">
                {section.eyebrow && <GreenButton>{section.eyebrow}</GreenButton>}
                <h2 className="font-dela text-2xl uppercase leading-tight text-primary md:text-4xl lg:text-5xl">
                  {renderHeadingWithUnderline(
                    section.heading,
                    section.headingUnderline,
                  )}
                </h2>
                {section.intro && (
                  <p className="mx-auto mt-5 max-w-3xl font-bricolage text-base leading-relaxed text-foreground/80 md:text-lg">
                    {section.intro}
                  </p>
                )}
              </div>

              {section.layout === "checklist" ? (
                <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 md:grid-cols-2">
                  {section.items.map((item, idx) => (
                    <div
                      key={`${item.title}-${idx}`}
                      className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 md:p-6"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-dela text-base uppercase text-foreground md:text-lg">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 font-bricolage text-sm leading-relaxed text-foreground/75">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div
                  className={`grid grid-cols-1 gap-6 ${
                    section.layout === "split"
                      ? "md:grid-cols-2"
                      : "md:grid-cols-2 lg:grid-cols-3"
                  }`}
                >
                  {section.items.map((item, idx) => (
                    <div
                      key={`${item.title}-${idx}`}
                      className="rounded-3xl border border-primary/15 bg-secondary/25 p-6 md:p-8"
                    >
                      {item.badge && (
                        <span className="mb-3 inline-block rounded-full border border-primary/25 bg-primary/10 px-3 py-1 font-bricolage text-xs font-medium text-primary">
                          {item.badge}
                        </span>
                      )}
                      <h3 className="font-dela text-lg uppercase leading-snug text-foreground md:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-3 font-bricolage text-sm leading-relaxed text-foreground/75 md:text-base">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        );
      })}
    </>
  );
}
