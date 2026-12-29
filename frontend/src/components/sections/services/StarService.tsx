"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AgentOrbit } from "@/components/services/AgentOrbit";
import { StarLabel } from "@/components/shared/StarLabel";
import { Button } from "@/components/ui/button";
import { agents, starService } from "@/data/serviceCatalog";
import { servicePhotos } from "@/data/servicePhotos";

/** The star service. Pointing at an agent in the list lights it in the ring. */
const StarService = () => {
  const [active, setActive] = useState<number | null>(null);
  const photo = servicePhotos["agentic-ai"];

  return (
    <section id="star-service" className="section-pad relative bg-forest-deep">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <StarLabel />
          <h2 className="type-section mt-5 text-primary">{starService.name}</h2>
          <p className="type-body mt-5 max-w-[60ch] text-foreground/85">
            {starService.intro}
          </p>
          {photo && (
            <Image
              {...photo}
              width={1200}
              height={800}
              sizes="(min-width: 1024px) 550px, 100vw"
              className="mt-8 aspect-[3/2] w-full rounded-3xl object-cover"
            />
          )}
          <AgentOrbit
            active={active}
            className="mx-auto mt-10 hidden w-full max-w-[24rem] lg:block"
          />
        </div>

        <div className="lg:col-span-6">
          <ul className="border-t border-white/15" onPointerLeave={() => setActive(null)}>
            {agents.map((agent, idx) => (
              <li key={agent.id} className="border-b border-white/15">
                <Link
                  href={`${starService.href}#${agent.id}`}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") setActive(idx);
                  }}
                  onFocus={() => setActive(idx)}
                  onBlur={() => setActive(null)}
                  className="group relative grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 overflow-hidden rounded-sm py-5 outline-none focus-visible:ring-2 focus-visible:ring-primary lg:py-[1.6rem]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 origin-bottom scale-y-0 bg-primary transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100 motion-reduce:transition-none"
                  />
                  <h3 className="type-label relative text-primary transition-[color,transform] duration-300 group-hover:translate-x-4 group-hover:text-forest-deep group-focus-visible:translate-x-4 group-focus-visible:text-forest-deep">
                    {agent.name}
                  </h3>
                  <ArrowRight
                    aria-hidden="true"
                    className="relative h-6 w-6 text-primary transition-[color,transform] duration-300 group-hover:-translate-x-4 group-hover:text-forest-deep group-focus-visible:-translate-x-4 group-focus-visible:text-forest-deep"
                  />
                  <p className="type-body-sm relative col-span-2 text-foreground/85 transition-[color,transform] duration-300 group-hover:translate-x-4 group-hover:text-forest-deep group-focus-visible:translate-x-4 group-focus-visible:text-forest-deep">
                    {agent.whatItDoes}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
          <Button
            asChild
            size="lg"
            className="group mt-10 h-auto min-h-14 max-w-full whitespace-normal py-3"
          >
            <Link href={starService.href}>
              See {starService.name}
              <ArrowRight className="ml-2 h-5 w-5 shrink-0 motion-safe:transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default StarService;
