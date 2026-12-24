import founderCutout from "@/assets/content/people/akmal_cutout.webp";
import { PersonPanel } from "./PersonPanel";

export function FounderPortrait({ className }: { className?: string }) {
  return (
    <PersonPanel
      src={founderCutout}
      width={900}
      height={1252}
      alt="Akmal Rahman, Co-Founder of EyeLevel Growth Studio"
      panelTop="top-[17%]"
      imageClassName="w-[92%]"
      className={className}
    />
  );
}
