import { submitPublicBooking, type BookingStatus } from "@/lib/leadsApi";

export interface BookingMeetingData {
  title: string;
  description: string;
  startTime: string; // ISO string with offset, e.g. "2026-06-30T10:00:00+05:30"
  endTime: string;   // ISO string with offset, e.g. "2026-06-30T11:00:00+05:30"
  email: string;
  name: string;
  phone: string;
  company?: string;
  goal?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  gclid?: string;
  fbclid?: string;
  landingPageUrl?: string;
}

export interface BookingResponse {
  success: boolean;
  status?: BookingStatus;
  referenceCode?: string;
  message: string;
}

/**
 * Sends a booking request to the Express backend, which synchronously checks
 * slot availability with n8n and saves the booking in PostgreSQL.
 */
export async function bookCalendarMeeting(
  data: BookingMeetingData
): Promise<BookingResponse> {
  try {
    return await submitPublicBooking({ ...data });
  } catch (error: unknown) {
    console.error("Booking API Error:", error);
    const message =
      error instanceof Error
        ? error.message
        : "An unexpected error occurred while booking. Please try again.";
    return {
      success: false,
      message,
    };
  }
}
