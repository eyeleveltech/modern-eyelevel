import { Quote } from "lucide-react";
import GreenButton from "@/components/shared/GreenButton";
import type { ServiceProofContent } from "@/types/serviceLanding";
import { renderHeadingWithUnderline } from "./headingUtils";

interface ServiceProofSectionProps {
  proof?: ServiceProofContent;
}

export function ServiceProofSection({ proof }: ServiceProofSectionProps) {
  if (!proof) return null;

  const logos = proof.logos?.filter((item) => Boolean(item.src && item.name)) ?? [];
  const results = proof.results?.filter((item) => Boolean(item.value && item.label)) ?? [];
  const testimonials =
    proof.testimonials?.filter((item) => Boolean(item.quote && item.company)) ?? [];

  if (!logos.length && !results.length && !testimonials.length) {
    return null;
  }

  return (
    <section
      id="service-proof"
      className="relative z-10 bg-background px-4 py-16 md:py-[100px]"
    >
      <div className="mx-auto max-w-6xl space-y-12">
        {(proof.eyebrow || proof.heading) && (
          <div className="text-center">
            {proof.eyebrow && <GreenButton>{proof.eyebrow}</GreenButton>}
            {proof.heading && (
              <h2 className="font-dela text-2xl uppercase leading-tight text-primary md:text-4xl lg:text-5xl">
                {renderHeadingWithUnderline(
                  proof.heading,
                  proof.headingUnderline,
                )}
              </h2>
            )}
          </div>
        )}

        {logos.length > 0 && (
          <div className="rounded-[2rem] border-[3px] border-brand-black bg-card p-6 shadow-neo-md md:p-10">
            <p className="mb-6 text-center font-bricolage text-xs font-semibold uppercase tracking-[0.2em] text-brand-black/70">
              Trusted By
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
              {logos.map((logo) => (
                <div
                  key={logo.name}
                  className="flex h-20 w-40 items-center justify-center rounded-2xl bg-white p-4 shadow-[0_2px_10px_rgba(10,10,10,0.06)] md:h-24 md:w-44"
                >
                  <img
                    loading="lazy"
                    src={logo.src}
                    alt={logo.alt || `${logo.name} logo`}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {results.length > 0 && (
          <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((item, idx) => (
              <div
                key={`${item.label}-${idx}`}
                className="rounded-3xl border border-primary/20 bg-forest-deep p-6 md:p-8"
              >
                <dt className="font-bricolage text-sm uppercase tracking-wider text-foreground/65">
                  {item.label}
                </dt>
                <dd className="mt-2 font-dela text-3xl text-primary md:text-4xl">
                  {item.value}
                </dd>
                {(item.clientName || item.context) && (
                  <p className="mt-3 font-bricolage text-sm text-foreground/75">
                    {[item.clientName, item.context].filter(Boolean).join(" · ")}
                  </p>
                )}
              </div>
            ))}
          </dl>
        )}

        {testimonials.length > 0 && (
          <div
            className={`grid grid-cols-1 gap-6 ${
              testimonials.length > 1 ? "md:grid-cols-2" : "mx-auto max-w-3xl"
            }`}
          >
            {testimonials.map((item, idx) => (
              <figure
                key={`${item.company}-${idx}`}
                className="flex flex-col justify-between rounded-3xl border border-white/10 bg-secondary/40 p-6 md:p-8"
              >
                <div>
                  <Quote
                    className="mb-4 h-7 w-7 text-primary/40"
                    aria-hidden="true"
                  />
                  <blockquote className="font-bricolage text-base leading-relaxed text-foreground/90 md:text-lg">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>
                <figcaption className="mt-6 border-t border-white/10 pt-4 font-bricolage text-sm">
                  <span className="font-semibold text-primary">{item.author}</span>
                  <span className="text-foreground/70">
                    {item.role
                      ? ` · ${item.role}, ${item.company}`
                      : ` · ${item.company}`}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
