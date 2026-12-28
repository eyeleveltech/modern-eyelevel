import { ArrowRight } from "lucide-react";
import { AnimatedHeroHeading } from "@/components/shared/AnimatedHeroHeading";
import GreenButton from "@/components/shared/GreenButton";
import { Button } from "@/components/ui/button";
import type {
  ServiceHeroContent,
  ServiceIdentityContent,
} from "@/types/serviceLanding";
import { HeroVideo } from "./HeroVideo";
import { buildHeroHeadingWords } from "./headingUtils";

interface ServiceVideoHeroProps {
  identity: ServiceIdentityContent;
  hero: ServiceHeroContent;
  video: string;
}

/**
 * Four lines of text on the empty left side of a silent video. On phones the
 * moving part of the video sits under the text instead.
 */
export function ServiceVideoHero({ identity, hero, video }: ServiceVideoHeroProps) {
  return (
    <section className="relative overflow-hidden bg-forest-deep px-4 pt-28 pb-10 md:pt-32 lg:flex lg:min-h-[min(100svh,50rem)] lg:items-center lg:py-28">
      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="flex min-w-0 flex-col items-start lg:max-w-[46%]">
          <GreenButton align="start">{identity.eyebrow}</GreenButton>
          <AnimatedHeroHeading
            as="h1"
            words={buildHeroHeadingWords(hero.heading, hero.headingUnderline)}
            className="mt-1 justify-start gap-x-3 pt-4 text-[min(2.25rem,9.2vw)] leading-[1.1] [word-spacing:0.12em] sm:text-5xl md:mt-1 md:text-5xl lg:gap-y-1 lg:text-[2.4rem] xl:text-[3.1rem]"
          />
          <p className="type-lead mt-6 max-w-[34rem] text-pretty text-foreground/85">
            {hero.line}
          </p>
          <Button
            asChild
            size="lg"
            className="group mt-8 h-auto min-h-14 w-full max-w-full whitespace-normal py-3 sm:w-auto"
          >
            <a href={hero.ctaHref ?? "#service-lead-form-final"}>
              {hero.ctaLabel}
              <ArrowRight className="ml-2 h-5 w-5 motion-safe:transition-transform group-hover:translate-x-1" />
            </a>
          </Button>
        </div>
      </div>

      <HeroVideo
        name={video}
        className="relative mx-auto mt-6 aspect-[760/646] w-full max-w-xl lg:absolute lg:right-[max(0px,calc((100vw-96rem)/2))] lg:top-1/2 lg:mt-6 lg:aspect-video lg:w-[80vw] lg:max-w-[78rem] lg:-translate-y-1/2 [mask-composite:intersect] [mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent),linear-gradient(transparent,#000_10%,#000_90%,transparent)] lg:[mask-image:linear-gradient(to_right,transparent,#000_14%,#000_97%,transparent),linear-gradient(transparent,#000_10%,#000_90%,transparent)]"
      />
    </section>
  );
}
