import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Campaign Ended | EyeLevel Growth Studio",
  robots: { index: false, follow: false },
};

// Campaign disabled — returns 404 while preserving source files for reference.
export default function FreeWeddingFilmPage() {
  notFound();
}
