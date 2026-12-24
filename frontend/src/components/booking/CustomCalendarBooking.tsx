"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { format, isBefore, startOfDay } from "date-fns";
import {
  Calendar as CalendarIcon,
  Clock,
  User,
  Mail,
  Phone,
  Building2,
  Target,
  ArrowRight,
  ChevronLeft,
  CheckCircle,
  HelpCircle,
  Video,
  Loader2,
} from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { bookCalendarMeeting } from "@/services/bookingService";
import { captureAttribution } from "@/lib/attribution";
import { sanitizePhoneInput, validatePhoneNumber } from "@/lib/phoneValidation";

// Configuration
const DISABLE_WEEKENDS = true;

const TIME_SLOTS = [
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "02:00 PM",
  "02:30 PM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM",
];

interface FormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  goal: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
}

export default function CustomCalendarBooking() {
  const [step, setStep] = useState<"schedule" | "details">("schedule");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [isBooking, setIsBooking] = useState(false);
  const { toast } = useToast();

  // Form Fields
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    company: "",
    goal: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});

  // Date disable matcher
  const isDateDisabled = (date: Date) => {
    // Disable past dates (prior to today)
    const today = startOfDay(new Date());
    if (isBefore(date, today)) return true;

    // Disable weekends if configured
    if (DISABLE_WEEKENDS) {
      const day = date.getDay();
      return day === 0 || day === 6; // Sunday = 0, Saturday = 6
    }

    return false;
  };

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date);
    setSelectedTime(null); // Reset selected time when date changes
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const nextValue = name === "phone" ? sanitizePhoneInput(value) : value;
    setFormData((prev) => ({ ...prev, [name]: nextValue }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = "Name is required.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    const phoneError = validatePhoneNumber(formData.phone, "Phone number is required.");
    if (phoneError) {
      newErrors.phone = phoneError;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleContinueToDetails = () => {
    if (selectedDate && selectedTime) {
      setStep("details");
    }
  };

  const handleBackToSchedule = () => {
    setStep("schedule");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm() || !selectedDate || !selectedTime) return;

    setIsBooking(true);

    try {
      const parseTimeSlot = (date: Date, timeStr: string): Date => {
        const match = timeStr.match(/^(\d{2}):(\d{2})\s*(AM|PM)$/i);
        if (!match) return new Date(date);
        
        const [, hoursStr, minutesStr, ampm] = match;
        let hours = parseInt(hoursStr, 10);
        const minutes = parseInt(minutesStr, 10);
        
        if (ampm.toUpperCase() === "PM" && hours < 12) {
          hours += 12;
        } else if (ampm.toUpperCase() === "AM" && hours === 12) {
          hours = 0;
        }
        
        const result = new Date(date);
        result.setHours(hours, minutes, 0, 0);
        return result;
      };

      const startDateTime = parseTimeSlot(selectedDate, selectedTime);
      const endDateTime = new Date(startDateTime.getTime() + 30 * 60 * 1000); // 30 minutes duration

      const formatISOWithOffset = (date: Date): string => {
        const tzo = -date.getTimezoneOffset();
        const dif = tzo >= 0 ? '+' : '-';
        const pad = (num: number) => String(num).padStart(2, '0');
        
        return date.getFullYear() +
          '-' + pad(date.getMonth() + 1) +
          '-' + pad(date.getDate()) +
          'T' + pad(date.getHours()) +
          ':' + pad(date.getMinutes()) +
          ':' + pad(date.getSeconds()) +
          dif + pad(Math.floor(Math.abs(tzo) / 60)) +
          ':' + pad(Math.abs(tzo) % 60);
      };

      const startTimeStr = formatISOWithOffset(startDateTime);
      const endTimeStr = formatISOWithOffset(endDateTime);

      const descriptionParts = ["Meeting booked from website"];
      if (formData.company.trim()) {
        descriptionParts.push(`Company: ${formData.company.trim()}`);
      }
      if (formData.goal.trim()) {
        descriptionParts.push(`Growth Objective: ${formData.goal.trim()}`);
      }

      const payload = {
        title: "Project Discussion",
        description: descriptionParts.join(". "),
        startTime: startTimeStr,
        endTime: endTimeStr,
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        company: formData.company.trim(),
        goal: formData.goal.trim(),
        ...captureAttribution(),
      };

      const response = await bookCalendarMeeting(payload);

      if (response.success) {
        toast({
          title:
            response.status === "PENDING_CONFIRMATION"
              ? "Call Request Saved"
              : "Booking Confirmed",
          description:
            response.message || "Your appointment has been booked successfully.",
        });

        // Clear the form
        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
          goal: "",
        });
        // Reset selected calendar date and slot
        setSelectedDate(undefined);
        setSelectedTime(null);
        // Reset step to schedule page
        setStep("schedule");
      } else {
        toast({
          title: "Booking Failed",
          description: response.message || "Selected slot unavailable. Please try another time.",
          variant: "destructive",
        });
      }
    } catch (error: unknown) {
      console.error("Booking submission error:", error);
      const message = error instanceof Error ? error.message : "An unexpected error occurred. Please try again.";
      toast({
        title: "Error booking meeting",
        description: message,
        variant: "destructive",
      });
    } finally {
      setIsBooking(false);
    }
  };

  return (
    <div className="w-full text-foreground p-4 sm:p-6 md:p-8">
      {/* Sleek Horizontal Progress Bar */}
      <div className="flex items-center justify-between border-b border-white/15 pb-6 mb-8 font-bricolage">
        <div className="flex items-center gap-2">
          <span
            className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold transition-colors ${
              step === "schedule" ? "bg-primary text-forest-deep" : "bg-white/10 text-foreground/80"
            }`}
          >
            1
          </span>
          <span className={`text-sm font-bold transition-colors ${step === "schedule" ? "text-foreground" : "text-foreground/70"}`}>
            Select Date & Time
          </span>
        </div>
        <div className="flex-grow mx-4 border-t border-dashed border-white/25" />
        <div className="flex items-center gap-2">
          <span
            className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold transition-colors ${
              step === "details" ? "bg-primary text-forest-deep" : "bg-white/10 text-foreground/80"
            }`}
          >
            2
          </span>
          <span className={`text-sm font-bold transition-colors ${step === "details" ? "text-foreground" : "text-foreground/70"}`}>
            Your Information
          </span>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === "schedule" ? (
          <motion.div
            key="schedule"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            {/* Calendar Selection (Left Column) */}
            <div className="lg:col-span-7 flex flex-col">
              <h3 className="font-dela text-base uppercase tracking-wide text-foreground mb-1">
                Choose a Date
              </h3>
              <p className="font-bricolage text-sm text-foreground/80 mb-4">
                Select a business day that works best for your team.
              </p>

              <div
                className="border rounded-2xl p-2 sm:p-4 flex justify-center items-center shadow-sm bg-forest-deep"
                style={{
                  borderColor: "rgba(248, 255, 232, 0.2)",
                }}
              >
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={handleDateSelect}
                  disabled={isDateDisabled}
                  className="font-bricolage border-0 mx-auto w-full max-w-[320px] sm:max-w-sm"
                  classNames={{
                    months: "flex flex-col space-y-4",
                    month: "space-y-4 w-full",
                    caption: "flex justify-center pt-1 relative items-center mb-4 w-full",
                    caption_label: "text-base font-bold font-bricolage text-foreground",
                    nav: "space-x-1 flex items-center",
                    nav_button:
                      "h-8 w-8 sm:h-9 sm:w-9 bg-secondary border border-white/20 text-foreground rounded-xl hover:bg-[#E2FEA5]/10 hover:border-white/40 hover:scale-105 active:scale-95 flex items-center justify-center transition-all absolute top-0",
                    nav_button_previous: "left-0",
                    nav_button_next: "right-0",
                    table: "w-full border-collapse mx-auto",
                    head_row: "grid grid-cols-7 w-full mb-2",
                    head_cell: "text-foreground/70 rounded-md font-medium text-[10px] sm:text-xs uppercase font-bricolage tracking-wider text-center flex items-center justify-center w-full",
                    row: "grid grid-cols-7 w-full mt-1 sm:mt-2",
                    cell: "text-center text-sm p-0 relative [&:has([aria-selected])]:bg-transparent focus-within:relative focus-within:z-20 flex items-center justify-center w-full",
                    day: "h-8 w-8 sm:h-10 sm:w-10 p-0 font-normal font-bricolage text-foreground aria-selected:opacity-100 hover:bg-primary/20 rounded-xl transition-all flex items-center justify-center mx-auto",
                    day_selected:
                      "bg-[#E2FEA5] !text-forest-deep font-bold hover:bg-[#E2FEA5] hover:text-[#173229] focus:bg-[#E2FEA5] focus:text-[#173229] border border-[#173229]/20 shadow-sm",
                    day_today: "bg-white/10 text-foreground font-bold border border-white/15",
                    day_outside: "text-foreground/40 opacity-50",
                    day_disabled: "text-foreground/40 opacity-50 cursor-not-allowed line-through",
                  }}
                />
              </div>
            </div>

            {/* Time Slot Selection (Right Column) */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <h3 className="font-dela text-base uppercase tracking-wide text-foreground mb-1">
                  Select a Time
                </h3>
                <p className="font-bricolage text-sm text-foreground/80 mb-4">
                  Select a 30-minute availability window.
                </p>

                {selectedDate ? (
                  <div className="flex flex-col gap-4">
                    <p className="font-bricolage text-sm text-foreground/80">
                      Available times for{" "}
                      <span className="text-foreground font-bold underline decoration-brand-lime decoration-2">
                        {format(selectedDate, "EEEE, MMMM dd")}
                      </span>
                      :
                    </p>

                    <div className="grid grid-cols-2 gap-3">
                      {TIME_SLOTS.map((slot) => {
                        const isSelected = selectedTime === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedTime(slot)}
                            className="py-3 px-2 border rounded-xl font-bricolage text-xs sm:text-sm font-semibold text-center transition-all"
                            style={{
                              backgroundColor: isSelected ? "#E2FEA5" : "hsl(var(--forest-deep))",
                              borderColor: isSelected ? "#E2FEA5" : "rgba(248, 255, 232, 0.2)",
                              color: isSelected ? "#0E201A" : "#F8FFE8",
                            }}
                          >
                            <Clock className={`w-3.5 h-3.5 inline-block mr-1.5 -mt-0.5 ${isSelected ? "opacity-90" : "opacity-50"}`} />
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div
                    className="h-64 border border-dashed rounded-3xl flex flex-col items-center justify-center p-6 text-center"
                    style={{
                      backgroundColor: "hsl(var(--forest-deep))",
                      borderColor: "rgba(248, 255, 232, 0.2)",
                    }}
                  >
                    <CalendarIcon className="w-8 h-8 text-foreground/40 mb-2" />
                    <p className="font-bricolage text-sm text-foreground/70 max-w-[200px]">
                      Select a date on the calendar to see available consultation slots.
                    </p>
                  </div>
                )}
              </div>

              {/* Bottom Action */}
              <div className="mt-12 lg:mt-auto pt-6">
                <Button
                  onClick={handleContinueToDetails}
                  disabled={!selectedDate || !selectedTime}
                  className="w-full flex items-center justify-center gap-2 font-bricolage font-semibold text-sm tracking-wider uppercase group rounded-full hover:translate-y-0.5 hover:shadow-none transition-all duration-150 py-6 disabled:opacity-50 disabled:pointer-events-none"
                  style={{
                    backgroundColor: "#FCFAC2",
                    color: "#0a0a0a",
                    border: "3px solid #0a0a0a",
                    boxShadow: "0 4px 0 #0a0a0a",
                  }}
                >
                  Continue to Details
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="details"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            {/* Form Section (Left Column) */}
            <div className="lg:col-span-7 flex flex-col">
              <button
                type="button"
                onClick={handleBackToSchedule}
                disabled={isBooking}
                className="flex items-center text-xs font-bold text-foreground/80 hover:text-foreground mb-4 font-bricolage uppercase tracking-wider disabled:opacity-50 disabled:pointer-events-none"
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                Back to Select Date & Time
              </button>

              <h3 className="font-dela text-base uppercase tracking-wide text-foreground mb-1">
                Your Details
              </h3>
              <p className="font-bricolage text-sm text-foreground/80 mb-6">
                Tell us about your organization and growth goals.
              </p>

              <div className="flex flex-col gap-4 font-bricolage">
                {/* Responsive 2-Column Inputs Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="flex flex-col gap-1">
                    <label htmlFor="name" className="text-sm font-bold text-foreground flex items-center gap-1.5">
                      <User className="w-4 h-4 opacity-65" />
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      disabled={isBooking}
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      className="w-full border rounded-xl px-4 py-3 font-bricolage text-sm focus:outline-none transition-all disabled:opacity-60"
                      style={{
                        backgroundColor: "hsl(var(--forest-deep))",
                        borderColor: errors.name ? "rgb(252, 165, 165)" : "rgba(248, 255, 232, 0.2)",
                        color: "#F8FFE8",
                      }}
                    />
                    {errors.name && (
                      <span className="text-red-300 text-xs font-semibold mt-0.5">{errors.name}</span>
                    )}
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-1">
                    <label htmlFor="email" className="text-sm font-bold text-foreground flex items-center gap-1.5">
                      <Mail className="w-4 h-4 opacity-65" />
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      disabled={isBooking}
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="john@company.com"
                      className="w-full border rounded-xl px-4 py-3 font-bricolage text-sm focus:outline-none transition-all disabled:opacity-60"
                      style={{
                        backgroundColor: "hsl(var(--forest-deep))",
                        borderColor: errors.email ? "rgb(252, 165, 165)" : "rgba(248, 255, 232, 0.2)",
                        color: "#F8FFE8",
                      }}
                    />
                    {errors.email && (
                      <span className="text-red-300 text-xs font-semibold mt-0.5">{errors.email}</span>
                    )}
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col gap-1">
                    <label htmlFor="phone" className="text-sm font-bold text-foreground flex items-center gap-1.5">
                      <Phone className="w-4 h-4 opacity-65" />
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      id="phone"
                      name="phone"
                      disabled={isBooking}
                      value={formData.phone}
                      onChange={handleInputChange}
                      onPaste={(e) => {
                        e.preventDefault();
                        const sanitized = sanitizePhoneInput(
                          e.clipboardData.getData("text")
                        );
                        setFormData((prev) => ({ ...prev, phone: sanitized }));
                        if (errors.phone) {
                          setErrors((prev) => ({ ...prev, phone: undefined }));
                        }
                      }}
                      placeholder="+91 98765 43210"
                      className="w-full border rounded-xl px-4 py-3 font-bricolage text-sm focus:outline-none transition-all disabled:opacity-60"
                      style={{
                        backgroundColor: "hsl(var(--forest-deep))",
                        borderColor: errors.phone ? "rgb(252, 165, 165)" : "rgba(248, 255, 232, 0.2)",
                        color: "#F8FFE8",
                      }}
                    />
                    {errors.phone && (
                      <span className="text-red-300 text-xs font-semibold mt-0.5">{errors.phone}</span>
                    )}
                  </div>

                  {/* Company */}
                  <div className="flex flex-col gap-1">
                    <label htmlFor="company" className="text-sm font-bold text-foreground flex items-center gap-1.5">
                      <Building2 className="w-4 h-4 opacity-65" />
                      Company Name <span className="text-foreground/70 text-xs font-normal">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      disabled={isBooking}
                      value={formData.company}
                      onChange={handleInputChange}
                      placeholder="Acme Corp"
                      className="w-full border rounded-xl px-4 py-3 font-bricolage text-sm focus:outline-none transition-all disabled:opacity-60"
                      style={{
                        backgroundColor: "hsl(var(--forest-deep))",
                        borderColor: "rgba(248, 255, 232, 0.2)",
                        color: "#F8FFE8",
                      }}
                    />
                  </div>
                </div>

                {/* Business Goal */}
                <div className="flex flex-col gap-1 mt-2">
                  <label htmlFor="goal" className="text-sm font-bold text-foreground flex items-center gap-1.5">
                    <Target className="w-4 h-4 opacity-65" />
                    Growth Objective <span className="text-foreground/70 text-xs font-normal">(Optional)</span>
                  </label>
                  <textarea
                    id="goal"
                    name="goal"
                    disabled={isBooking}
                    rows={3}
                    value={formData.goal}
                    onChange={handleInputChange}
                    placeholder="Tell us about your goals (e.g., scale paid acquisition, rebuild brand design system)..."
                    className="w-full border rounded-xl px-4 py-3 font-bricolage text-sm focus:outline-none resize-none transition-all disabled:opacity-60"
                    style={{
                      backgroundColor: "hsl(var(--forest-deep))",
                      borderColor: "rgba(248, 255, 232, 0.2)",
                      color: "#F8FFE8",
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Summary & Redirection (Right Column) */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <h3 className="font-dela text-base uppercase tracking-wide text-foreground mb-1">
                  Booking Summary
                </h3>
                <p className="font-bricolage text-sm text-foreground/80 mb-6">
                  Review selected session parameters.
                </p>

                {/* Modern Receipt Style Summary Card */}
                <div
                  className="border rounded-2xl p-6 flex flex-col gap-5 font-bricolage shadow-sm bg-forest-deep"
                  style={{
                    borderColor: "rgba(248, 255, 232, 0.2)",
                  }}
                >
                  <div className="flex items-start gap-3 border-b border-white/15 pb-4">
                    <div
                      className="border p-2.5 rounded-xl mt-0.5 flex items-center justify-center"
                      style={{
                        backgroundColor: "#E2FEA5",
                        borderColor: "rgba(248, 255, 232, 0.2)",
                        color: "#173229",
                      }}
                    >
                      <CheckCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-foreground uppercase">
                        Free Growth Consultation
                      </h4>
                      <p className="text-xs text-foreground/80 font-semibold mt-0.5">
                        Duration: 30 Minutes
                      </p>
                    </div>
                  </div>

                  {/* Details Grid */}
                  <div className="flex flex-col gap-4">
                    {/* Meeting Account */}
                    <div className="flex items-center gap-3.5">
                      <User className="w-4 h-4 text-foreground/80" />
                      <div>
                        <p className="text-[10px] text-foreground/70 font-bold uppercase tracking-wider">
                          Meeting Account
                        </p>
                        <p className="text-sm font-bold text-foreground">
                          EyeLevel Growth Studio
                        </p>
                      </div>
                    </div>

                    {/* Date */}
                    {selectedDate && (
                      <div className="flex items-center gap-3.5">
                        <CalendarIcon className="w-4 h-4 text-foreground/80" />
                        <div>
                          <p className="text-[10px] text-foreground/70 font-bold uppercase tracking-wider">
                            Date
                          </p>
                          <p className="text-sm font-bold text-foreground">
                            {format(selectedDate, "EEEE, MMMM dd, yyyy")}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Time */}
                    {selectedTime && (
                      <div className="flex items-center gap-3.5">
                        <Clock className="w-4 h-4 text-foreground/80" />
                        <div>
                          <p className="text-[10px] text-foreground/70 font-bold uppercase tracking-wider">
                            Selected Time
                          </p>
                          <p className="text-sm font-bold text-foreground">{selectedTime}</p>
                        </div>
                      </div>
                    )}

                    {/* Platform */}
                    <div className="flex items-center gap-3.5">
                      <Video className="w-4 h-4 text-foreground/80" />
                      <div>
                        <p className="text-[10px] text-foreground/70 font-bold uppercase tracking-wider">
                          Platform
                        </p>
                        <p className="text-sm font-bold text-foreground">
                          Google Meet Video Call
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-2 text-xs border-t border-white/15 pt-4 text-foreground/70 flex items-start gap-2 leading-relaxed">
                    <HelpCircle className="w-4 h-4 shrink-0 mt-0.5 text-foreground/80" />
                    <span>
                      After booking, you will receive calendar invitations and joining details directly in your inbox.
                    </span>
                  </div>
                </div>
              </div>

              {/* Booking CTA */}
              <div className="mt-12 lg:mt-auto pt-8 flex flex-col gap-3">
                <Button
                  onClick={handleSubmit}
                  disabled={isBooking}
                  className="w-full flex items-center justify-center gap-2 font-bricolage font-semibold text-sm tracking-wider uppercase group rounded-full hover:translate-y-0.5 hover:shadow-none transition-all duration-150 py-6 disabled:opacity-50 disabled:pointer-events-none"
                  style={{
                    backgroundColor: "#FCFAC2",
                    color: "#0a0a0a",
                    border: "3px solid #0a0a0a",
                    boxShadow: "0 4px 0 #0a0a0a",
                  }}
                >
                  {isBooking ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                      <span>Booking Meeting...</span>
                    </>
                  ) : (
                    <>
                      <span>Book Meeting</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </>
                  )}
                </Button>
                <p className="text-[10px] sm:text-xs text-center text-foreground/70 font-bricolage leading-relaxed">
                  Your request will be processed securely. A confirmation email will be sent immediately.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
