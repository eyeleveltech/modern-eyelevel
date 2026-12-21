import { ArrowRight } from "lucide-react";
import { FounderPortrait } from "@/components/shared/FounderPortrait";
import { Button } from "@/components/ui/button";

const FounderSection = () => {
  return (
    <section className="relative overflow-hidden bg-background px-4 pt-16 md:pt-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:order-2 lg:col-span-7 lg:pb-28">
          <h2 className="text-balance font-dela text-[1.7rem] uppercase leading-[1.12] text-primary sm:text-3xl md:text-4xl lg:text-5xl">
            Why do brands pick EyeLevel?
          </h2>

          <p className="mt-8 font-bricolage text-base font-semibold text-primary md:text-lg">
            From our co-founder
          </p>
          <p className="mt-2 text-balance font-dela text-2xl leading-snug text-foreground md:text-3xl">
            I sat where you&rsquo;re sitting.
          </p>

          <div className="mt-6 max-w-[62ch] space-y-5 font-bricolage text-base leading-relaxed text-foreground/85 md:text-lg">
            <p>
              For 15 years, I was on the client side. I ran marketing for brands
              in India, the US, the UK and the UAE. I decided which agency got
              the budget and which one got fired.
            </p>
            <p>
              I kept seeing the same thing. Great pitches. Slow execution.
              Reports packed with reach and impressions. Nobody taking
              responsibility for sales.
            </p>
            <p>
              So we built EyeLevel the other way round. The team that plans your
              marketing also does the work. No account managers passing messages
              back and forth. We watch leads, sales and cost per lead, because
              those are the numbers your boss cares about.
            </p>
          </div>

          <p className="mt-6 font-bricolage text-base font-semibold text-primary md:text-lg">
            Akmal Rahman, Co-Founder, EyeLevel Growth Studio
          </p>

          <Button asChild size="lg" className="group mt-8">
            <a
              href="https://akmalrahman.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Read the founder&rsquo;s story
              <ArrowRight className="ml-2 h-5 w-5 motion-safe:transition-transform group-hover:translate-x-1" />
            </a>
          </Button>
        </div>

        <FounderPortrait className="lg:order-1 lg:col-span-5 lg:self-end" />
      </div>
    </section>
  );
};

export default FounderSection;
