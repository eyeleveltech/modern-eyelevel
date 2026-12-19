import type { Metadata } from "next";
import BookingClient from "@/components/pages/BookingClient";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import { buildMetadata } from "@/lib/seo";
import {
  bookingPageSchema,
  breadcrumbSchema,
  webPageSchema,
} from "@/hooks/schemas";

export const metadata: Metadata = buildMetadata({
  title: "Book a Free 30-Minute Call | EyeLevel Studio",
  description:
    "Pick a time for a free 30-minute call with EyeLevel Growth Studio. We'll look at your marketing, tell you what we see, and say if we're a fit.",
  keywords: [
    "book marketing consultation",
    "growth strategy consultation",
    "performance marketing consultation",
    "branding consultation",
    "AI marketing consultation",
  ],
  canonical: "https://theeyelevelstudio.com/booking",
  url: "https://theeyelevelstudio.com/booking",
});

export default function BookingPage() {
  return (
    <>
      <SiteEntitySchema />
      <JsonLd
        schema={[
          webPageSchema({
            url: "https://theeyelevelstudio.com/booking",
            name: "Book a Free 30-Minute Call | EyeLevel Studio",
            description:
              "Pick a time for a free 30-minute call with EyeLevel Growth Studio. We'll look at your marketing, tell you what we see, and say if we're a fit.",
          }),
          bookingPageSchema,
          breadcrumbSchema([
            { name: "Home", url: "https://theeyelevelstudio.com/" },
            { name: "Booking", url: "https://theeyelevelstudio.com/booking" },
          ]),
        ]}
      />
      <BookingClient />
    </>
  );
}
