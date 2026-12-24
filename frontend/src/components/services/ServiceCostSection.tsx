import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ServiceCostContent } from "@/types/serviceLanding";
import { RichText } from "./RichText";
import { ServiceSectionHeading } from "./ServiceSectionHeading";
import type { Surface } from "./surfaces";

/** What the quote depends on, leading straight into asking for one. */
export function ServiceCostSection({
  cost,
  surface,
}: {
  cost: ServiceCostContent;
  surface: Surface;
}) {
  const { factors } = cost;

  return (
    <section
      id={cost.id}
      className={`section-pad relative z-10 scroll-mt-20 text-foreground ${surface}`}
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="min-w-0 lg:col-span-6">
          <ServiceSectionHeading
            heading={cost.heading}
            underline={cost.headingUnderline}
            intro={factors ? cost.paragraphs.join(" ") : undefined}
            arrangement="stack"
          />
          {cost.after?.map((paragraph) => (
            <p
              key={paragraph}
              className="type-lead mt-8 max-w-[50ch] font-semibold"
            >
              <RichText text={paragraph} />
            </p>
          ))}
          <Button
            asChild
            size="lg"
            className="group mt-7 h-auto min-h-14 max-w-full whitespace-normal py-3"
          >
            <a href={cost.cta.href}>
              {cost.cta.label}
              <ArrowRight className="ml-2 h-5 w-5 motion-safe:transition-transform group-hover:translate-x-1" />
            </a>
          </Button>
        </div>

        <div className="min-w-0 lg:col-span-6">
          {factors ? (
            <ul className="border-t border-white/15">
              {factors.map((factor) => (
                <li
                  key={factor}
                  className="type-spotlight border-b border-white/15 py-5 last:border-b-0"
                >
                  {factor}
                </li>
              ))}
            </ul>
          ) : (
            <div className="space-y-6">
              {cost.paragraphs.map((paragraph) => (
                <p key={paragraph} className="type-lead">
                  <RichText text={paragraph} />
                </p>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
