import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { PersonPanel } from "@/components/shared/PersonPanel";
import WavyUnderline from "@/components/shared/WavyUnderline";
import akmal from "@/assets/content/people/akmal_bust_cutout.webp";
import jameel from "@/assets/content/people/jameel_cutout.webp";

interface Leader {
  name: string;
  role: string;
  image: string;
  size: number;
  bio: ReactNode;
  linkedin: string;
}

const leaders: Leader[] = [
  {
    name: "Mohammad Jameel",
    role: "Founder",
    image: jameel,
    size: 730,
    bio: "An investment banking professional with experience in wealth management and alternative investments for high-net-worth and celebrity clients. Jameel looks after the business, finance and partnerships at EyeLevel.",
    linkedin: "https://www.linkedin.com/in/muhammad-jameel-1b340836/",
  },
  {
    name: "Akmal Rahman",
    role: "Co-Founder",
    image: akmal,
    size: 880,
    bio: (
      <>
        Spent 15 years as a client-side marketing head across automotive, real
        estate, D2C and manufacturing, in India, the US, the UK and the UAE. At
        EyeLevel, Akmal leads strategy, positioning and growth for every client.
        He also writes most of what you read on this site. His full career is on{" "}
        <a
          href="https://akmalrahman.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-sm font-semibold text-primary underline underline-offset-4 outline-none hover:text-primary/80 focus-visible:ring-2 focus-visible:ring-primary"
        >
          akmalrahman.com
        </a>
        .
      </>
    ),
    linkedin: "https://www.linkedin.com/in/akmalbillekar",
  },
];

const Leadership = () => {
  return (
    <section className="relative overflow-hidden bg-secondary section-pad">
      <div className="mx-auto max-w-6xl">
        <h2 className="type-section text-primary">
          Who runs <WavyUnderline>EyeLevel?</WavyUnderline>
        </h2>

        <div className="mt-12 space-y-16 md:mt-16 md:space-y-24">
          {leaders.map((leader, index) => (
            <article
              key={leader.name}
              className="grid gap-8 md:grid-cols-12 md:items-center md:gap-10 lg:gap-16"
            >
              <PersonPanel
                src={leader.image}
                width={leader.size}
                height={leader.size}
                alt={`${leader.name}, ${leader.role} of EyeLevel Growth Studio`}
                panelTop="top-[20%]"
                className={`md:col-span-5 ${index % 2 ? "md:order-2" : ""}`}
              />
              <div className="min-w-0 md:col-span-7">
                <h3 className="type-section text-foreground">
                  {leader.name}
                </h3>
                <p className="type-label normal-case mt-3 text-primary">
                  {leader.role}
                </p>
                <p className="type-body mt-5 max-w-[60ch] text-foreground/85">
                  {leader.bio}
                </p>
                <a
                  href={leader.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${leader.name} on LinkedIn`}
                  className="group mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-sm font-bricolage text-base font-semibold text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-primary md:text-lg"
                >
                  LinkedIn
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-5 w-5 motion-safe:transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Leadership;
