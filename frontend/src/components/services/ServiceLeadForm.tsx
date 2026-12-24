"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm, type Control } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { captureAttribution, emptyAttribution } from "@/lib/attribution";
import {
  ATTRIBUTION_FIELDS,
  createServiceLeadSchema,
  type ServiceLeadPayload,
} from "@/lib/leadValidation";
import { trackServiceLeadGenerated } from "@/lib/tracking";
import type { ServiceFormConfig, ServiceFormField } from "@/types/serviceLanding";
import { useCampaignMode } from "./ServiceCampaignShell";

interface ServiceLeadFormProps {
  idPrefix: string;
  serviceSlug: string;
  config: ServiceFormConfig;
  heading?: string;
  /** Asks only the questions marked for the short form. */
  isShort?: boolean;
}

const LABEL_CLASS = "text-xs font-medium text-white/90 sm:text-sm";
const INPUT_CLASS =
  "mt-1.5 h-11 rounded-xl border-white/15 bg-white/5 text-white placeholder:text-white/35 focus-visible:ring-primary";

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1 text-xs text-red-400">{message}</p>;
}

/** Pick any number of options. Saved as "Instagram, LinkedIn". */
function MultiSelect({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  const picked = value ? value.split(", ") : [];

  return (
    <fieldset>
      <legend className={LABEL_CLASS}>
        {label} <span className="text-white/60">(Optional)</span>
      </legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((option) => (
          <label
            key={option}
            className="flex min-h-11 cursor-pointer items-center rounded-full border border-white/20 bg-white/5 px-4 text-sm text-white transition-colors hover:border-primary/60 has-[:checked]:border-primary has-[:checked]:bg-primary has-[:checked]:text-forest-deep has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-forest-deep"
          >
            <input
              type="checkbox"
              className="sr-only"
              checked={picked.includes(option)}
              onChange={(event) =>
                onChange(
                  options
                    .filter((other) =>
                      other === option
                        ? event.target.checked
                        : picked.includes(other),
                    )
                    .join(", "),
                )
              }
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** One of the page's own questions. */
function DetailField({
  id,
  field,
  index,
  control,
  error,
}: {
  id: string;
  field: ServiceFormField;
  index: number;
  control: Control<ServiceLeadPayload>;
  error?: string;
}) {
  return (
    <Controller
      name={`details.${index}.value`}
      control={control}
      render={({ field: { value, onChange, onBlur } }) => {
        if (field.type === "multi") {
          return (
            <MultiSelect
              label={field.label}
              options={field.options ?? []}
              value={value}
              onChange={onChange}
            />
          );
        }

        return (
          <div>
            <Label htmlFor={id} className={LABEL_CLASS}>
              {field.label} <span className="text-white/60">(Optional)</span>
            </Label>
            {field.type === "select" ? (
              <Select value={value} onValueChange={onChange}>
                <SelectTrigger
                  id={id}
                  className="mt-1.5 h-11 rounded-xl border-white/15 bg-white/5 text-left text-white focus:ring-primary"
                >
                  <SelectValue placeholder="Select an option" />
                </SelectTrigger>
                <SelectContent className="border-primary/20 bg-forest-deep text-foreground">
                  {field.options?.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : (
              <Input
                id={id}
                type="text"
                placeholder={field.placeholder}
                className={INPUT_CLASS}
                value={value}
                onChange={onChange}
                onBlur={onBlur}
              />
            )}
            <FieldError message={error} />
          </div>
        );
      }}
    />
  );
}

function generateEventId(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }
  return `lead-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function ServiceLeadForm({
  idPrefix,
  serviceSlug,
  config,
  heading = "Tell us what you need",
  isShort = false,
}: ServiceLeadFormProps) {
  const fields = (config.fields ?? []).filter(
    (field) => !isShort || field.inShortForm,
  );
  const showCompany = !config.hideCompany;
  const requireMessage = !config.fields;
  const showMessage = Boolean(config.messagePlaceholder) && !isShort;
  const schema = useMemo(
    () =>
      createServiceLeadSchema({ requireCompany: showCompany, requireMessage }),
    [showCompany, requireMessage],
  );
  const router = useRouter();
  const { toast } = useToast();
  const campaignMode = useCampaignMode();
  const hasSubmittedSuccessRef = useRef(false);
  const [loadedAt] = useState<number>(() => Date.now());

  const {
    register,
    control,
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
      details: fields.map(({ label }) => ({ label, value: "" })),
      message: "",
      serviceSlug,
      leadSource: config.leadSource,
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

  useEffect(() => {
    setValue("campaignMode", campaignMode);
  }, [campaignMode, setValue]);

  const onSubmit = async (values: ServiceLeadPayload) => {
    if (hasSubmittedSuccessRef.current) return;

    const eventId = generateEventId();
    const payload: ServiceLeadPayload = {
      ...values,
      serviceSlug,
      leadSource: config.leadSource,
      campaignMode,
      eventId,
      formLoadedAt: loadedAt,
    };

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = (await response.json().catch(() => null)) as {
        ok?: boolean;
        leadId?: string;
        error?: string;
      } | null;

      if (!response.ok || !result?.ok) {
        throw new Error(
          result?.error ||
            "Unable to submit your inquiry right now. Please try again.",
        );
      }

      hasSubmittedSuccessRef.current = true;
      trackServiceLeadGenerated({
        eventId: result.leadId || eventId,
        serviceSlug,
        leadSource: config.leadSource,
        campaignMode,
      });

      router.push("/thank-you?type=contact");
    } catch (error) {
      toast({
        title: "Submission unavailable",
        description:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-4 text-left font-bricolage"
    >
      <div className="mb-1">
        <h2 className="type-label text-primary">
          {heading}
        </h2>
      </div>

      {/* Honeypot field for automated bot filtering */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
      >
        <label htmlFor={`${idPrefix}-lead-honeypot`}>Leave this blank</label>
        <input
          id={`${idPrefix}-lead-honeypot`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("honeypot")}
        />
      </div>

      {ATTRIBUTION_FIELDS.map((field) => (
        <input key={field} type="hidden" {...register(field)} />
      ))}

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <div>
          <Label
            htmlFor={`${idPrefix}-lead-name`}
            className={LABEL_CLASS}
          >
            Name *
          </Label>
          <Input
            id={`${idPrefix}-lead-name`}
            type="text"
            autoComplete="name"
            placeholder="Your name"
            className={INPUT_CLASS}
            {...register("name")}
          />
          <FieldError message={errors.name?.message} />
        </div>

        <div>
          <Label
            htmlFor={`${idPrefix}-lead-phone`}
            className={LABEL_CLASS}
          >
            {config.fields ? "Phone (WhatsApp)" : "Phone"} *
          </Label>
          <Input
            id={`${idPrefix}-lead-phone`}
            type="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            className={INPUT_CLASS}
            {...register("phone")}
          />
          <FieldError message={errors.phone?.message} />
        </div>
      </div>

      <div
        className={`grid grid-cols-1 gap-3.5 ${showCompany ? "sm:grid-cols-2" : ""}`}
      >
        <div>
          <Label
            htmlFor={`${idPrefix}-lead-email`}
            className={LABEL_CLASS}
          >
            Email *
          </Label>
          <Input
            id={`${idPrefix}-lead-email`}
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            className={INPUT_CLASS}
            {...register("email")}
          />
          <FieldError message={errors.email?.message} />
        </div>

        {showCompany && (
          <div>
            <Label
              htmlFor={`${idPrefix}-lead-company`}
              className={LABEL_CLASS}
            >
              Company *
            </Label>
            <Input
              id={`${idPrefix}-lead-company`}
              type="text"
              autoComplete="organization"
              placeholder="Company name"
              className={INPUT_CLASS}
              {...register("company")}
            />
            <FieldError message={errors.company?.message} />
          </div>
        )}
      </div>

      {fields.map((field, idx) => (
        <DetailField
          key={field.label}
          id={`${idPrefix}-lead-detail-${idx}`}
          field={field}
          index={idx}
          control={control}
          error={errors.details?.[idx]?.value?.message}
        />
      ))}

      {showMessage && (
        <div>
          <Label htmlFor={`${idPrefix}-lead-message`} className={LABEL_CLASS}>
            {requireMessage ? (
              "Project Scope *"
            ) : (
              <>
                Message <span className="text-white/60">(Optional)</span>
              </>
            )}
          </Label>
          <Textarea
            id={`${idPrefix}-lead-message`}
            rows={3}
            placeholder={config.messagePlaceholder}
            className="mt-1.5 resize-none rounded-xl border-white/15 bg-white/5 text-white placeholder:text-white/35 focus-visible:ring-primary"
            {...register("message")}
          />
          <FieldError message={errors.message?.message} />
        </div>
      )}

      <Button
        type="submit"
        size="lg"
        disabled={isSubmitting}
        className="group flex h-auto min-h-12 w-full items-center justify-center gap-2.5 whitespace-normal rounded-full py-2 leading-tight border-[3px] border-[#0a0a0a] text-base font-semibold text-forest-dark shadow-[4px_4px_0px_#0a0a0a] transition-all hover:translate-y-0.5 hover:shadow-none"
      >
        {isSubmitting ? "Submitting..." : config.submitLabel}
        {!isSubmitting && (
          <Send className="h-4 w-4 shrink-0 motion-safe:transition-transform group-hover:translate-x-1" />
        )}
      </Button>

      <div className="flex items-center justify-center gap-2 pt-1 text-center text-xs text-white/60">
        <ShieldCheck className="h-4 w-4 shrink-0 text-primary" />
        <span>
          We read every message. If it’s urgent, call{" "}
          <span className="whitespace-nowrap">+91 97890 99499.</span>
        </span>
      </div>
    </form>
  );
}
