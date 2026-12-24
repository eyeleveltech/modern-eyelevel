import Link from "next/link";
import type {
  ServiceCaseContent,
  ServiceWorkContent,
  ServiceWorkItem,
} from "@/types/serviceLanding";
import { RichText } from "./RichText";
import { ServiceSectionHeading } from "./ServiceSectionHeading";
import { panelOn, type Surface } from "./surfaces";

const COLUMNS: Record<number, string> = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-2 lg:grid-cols-3",
};

function Picture({
  item,
  className = "",
}: {
  item: ServiceWorkItem;
  className?: string;
}) {
  const image = (
    <img
      loading="lazy"
      src={item.image}
      alt=""
      className={`absolute inset-0 h-full w-full object-cover ${
        item.href
          ? "motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out motion-safe:group-hover:scale-[1.04]"
          : ""
      }`}
    />
  );

  return (
    <div className={`relative aspect-video overflow-hidden ${className}`}>
      {/* The text beside it holds the same link for keyboards and readers. */}
      {item.href ? (
        <Link href={item.href} tabIndex={-1} aria-hidden="true">
          {image}
        </Link>
      ) : (
        image
      )}
    </div>
  );
}

/** Client work: the first project large, the rest beside each other below. */
export function ServiceWorkSection({
  work,
  surface,
}: {
  work: ServiceWorkContent;
  surface: Surface;
}) {
  const [first, ...rest] = work.items;
  const panel = panelOn(surface);
  const hasPictures = rest.some((item) => item.image);

  return (
    <section
      id={work.id}
      className={`section-pad relative z-10 scroll-mt-20 ${surface}`}
    >
      <div className="mx-auto max-w-6xl">
        <ServiceSectionHeading
          heading={work.heading}
          underline={work.headingUnderline}
        />

        <article
          className={`group mt-10 grid overflow-hidden rounded-3xl md:mt-14 lg:grid-cols-12 ${panel}`}
        >
          {first.image && (
            <Picture item={first} className="lg:col-span-7 lg:m-5 lg:mr-0 lg:self-center lg:rounded-2xl" />
          )}
          <div
            className={
              first.image
                ? "flex flex-col justify-between gap-8 p-7 md:p-10 lg:col-span-5"
                : "grid gap-6 p-7 md:p-10 lg:col-span-12 lg:grid-cols-2 lg:items-center lg:gap-14 lg:p-12"
            }
          >
            <h3 className="type-feature text-primary">{first.title}</h3>
            <p className="type-body text-foreground/90">
              <RichText text={first.description} />
            </p>
          </div>
        </article>

        {rest.length > 0 && (
          <ul
            className={`mt-5 grid gap-5 ${COLUMNS[rest.length] ?? "md:grid-cols-2"}`}
          >
            {rest.map((item) => {
              // Beside cards with pictures, the client's name fills the space.
              const isNamePlate = hasPictures && !item.image;

              return (
                <li
                  key={item.title}
                  className={`group flex flex-col overflow-hidden rounded-3xl ${panel}`}
                >
                  {item.image && <Picture item={item} />}
                  {isNamePlate && (
                    <div className="flex items-center border-b border-white/15 p-7 md:aspect-video md:p-8">
                      <h3 className="type-feature text-primary">{item.title}</h3>
                    </div>
                  )}
                  <div className="flex flex-1 flex-col gap-4 p-7 md:p-8">
                    {!isNamePlate && (
                      <h3 className="type-item text-primary">{item.title}</h3>
                    )}
                    <p className="type-body-sm text-foreground/85">
                      <RichText text={item.description} />
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}

/** One project told in full, beside its picture. */
export function ServiceCaseSection({
  project,
  surface,
}: {
  project: ServiceCaseContent;
  surface: Surface;
}) {
  return (
    <section
      id={project.id}
      className={`section-pad relative z-10 scroll-mt-20 ${surface}`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:order-2 lg:col-span-6">
            <ServiceSectionHeading
              heading={project.heading}
              underline={project.headingUnderline}
              arrangement="stack"
            />
            <div className="mt-6 space-y-4">
              {project.paragraphs.map((paragraph) => (
                <p key={paragraph} className="type-body text-foreground/90">
                  <RichText text={paragraph} />
                </p>
              ))}
            </div>
          </div>
          <div className="aspect-video overflow-hidden rounded-3xl lg:col-span-6">
            <img
              loading="lazy"
              src={project.image}
              alt=""
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {project.others && (
          <div className="mt-12 border-t border-white/15 pt-8 md:mt-16">
            {project.othersIntro && (
              <p className="type-body font-semibold">{project.othersIntro}</p>
            )}
            <ul className="mt-6 grid gap-8 md:grid-cols-2 md:gap-14">
              {project.others.map((other) => (
                <li key={other.title}>
                  <h3 className="type-label text-primary">{other.title}</h3>
                  <p className="type-body-sm mt-3 text-foreground/85">
                    <RichText text={other.description} />
                  </p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
