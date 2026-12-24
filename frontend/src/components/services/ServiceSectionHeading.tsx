import type { ReactNode } from "react";
import { RichText } from "./RichText";
import { renderHeadingWithUnderline } from "./headingUtils";

interface ServiceSectionHeadingProps {
  heading: string;
  underline?: string;
  intro?: string;
  /** "split" puts the intro beside the heading, "stack" puts it below. */
  arrangement?: "split" | "stack";
  children?: ReactNode;
}

export function ServiceSectionHeading({
  heading,
  underline,
  intro,
  arrangement = "split",
  children,
}: ServiceSectionHeadingProps) {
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
        className={`${
          arrangement === "stack" ? "type-feature" : "type-section"
        } text-primary ${
          isSplit ? "lg:col-span-7" : ""
        }`}
      >
        {renderHeadingWithUnderline(heading, underline)}
      </h2>
      {intro && (
        <p
          className={`type-body max-w-[65ch] text-foreground/85 ${isSplit ? "lg:col-span-5" : "mt-5"}`}
        >
          <RichText text={intro} />
        </p>
      )}
      {children}
    </div>
  );
}
