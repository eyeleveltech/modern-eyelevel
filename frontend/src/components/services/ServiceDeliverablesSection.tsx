import {
  BarChart3,
  Bot,
  Calendar,
  CheckCircle2,
  Code2,
  Database,
  Gamepad2,
  Layers,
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
import GreenButton from "@/components/shared/GreenButton";
import type {
  ServiceDeliverablesContent,
  ServiceIconName,
} from "@/types/serviceLanding";
import { renderHeadingWithUnderline } from "./headingUtils";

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

export function ServiceDeliverablesSection({
  deliverables,
}: ServiceDeliverablesSectionProps) {
  if (!deliverables.items.length) return null;

  return (
    <section
      id="service-deliverables"
      className="relative z-10 bg-background px-4 py-16 md:py-[100px]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center md:mb-16">
          <GreenButton>Deliverables</GreenButton>
          <h2 className="font-dela text-2xl uppercase leading-tight text-primary md:text-4xl lg:text-5xl">
            {renderHeadingWithUnderline(
              deliverables.heading,
              deliverables.headingUnderline,
            )}
          </h2>
          {deliverables.intro && (
            <p className="mx-auto mt-5 max-w-3xl font-bricolage text-base leading-relaxed text-foreground/80 md:text-lg">
              {deliverables.intro}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {deliverables.items.map((item, idx) => {
            const Icon = item.icon ? iconMap[item.icon] : Layers;

            return (
              <div
                key={`${item.title}-${idx}`}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-primary/15 bg-secondary/30 p-6 backdrop-blur-sm motion-safe:transition-colors motion-safe:duration-300 hover:border-primary/40 md:p-8"
              >
                <div>
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mb-3 font-dela text-lg uppercase leading-snug text-foreground md:text-xl">
                    {item.title}
                  </h3>
                  <p className="font-bricolage text-sm leading-relaxed text-foreground/75 md:text-base">
                    {item.description}
                  </p>
                </div>

                {item.tags && item.tags.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-bricolage text-xs text-primary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
