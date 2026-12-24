import { ArrowDown } from "lucide-react";
import type { ServiceAgentIndexContent } from "@/types/serviceLanding";
import { agentIcons } from "./agentIcons";
import { ServiceSectionHeading } from "./ServiceSectionHeading";
import { panelOn, type Surface } from "./surfaces";

/** One card per agent. Each jumps to that agent's section further down. */
export function ServiceAgentIndex({
  index,
  surface,
}: {
  index: ServiceAgentIndexContent;
  surface: Surface;
}) {
  return (
    <section
      id={index.id}
      className={`section-pad relative z-10 scroll-mt-20 ${surface}`}
    >
      <div className="mx-auto max-w-6xl">
        <ServiceSectionHeading
          heading={index.heading}
          underline={index.headingUnderline}
        />
        <ul className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2 lg:grid-cols-3">
          {index.items.map((item) => {
            const Icon = agentIcons[item.icon];

            return (
              <li key={item.targetId}>
                <a
                  href={`#${item.targetId}`}
                  className={`group relative grid h-full grid-cols-[auto_1fr] items-center gap-x-5 gap-y-3 overflow-hidden rounded-3xl border border-white/10 p-6 outline-none focus-visible:ring-2 focus-visible:ring-primary md:flex md:flex-col md:items-start md:gap-0 md:p-8 ${panelOn(surface)}`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 origin-bottom scale-y-0 bg-primary transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100 motion-reduce:transition-none"
                  />
                  <span className="relative flex w-full items-start justify-between">
                    <Icon
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className="h-9 w-9 text-primary transition-colors duration-300 group-hover:text-forest-deep group-focus-visible:text-forest-deep md:h-12 md:w-12"
                    />
                    <ArrowDown
                      aria-hidden="true"
                      className="hidden h-6 w-6 text-primary transition-[color,transform] duration-300 group-hover:translate-y-1 group-hover:text-forest-deep group-focus-visible:text-forest-deep motion-reduce:transition-none md:block"
                    />
                  </span>
                  <h3 className="type-label relative text-foreground transition-colors duration-300 group-hover:text-forest-deep group-focus-visible:text-forest-deep md:mt-10">
                    {item.name}
                  </h3>
                  <p className="type-body-sm relative col-span-2 text-foreground/85 transition-colors duration-300 group-hover:text-forest-deep group-focus-visible:text-forest-deep md:mt-3">
                    {item.description}
                  </p>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
