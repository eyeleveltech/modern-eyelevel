import type { ServiceClientStripContent } from "@/types/serviceLanding";

interface ServiceClientStripProps {
  clients?: ServiceClientStripContent;
}

/** The Home page's logo panel, with the few brands that suit this service. */
export function ServiceClientStrip({ clients }: ServiceClientStripProps) {
  if (!clients?.brands.length) return null;

  // Up to four cards fit one row from tablets up. More than that go three to a
  // row until the screen is wide enough for the longest names.
  const cardWidth =
    clients.brands.length > 4
      ? "md:w-[calc((100%-2rem)/3)] xl:w-auto xl:flex-1"
      : "md:w-auto md:flex-1";

  return (
    <section className="relative z-10 bg-secondary px-4 pb-12 pt-10 md:px-[5%] md:py-16">
      <div className="mx-auto max-w-[100rem] rounded-[2rem] border-[3px] border-brand-black bg-[#f5fbe4] px-4 pb-8 pt-9 text-brand-black shadow-[0_8px_0_hsl(var(--brand-black))] md:rounded-[3.5rem] md:px-[5%] md:pb-14 md:pt-12">
        <div className="mb-7 flex items-center justify-center gap-8 md:mb-10">
          <span aria-hidden="true" className="hidden flex-1 items-center gap-2.5 md:flex">
            <span className="h-0.5 flex-1 bg-gradient-to-r from-transparent to-brand-black" />
            <span className="h-3 w-3 rounded-full bg-brand-black" />
          </span>
          <h2 className="max-w-[17ch] text-balance text-center font-display text-[clamp(1.25rem,2.6vw,2.75rem)] uppercase leading-[1.1] tracking-tight">
            {clients.heading}
          </h2>
          <span aria-hidden="true" className="hidden flex-1 items-center gap-2.5 md:flex">
            <span className="h-3 w-3 rounded-full bg-brand-black" />
            <span className="h-0.5 flex-1 bg-gradient-to-l from-transparent to-brand-black" />
          </span>
        </div>
        <ul className="flex flex-wrap justify-center gap-3 md:gap-4 xl:flex-nowrap xl:gap-5">
          {clients.brands.map((brand) => (
            <li
              key={brand.name}
              className={`flex h-24 w-[calc((100%-0.75rem)/2)] items-center justify-center rounded-2xl bg-white px-3 md:h-32 md:max-w-[16.25rem] md:rounded-[1.875rem] xl:h-36 ${cardWidth}`}
            >
              {brand.logo ? (
                <img
                  loading="lazy"
                  src={brand.logo}
                  alt={brand.name}
                  className="h-auto max-h-[70%] w-auto max-w-[84%] object-contain"
                />
              ) : (
                <span className="text-center font-dela text-sm uppercase leading-tight md:text-base 2xl:text-lg">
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
