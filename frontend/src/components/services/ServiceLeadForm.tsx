"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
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
import type { ServiceFormConfig } from "@/types/serviceLanding";
import { useCampaignMode } from "./ServiceCampaignShell";

interface ServiceLeadFormProps {
  idPrefix: string;
  serviceSlug: string;
  config: ServiceFormConfig;
  heading?: string;
  showNeedQuestion?: boolean;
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
  heading = "Request Your Scope & Timeline",
  showNeedQuestion = false,
}: ServiceLeadFormProps) {
  const router = useRouter();
  const { toast } = useToast();
  const campaignMode = useCampaignMode();
  const hasSubmittedSuccessRef = useRef(false);
  const [loadedAt] = useState<number>(() => Date.now());

  const hasBudgetOptions = Boolean(
    config.budgetOptions && config.budgetOptions.length > 0,
  );
  const requireBudget = !config.budgetOptional && hasBudgetOptions;

  const schema = useMemo(
    () => createServiceLeadSchema({ requireBudget }),
    [requireBudget],
  );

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
      budgetRange: "",
      needSelection: "",
      message: "",
      serviceSlug,
      leadSource: config.leadSource,
      budgetOptional: config.budgetOptional,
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
      budgetOptional: config.budgetOptional,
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
        hasBudget: Boolean(values.budgetRange?.trim()),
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

  const budgetFieldId = `${idPrefix}-lead-budget`;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-4 text-left font-bricolage"
    >
      <div className="mb-1">
        <h2 className="font-dela text-lg uppercase text-primary md:text-xl">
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
            className="text-xs font-medium text-white/90 sm:text-sm"
          >
            Name *
          </Label>
          <Input
            id={`${idPrefix}-lead-name`}
            type="text"
            autoComplete="name"
            placeholder="Your name"
            className="mt-1.5 h-11 rounded-xl border-white/15 bg-white/5 text-white placeholder:text-white/35 focus-visible:ring-primary"
            {...register("name")}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>
          )}
        </div>

        <div>
          <Label
            htmlFor={`${idPrefix}-lead-phone`}
            className="text-xs font-medium text-white/90 sm:text-sm"
          >
            Phone *
          </Label>
          <Input
            id={`${idPrefix}-lead-phone`}
            type="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            className="mt-1.5 h-11 rounded-xl border-white/15 bg-white/5 text-white placeholder:text-white/35 focus-visible:ring-primary"
            {...register("phone")}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-400">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <div>
          <Label
            htmlFor={`${idPrefix}-lead-email`}
            className="text-xs font-medium text-white/90 sm:text-sm"
          >
            Work Email *
          </Label>
          <Input
            id={`${idPrefix}-lead-email`}
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            className="mt-1.5 h-11 rounded-xl border-white/15 bg-white/5 text-white placeholder:text-white/35 focus-visible:ring-primary"
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
          )}
        </div>

        <div>
          <Label
            htmlFor={`${idPrefix}-lead-company`}
            className="text-xs font-medium text-white/90 sm:text-sm"
          >
            Company *
          </Label>
          <Input
            id={`${idPrefix}-lead-company`}
            type="text"
            autoComplete="organization"
            placeholder="Company name"
            className="mt-1.5 h-11 rounded-xl border-white/15 bg-white/5 text-white placeholder:text-white/35 focus-visible:ring-primary"
            {...register("company")}
          />
          {errors.company && (
            <p className="mt-1 text-xs text-red-400">
              {errors.company.message}
            </p>
          )}
        </div>
      </div>

      {showNeedQuestion &&
        config.needQuestion &&
        config.needQuestion.options.length > 0 && (
          <div>
            <Label
              htmlFor={`${idPrefix}-lead-need`}
              className="text-xs font-medium text-white/90 sm:text-sm"
            >
              {config.needQuestion.label}{" "}
              <span className="text-white/50">(Optional)</span>
            </Label>
            <Controller
              name="needSelection"
              control={control}
              render={({ field }) => (
                <Select
                  value={field.value || ""}
                  onValueChange={field.onChange}
                >
                  <SelectTrigger
                    id={`${idPrefix}-lead-need`}
                    className="mt-1.5 h-11 rounded-xl border-white/15 bg-white/5 text-white focus:ring-primary"
                  >
                    <SelectValue placeholder="Select an option" />
                  </SelectTrigger>
                  <SelectContent className="border-primary/20 bg-forest-deep text-foreground">
                    {config.needQuestion!.options.map((option) => (
                      <SelectItem key={option} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.needSelection && (
              <p className="mt-1 text-xs text-red-400">
                {errors.needSelection.message}
              </p>
            )}
          </div>
        )}

      <div>
        <Label
          htmlFor={budgetFieldId}
          className="text-xs font-medium text-white/90 sm:text-sm"
        >
          Budget Range{" "}
          {requireBudget ? (
            "*"
          ) : (
            <span className="text-white/50">(Optional)</span>
          )}
        </Label>

        {hasBudgetOptions ? (
          <Controller
            name="budgetRange"
            control={control}
            render={({ field }) => (
              <Select
                value={field.value || ""}
                onValueChange={field.onChange}
              >
                <SelectTrigger
                  id={budgetFieldId}
                  className="mt-1.5 h-11 rounded-xl border-white/15 bg-white/5 text-white focus:ring-primary"
                >
                  <SelectValue placeholder="Select an approximate range" />
                </SelectTrigger>
                <SelectContent className="border-primary/20 bg-forest-deep text-foreground">
                  {config.budgetOptions!.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        ) : (
          <Input
            id={budgetFieldId}
            type="text"
            placeholder="Optional — share approximate budget if decided"
            className="mt-1.5 h-11 rounded-xl border-white/15 bg-white/5 text-white placeholder:text-white/35 focus-visible:ring-primary"
            {...register("budgetRange")}
          />
        )}

        {errors.budgetRange && (
          <p className="mt-1 text-xs text-red-400">
            {errors.budgetRange.message}
          </p>
        )}
      </div>

      <div>
        <Label
          htmlFor={`${idPrefix}-lead-message`}
          className="text-xs font-medium text-white/90 sm:text-sm"
        >
          Project Scope *
        </Label>
        <Textarea
          id={`${idPrefix}-lead-message`}
          rows={3}
          placeholder={config.messagePlaceholder}
          className="mt-1.5 resize-none rounded-xl border-white/15 bg-white/5 text-white placeholder:text-white/35 focus-visible:ring-primary"
          {...register("message")}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>
        )}
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={isSubmitting}
        className="group flex h-12 w-full items-center justify-center gap-2.5 whitespace-normal rounded-full border-[3px] border-[#0a0a0a] text-base font-semibold text-forest-dark shadow-[4px_4px_0px_#0a0a0a] transition-all hover:translate-y-0.5 hover:shadow-none"
      >
        {isSubmitting ? "Submitting..." : config.submitLabel}
        {!isSubmitting && (
          <Send className="h-4 w-4 shrink-0 motion-safe:transition-transform group-hover:translate-x-1" />
        )}
      </Button>

      <div className="flex items-center justify-center gap-2 pt-1 text-center text-xs text-white/60">
        <ShieldCheck className="h-4 w-4 shrink-0 text-primary" />
        <span>Share your scope and we will follow up promptly.</span>
      </div>
    </form>
  );
}
