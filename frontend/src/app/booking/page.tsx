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
  title: "Book a Marketing Consultation | Eyelevel Growth Studio",
  description:
    "Schedule a consultation with our marketing experts to unlock growth through strategy, performance marketing, AI, and branding.",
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
            name: "Book a Marketing Consultation | Eyelevel Growth Studio",
            description:
              "Schedule a consultation with our marketing experts to unlock growth through strategy, performance marketing, AI, and branding.",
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
