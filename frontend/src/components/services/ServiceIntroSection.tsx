import { CheckCircle2 } from "lucide-react";
import type { ServiceHeroContent } from "@/types/serviceLanding";

/** The first section under the hero: who we are and three reasons. */
export function ServiceIntroSection({
  intro,
}: {
  intro: NonNullable<ServiceHeroContent["intro"]>;
}) {
  return (
    <section className="section-pad bg-background">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:gap-16">
        <p className="type-lead max-w-[62ch] text-foreground/90 lg:col-span-7">
          {intro.text}
        </p>
        <ul className="divide-y divide-primary/20 border-y border-primary/20 lg:col-span-5 lg:self-start">
          {intro.points.map((item) => (
            <li key={item} className="type-body flex items-start gap-4 py-5">
              <CheckCircle2
                className="mt-1 h-5 w-5 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
