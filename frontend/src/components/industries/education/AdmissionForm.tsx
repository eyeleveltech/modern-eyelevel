"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { helpOptions, instituteTypes } from "@/data/industries/education";
import { captureAttribution, emptyAttribution } from "@/lib/attribution";
import {
  ATTRIBUTION_FIELDS,
  createServiceLeadSchema,
  type ServiceLeadPayload,
} from "@/lib/leadValidation";
import { submitPublicLead } from "@/lib/leadsApi";
import { trackServiceLeadGenerated } from "@/lib/tracking";

const SLUG = "education";
const LEAD_SOURCE = "who-we-grow-education";

const schema = createServiceLeadSchema();

/** The page's own questions, in the order they are saved with the lead. */
const QUESTIONS = [
  "What do you run?",
  "City or area",
  "Which grades or courses need admissions?",
  "Where do you need help?",
];

function newEventId(): string {
  return typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : `lead-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function AdmissionForm() {
  const router = useRouter();
  const [loadedAt] = useState(() => Date.now());
  const [failure, setFailure] = useState("");
  const isSent = useRef(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ServiceLeadPayload>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      company: "",
      details: QUESTIONS.map((label) => ({ label, value: "" })),
      message: "",
      serviceSlug: SLUG,
      leadSource: LEAD_SOURCE,
      campaignMode: false,
      eventId: "",
      honeypot: "",
      formLoadedAt: loadedAt,
      ...emptyAttribution(),
    },
  });

  useEffect(() => {
    const attribution = captureAttribution();
    for (const field of ATTRIBUTION_FIELDS) {
      setValue(field, attribution[field] ?? "");
    }
  }, [setValue]);

  const onSubmit = async (values: ServiceLeadPayload) => {
    if (isSent.current) return;
    setFailure("");
    const eventId = newEventId();
    try {
      const result = await submitPublicLead({
        sourceType: "SERVICE",
        ...values,
        eventId,
        formLoadedAt: loadedAt,
      });
      isSent.current = true;
      trackServiceLeadGenerated({
        eventId: result.leadId || eventId,
        serviceSlug: SLUG,
        leadSource: LEAD_SOURCE,
        campaignMode: false,
      });
      router.push("/thank-you?type=contact");
    } catch (error) {
      setFailure(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    }
  };

  /** Ties a field to its error message for screen readers. */
  const field = (name: "name" | "phone" | "email" | "company" | "message") => ({
    id: `edu-${name}`,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `edu-${name}-error` : undefined,
    ...register(name),
  });
  const error = (name: "name" | "phone" | "email" | "company" | "message") =>
    errors[name] ? (
      <em id={`edu-${name}-error`}>{errors[name]?.message}</em>
    ) : null;

  return (
    <form className="ask" onSubmit={handleSubmit(onSubmit)} noValidate>
      {/* Hidden from people. Bots fill it in. */}
      <div className="vh" aria-hidden="true">
        <label htmlFor="edu-honeypot">Leave this blank</label>
        <input
          id="edu-honeypot"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("honeypot")}
        />
      </div>

      <label htmlFor="edu-name">
        Your name *
        <input type="text" autoComplete="name" {...field("name")} />
        {error("name")}
      </label>
      <label htmlFor="edu-phone">
        Phone (WhatsApp) *
        <input type="tel" autoComplete="tel" {...field("phone")} />
        {error("phone")}
      </label>
      <label htmlFor="edu-email">
        Email *
        <input type="email" autoComplete="email" {...field("email")} />
        {error("email")}
      </label>
      <label htmlFor="edu-company">
        Institute name
        <input type="text" autoComplete="organization" {...field("company")} />
        {error("company")}
      </label>
      <label htmlFor="edu-type">
        {QUESTIONS[0]}
        <select id="edu-type" {...register("details.0.value")}>
          <option value="">Choose one</option>
          {instituteTypes.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </label>
      <label htmlFor="edu-city">
        {QUESTIONS[1]}
        <input
          id="edu-city"
          type="text"
          maxLength={300}
          {...register("details.1.value")}
        />
      </label>
      <label htmlFor="edu-need">
        {QUESTIONS[2]}
        <input
          id="edu-need"
          type="text"
          maxLength={300}
          {...register("details.2.value")}
        />
      </label>
      <label htmlFor="edu-help">
        {QUESTIONS[3]}
        <select id="edu-help" {...register("details.3.value")}>
          <option value="">Choose one</option>
          {helpOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </label>
      <label htmlFor="edu-message" className="full">
        Anything else?
        <textarea rows={3} {...field("message")} />
        {error("message")}
      </label>
      <div className="full send">
        <button className="btn" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Sending..." : "Plan my admissions"}
        </button>
        <p role="alert">{failure}</p>
      </div>
    </form>
  );
}
