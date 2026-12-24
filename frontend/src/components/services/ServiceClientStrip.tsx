import { LOGO_DETAILED, LOGO_WHITE } from "@/lib/logoTone";
import type { ServiceClientStripContent } from "@/types/serviceLanding";

interface ServiceClientStripProps {
  clients?: ServiceClientStripContent;
}

export function ServiceClientStrip({ clients }: ServiceClientStripProps) {
  if (!clients?.brands.length) return null;

  return (
    <section className="relative z-10 border-t border-white/10 bg-secondary px-4 py-8 text-foreground md:py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 lg:flex-row lg:items-center lg:gap-12">
        <h2
          className={`type-label-sm shrink-0 ${
            clients.brands.length < 3 ? "max-w-md" : "max-w-[13rem]"
          }`}
        >
          {clients.heading}
        </h2>
        <ul className={`grid flex-1 grid-cols-2 items-center gap-x-6 gap-y-6 sm:flex sm:flex-wrap sm:gap-x-8 ${
            clients.brands.length < 3 ? "lg:justify-end" : "sm:justify-between"
          }`}>
          {clients.brands.map((brand) => (
            <li key={brand.name} className="flex h-14 items-center">
              {brand.logo ? (
                <img
                  loading="lazy"
                  src={brand.logo}
                  alt={brand.name}
                  className={`max-h-14 max-w-[8.5rem] object-contain ${
                    brand.isBadge ? LOGO_DETAILED : LOGO_WHITE
                  }`}
                />
              ) : (
                <span className="max-w-[9rem] font-dela text-base uppercase leading-tight">
                  {brand.name}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
