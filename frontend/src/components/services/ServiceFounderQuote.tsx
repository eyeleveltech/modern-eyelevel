import { FounderPortrait } from "@/components/shared/FounderPortrait";
import type { ServiceFounderNoteContent } from "@/types/serviceLanding";
import type { Surface } from "./surfaces";

/** The founder on the left in a green panel, beside a quote. */
export function ServiceFounderQuote({
  note,
  surface,
}: {
  note: ServiceFounderNoteContent;
  surface: Surface;
}) {
  return (
    <section
      id={note.id}
      className={`section-pad relative z-10 scroll-mt-20 overflow-hidden ${surface}`}
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
        <figure className="min-w-0 lg:order-2 lg:col-span-7">
          <h2 className="type-label text-primary">{note.heading}</h2>
          <blockquote className="type-quote mt-5 text-foreground">
            {note.quote}
          </blockquote>
          <figcaption className="type-body mt-6 font-semibold text-primary">
            {note.attribution}
          </figcaption>
        </figure>

        <FounderPortrait className="lg:order-1 lg:col-span-5" />
      </div>
    </section>
  );
}
