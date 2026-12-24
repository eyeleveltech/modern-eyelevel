"use client";

import { useState, type CSSProperties } from "react";
import {
  Award,
  BarChart3,
  Bot,
  Calendar,
  CheckCircle2,
  Code2,
  Database,
  Gamepad2,
  GraduationCap,
  Image as ImageIcon,
  Layers,
  MapPin,
  MessageCircle,
  PenLine,
  Phone,
  Plus,
  RefreshCw,
  Search,
  Share2,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Target,
  Users,
  Video,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type {
  ServiceExplorerContent,
  ServiceIconName,
} from "@/types/serviceLanding";
import { RichText } from "./RichText";
import { ServiceSectionHeading } from "./ServiceSectionHeading";
import { panelOn, type Surface } from "./surfaces";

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
  message: MessageCircle,
  phone: Phone,
  users: Users,
  "map-pin": MapPin,
  pen: PenLine,
  image: ImageIcon,
  award: Award,
  graduation: GraduationCap,
  cart: ShoppingCart,
  refresh: RefreshCw,
};

interface ServiceExplorerSectionProps {
  explorer: ServiceExplorerContent;
  surface: Surface;
}

/**
 * Desktop: a list of titles that drives one large panel (hover, focus or click).
 * Phone: the same list opens in place. Every description stays in the HTML.
 */
export function ServiceExplorerSection({
  explorer,
  surface,
}: ServiceExplorerSectionProps) {
  const [active, setActive] = useState(0);
  const [openOnPhone, setOpenOnPhone] = useState<ReadonlySet<number>>(
    () => new Set([0]),
  );

  if (!explorer.items.length) return null;

  const togglePhone = (idx: number) =>
    setOpenOnPhone((current) => {
      const next = new Set(current);
      if (!next.delete(idx)) next.add(idx);
      return next;
    });

  const panelCell =
    "lg:col-start-2 lg:self-start lg:sticky lg:top-28 lg:h-[30rem] lg:[grid-row:var(--panel-row)]";

  return (
    <section
      id={explorer.id}
      className={`section-pad relative z-10 scroll-mt-20 ${surface}`}
    >
      <div className="mx-auto max-w-6xl">
        <ServiceSectionHeading
          heading={explorer.heading}
          underline={explorer.headingUnderline}
          intro={explorer.intro}
        />

        <div
          className="mt-10 md:mt-14 lg:grid lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-x-14"
          style={
            {
              "--panel-row": `1 / span ${explorer.items.length}`,
            } as CSSProperties
          }
        >
          <div
            aria-hidden="true"
            className={`hidden rounded-[2rem] lg:block ${panelOn(surface)} ${panelCell}`}
          />

          {explorer.items.map((item, idx) => {
            const Icon = iconMap[item.icon];
            const isActive = active === idx;
            const isOpenOnPhone = openOnPhone.has(idx);
            const panelId = `${explorer.id}-${idx}`;

            return (
              <div key={item.title} className="border-b border-white/15 lg:contents">
                <h3
                  className="lg:col-start-1 lg:border-b lg:border-white/15 lg:[grid-row:var(--row)]"
                  style={{ "--row": idx + 1 } as CSSProperties}
                >
                  <button
                    type="button"
                    aria-controls={panelId}
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse") setActive(idx);
                    }}
                    onFocus={() => setActive(idx)}
                    onClick={() => {
                      setActive(idx);
                      togglePhone(idx);
                    }}
                    className={`group flex w-full items-center justify-between gap-4 rounded-sm py-5 type-label text-left text-foreground outline-none transition-[color,padding] duration-300 ease-out focus-visible:ring-2 focus-visible:ring-primary lg:py-[1.15rem] ${
                      isActive
                        ? "lg:pl-4 lg:text-primary"
                        : "lg:text-foreground/60 lg:hover:text-foreground"
                    }`}
                  >
                    {item.title}
                    <Plus
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-primary transition-transform duration-300 lg:hidden ${
                        isOpenOnPhone ? "rotate-45" : ""
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className={`hidden h-3 w-3 shrink-0 rounded-full bg-primary transition-transform duration-300 lg:block ${
                        isActive ? "scale-100" : "scale-0"
                      }`}
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  className={`grid transition-[grid-template-rows,opacity,transform,visibility] duration-300 ease-out lg:z-10 lg:grid-rows-[1fr] ${panelCell} ${
                    isOpenOnPhone
                      ? "visible grid-rows-[1fr]"
                      : "invisible grid-rows-[0fr]"
                  } ${
                    isActive
                      ? "lg:visible lg:translate-y-0 lg:opacity-100"
                      : "lg:invisible lg:translate-y-3 lg:opacity-0"
                  }`}
                >
                  <div className="overflow-hidden lg:flex lg:flex-col lg:justify-between lg:p-10">
                    <span
                      aria-hidden="true"
                      className="hidden h-36 w-36 shrink-0 items-center justify-center rounded-full bg-primary text-forest-deep lg:flex"
                    >
                      <Icon className="h-[4.5rem] w-[4.5rem]" strokeWidth={1.25} />
                    </span>
                    <p
                      className={`type-body-sm max-w-[60ch] pb-6 text-foreground/85 lg:pb-0 lg:font-medium lg:leading-[1.45] lg:text-foreground ${
                        item.description.length > 190 ? "lg:text-xl" : "lg:text-2xl"
                      }`}
                    >
                      <RichText text={item.description} />
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
