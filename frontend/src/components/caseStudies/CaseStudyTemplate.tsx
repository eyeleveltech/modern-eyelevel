import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";
import { ServiceFaqSection } from "@/components/services/ServiceFaqSection";
import { ServiceCampaignShell } from "@/components/services/ServiceCampaignShell";
import { ServiceFinalCTA } from "@/components/services/ServiceFinalCTA";
import { ServiceLeadForm } from "@/components/services/ServiceLeadForm";
import {
  buildHeroHeadingWords,
  renderHeadingWithUnderline,
} from "@/components/services/headingUtils";
import { AnimatedHeroHeading } from "@/components/shared/AnimatedHeroHeading";
import GreenButton from "@/components/shared/GreenButton";
import { Star18 } from "@/components/shared/Star18";
import {
} from "@/data/caseStudies";
import type {
  CaseStudy,
  CaseStudyImage,
  CaseStudyTable,
  CaseStudyText,
  CaseStudyVideo,
} from "@/types/caseStudy";
import type { ServiceFormConfig } from "@/types/serviceLanding";
import { OpenTranscriptOnHash } from "./OpenTranscriptOnHash";

const H2_CLASS = "type-section text-primary";

function VideoPlayer({
  video,
  portrait = false,
}: {
  video: CaseStudyVideo;
  portrait?: boolean;
}) {
  return (
    <figure>
      <div className="overflow-hidden rounded-[1.5rem] border-[3px] border-brand-black bg-brand-black shadow-neo-md md:rounded-[2rem]">
        <video
          controls
          playsInline
          preload="none"
          poster={video.poster}
          title={video.title}
          className={`block w-full object-contain ${
            portrait ? "aspect-[9/16]" : "aspect-video"
          }`}
        >
          <source src={video.src} type="video/mp4" />
        </video>
      </div>
      <figcaption className="type-body-sm mt-4 text-center text-foreground/85">
        {video.caption}
      </figcaption>
    </figure>
  );
}

function Picture({ image }: { image: CaseStudyImage }) {
  return (
    <figure className="mt-5">
      <img
        loading="lazy"
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        className="h-auto w-full rounded-2xl border border-white/10"
      />
      <figcaption className="mt-3 font-bricolage text-sm text-foreground/60">
        {image.caption}
      </figcaption>
    </figure>
  );
}

function DataTable({ table }: { table: CaseStudyTable }) {
  return (
    <div>
      {table.title && (
        <h3 className="type-label mb-5 text-foreground">
          {table.title}
        </h3>
      )}
      <div
        tabIndex={0}
        role="region"
        aria-label={table.caption}
        className="overflow-x-auto rounded-2xl border border-white/10 bg-background/80"
      >
        <table className="w-full border-collapse text-left font-bricolage text-[13px] sm:text-sm md:text-base">
          <caption className="sr-only">{table.caption}</caption>
          <thead>
            <tr className="border-b border-white/10 bg-white/5">
              {table.columns.map((column) => (
                <th
                  key={column}
                  scope="col"
                  className="px-3 py-4 font-semibold text-primary sm:px-5"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className="border-b border-white/10 last:border-b-0"
              >
                {row.map((cell, cellIndex) =>
                  cellIndex === 0 ? (
                    <th
                      key={cellIndex}
                      scope="row"
                      className="px-3 py-4 align-top sm:px-5 font-semibold text-foreground"
                    >
                      {cell}
                    </th>
                  ) : (
                    <td
                      key={cellIndex}
                      className="px-3 py-4 align-top sm:px-5 leading-relaxed text-foreground/80"
                    >
                      {cell}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function TextBlock({ block }: { block: CaseStudyText }) {
  return (
    <div>
      <h2 className="type-section mb-5 text-primary">
        {block.heading}
      </h2>
      <div className="type-body space-y-4 text-foreground/85">
        {block.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {block.links && (
          <p>
            {block.linksLabel}:{" "}
            {block.links.map((link, index) => (
              <span key={link.href}>
                {index > 0 && ", "}
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline underline-offset-4 hover:no-underline"
                >
                  {link.label}
                </a>
              </span>
            ))}
          </p>
        )}
      </div>
    </div>
  );
}

export function CaseStudyTemplate({ study }: { study: CaseStudy }) {
  const formConfig: ServiceFormConfig = {
    messagePlaceholder: "What do you need, and who are your customers?",
    submitLabel: study.cta.button,
    leadSource: study.cta.source,
  };

  return (
    <ServiceCampaignShell footerMascotBgClass="bg-forest-deep">
      <main>
        {/* Hero */}
        <section className="relative overflow-x-clip overflow-y-hidden bg-secondary px-4 pt-28 pb-14 md:pt-36 md:pb-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 m-auto h-[340px] w-[340px] text-forest-dark/60 motion-safe:animate-[spin_120s_linear_infinite] md:h-[560px] md:w-[560px] lg:h-[700px] lg:w-[700px]"
          >
            <Star18 className="h-full w-full" />
          </div>

          <div className="relative z-10 mx-auto max-w-5xl text-center">
            <nav
              aria-label="Breadcrumb"
              className="font-bricolage text-sm text-foreground/60"
            >
              <ol className="flex flex-wrap items-center justify-center gap-x-2">
                <li>
                  <Link href="/" className="hover:text-primary">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/case-studies" className="hover:text-primary">
                    Case studies
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-foreground/85">
                  {study.breadcrumb}
                </li>
              </ol>
            </nav>

            <GreenButton>{study.eyebrow}</GreenButton>

            <AnimatedHeroHeading
              as="h1"
              words={buildHeroHeadingWords(
                study.heading,
                study.headingUnderline,
              )}
              className="mt-0 gap-x-3 pt-1 text-[min(1.9rem,8vw)] leading-[1.15] sm:text-4xl md:mt-0 md:text-4xl lg:text-5xl"
            />

            <div className="mx-auto my-6 h-1 w-20 rounded-full bg-primary opacity-50" />

            <p className="type-lead mx-auto max-w-[44rem] text-balance text-foreground/85">
              {study.summary}
            </p>
          </div>
        </section>

        {/* Full video */}
        <section className="relative z-10 bg-background section-pad">
          <div className="mx-auto max-w-5xl">
            <VideoPlayer video={study.fullVideo} />
            <p className="mt-3 text-center">
              <a
                href="#video-transcript"
                className="inline-flex min-h-[44px] items-center font-bricolage text-sm text-primary underline underline-offset-4 hover:no-underline md:text-base"
              >
                Read the transcript
              </a>
            </p>
          </div>
        </section>

        {/* At a glance */}
        <section className="relative z-10 bg-background px-4 pb-16 md:pb-[100px]">
          <div className="mx-auto max-w-5xl rounded-[2rem] bg-forest-deep p-6 text-foreground md:p-10">
            <h2 className="type-section mb-6 text-primary">
              At a glance
            </h2>
            <dl className="divide-y divide-white/15 font-bricolage">
              {study.glance.map((item) => (
                <div
                  key={item.label}
                  className="grid gap-1 py-4 first:pt-0 last:pb-0 md:grid-cols-[220px_1fr] md:gap-6"
                >
                  <dt className="font-semibold">{item.label}</dt>
                  <dd className="leading-relaxed text-foreground/80">
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 underline underline-offset-4 hover:no-underline"
                      >
                        {item.value}
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                      </a>
                    ) : (
                      item.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* What the client needed */}
        <section className="relative z-10 bg-forest-deep section-pad">
          <div
            className={
              study.challenge
                ? "mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-16"
                : "mx-auto max-w-4xl"
            }
          >
            <TextBlock block={study.need} />
            {study.challenge && <TextBlock block={study.challenge} />}
          </div>
        </section>

        {/* What we did, with the short video alongside */}
        <section className="relative z-10 bg-secondary section-pad">
          <div className="mx-auto max-w-6xl">
            <h2 className={`mb-10 text-center md:mb-14 ${H2_CLASS}`}>
              {study.work.heading}
            </h2>

            <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-8">
                <ol className="space-y-5">
                  {study.work.steps.map((step, index) => (
                    <li
                      key={step.description}
                      className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-forest-deep/80 p-6 sm:flex-row sm:gap-6 md:p-7"
                    >
                      <span
                        aria-hidden="true"
                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-primary/25 bg-primary/15 font-dela text-base text-primary"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0 flex-1">
                        {step.title && (
                          <h3 className="type-label-sm mb-2 text-foreground">
                            {step.title}
                          </h3>
                        )}
                        <p className="type-body-sm text-foreground/85">
                          {step.description}
                        </p>
                        {step.image && <Picture image={step.image} />}
                      </div>
                    </li>
                  ))}
                </ol>
                {study.work.image && <Picture image={study.work.image} />}
              </div>

              <div className="mx-auto w-full max-w-[300px] lg:sticky lg:top-8 lg:col-span-4">
                <VideoPlayer video={study.shortVideo} portrait />
              </div>
            </div>
          </div>
        </section>

        {/* Results: only where the client's own account backs the numbers */}
        {study.results && (
          <section className="relative z-10 bg-forest-deep section-pad">
            <div className="mx-auto max-w-5xl">
              <div className="mb-10 text-center md:mb-12">
                <h2 className={H2_CLASS}>Results</h2>
                <p className="type-body mx-auto mt-5 max-w-3xl text-foreground/85">
                  {study.results.intro}
                </p>
              </div>
              <div className="space-y-12">
                {study.results.tables.map((table) => (
                  <DataTable key={table.caption} table={table} />
                ))}
              </div>
              <div className="type-body-sm mt-8 space-y-4 text-foreground/85">
                {study.results.notes.map((note) => (
                  <p key={note}>{note}</p>
                ))}
              </div>
            </div>
          </section>
        )}

        {study.outcome && (
          <section className="relative z-10 bg-forest-deep section-pad">
            <div className="mx-auto max-w-4xl">
              <TextBlock block={study.outcome} />
            </div>
          </section>
        )}

        {/* Key takeaways */}
        <section className="relative z-10 bg-background section-pad">
          <div className="mx-auto max-w-6xl">
            <h2 className={`mb-10 text-center md:mb-14 ${H2_CLASS}`}>
              {renderHeadingWithUnderline("Key takeaways", "takeaways")}
            </h2>
            <ul className="grid gap-5 lg:grid-cols-3">
              {study.takeaways.map((takeaway) => (
                <li
                  key={takeaway}
                  className="flex items-start gap-4 rounded-3xl border border-primary/15 bg-secondary/30 p-6 md:p-7"
                >
                  <CheckCircle2
                    className="mt-1 h-5 w-5 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <p className="type-body-sm text-foreground/85">
                    {takeaway}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <ServiceFaqSection faqs={study.faqs} className="bg-secondary" />

        {/* Services used */}
        <section className="relative z-10 border-t border-white/10 bg-forest-deep px-4 py-12">
          <div className="mx-auto max-w-6xl">
            <h2 className="type-label mb-6 text-center text-primary">
              Services used
            </h2>
            <ul className="flex flex-wrap items-center justify-center gap-3">
              {study.servicesUsed.map((service) => (
                <li key={service.label}>
                  {service.href ? (
                    <Link
                      href={service.href}
                      className="group inline-flex items-center gap-2 rounded-full border border-primary/25 bg-white/5 px-5 py-2.5 font-bricolage text-sm font-medium text-foreground transition-colors hover:border-primary/60 hover:bg-primary/10 hover:text-primary md:text-base"
                    >
                      <span>{service.label}</span>
                      <ArrowRight className="h-4 w-4 shrink-0 motion-safe:transition-transform group-hover:translate-x-1" />
                    </Link>
                  ) : (
                    <span className="inline-flex rounded-full border border-white/15 px-5 py-2.5 font-bricolage text-sm font-medium text-foreground/75 md:text-base">
                      {service.label}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <ServiceFinalCTA
          finalCta={{
            heading: study.cta.heading,
            description: [study.cta.line],
          }}
          leadSource={formConfig.leadSource}
        >
          <ServiceLeadForm
            idPrefix="final"
            serviceSlug={`case-study-${study.slug}`}
            config={formConfig}
            heading={study.cta.button}
          />
        </ServiceFinalCTA>

        {/* Transcript */}
        <section className="relative z-10 bg-forest-deep section-pad">
          <OpenTranscriptOnHash id="video-transcript" />
          <div className="mx-auto max-w-5xl">
            <details
              id="video-transcript"
              className="group scroll-mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                <h2 className="type-item text-primary">
                  Video transcript
                </h2>
                <ChevronDown
                  className="h-6 w-6 shrink-0 text-primary transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="mt-6">
                {study.transcript.note && (
                  <p className="type-body-sm mb-5 text-foreground/85">
                    {study.transcript.note}
                  </p>
                )}
                <DataTable
                  table={{
                    caption: `Video transcript: ${study.fullVideo.title}`,
                    columns: study.transcript.columns,
                    rows: study.transcript.rows,
                  }}
                />
              </div>
            </details>
          </div>
        </section>
      </main>
    </ServiceCampaignShell>
  );
}
