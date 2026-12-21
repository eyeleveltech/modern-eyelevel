import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PeekingMascot } from "@/components/services/PeekingMascot";
import { Button } from "@/components/ui/button";

const AISearchSection = () => {
  return (
    <section className="relative overflow-hidden bg-forest-deep px-4 py-16 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-24 lg:grid-cols-12 lg:items-center lg:gap-14">
        <h2 className="text-balance font-dela text-[1.7rem] uppercase leading-[1.12] text-primary sm:text-3xl md:text-4xl lg:col-span-6 lg:text-5xl">
          Can customers find you on Google and in AI answers?
        </h2>

        <div className="relative lg:col-span-6 lg:mt-20">
          <PeekingMascot className="absolute bottom-[calc(100%-8px)] right-8 w-32 md:w-40" />
          <div className="relative rounded-[2rem] bg-card p-7 text-forest-deep md:p-10">
            <p className="font-bricolage text-lg leading-relaxed md:text-xl md:leading-relaxed">
              A lot of buyers now ask ChatGPT, Gemini or Google&rsquo;s AI
              Overviews before they ever visit a website. If those tools
              don&rsquo;t know you, you&rsquo;re not on the shortlist. We work on
              your website, content and listings so Google, Bing and AI tools can
              find your business and describe it accurately.
            </p>
            <Button
              asChild
              size="lg"
              className="group mt-8 h-auto min-h-14 max-w-full whitespace-normal py-3"
            >
              <Link href="/services/seo-aeo-geo">
                How SEO, AEO and GEO work
                <ArrowRight className="ml-2 h-5 w-5 shrink-0 motion-safe:transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AISearchSection;
