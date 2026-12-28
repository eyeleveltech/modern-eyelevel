import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ServiceLinkGroup } from "@/types/serviceLanding";

/**
 * Case studies, services and free tools to open next. The tools run on their
 * own small server, so they need a normal link instead of an in-app one.
 */
export function ServiceRelatedLinks({ groups }: { groups: ServiceLinkGroup[] }) {
  if (!groups.length) return null;

  return (
    <section className="relative z-10 bg-forest-deep px-4 py-12 md:py-16">
      <div className="mx-auto max-w-6xl">
        <h2 className="type-label text-primary">Related pages</h2>
        <dl className="mt-6 border-t border-white/15">
          {groups.map((group) => (
            <div
              key={group.label}
              className="grid gap-4 border-b border-white/15 py-5 md:grid-cols-[11rem_minmax(0,1fr)] md:items-center"
            >
              <dt className="type-body-sm font-semibold">{group.label}</dt>
              <dd className="flex flex-wrap items-center gap-3">
                {group.links.map((link) => {
                  const LinkTag = link.href.startsWith("/tools/") ? "a" : Link;
                  return (
                    <LinkTag
                      key={link.href}
                      href={link.href}
                      className="group inline-flex items-center gap-2 rounded-full border border-primary/25 bg-white/5 px-5 py-2.5 font-bricolage text-sm font-medium text-foreground transition-colors hover:border-primary/60 hover:bg-primary/10 hover:text-primary md:text-base"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="h-4 w-4 shrink-0 motion-safe:transition-transform group-hover:translate-x-1" />
                    </LinkTag>
                  );
                })}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
