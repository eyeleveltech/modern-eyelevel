import { ArrowRight } from "lucide-react";
import { FounderPortrait } from "@/components/shared/FounderPortrait";
import { Button } from "@/components/ui/button";

const FounderSection = () => {
  return (
    <section className="relative overflow-hidden bg-background section-pad">
      <h2 className="type-section mx-auto max-w-6xl text-primary">
        Why do brands pick EyeLevel?
      </h2>

      <div className="mx-auto mt-10 grid max-w-6xl gap-12 md:mt-14 lg:grid-cols-12 lg:items-end lg:gap-16">
        <div className="min-w-0 lg:order-2 lg:col-span-7">
          <p className="type-body font-semibold text-primary">
            From our co-founder
          </p>
          <p className="type-feature normal-case mt-2 text-foreground">
            I sat where you&rsquo;re sitting.
          </p>

          <div className="type-body mt-6 max-w-[62ch] space-y-5 text-foreground/85">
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

          <p className="type-body mt-8 border-t border-white/15 pt-6 font-semibold text-primary">
            Akmal Rahman, Co-Founder, EyeLevel Growth Studio
          </p>

          <Button asChild size="lg" className="group mt-6">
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

        <FounderPortrait className="lg:order-1 lg:col-span-5" />
      </div>
    </section>
  );
};

export default FounderSection;
