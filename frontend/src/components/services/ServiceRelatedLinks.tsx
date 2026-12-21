import Link from "next/link";
import { ArrowRight } from "lucide-react";

export interface RelatedServiceLinkItem {
  label: string;
  href: string;
}

export interface ServiceRelatedLinksProps {
  heading?: string;
  links: RelatedServiceLinkItem[];
  bgClass?: string;
}

export function ServiceRelatedLinks({
  heading = "Related services",
  links,
  bgClass = "bg-forest-deep",
}: ServiceRelatedLinksProps) {
  if (!links.length) return null;

  return (
    <section
      aria-label={heading}
      className={`relative z-10 border-t border-white/10 px-4 py-12 ${bgClass}`}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <h2 className="font-dela text-lg uppercase text-primary md:text-xl">
          {heading}
        </h2>
        <div className="flex flex-wrap items-center gap-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group inline-flex items-center gap-2 rounded-full border border-primary/25 bg-white/5 px-5 py-2.5 font-bricolage text-sm font-medium text-foreground transition-colors hover:border-primary/60 hover:bg-primary/10 hover:text-primary md:text-base"
            >
              <span>{link.label}</span>
              <ArrowRight className="h-4 w-4 shrink-0 motion-safe:transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
