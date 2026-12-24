import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServiceSectionHeading } from "@/components/services/ServiceSectionHeading";
import { StarLabel } from "@/components/shared/StarLabel";
import { serviceGroups, servicesInGroup, starService } from "@/data/serviceCatalog";

/** Every service on show, in its group. A row fills with lime as you point at it. */
const ServicesSection = () => {
  return (
    <section
      id="services"
      className="relative scroll-mt-20 bg-background section-pad"
    >
      <div className="mx-auto max-w-6xl">
        <ServiceSectionHeading
          heading="What does EyeLevel do?"
          underline="EyeLevel"
          intro="EyeLevel Growth Studio is a digital marketing agency in Chennai that also builds the tech behind the marketing. We do 12 things. Pick one or hand us the lot."
        />

        <Link
          href={starService.href}
          className="group relative mt-10 grid gap-x-12 gap-y-4 overflow-hidden rounded-3xl border border-white/10 bg-forest-deep p-7 outline-none focus-visible:ring-2 focus-visible:ring-primary md:mt-16 md:p-10 lg:grid-cols-12 lg:items-end lg:p-12"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 origin-bottom scale-y-0 bg-primary transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100 motion-reduce:transition-none"
          />
          <span className="relative lg:col-span-6">
            <StarLabel className="transition-colors duration-300 group-hover:text-forest-deep group-focus-visible:text-forest-deep" />
            <h3 className="type-feature mt-4 text-primary transition-colors duration-300 group-hover:text-forest-deep group-focus-visible:text-forest-deep">
              {starService.name}
            </h3>
          </span>
          <span className="relative flex items-end justify-between gap-8 lg:col-span-6">
            <span className="type-body text-foreground/90 transition-colors duration-300 group-hover:text-forest-deep group-focus-visible:text-forest-deep">
              {starService.summary}
            </span>
            <ArrowRight
              aria-hidden="true"
              className="h-8 w-8 shrink-0 text-primary transition-[color,transform] duration-300 group-hover:translate-x-1 group-hover:text-forest-deep group-focus-visible:text-forest-deep"
            />
          </span>
        </Link>

        <div className="mt-12 space-y-12 md:mt-16 md:space-y-16">
          {serviceGroups.map((group) => (
            <div key={group} className="grid gap-4 lg:grid-cols-12 lg:gap-12">
              <h3 className="type-label text-foreground lg:sticky lg:top-32 lg:col-span-3 lg:self-start lg:pt-6">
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
                      <span className="type-label relative col-start-1 row-start-1 text-primary transition-[color,transform] duration-300 group-hover:translate-x-4 group-hover:text-forest-deep group-focus-visible:translate-x-4 group-focus-visible:text-forest-deep">
                        {service.name}
                      </span>
                      <span className="relative col-span-2 col-start-1 type-body-sm row-start-2 text-foreground/85 transition-colors duration-300 group-hover:text-forest-deep group-focus-visible:text-forest-deep md:col-span-1 md:col-start-2 md:row-start-1">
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
