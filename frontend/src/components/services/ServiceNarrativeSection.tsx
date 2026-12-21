import { RichText } from "./RichText";

export interface ServiceNarrativeBlock {
  id?: string;
  heading: string;
  paragraphs: string[];
}

export interface ServiceNarrativeSectionProps {
  blocks: ServiceNarrativeBlock[];
  bgClass?: string;
  align?: "left" | "center";
}

/** Heading on the left, the story on the right with its first paragraph large. */
export function ServiceNarrativeSection({
  blocks,
  bgClass = "bg-background",
  align = "left",
}: ServiceNarrativeSectionProps) {
  if (!blocks.length) return null;

  const isCentred = align === "center";

  return (
    <section className={`relative z-10 px-4 py-16 md:py-28 ${bgClass}`}>
      <div
        className={`mx-auto space-y-16 ${isCentred ? "max-w-4xl text-center" : "max-w-6xl"}`}
      >
        {blocks.map((block, index) => (
          <div
            key={block.id ?? `${block.heading}-${index}`}
            id={block.id}
            className={`scroll-mt-28 ${
              isCentred ? "" : "grid gap-6 lg:grid-cols-12 lg:gap-14"
            }`}
          >
            <h2 className="mb-5 text-balance font-dela text-[1.7rem] uppercase leading-[1.12] text-primary sm:text-3xl md:text-4xl lg:col-span-5 lg:mb-0">
              {block.heading}
            </h2>
            <div className="space-y-5 font-bricolage text-base leading-relaxed text-foreground/80 md:text-lg lg:col-span-7">
              {block.paragraphs.map((paragraph, pIndex) => (
                <p
                  key={pIndex}
                  className={
                    pIndex === 0 && !isCentred
                      ? "text-xl leading-relaxed text-foreground md:text-2xl md:leading-relaxed"
                      : undefined
                  }
                >
                  <RichText text={paragraph} />
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
