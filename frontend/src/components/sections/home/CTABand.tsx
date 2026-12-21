import Link from "next/link";
import { ArrowRight } from "lucide-react";
import WavyUnderline from "@/components/shared/WavyUnderline";
import { Button } from "@/components/ui/button";

const CTABand = () => {
  return (
    <section className="relative bg-primary px-4 py-16 text-forest-deep md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
        <h2 className="text-balance font-dela text-[1.9rem] uppercase leading-[1.08] sm:text-4xl md:text-5xl lg:col-span-7">
          What&rsquo;s stopping your{" "}
          <WavyUnderline color="hsl(var(--forest-deep))">marketing</WavyUnderline>{" "}
          from working?
        </h2>

        <div className="lg:col-span-5">
          <p className="max-w-[50ch] font-bricolage text-lg font-medium leading-relaxed md:text-xl md:leading-relaxed">
            30 minutes. No pitch deck. We&rsquo;ll tell you what we see in your
            marketing. If we&rsquo;re not the right team for you, we&rsquo;ll say
            so upfront.
          </p>
          <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <Button asChild size="lg" className="group bg-white">
              <Link href="/booking">
                Book a free 30-minute call
                <ArrowRight className="ml-2 h-5 w-5 motion-safe:transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-forest-deep text-forest-deep hover:bg-forest-deep hover:text-primary"
            >
              <a
                href="https://wa.me/919789099499"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp us
              </a>
            </Button>
          </div>
          <p className="mt-6 font-bricolage text-base font-medium md:text-lg">
            Or email{" "}
            <a
              href="mailto:hello@eyelevelstudio.in"
              className="font-semibold underline underline-offset-4 hover:text-forest-deep/70"
            >
              hello@eyelevelstudio.in
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTABand;
