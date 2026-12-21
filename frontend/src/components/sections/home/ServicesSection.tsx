import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServiceSectionHeading } from "@/components/services/ServiceSectionHeading";
import { serviceGroups, servicesInGroup } from "@/data/serviceCatalog";

/** Every service on show, in its group. A row fills with lime as you point at it. */
const ServicesSection = () => {
  return (
    <section
      id="services"
      className="relative scroll-mt-20 bg-background px-4 py-16 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <ServiceSectionHeading
          heading="What does EyeLevel do?"
          underline="EyeLevel"
          intro="We do 11 things, in three groups. Pick one or hand us the lot."
        />

        <div className="mt-10 space-y-12 md:mt-16 md:space-y-16">
          {serviceGroups.map((group) => (
            <div key={group} className="grid gap-4 lg:grid-cols-12 lg:gap-12">
              <h3 className="font-dela text-xl uppercase text-foreground lg:sticky lg:top-32 lg:col-span-3 lg:self-start lg:pt-6">
                {group}
              </h3>
              <ul className="border-t border-white/15 lg:col-span-9">
                {servicesInGroup(group).map((service) => (
                  <li key={service.slug} className="border-b border-white/15">
                    <Link
                      href={service.href}
                      className="group relative grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 overflow-hidden rounded-sm py-5 outline-none focus-visible:ring-2 focus-visible:ring-primary md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_auto] md:py-6"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 origin-bottom scale-y-0 bg-primary transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100"
                      />
                      <span className="relative col-start-1 row-start-1 font-dela text-lg uppercase leading-snug text-primary transition-[color,transform] duration-300 group-hover:translate-x-4 group-hover:text-forest-deep group-focus-visible:translate-x-4 group-focus-visible:text-forest-deep md:text-xl">
                        {service.name}
                      </span>
                      <span className="relative col-span-2 col-start-1 row-start-2 font-bricolage text-base leading-relaxed text-foreground/80 transition-colors duration-300 group-hover:text-forest-deep group-focus-visible:text-forest-deep md:col-span-1 md:col-start-2 md:row-start-1">
                        {service.summary}
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        className="relative col-start-2 row-start-1 h-6 w-6 text-primary transition-[color,transform] duration-300 group-hover:-translate-x-4 group-hover:text-forest-deep group-focus-visible:-translate-x-4 group-focus-visible:text-forest-deep md:col-start-3"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 lg:grid lg:grid-cols-12 lg:gap-12">
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 font-bricolage text-lg font-semibold text-primary underline-offset-4 hover:underline lg:col-span-9 lg:col-start-4"
          >
            See all services
            <ArrowRight
              aria-hidden="true"
              className="h-5 w-5 motion-safe:transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
