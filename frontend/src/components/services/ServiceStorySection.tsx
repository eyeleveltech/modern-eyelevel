import { Check } from "lucide-react";
import { Mascot } from "@/components/shared/Mascot";
import type { ServicePoint, ServiceStoryContent } from "@/types/serviceLanding";
import { RichText } from "./RichText";
import { ServiceSectionHeading } from "./ServiceSectionHeading";
import { panelOn, type Surface } from "./surfaces";

type StoryProps = { story: ServiceStoryContent };

function Paragraphs({ items, lead }: { items: string[]; lead?: boolean }) {
  return items.map((paragraph, idx) => (
    <p
      key={idx}
      className={
        lead && idx === 0
          ? paragraph.length > 280
            ? "type-lead font-medium text-foreground"
            : "type-spotlight text-foreground"
          : "type-body text-foreground/85"
      }
    >
      <RichText text={paragraph} />
    </p>
  ));
}

function PointRows({ points }: { points: ServicePoint[] }) {
  return (
    <ul className="border-t border-white/15">
      {points.map((point) => (
        <li
          key={point.title ?? point.description}
          className={`group border-b border-white/15 ${
            point.title
              ? "grid gap-2 py-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-8"
              : "flex items-start gap-4 py-4"
          }`}
        >
          {point.title ? (
            <h3 className="type-label-sm text-foreground transition-colors duration-300 group-hover:text-primary">
              {point.title}
            </h3>
          ) : (
            <Check
              className="mt-1 h-5 w-5 shrink-0 text-primary"
              aria-hidden="true"
            />
          )}
          <p className="type-body-sm text-foreground/85 first-letter:uppercase">
            <RichText text={point.description} />
          </p>
        </li>
      ))}
    </ul>
  );
}

function Quote({ quote }: { quote: NonNullable<ServiceStoryContent["quote"]> }) {
  return (
    <figure>
      <blockquote className="type-quote text-foreground">
        {quote.text}
      </blockquote>
      <figcaption className="type-body mt-4 font-semibold text-primary">
        {quote.by}
      </figcaption>
    </figure>
  );
}

/** Heading stays in view on the left while the story scrolls past. */
function SplitStory({ story }: StoryProps) {
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-32">
          <ServiceSectionHeading
            heading={story.heading}
            underline={story.headingUnderline}
            arrangement="stack"
          />
          {story.image && (
            <img
              loading="lazy"
              src={story.image}
              alt=""
              className="mt-8 aspect-[4/3] w-full rounded-3xl object-cover"
            />
          )}
          {story.mascot && (
            <Mascot
              name={story.mascot}
              className="-ml-3 mt-4 hidden aspect-square w-72 lg:block"
            />
          )}
        </div>
      </div>
      <div className="space-y-5 lg:col-span-7">
        <Paragraphs items={story.paragraphs} lead />
        {story.points && (
          <div className={story.paragraphs.length ? "pt-4" : ""}>
            {story.pointsIntro && (
              <p className="type-body mb-4 font-semibold">{story.pointsIntro}</p>
            )}
            <PointRows points={story.points} />
          </div>
        )}
        {story.after && <Paragraphs items={story.after} />}
        {story.quote && (
          <div className="pt-6">
            <Quote quote={story.quote} />
          </div>
        )}
      </div>
    </div>
  );
}

const COLUMNS: Record<number, string> = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-2 lg:grid-cols-4",
  5: "md:grid-cols-2 lg:grid-cols-5",
  8: "md:grid-cols-2 lg:grid-cols-4",
};

/** The list runs side by side under the heading. */
function ColumnsStory({ story, surface }: StoryProps & { surface: Surface }) {
  const points = story.points ?? [];

  return (
    <>
      <ServiceSectionHeading
        heading={story.heading}
        underline={story.headingUnderline}
        intro={story.paragraphs.join(" ")}
      />
      {story.pointsIntro && (
        <p className="type-body mt-10 font-semibold">{story.pointsIntro}</p>
      )}
      <ul
        className={`mt-10 grid gap-4 md:mt-14 ${COLUMNS[points.length] ?? "md:grid-cols-3"}`}
      >
        {points.map((point) => (
          <li
            key={point.title ?? point.description}
            className={`flex flex-col gap-4 rounded-3xl p-6 lg:p-7 ${panelOn(surface)} ${
              point.title ? "" : "justify-between"
            }`}
          >
            {point.title ? (
              <h3 className="type-label-sm text-primary">{point.title}</h3>
            ) : (
              <Check className="h-6 w-6 text-primary" aria-hidden="true" />
            )}
            <p
              className={
                point.title
                  ? "type-body-sm text-foreground/85 first-letter:uppercase"
                  : "type-body font-medium"
              }
            >
              <RichText text={point.description} />
            </p>
          </li>
        ))}
      </ul>
      {(story.after || story.quote) && (
        <div className="mt-10 max-w-[70ch] space-y-5">
          {story.after && <Paragraphs items={story.after} />}
          {story.quote && <Quote quote={story.quote} />}
        </div>
      )}
    </>
  );
}

export function ServiceStorySection({
  story,
  surface,
}: StoryProps & { surface: Surface }) {
  return (
    <section
      id={story.id}
      className={`section-pad relative z-10 scroll-mt-20 ${surface}`}
    >
      <div className="mx-auto max-w-6xl">
        {story.layout === "columns" ? (
          <ColumnsStory story={story} surface={surface} />
        ) : (
          <SplitStory story={story} />
        )}
      </div>
    </section>
  );
}

/** Two short questions answered side by side. */
export function ServiceStoryPair({
  stories,
  surface,
}: {
  stories: ServiceStoryContent[];
  surface: Surface;
}) {
  return (
    <section className={`section-pad relative z-10 ${surface}`}>
      <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-2">
        {stories.map((story) => (
          <div
            key={story.id}
            id={story.id}
            className={`scroll-mt-28 rounded-3xl p-7 md:p-10 lg:p-12 ${panelOn(surface)}`}
          >
            <ServiceSectionHeading
              heading={story.heading}
              underline={story.headingUnderline}
              arrangement="stack"
            />
            <div className="mt-6 space-y-5">
              <Paragraphs items={story.paragraphs} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
