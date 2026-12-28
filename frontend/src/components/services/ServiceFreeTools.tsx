import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { freeTools, type FreeToolSlug } from "@/data/freeTools";
import type { Surface } from "./surfaces";

interface ServiceFreeToolsProps {
  tools?: FreeToolSlug[];
  surface: Surface;
}

/** A short section with a button to each free tool that suits this service. */
export function ServiceFreeTools({ tools, surface }: ServiceFreeToolsProps) {
  if (!tools?.length) return null;

  return (
    <section id="free-tools" className={`relative z-10 scroll-mt-20 px-4 py-14 md:py-20 ${surface}`}>
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-12 lg:gap-14">
        <h2 className="type-feature text-primary lg:col-span-4">
          {tools.length > 1 ? "Try our free tools" : "Try our free tool"}
        </h2>
        <ul className="divide-y divide-white/15 border-y border-white/15 lg:col-span-8">
          {tools.map((slug) => {
            const { name, line, icon: Icon } = freeTools[slug];
            return (
              <li
                key={slug}
                className="grid grid-cols-[3rem_minmax(0,1fr)] items-center gap-x-5 gap-y-5 py-6 sm:grid-cols-[3.5rem_minmax(0,1fr)_auto]"
              >
                <span className="grid h-12 w-12 place-items-center self-start rounded-2xl border border-primary/25 bg-primary/10 text-primary sm:h-14 sm:w-14 sm:self-center">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="type-item text-foreground">{name}</h3>
                  <p className="type-body-sm mt-1 text-foreground/75">{line}</p>
                </div>
                <Button
                  asChild
                  className="group col-start-2 justify-self-start text-base sm:col-start-3"
                >
                  <a href={`/tools/${slug}/`}>
                    Open tool
                    <span className="sr-only">: {name}</span>
                    <ArrowRight className="motion-safe:transition-transform group-hover:translate-x-1" />
                  </a>
                </Button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
