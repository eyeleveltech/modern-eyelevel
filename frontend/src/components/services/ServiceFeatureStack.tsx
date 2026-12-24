import type { CSSProperties } from "react";
import type { ServiceFeature } from "@/types/serviceLanding";
import { RichText } from "./RichText";
import { ServiceSectionHeading } from "./ServiceSectionHeading";
import { panelOn, type Surface } from "./surfaces";

/**
 * One large panel per platform or specialism. On desktop each panel slides
 * over the one before it as you scroll.
 */
export function ServiceFeatureStack({
  features,
  surface,
}: {
  features: ServiceFeature[];
  surface: Surface;
}) {
  return (
    <section className={`section-pad relative z-10 ${surface}`}>
      <div className="mx-auto max-w-6xl space-y-6 lg:space-y-10">
        {features.map((feature, idx) => (
          <article
            key={feature.id}
            id={feature.id}
            style={{ "--pin": `${6 + idx}rem` } as CSSProperties}
            className={`grid scroll-mt-24 overflow-hidden rounded-3xl border border-white/10 shadow-[0_-18px_40px_-18px_rgba(0,0,0,0.45)] lg:sticky lg:top-[var(--pin)] lg:min-h-[33rem] lg:grid-cols-12 ${panelOn(surface)}`}
          >
            <div
              className={`flex flex-col justify-between gap-10 p-7 md:p-10 lg:p-12 ${
                feature.image ? "lg:col-span-7" : "lg:col-span-12"
              }`}
            >
              <div>
                <ServiceSectionHeading
                  heading={feature.heading}
                  underline={feature.headingUnderline}
                  arrangement="stack"
                />
                <div className="mt-6 max-w-[62ch] space-y-4">
                  {feature.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="type-body text-foreground/90">
                      <RichText text={paragraph} />
                    </p>
                  ))}
                </div>
              </div>
              {feature.details && (
                <div className="grid gap-8 border-t border-white/15 pt-7 md:grid-cols-2">
                  {feature.details.map((detail) => (
                    <div key={detail.title}>
                      <h3 className="type-label-sm text-primary">
                        {detail.title}
                      </h3>
                      <p className="type-body-sm mt-3 text-foreground/85">
                        <RichText text={detail.description} />
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {feature.image && (
              <div className="relative order-first aspect-video lg:order-none lg:col-span-5 lg:aspect-auto">
                <picture>
                  {feature.wideImage && (
                    <source
                      media="(max-width: 1023px)"
                      srcSet={feature.wideImage}
                    />
                  )}
                  <img
                    loading="lazy"
                    src={feature.image}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </picture>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
