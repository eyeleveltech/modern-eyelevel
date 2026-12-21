import type { ReactNode } from "react";
import { RichText, type RichTextTone } from "./RichText";
import { renderHeadingWithUnderline } from "./headingUtils";

interface ServiceSectionHeadingProps {
  heading: string;
  underline?: string;
  intro?: string;
  /** "light" is for cream and lime backgrounds. */
  tone?: RichTextTone;
  /** "split" puts the intro beside the heading, "stack" puts it below. */
  arrangement?: "split" | "stack";
  children?: ReactNode;
}

export function ServiceSectionHeading({
  heading,
  underline,
  intro,
  tone = "dark",
  arrangement = "split",
  children,
}: ServiceSectionHeadingProps) {
  const isLight = tone === "light";
  const isSplit = arrangement === "split" && Boolean(intro);

  return (
    <div
      className={
        isSplit
          ? `grid gap-5 lg:grid-cols-12 lg:gap-12 ${
              intro!.length > 180 ? "lg:items-start" : "lg:items-end"
            }`
          : ""
      }
    >
      <h2
        className={`text-balance font-dela text-[1.7rem] uppercase leading-[1.12] sm:text-3xl md:text-4xl ${
          arrangement === "stack" ? "xl:text-[2.6rem]" : "lg:text-5xl"
        } ${isLight ? "text-forest-deep" : "text-primary"} ${
          isSplit ? "lg:col-span-7" : ""
        }`}
      >
        {renderHeadingWithUnderline(
          heading,
          underline,
          isLight ? "hsl(var(--forest-deep))" : undefined,
        )}
      </h2>
      {intro && (
        <p
          className={`max-w-[65ch] font-bricolage text-base leading-relaxed md:text-lg ${
            isLight ? "text-forest-deep/80" : "text-foreground/80"
          } ${isSplit ? "lg:col-span-5" : "mt-5"}`}
        >
          <RichText text={intro} tone={tone} />
        </p>
      )}
      {children}
    </div>
  );
}
