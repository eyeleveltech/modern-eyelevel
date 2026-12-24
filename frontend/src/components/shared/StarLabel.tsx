import { Star18 } from "./Star18";

/** Marks the star service wherever services are listed. */
export function StarLabel({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 font-bricolage text-base font-semibold text-brand-yellow ${className}`}
    >
      <Star18 className="h-5 w-5 motion-safe:animate-[spin_24s_linear_infinite]" />
      Star service
    </span>
  );
}
