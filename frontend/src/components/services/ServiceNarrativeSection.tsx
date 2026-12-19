export interface ServiceNarrativeBlock {
  id?: string;
  heading: string;
  paragraphs: string[];
}

export interface ServiceNarrativeSectionProps {
  blocks: ServiceNarrativeBlock[];
  bgClass?: string;
}

export function ServiceNarrativeSection({
  blocks,
  bgClass = "bg-background",
}: ServiceNarrativeSectionProps) {
  if (!blocks.length) return null;

  return (
    <section className={`relative z-10 px-4 py-14 md:py-20 ${bgClass}`}>
      <div className="mx-auto max-w-4xl space-y-12">
        {blocks.map((block, index) => (
          <div key={block.id ?? `${block.heading}-${index}`}>
            <h2 className="mb-5 font-dela text-2xl uppercase leading-tight text-primary sm:text-3xl md:text-4xl">
              {block.heading}
            </h2>
            <div className="space-y-4 font-bricolage text-base leading-relaxed text-foreground/80 md:text-lg">
              {block.paragraphs.map((paragraph, pIndex) => (
                <p key={pIndex}>{paragraph}</p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
