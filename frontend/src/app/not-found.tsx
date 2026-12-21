import type { Metadata } from "next";
import NotFoundClient from "@/components/pages/NotFoundClient";

export const metadata: Metadata = {
  title: "Page not found | EyeLevel Studio",
  robots: { index: false },
};

export default function NotFound() {
  return <NotFoundClient />;
}
