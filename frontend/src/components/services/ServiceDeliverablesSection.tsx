"use client";

import { useState, type CSSProperties } from "react";
import {
  BarChart3,
  Bot,
  Calendar,
  Check,
  CheckCircle2,
  Code2,
  Database,
  Gamepad2,
  Layers,
  Plus,
  Search,
  Share2,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  Video,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type {
  ServiceDeliverablesContent,
  ServiceIconName,
} from "@/types/serviceLanding";
import { RichText } from "./RichText";
import { ServiceSectionHeading } from "./ServiceSectionHeading";

const iconMap: Record<ServiceIconName, LucideIcon> = {
  sparkles: Sparkles,
  video: Video,
  code: Code2,
  smartphone: Smartphone,
  gamepad: Gamepad2,
  bot: Bot,
  database: Database,
  search: Search,
  target: Target,
  share: Share2,
  calendar: Calendar,
  layers: Layers,
  zap: Zap,
  shield: ShieldCheck,
  "bar-chart": BarChart3,
  check: CheckCircle2,
};

interface ServiceDeliverablesSectionProps {
  deliverables: ServiceDeliverablesContent;
}

/**
 * Desktop: a list of titles that drives one large panel (hover, focus or click).
 * Phone: the same list opens in place. Every description stays in the HTML.
 */
export function ServiceDeliverablesSection({
  deliverables,
}: ServiceDeliverablesSectionProps) {
  const [active, setActive] = useState(0);
  const [openOnPhone, setOpenOnPhone] = useState<ReadonlySet<number>>(
    () => new Set([0]),
  );

  if (!deliverables.items.length) return null;

  const togglePhone = (idx: number) =>
    setOpenOnPhone((current) => {
      const next = new Set(current);
      if (!next.delete(idx)) next.add(idx);
      return next;
    });

  // With only a few titles, each one gets a taller row and larger type.
  const isShortList = deliverables.items.length <= 4;

  const panelCell =
    "lg:col-start-2 lg:self-start lg:sticky lg:top-28 lg:h-[30rem] lg:[grid-row:var(--panel-row)]";

  return (
    <section
      id="service-deliverables"
      className="relative z-10 scroll-mt-20 bg-background px-4 py-16 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <ServiceSectionHeading
          heading={deliverables.heading}
          underline={deliverables.headingUnderline}
          intro={deliverables.intro}
        />

        <div
          className="mt-10 md:mt-14 lg:grid lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-x-14"
          style={
            {
              "--panel-row": `1 / span ${deliverables.items.length}`,
            } as CSSProperties
          }
        >
          <div
            aria-hidden="true"
            className={`hidden rounded-[2rem] bg-card lg:block ${panelCell}`}
          />

          {deliverables.items.map((item, idx) => {
            const Icon = item.icon ? iconMap[item.icon] : Layers;
            const isActive = active === idx;
            const isOpenOnPhone = openOnPhone.has(idx);
            const panelId = `deliverable-${idx}`;

            return (
              <div key={item.title} className="border-b border-white/15 lg:contents">
                <h3
                  className="lg:col-start-1 lg:border-b lg:border-white/15 lg:[grid-row:var(--row)]"
                  style={{ "--row": idx + 1 } as CSSProperties}
                >
                  <button
                    type="button"
                    aria-controls={panelId}
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse") setActive(idx);
                    }}
                    onFocus={() => setActive(idx)}
                    onClick={() => {
                      setActive(idx);
                      togglePhone(idx);
                    }}
                    className={`group flex w-full items-center justify-between gap-4 rounded-sm py-5 text-left font-dela text-lg uppercase leading-snug text-foreground outline-none transition-[color,padding] duration-300 ease-out focus-visible:ring-2 focus-visible:ring-primary md:text-xl ${
                      isShortList ? "lg:h-full lg:text-3xl" : "lg:py-[1.15rem]"
                    } ${
                      isActive
                        ? "lg:pl-4 lg:text-primary"
                        : "lg:text-foreground/60 lg:hover:text-foreground"
                    }`}
                  >
                    {item.title}
                    <Plus
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-primary transition-transform duration-300 lg:hidden ${
                        isOpenOnPhone ? "rotate-45" : ""
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className={`hidden h-3 w-3 shrink-0 rounded-full bg-primary transition-transform duration-300 lg:block ${
                        isActive ? "scale-100" : "scale-0"
                      }`}
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  className={`grid transition-[grid-template-rows,opacity,transform,visibility] duration-300 ease-out lg:z-10 lg:grid-rows-[1fr] ${panelCell} ${
                    isOpenOnPhone
                      ? "visible grid-rows-[1fr]"
                      : "invisible grid-rows-[0fr]"
                  } ${
                    isActive
                      ? "lg:visible lg:translate-y-0 lg:opacity-100"
                      : "lg:invisible lg:translate-y-3 lg:opacity-0"
                  }`}
                >
                  <div className="overflow-hidden lg:flex lg:flex-col lg:justify-between lg:p-10">
                    <span
                      aria-hidden="true"
                      className={`hidden shrink-0 items-center justify-center rounded-full bg-primary text-forest-deep lg:flex ${
                        item.points ? "h-24 w-24" : "h-40 w-40"
                      }`}
                    >
                      <Icon
                        className={item.points ? "h-12 w-12" : "h-20 w-20"}
                        strokeWidth={1.25}
                      />
                    </span>
                    <div className="pb-6 lg:pb-0">
                      {item.description && (
                        <p
                          className={`max-w-[60ch] font-bricolage text-base leading-relaxed text-foreground/80 lg:font-medium lg:leading-snug lg:text-forest-deep ${
                            item.description.length > 190 ? "lg:text-xl" : "lg:text-2xl"
                          }`}
                        >
                          {item.description}
                        </p>
                      )}
                      {item.points && (
                        <ul className="space-y-3 font-bricolage text-base leading-relaxed text-foreground/80 lg:text-lg lg:font-medium lg:leading-snug lg:text-forest-deep">
                          {item.points.map((point) => (
                            <li key={point} className="flex items-start gap-3">
                              <Check
                                aria-hidden="true"
                                className="mt-0.5 h-5 w-5 shrink-0 text-primary lg:text-forest-deep"
                              />
                              {point}
                            </li>
                          ))}
                        </ul>
                      )}
                      {item.tags && item.tags.length > 0 && (
                        <p className="mt-4 font-bricolage text-sm text-foreground/70 lg:text-base lg:text-forest-deep/70">
                          {item.tags.join(" · ")}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {deliverables.outro && (
          <p className="mt-10 max-w-[65ch] font-bricolage text-base leading-relaxed text-foreground/80 md:text-lg">
            <RichText text={deliverables.outro} />
          </p>
        )}
      </div>
    </section>
  );
}
