"use client";

import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import WavyUnderline from "@/components/shared/WavyUnderline";
import CustomCalendarBooking from "@/components/booking/CustomCalendarBooking";
import ErrorBoundary from "@/components/utils/ErrorBoundary";

export default function BookingClient() {
  return (
    <div className="min-h-screen bg-secondary">
      <Header />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 md:pt-36 pb-10 sm:pb-14">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8 sm:mb-10 md:mb-12"
        >
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-dela mb-3 sm:mb-4 uppercase leading-relaxed text-primary break-words break-keep">
            Book a <WavyUnderline>free</WavyUnderline> 30-minute call
          </h1>

          <p
            className="text-sm sm:text-base md:text-lg font-bricolage max-w-md sm:max-w-xl mx-auto leading-relaxed"
            style={{ color: "rgba(248, 255, 232, 0.7)" }}
          >
            Pick a slot that works for you. We&apos;ll ask about your business, tell you
            what we see, and say honestly whether we&apos;re the right fit. No pitch deck.
          </p>
        </motion.div>

        {/* Custom Booking Form Container */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="rounded-[2rem] overflow-hidden border-3 border-brand-black shadow-neo-md"
          style={{
            backgroundColor: "#F8FFE8",
          }}
        >
          <ErrorBoundary>
            <CustomCalendarBooking />
          </ErrorBoundary>
        </motion.div>
      </div>
    </div>
  );
}
