import Link from "next/link";
import { ArrowRight } from "lucide-react";
import WavyUnderline from "@/components/shared/WavyUnderline";
import { Button } from "@/components/ui/button";

const JoinUs = () => {
  return (
    <section className="relative bg-secondary section-pad">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-12 lg:items-end lg:gap-14">
        <h2 className="type-section text-primary lg:col-span-8">
          Want the marketing team you always wished you could{" "}
          <WavyUnderline>plug in?</WavyUnderline>
        </h2>
        <div className="lg:col-span-4">
          <p className="type-lead max-w-[50ch] font-medium text-foreground">
            30 minutes. No pitch deck. We&rsquo;ll tell you what we see.
          </p>
          <Button asChild size="lg" className="group mt-6 w-full sm:w-auto">
            <Link href="/booking">
              Book a free 30-minute call
              <ArrowRight className="ml-2 h-5 w-5 motion-safe:transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default JoinUs;
