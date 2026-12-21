import founderCutout from "@/assets/content/people/akmal_cutout.webp";
import { Star18 } from "./Star18";

/** Akmal in front of the turning brand star. Sits on the section's bottom edge. */
export function FounderPortrait({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative mx-auto flex w-full max-w-[22rem] items-end justify-center lg:max-w-none ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-[-4%] bottom-[-12%] aspect-square text-primary motion-safe:animate-[spin_120s_linear_infinite]"
      >
        <Star18 className="h-full w-full" />
      </div>
      <img
        loading="lazy"
        src={founderCutout}
        alt="Akmal Rahman, Co-Founder of EyeLevel Growth Studio"
        className="relative w-[78%] lg:w-[82%]"
      />
    </div>
  );
}
