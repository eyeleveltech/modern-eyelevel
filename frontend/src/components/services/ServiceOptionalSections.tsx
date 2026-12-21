import { Check } from "lucide-react";
import type { ServiceOptionalSection } from "@/types/serviceLanding";
import { RichText } from "./RichText";
import { ServiceSectionHeading } from "./ServiceSectionHeading";

interface ServiceOptionalSectionsProps {
  sections: ServiceOptionalSection[];
}

type SectionProps = { section: ServiceOptionalSection };

const ITEM_TITLE = "text-balance font-dela uppercase leading-snug";

function Outro({ section }: SectionProps) {
  if (!section.outro?.length) return null;

  return (
    <div className="mt-10 max-w-[65ch] space-y-4 font-bricolage text-base leading-relaxed text-foreground/80 md:text-lg">
      {section.outro.map((paragraph, idx) => (
        <p key={idx}>
          <RichText text={paragraph} />
        </p>
      ))}
    </div>
  );
}

/** Two or three points side by side, split by hairlines. */
function ColumnsLayout({ section }: SectionProps) {
  return (
    <>
      <ServiceSectionHeading
        heading={section.heading}
        underline={section.headingUnderline}
        intro={section.intro}
      />
      {section.itemsIntro && (
        <p className="mt-10 font-bricolage text-lg font-semibold">
          {section.itemsIntro}
        </p>
      )}
      <ul
        className={`mt-10 grid divide-y divide-white/15 border-y border-white/15 md:mt-14 md:divide-x md:divide-y-0 ${
          section.items.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
        }`}
      >
        {section.items.map((item, idx) => (
          <li
            key={idx}
            className="py-7 md:px-8 md:py-10 md:first:pl-0 md:last:pr-0"
          >
            {item.title && (
              <h3 className={`${ITEM_TITLE} mb-3 text-lg text-foreground lg:text-xl`}>
                {item.title}
              </h3>
            )}
            <p className="font-bricolage text-base leading-relaxed text-foreground/80">
              <RichText text={item.description} />
            </p>
          </li>
        ))}
      </ul>
      <Outro section={section} />
    </>
  );
}

/** Pieces of work, each on its own cream panel. */
function PanelsLayout({ section }: SectionProps) {
  return (
    <>
      <ServiceSectionHeading
        heading={section.heading}
        underline={section.headingUnderline}
        intro={section.intro}
      />
      <ul className="mt-10 grid gap-5 md:mt-14 md:grid-cols-2">
        {section.items.map((item, idx) => (
          <li
            key={idx}
            className={`flex min-h-[18rem] flex-col justify-between gap-10 rounded-[2rem] p-7 text-forest-deep md:p-10 ${
              idx % 2 === 0 ? "bg-primary" : "bg-card"
            }`}
          >
            {item.title && (
              <h3 className={`${ITEM_TITLE} text-3xl md:text-4xl`}>
                {item.title}
              </h3>
            )}
            <p className="font-bricolage text-lg leading-relaxed">
              <RichText text={item.description} tone="light" />
            </p>
          </li>
        ))}
      </ul>
      <Outro section={section} />
    </>
  );
}

/** Heading stays in view on the left while the points scroll past. */
function RowsLayout({ section }: SectionProps) {
  const hasTitles = section.items.some((item) => item.title);

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-32">
          <ServiceSectionHeading
            heading={section.heading}
            underline={section.headingUnderline}
            intro={section.intro}
            arrangement="stack"
          />
        </div>
      </div>
      <div className="lg:col-span-7">
        {section.itemsIntro && (
          <p className="mb-5 font-bricolage text-lg font-semibold">
            {section.itemsIntro}
          </p>
        )}
        <ul className="border-t border-white/15">
          {section.items.map((item, idx) => (
            <li
              key={idx}
              className={`group border-b border-white/15 ${
                hasTitles
                  ? "grid gap-2 py-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-8 md:py-7"
                  : "flex items-start gap-4 py-4"
              }`}
            >
              {hasTitles ? (
                <h3
                  className={`${ITEM_TITLE} text-base text-foreground transition-colors duration-300 group-hover:text-primary md:text-lg`}
                >
                  {item.title}
                </h3>
              ) : (
                <Check
                  className="mt-1 h-5 w-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
              )}
              <p className="font-bricolage text-base leading-relaxed text-foreground/80">
                <RichText text={item.description} />
              </p>
            </li>
          ))}
        </ul>
        <Outro section={section} />
      </div>
    </div>
  );
}

function pickLayout(section: ServiceOptionalSection) {
  if (section.layout === "split") return PanelsLayout;
  if (section.placement === "after-hero" && section.items.length <= 3) {
    return ColumnsLayout;
  }
  return RowsLayout;
}

export function ServiceOptionalSections({
  sections,
}: ServiceOptionalSectionsProps) {
  return (
    <>
      {sections
        .filter((section) => section.items.length > 0)
        .map((section) => {
          const Layout = pickLayout(section);

          return (
            <section
              key={section.id}
              id={section.id}
              className="relative z-10 scroll-mt-20 bg-forest-deep px-4 py-16 md:py-28"
            >
              <div className="mx-auto max-w-6xl">
                <Layout section={section} />
              </div>
            </section>
          );
        })}
    </>
  );
}
