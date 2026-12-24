"use client";

import { useEffect, useRef, useState } from "react";
import { Check, UserCheck } from "lucide-react";
import type { ServiceAgentsContent } from "@/types/serviceLanding";
import { agentIcons } from "./agentIcons";
import { RichText } from "./RichText";
import { panelOn, type Surface } from "./surfaces";

/**
 * Every agent in full. On desktop the list of names stays in view on the left
 * and marks the agent you are reading.
 */
export function ServiceAgentsSection({
  agents,
  surface,
}: {
  agents: ServiceAgentsContent;
  surface: Surface;
}) {
  const listRef = useRef<HTMLDivElement>(null);
  const [reading, setReading] = useState(0);
  const { items } = agents;

  useEffect(() => {
    const articles = Array.from(listRef.current?.children ?? []);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setReading(articles.indexOf(entry.target));
        }
      },
      // A thin line a little above the middle of the screen.
      { rootMargin: "-40% 0px -59% 0px" },
    );
    articles.forEach((article) => observer.observe(article));
    return () => observer.disconnect();
  }, []);

  return (
    <section className={`section-pad relative z-10 ${surface}`}>
      <div className="mx-auto max-w-6xl lg:grid lg:grid-cols-12 lg:gap-12">
        <nav aria-label="AI agents" className="hidden lg:col-span-4 lg:block">
          <ul className="sticky top-32 border-t border-white/15">
            {items.map((item, idx) => {
              const isReading = idx === reading;

              return (
                <li key={item.id} className="border-b border-white/15">
                  <a
                    href={`#${item.id}`}
                    aria-current={isReading ? "location" : undefined}
                    className={`type-label-sm flex items-center justify-between gap-4 rounded-sm py-4 outline-none transition-[color,padding] duration-300 focus-visible:ring-2 focus-visible:ring-primary motion-reduce:transition-none ${
                      isReading
                        ? "pl-4 text-primary"
                        : "text-foreground/65 hover:text-foreground"
                    }`}
                  >
                    {item.name}
                    <span
                      aria-hidden="true"
                      className={`h-3 w-3 shrink-0 rounded-full bg-primary transition-transform duration-300 motion-reduce:transition-none ${
                        isReading ? "scale-100" : "scale-0"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div ref={listRef} className="space-y-6 lg:col-span-8 lg:space-y-10">
          {items.map((item) => {
            const Icon = agentIcons[item.icon];

            return (
              <article
                key={item.id}
                id={item.id}
                className={`scroll-mt-24 overflow-hidden rounded-3xl border border-white/10 lg:scroll-mt-28 ${panelOn(surface)}`}
              >
                <div className="p-6 md:p-10 lg:p-12">
                  <div className="flex flex-col-reverse items-start justify-between gap-5 md:flex-row md:gap-6">
                    <h2 className="type-feature text-primary">{item.name}</h2>
                    <span
                      aria-hidden="true"
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary text-forest-deep md:h-[4.5rem] md:w-[4.5rem]"
                    >
                      <Icon className="h-1/2 w-1/2" strokeWidth={1.5} />
                    </span>
                  </div>
                  <p className="type-lead mt-6 max-w-[60ch] font-medium text-foreground">
                    <RichText text={item.intro} />
                  </p>
                  <ul className="mt-7 border-t border-white/15">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-4 border-b border-white/15 py-4"
                      >
                        <Check
                          aria-hidden="true"
                          className="mt-1 h-5 w-5 shrink-0 text-primary"
                        />
                        <p className="type-body-sm text-foreground/90">{point}</p>
                      </li>
                    ))}
                  </ul>
                  {item.after?.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="type-body-sm mt-6 max-w-[65ch] text-foreground/85"
                    >
                      <RichText text={paragraph} />
                    </p>
                  ))}
                </div>
                <div className="flex items-start gap-4 border-t border-white/10 bg-background px-6 py-6 md:px-10 lg:px-12">
                  <UserCheck
                    aria-hidden="true"
                    className="mt-0.5 h-6 w-6 shrink-0 text-primary"
                  />
                  <p className="type-body-sm text-foreground">
                    <strong className="font-semibold text-primary">
                      Who decides:
                    </strong>{" "}
                    <RichText text={item.whoDecides} />
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
