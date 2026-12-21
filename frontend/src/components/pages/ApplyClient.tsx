"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useSearchParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import Header from "@/components/layout/Header";
import EnhancedFooter from "@/components/layout/EnhancedFooter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import {
  Upload,
  ArrowLeft,
  FileText,
  X,
  Plus,
  Trash2,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import GreenButton from "@/components/shared/GreenButton";
import { openPositions } from "@/data/careers";
import {
  normalizeIndianMobile,
  sanitizeIndianMobileInput,
  validateIndianMobile,
} from "@/lib/phoneValidation";
import {
  extractResumeDetails,
  normalizeUrlForComparison,
} from "@/lib/resumeAutofill";
import {
  ApiRequestError,
  fetchPublicJobBySlugClient,
  fetchPublicJobsClient,
  getDefaultApplicationFormConfig,
  submitApplicationToApi,
  type ApplicationFormConfig,
  type PublicJobDetailDTO,
  type StandardFormFieldKey,
} from "@/lib/recruitmentApi";

interface ApplicationFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isFresher: boolean;
  currentSalary: string;
  currentJobTitle: string;
  expectedSalary: string;
  noticePeriod: string;
  employeeName: string;
  employeeCode: string;
  employeeEmail: string;
}

const isValidHttpUrl = (value: string): boolean => {
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
};

const isValidEmail = (value: string): boolean =>
  z.string().email().safeParse(value.trim()).success;

const createLinkId = (): string =>
  typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

interface Education {
  id: string;
  degree: string;
  institution: string;
  year: string;
}

interface Experience {
  id: string;
  company: string;
  title: string;
  duration: string;
}

const createEducation = (id = createLinkId()): Education => ({
  id,
  degree: "",
  institution: "",
  year: "",
});

const createExperience = (): Experience => ({
  id: createLinkId(),
  company: "",
  title: "",
  duration: "",
});

const SOCIAL_PLATFORMS = [
  { value: "linkedin", label: "LinkedIn" },
  { value: "behance", label: "Behance" },
  { value: "dribbble", label: "Dribbble" },
  { value: "artstation", label: "ArtStation" },
  { value: "deviantart", label: "DeviantArt" },
  { value: "adobe-portfolio", label: "Adobe Portfolio" },
  { value: "personal-website", label: "Personal Website / Portfolio" },
  { value: "github", label: "GitHub" },
  { value: "blogger", label: "Blogger" },
  { value: "youtube", label: "YouTube" },
  { value: "instagram", label: "Instagram" },
  { value: "pinterest", label: "Pinterest" },
  { value: "x-twitter", label: "X (Twitter)" },
  { value: "facebook", label: "Facebook" },
  { value: "reddit", label: "Reddit" },
  { value: "quora", label: "Quora" },
] as const;

type SocialPlatform = (typeof SOCIAL_PLATFORMS)[number]["value"];

interface SocialLink {
  id: string;
  platform: SocialPlatform;
  url: string;
}

const GENERAL_APPLICATION = "General Application";
const LEGACY_JOB_APPLY_WEBHOOK_URL =
  "https://automate.eyelevelstudio.in/webhook/job-apply";

const isAcceptingStaticApplications = (position: string) => {
  const requested = position.trim().toLowerCase();
  return (
    requested === GENERAL_APPLICATION.toLowerCase() ||
    openPositions.some((open) => open.title.toLowerCase() === requested)
  );
};

const getPlatformLabel = (platform: string) =>
  SOCIAL_PLATFORMS.find((p) => p.value === platform)?.label ??
  "Personal Website / Portfolio";

const EMPLOYMENT_ONLY_KEYS = new Set<StandardFormFieldKey>([
  "experience",
  "currentSalary",
  "expectedSalary",
  "currentJobTitle",
  "noticePeriod",
]);

const FIELD_DOM_ID_MAP: Record<string, string> = {
  resume: "resume",
  firstName: "firstName",
  lastName: "lastName",
  email: "email",
  phone: "phone",
  address: "street",
  street: "street",
  city: "city",
  state: "state",
  zipCode: "zipCode",
  country: "country",
  currentSalary: "currentSalary",
  currentJobTitle: "currentJobTitle",
  expectedSalary: "expectedSalary",
  noticePeriod: "noticePeriod",
  referral: "employeeEmail",
  "referral.employeeEmail": "employeeEmail",
  employeeEmail: "employeeEmail",
  socialLinks: "social-links-select",
  linkedIn: "social-links-select",
  education: "education-section",
  experience: "experience-section",
};

const Apply = ({
  recruitmentEnabled = false,
}: {
  recruitmentEnabled?: boolean;
}) => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { toast } = useToast();

  const jobSlugParam = searchParams?.get("job")?.trim() || "";
  const positionParam = searchParams?.get("position")?.trim() || "";
  const position = positionParam || GENERAL_APPLICATION;

  const isExplicitGeneral =
    !jobSlugParam &&
    (!positionParam ||
      positionParam.toLowerCase() === GENERAL_APPLICATION.toLowerCase());

  // Dynamic job state (used only when recruitmentEnabled is true)
  const [loadingJob, setLoadingJob] = useState(
    recruitmentEnabled && !isExplicitGeneral,
  );
  const [jobError, setJobError] = useState<string | null>(null);
  const [dynamicJob, setDynamicJob] = useState<PublicJobDetailDTO | null>(null);

  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [isExtractingResume, setIsExtractingResume] = useState(false);
  const [resumeStatus, setResumeStatus] = useState<{
    kind: "success" | "fallback";
    message: string;
  } | null>(null);
  const extractionRequestIdRef = useRef(0);
  const resumeInputRef = useRef<HTMLInputElement | null>(null);
  const autofilledFieldsRef = useRef<Set<keyof ApplicationFormData>>(new Set());
  const autofilledLinkIdsRef = useRef<Set<string>>(new Set());
  const autofilledEduRef = useRef<{
    degree: boolean;
    institution: boolean;
    year: boolean;
  }>({ degree: false, institution: false, year: false });

  const idempotencyKeyRef = useRef<string>(createLinkId());

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [education, setEducation] = useState<Education[]>(() => [
    createEducation("education-1"),
  ]);
  const educationRef = useRef<Education[]>(education);
  educationRef.current = education;

  const [experience, setExperience] = useState<Experience[]>([]);
  const [isFresher, setIsFresher] = useState(false);
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([]);
  const socialLinksRef = useRef<SocialLink[]>(socialLinks);
  socialLinksRef.current = socialLinks;
  const [socialLinkErrors, setSocialLinkErrors] = useState<Record<string, string>>({});
  const [selectedSocialPlatform, setSelectedSocialPlatform] =
    useState<SocialPlatform | undefined>(undefined);
  const [customAnswers, setCustomAnswers] = useState<
    Record<string, string | number | boolean>
  >({});
  const [inlineErrors, setInlineErrors] = useState<Record<string, string>>({});

  const { register, handleSubmit, setValue, getValues, clearErrors } =
    useForm<ApplicationFormData>({
      defaultValues: {
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        street: "",
        city: "",
        state: "",
        zipCode: "",
        country: "India",
        isFresher: false,
        currentSalary: "",
        currentJobTitle: "",
        expectedSalary: "",
        noticePeriod: "",
        employeeName: "",
        employeeCode: "",
        employeeEmail: "",
      },
    });

  useEffect(() => {
    if (!recruitmentEnabled || isExplicitGeneral) {
      setLoadingJob(false);
      setDynamicJob(null);
      setJobError(null);
      return;
    }

    let active = true;
    setLoadingJob(true);
    setJobError(null);

    const loadJob = async () => {
      try {
        let slugToLoad = jobSlugParam;
        if (!slugToLoad && positionParam) {
          const jobs = await fetchPublicJobsClient();
          const matched = jobs.find(
            (item) => item.title.toLowerCase() === positionParam.toLowerCase(),
          );
          if (!matched) {
            if (active) {
              setJobError("The requested job opening was not found or is closed.");
            }
            return;
          }
          slugToLoad = matched.slug;
        }

        const detail = await fetchPublicJobBySlugClient(slugToLoad);
        if (!active) return;
        setDynamicJob(detail);
        if (!detail.acceptingApplications) {
          setJobError("Applications for this position are currently closed.");
        }
      } catch (err) {
        if (!active) return;
        setJobError(
          err instanceof Error
            ? err.message
            : "This position could not be loaded right now.",
        );
      } finally {
        if (active) setLoadingJob(false);
      }
    };

    void loadJob();
    return () => {
      active = false;
    };
  }, [recruitmentEnabled, isExplicitGeneral, jobSlugParam, positionParam]);

  const formConfig: ApplicationFormConfig = useMemo(
    () => dynamicJob?.applicationFormConfig ?? getDefaultApplicationFormConfig(),
    [dynamicJob],
  );

  const fieldMap = useMemo(
    () => new Map(formConfig.fields.map((f) => [f.key, f])),
    [formConfig],
  );

  const isVisible = (key: StandardFormFieldKey) => {
    if (!recruitmentEnabled) return true;
    return fieldMap.get(key)?.visible ?? false;
  };

  const isRequired = (key: StandardFormFieldKey) => {
    if (!recruitmentEnabled) {
      if (isFresher && EMPLOYMENT_ONLY_KEYS.has(key)) return false;
      return ["firstName", "lastName", "email", "phone", "address", "education", "experience", "resume", "currentSalary", "expectedSalary", "noticePeriod"].includes(key);
    }
    const def = fieldMap.get(key);
    if (!def || !def.visible || !def.required) return false;
    if (isFresher && EMPLOYMENT_ONLY_KEYS.has(key)) return false;
    return true;
  };

  const labelFor = (key: StandardFormFieldKey, fallback: string) =>
    recruitmentEnabled ? fieldMap.get(key)?.label || fallback : fallback;

  const placeholderFor = (key: StandardFormFieldKey, fallback: string) =>
    recruitmentEnabled ? fieldMap.get(key)?.placeholder || fallback : fallback;

  const clearFieldError = (key: string) => {
    setInlineErrors((prev) => {
      if (!(key in prev)) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const focusFirstError = (errorsObj: Record<string, string>) => {
    const firstKey = Object.keys(errorsObj)[0];
    if (!firstKey) return;
    const domId = firstKey.startsWith("customAnswers.")
      ? `cf-${firstKey.slice("customAnswers.".length)}`
      : FIELD_DOM_ID_MAP[firstKey] || firstKey;
    const el = document.getElementById(domId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      if (typeof (el as HTMLElement).focus === "function") {
        (el as HTMLElement).focus({ preventScroll: true });
      }
    }
  };

  const handleRemoveResume = () => {
    extractionRequestIdRef.current += 1;
    setResumeFile(null);
    setIsExtractingResume(false);
    setResumeStatus(null);
    clearFieldError("resume");
    if (resumeInputRef.current) {
      resumeInputRef.current.value = "";
    }
  };

  const handleResumeChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Please upload a file smaller than 5MB",
        variant: "destructive",
      });
      e.target.value = "";
      return;
    }

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/rtf",
      "text/rtf",
      "application/vnd.oasis.opendocument.text",
    ];
    if (!allowedTypes.includes(file.type)) {
      toast({
        title: "Invalid file type",
        description: "Please upload a .doc, .docx, .pdf, .odt, or .rtf file",
        variant: "destructive",
      });
      e.target.value = "";
      return;
    }

    const requestId = extractionRequestIdRef.current + 1;
    extractionRequestIdRef.current = requestId;

    setResumeFile(file);
    clearFieldError("resume");
    setResumeStatus(null);
    setIsExtractingResume(true);

    const result = await extractResumeDetails(file);
    if (extractionRequestIdRef.current !== requestId) return;

    setIsExtractingResume(false);

    if (result.status !== "extracted") {
      setResumeStatus({
        kind: "fallback",
        message: "Resume uploaded. Please enter your details manually.",
      });
      return;
    }

    const { fields } = result;
    let filledCount = 0;

    const applyField = (
      field: keyof ApplicationFormData,
      nextValue: string | undefined,
    ) => {
      if (!isVisible(field as StandardFormFieldKey)) return;
      const currentVal = String(getValues(field) ?? "").trim();
      const wasAutofilled = autofilledFieldsRef.current.has(field);

      if (nextValue) {
        if (!currentVal || wasAutofilled) {
          setValue(field, nextValue as never, {
            shouldDirty: true,
            shouldValidate: false,
          });
          clearFieldError(field);
          autofilledFieldsRef.current.add(field);
          filledCount += 1;
        }
      } else if (wasAutofilled) {
        setValue(field, "" as never, {
          shouldDirty: false,
          shouldValidate: false,
        });
        autofilledFieldsRef.current.delete(field);
      }
    };

    applyField("firstName", fields.firstName);
    applyField("lastName", fields.lastName);
    applyField("email", fields.email);
    applyField(
      "phone",
      fields.phone ? normalizeIndianMobile(fields.phone) : undefined,
    );

    if (isVisible("address")) {
      if (fields.address?.street) applyField("street", fields.address.street);
      if (fields.address?.city) applyField("city", fields.address.city);
      if (fields.address?.state) applyField("state", fields.address.state);
      if (fields.address?.zipCode) applyField("zipCode", fields.address.zipCode);
      if (fields.address?.country) applyField("country", fields.address.country);
    }

    if (isVisible("education") && fields.education) {
      const firstEdu = educationRef.current[0];
      if (firstEdu) {
        const updatedEdu = { ...firstEdu };
        let eduChanged = false;

        (["degree", "institution", "year"] as const).forEach((key) => {
          const incoming = fields.education?.[key];
          const current = updatedEdu[key].trim();
          const wasAuto = autofilledEduRef.current[key];
          if (incoming && (!current || wasAuto)) {
            updatedEdu[key] = incoming;
            autofilledEduRef.current[key] = true;
            eduChanged = true;
            filledCount += 1;
          } else if (!incoming && wasAuto) {
            updatedEdu[key] = "";
            autofilledEduRef.current[key] = false;
            eduChanged = true;
          }
        });

        if (eduChanged) {
          clearFieldError("education");
          setEducation((prev) =>
            prev.map((row, idx) => (idx === 0 ? updatedEdu : row)),
          );
        }
      }
    }

    if (isVisible("socialLinks")) {
      const preservedLinks = socialLinksRef.current.filter(
        (link) => !autofilledLinkIdsRef.current.has(link.id),
      );
      const existingKeys = new Set(
        preservedLinks
          .map((link) => link.url.trim())
          .filter(Boolean)
          .map(normalizeUrlForComparison),
      );
      const nextAutofilledIds = new Set<string>();
      const linksToAdd: SocialLink[] = [];

      if (fields.linkedinUrl) {
        const key = normalizeUrlForComparison(fields.linkedinUrl);
        if (!existingKeys.has(key)) {
          existingKeys.add(key);
          const id = createLinkId();
          nextAutofilledIds.add(id);
          linksToAdd.push({
            id,
            platform: "linkedin",
            url: fields.linkedinUrl,
          });
        }
      }

      for (const candidate of fields.portfolioLinks) {
        const key = normalizeUrlForComparison(candidate.url);
        if (!existingKeys.has(key)) {
          existingKeys.add(key);
          const id = createLinkId();
          nextAutofilledIds.add(id);
          linksToAdd.push({
            id,
            platform: candidate.platform as SocialPlatform,
            url: candidate.url,
          });
        }
      }

      autofilledLinkIdsRef.current = nextAutofilledIds;
      if (
        linksToAdd.length > 0 ||
        preservedLinks.length !== socialLinksRef.current.length
      ) {
        setSocialLinks([...preservedLinks, ...linksToAdd]);
        filledCount += linksToAdd.length;
      }
    }

    if (filledCount > 0) {
      const label = filledCount === 1 ? "field" : "fields";
      setResumeStatus({
        kind: "success",
        message: `${filledCount} ${label} filled from your resume. Please review and complete the remaining details.`,
      });
    } else {
      setResumeStatus({
        kind: "fallback",
        message: "Resume uploaded. Please enter your details manually.",
      });
    }
  };

  const clearBasicInfo = () => {
    (["firstName", "lastName", "email", "phone"] as const).forEach((field) => {
      setValue(field, "");
      autofilledFieldsRef.current.delete(field);
      clearFieldError(field);
    });
  };

  const clearAddressInfo = () => {
    (["street", "city", "state", "zipCode", "country"] as const).forEach(
      (field) => {
        setValue(field, field === "country" ? "India" : "");
        autofilledFieldsRef.current.delete(field);
        clearFieldError(field);
      },
    );
    clearFieldError("address");
  };

  const clearProfessionalDetails = () => {
    (
      [
        "currentSalary",
        "currentJobTitle",
        "expectedSalary",
        "noticePeriod",
      ] as const
    ).forEach((field) => {
      setValue(field, "");
      clearFieldError(field);
    });
  };

  const clearReferralDetails = () => {
    (["employeeName", "employeeCode", "employeeEmail"] as const).forEach(
      (field) => {
        setValue(field, "");
        clearFieldError(field);
      },
    );
    clearFieldError("referral");
    clearFieldError("referral.employeeEmail");
  };

  const addEducation = () => {
    setEducation((prev) => [...prev, createEducation()]);
  };

  const removeEducation = (id: string) => {
    setEducation((prev) =>
      prev.length <= 1 ? [createEducation("education-1")] : prev.filter((e) => e.id !== id),
    );
  };

  const updateEducation = (
    id: string,
    field: keyof Education,
    value: string,
  ) => {
    if (
      education[0]?.id === id &&
      (field === "degree" || field === "institution" || field === "year")
    ) {
      autofilledEduRef.current[field] = false;
    }
    clearFieldError("education");
    setEducation((prev) =>
      prev.map((e) => (e.id === id ? { ...e, [field]: value } : e)),
    );
  };

  const addExperience = () => {
    setExperience((prev) => [...prev, createExperience()]);
  };

  const toggleFresher = (fresher: boolean) => {
    setIsFresher(fresher);
    setValue("isFresher", fresher, { shouldValidate: false });
    clearErrors([
      "currentSalary",
      "currentJobTitle",
      "expectedSalary",
      "noticePeriod",
    ]);
    ["currentSalary", "currentJobTitle", "expectedSalary", "noticePeriod", "experience"].forEach(
      clearFieldError,
    );
    if (fresher) setExperience([]);
  };

  const removeExperience = (id: string) => {
    setExperience((prev) => prev.filter((e) => e.id !== id));
  };

  const updateExperience = (
    id: string,
    field: keyof Experience,
    value: string,
  ) => {
    clearFieldError("experience");
    setExperience((prev) =>
      prev.map((e) => (e.id === id ? { ...e, [field]: value } : e)),
    );
  };

  const addSocialLink = () => {
    if (!selectedSocialPlatform) return;
    setSocialLinks((prev) => [
      ...prev,
      { id: createLinkId(), platform: selectedSocialPlatform, url: "" },
    ]);
    setSelectedSocialPlatform(undefined);
    clearFieldError("socialLinks");
  };

  const removeSocialLink = (id: string) => {
    autofilledLinkIdsRef.current.delete(id);
    setSocialLinks((prev) => prev.filter((link) => link.id !== id));
    setSocialLinkErrors((prev) => {
      if (!(id in prev)) return prev;
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const updateSocialUrl = (id: string, url: string) => {
    autofilledLinkIdsRef.current.delete(id);
    clearFieldError("socialLinks");
    setSocialLinks((prev) =>
      prev.map((link) => (link.id === id ? { ...link, url } : link)),
    );
    setSocialLinkErrors((prev) => {
      if (!(id in prev)) return prev;
      const trimmed = url.trim();
      if (!trimmed || isValidHttpUrl(trimmed)) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return prev;
    });
  };

  const validateSocialLinkField = (id: string, url: string) => {
    const trimmed = url.trim();
    setSocialLinkErrors((prev) => {
      const next = { ...prev };
      if (!trimmed || isValidHttpUrl(trimmed)) {
        delete next[id];
      } else {
        next[id] = "Please enter a valid portfolio URL (http:// or https://)";
      }
      return next;
    });
  };

  const clearSocialLinks = () => {
    autofilledLinkIdsRef.current.clear();
    setSocialLinks([]);
    setSocialLinkErrors({});
    setSelectedSocialPlatform(undefined);
    clearFieldError("socialLinks");
  };

  const onSubmit = async (data: ApplicationFormData) => {
    if (isSubmitting) return;

    const localErrors: Record<string, string> = {};

    // Format validation for any supplied optional/required values
    if (isVisible("email") && data.email.trim() && !isValidEmail(data.email)) {
      localErrors.email = "Please enter a valid email address";
    }
    if (isVisible("phone") && data.phone.trim()) {
      const phoneErr = validateIndianMobile(data.phone);
      if (phoneErr) localErrors.phone = phoneErr;
    }
    if (
      isVisible("referral") &&
      data.employeeEmail.trim() &&
      !isValidEmail(data.employeeEmail)
    ) {
      localErrors["referral.employeeEmail"] =
        "Please enter a valid employee email.";
    }

    const nextLinkErrors: Record<string, string> = {};
    for (const link of socialLinks) {
      const trimmed = link.url.trim();
      if (trimmed && !isValidHttpUrl(trimmed)) {
        nextLinkErrors[link.id] =
          "Please enter a valid portfolio URL (http:// or https://)";
      }
    }
    if (Object.keys(nextLinkErrors).length > 0) {
      setSocialLinkErrors(nextLinkErrors);
      localErrors.socialLinks = "Please enter a valid portfolio URL.";
    }

    // Remove completely empty repeatable rows before checking requiredness.
    const cleanedEducation = education
      .map((edu) => ({
        degree: edu.degree.trim(),
        institution: edu.institution.trim(),
        year: edu.year.trim(),
      }))
      .filter((edu) => edu.degree || edu.institution || edu.year);

    const cleanedExperience = isFresher
      ? []
      : experience
          .map((exp) => ({
            company: exp.company.trim(),
            title: exp.title.trim(),
            duration: exp.duration.trim(),
          }))
          .filter((exp) => exp.company || exp.title || exp.duration);

    const cleanedSocialLinks = socialLinks
      .filter((link) => link.url.trim())
      .map((link) => ({
        platform: link.platform,
        label: getPlatformLabel(link.platform),
        url: link.url.trim(),
      }));

    // Enforce ONLY required fields per active mode (dynamic R1 config vs legacy)
    if (isRequired("resume") && !resumeFile) {
      localErrors.resume = "Please upload your resume";
    }
    if (isRequired("firstName") && !data.firstName.trim()) {
      localErrors.firstName = "First name is required";
    }
    if (isRequired("lastName") && !data.lastName.trim()) {
      localErrors.lastName = "Last name is required";
    }
    if (isRequired("email") && !data.email.trim()) {
      localErrors.email = "Email is required";
    }
    if (isRequired("phone") && !data.phone.trim()) {
      localErrors.phone = "Mobile number is required";
    }
    if (
      isRequired("address") &&
      ![data.street, data.city, data.state, data.zipCode, data.country].some((v) =>
        v.trim(),
      )
    ) {
      localErrors.address = "Address is required";
    }
    if (isRequired("education") && cleanedEducation.length === 0) {
      localErrors.education = "Please add at least one education record";
    }
    if (isRequired("experience") && cleanedExperience.length === 0) {
      localErrors.experience =
        'Add at least one experience, or tick "I\'m a fresher"';
    }
    if (isRequired("currentSalary") && !data.currentSalary.trim()) {
      localErrors.currentSalary = "Current salary is required";
    }
    if (isRequired("expectedSalary") && !data.expectedSalary.trim()) {
      localErrors.expectedSalary = "Expected salary is required";
    }
    if (isRequired("currentJobTitle") && !data.currentJobTitle.trim()) {
      localErrors.currentJobTitle = "Current job title is required";
    }
    if (isRequired("noticePeriod") && !data.noticePeriod.trim()) {
      localErrors.noticePeriod = "Notice period is required";
    }
    if (isRequired("socialLinks") && cleanedSocialLinks.length === 0) {
      localErrors.socialLinks = "At least one social or portfolio link is required";
    }
    if (
      isRequired("referral") &&
      ![data.employeeName, data.employeeCode, data.employeeEmail].some((v) =>
        v.trim(),
      )
    ) {
      localErrors.referral = "Referral information is required";
    }

    if (Object.keys(localErrors).length > 0) {
      setInlineErrors(localErrors);
      toast({
        title: "Please check highlighted fields",
        description: Object.values(localErrors)[0],
        variant: "destructive",
      });
      focusFirstError(localErrors);
      return;
    }

    setInlineErrors({});
    setIsSubmitting(true);

    try {
      const formData = new FormData();
      const linkedIn =
        cleanedSocialLinks.find((link) => link.platform === "linkedin")?.url ??
        "";

      if (recruitmentEnabled) {
        // Normalize strictly to R1 backend schema (omit empty optional properties).
        const cleanedCustomAnswers: Record<string, string | number | boolean> = {};
        for (const cf of formConfig.customFields) {
          if (!cf.visible) continue;
          const raw = customAnswers[cf.id];
          if (raw === undefined || raw === null) continue;
          if (typeof raw === "string" && !raw.trim()) continue;
          cleanedCustomAnswers[cf.id] =
            typeof raw === "string" ? raw.trim() : raw;
        }

        const addressObj: Record<string, string> = {};
        if (isVisible("address")) {
          if (data.street.trim()) addressObj.street = data.street.trim();
          if (data.city.trim()) addressObj.city = data.city.trim();
          if (data.state.trim()) addressObj.state = data.state.trim();
          if (data.zipCode.trim()) addressObj.zipCode = data.zipCode.trim();
          if (data.country.trim()) addressObj.country = data.country.trim();
        }

        const referralObj: Record<string, string> = {};
        if (isVisible("referral")) {
          if (data.employeeName.trim()) {
            referralObj.employeeName = data.employeeName.trim();
          }
          if (data.employeeCode.trim()) {
            referralObj.employeeCode = data.employeeCode.trim();
          }
          if (data.employeeEmail.trim()) {
            referralObj.employeeEmail = data.employeeEmail.trim();
          }
        }

        const payload: Record<string, unknown> = {
          ...(dynamicJob
            ? { jobId: dynamicJob.id }
            : { isGeneralApplication: true }),
          idempotencyKey: idempotencyKeyRef.current,
          ...(isVisible("firstName") && data.firstName.trim()
            ? { firstName: data.firstName.trim() }
            : {}),
          ...(isVisible("lastName") && data.lastName.trim()
            ? { lastName: data.lastName.trim() }
            : {}),
          ...(isVisible("email") && data.email.trim()
            ? { email: data.email.trim() }
            : {}),
          ...(isVisible("phone") && data.phone.trim()
            ? { phone: normalizeIndianMobile(data.phone) }
            : {}),
          ...(isVisible("address") && Object.keys(addressObj).length > 0
            ? { address: addressObj }
            : {}),
          ...(isVisible("isFresher") ? { isFresher } : {}),
          ...(!isFresher &&
          isVisible("currentSalary") &&
          data.currentSalary.trim()
            ? { currentSalary: data.currentSalary.trim() }
            : {}),
          ...(!isFresher &&
          isVisible("currentJobTitle") &&
          data.currentJobTitle.trim()
            ? { currentJobTitle: data.currentJobTitle.trim() }
            : {}),
          ...(!isFresher &&
          isVisible("expectedSalary") &&
          data.expectedSalary.trim()
            ? { expectedSalary: data.expectedSalary.trim() }
            : {}),
          ...(!isFresher &&
          isVisible("noticePeriod") &&
          data.noticePeriod.trim()
            ? { noticePeriod: data.noticePeriod.trim() }
            : {}),
          ...(isVisible("education") && cleanedEducation.length > 0
            ? { education: cleanedEducation }
            : {}),
          ...(isVisible("experience") &&
          !isFresher &&
          cleanedExperience.length > 0
            ? { experience: cleanedExperience }
            : {}),
          ...(isVisible("socialLinks") && cleanedSocialLinks.length > 0
            ? { socialLinks: cleanedSocialLinks }
            : {}),
          ...(isVisible("socialLinks") && linkedIn ? { linkedIn } : {}),
          ...(isVisible("referral") && Object.keys(referralObj).length > 0
            ? { referral: referralObj }
            : {}),
          ...(Object.keys(cleanedCustomAnswers).length > 0
            ? { customAnswers: cleanedCustomAnswers }
            : {}),
        };

        formData.append("payload", JSON.stringify(payload));
        if (isVisible("resume") && resumeFile) {
          formData.append("resume", resumeFile);
        }

        const res = await submitApplicationToApi({
          formData,
          idempotencyKey: idempotencyKeyRef.current,
        });

        idempotencyKeyRef.current = createLinkId();

        toast({
          title: "Application submitted successfully",
          description: `Reference code: ${res.referenceCode}`,
        });
        router.push(
          `/thank-you?type=application&ref=${encodeURIComponent(res.referenceCode)}`,
        );
        return;
      }

      // Legacy fallback ONLY when RECRUITMENT_ENABLED=false
      formData.append(
        "payload",
        JSON.stringify({
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          phone: data.phone,
          street: data.street,
          city: data.city,
          state: data.state,
          zipCode: data.zipCode,
          country: data.country,
          ...(isFresher
            ? {}
            : {
                currentSalary: data.currentSalary,
                currentJobTitle: data.currentJobTitle,
                expectedSalary: data.expectedSalary,
                noticePeriod: data.noticePeriod,
              }),
          employeeName: data.employeeName,
          employeeCode: data.employeeCode,
          employeeEmail: data.employeeEmail,
          position,
          education: cleanedEducation,
          isFresher,
          experience: cleanedExperience,
          socialLinks: cleanedSocialLinks,
          linkedIn,
        }),
      );
      if (resumeFile) {
        formData.append("resume", resumeFile);
      }

      const response = await fetch(LEGACY_JOB_APPLY_WEBHOOK_URL, {
        method: "POST",
        body: formData,
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || (result && result.ok === false)) {
        throw new Error(result?.message || "Failed");
      }

      toast({
        title: "Application submitted successfully",
        description: `Thank you for applying to ${position}. Our HR team will get in touch with you soon.`,
      });
      router.push(
        `/thank-you?type=application&position=${encodeURIComponent(position)}`,
      );
    } catch (err) {
      if (err instanceof ApiRequestError && err.fieldErrors) {
        setInlineErrors(err.fieldErrors);
        focusFirstError(err.fieldErrors);
        toast({
          title: "Please fix highlighted fields",
          description: Object.values(err.fieldErrors)[0] || err.message,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Something went wrong",
          description:
            err instanceof Error ? err.message : "Please try again later",
          variant: "destructive",
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (recruitmentEnabled && loadingJob) {
    return (
      <div className="min-h-screen bg-secondary flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (
    (recruitmentEnabled && jobError) ||
    (!recruitmentEnabled && !isAcceptingStaticApplications(position))
  ) {
    return (
      <div className="min-h-screen bg-secondary">
        <Header />
        <div className="pt-32 pb-20 px-4 text-center">
          <h1 className="font-dela text-4xl text-foreground mb-4">
            Position Closed
          </h1>
          <p className="text-[rgba(248,255,232,0.7)] mb-8">
            {jobError ||
              "This position is no longer accepting applications. Take a look at the roles we're hiring for right now."}
          </p>
          <Button
            onClick={() => router.push("/careers")}
            className="bg-primary text-forest-muted"
          >
            View Open Roles
          </Button>
        </div>
        <EnhancedFooter showCTA={false} />
      </div>
    );
  }

  const displayTitle = recruitmentEnabled
    ? dynamicJob?.title || GENERAL_APPLICATION
    : position;

  const showBasicInfoCard =
    isVisible("firstName") ||
    isVisible("lastName") ||
    isVisible("email") ||
    isVisible("phone");

  const showProfessionalCard =
    !isFresher &&
    (isVisible("currentSalary") ||
      isVisible("currentJobTitle") ||
      isVisible("expectedSalary") ||
      isVisible("noticePeriod"));

  return (
    <div className="min-h-[65vh] lg:min-h-[95vh] bg-secondary py-10">
      <Header />

      <main className="pt-40 pb-[100px]">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => router.push("/careers")}
            className="flex items-center gap-2 text-[rgba(248,255,232,0.7)] hover:text-primary mb-8 transition-colors font-bricolage"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Careers
          </motion.button>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <GreenButton>Application Form</GreenButton>
            <h1 className="font-dela text-3xl md:text-4xl lg:text-5xl text-foreground mb-4 uppercase">
              {displayTitle === GENERAL_APPLICATION ? (
                <>
                  Send a general application to{" "}
                  <span className="text-primary">EyeLevel</span>
                </>
              ) : (
                <>
                  Apply for <span className="text-primary">{displayTitle}</span>
                </>
              )}
            </h1>
            <p className="text-xl text-[rgba(248,255,232,0.7)] max-w-2xl mx-auto font-bricolage">
              {displayTitle === GENERAL_APPLICATION
                ? "Tell us what you're good at and what you'd want to do here. Add your CV and links to two or three pieces of your work. Fields marked with * are mandatory."
                : "Upload your resume to auto-fill the form, or complete the fields below. Fields marked with * are mandatory."}
            </p>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-4xl mx-auto"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              {/* Resume Upload - Primary */}
              {isVisible("resume") && (
                <div className="bg-background rounded-2xl p-6 md:p-8 border border-primary/10">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-dela text-2xl text-foreground uppercase">
                      {labelFor("resume", "Upload Resume")}
                      {isRequired("resume") && " *"}
                    </h2>
                    <span className="text-sm text-[rgba(248,255,232,0.5)] font-bricolage">
                      Autofill Application
                    </span>
                  </div>

                  <div className="border-2 border-dashed border-primary/30 rounded-xl p-8 text-center hover:border-primary/50 transition-colors">
                    <input
                      ref={resumeInputRef}
                      type="file"
                      id="resume"
                      accept=".pdf,.doc,.docx,.odt,.rtf"
                      onChange={handleResumeChange}
                      className="hidden"
                    />
                    {resumeFile ? (
                      <div className="flex flex-col items-start gap-3 text-left">
                        <div className="flex w-full items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <FileText className="w-6 h-6 shrink-0 text-primary" />
                            <span className="text-primary font-medium font-bricolage truncate">
                              {resumeFile.name}
                            </span>
                          </div>
                          <div className="flex items-center gap-3 shrink-0">
                            <label
                              htmlFor="resume"
                              className="cursor-pointer text-sm text-[rgba(248,255,232,0.7)] hover:text-primary font-bricolage"
                            >
                              Replace
                            </label>
                            <button
                              type="button"
                              onClick={handleRemoveResume}
                              className="text-[rgba(248,255,232,0.5)] hover:text-red-400"
                              aria-label="Remove resume"
                            >
                              <X className="w-5 h-5" />
                            </button>
                          </div>
                        </div>

                        {isExtractingResume && (
                          <div className="flex items-center gap-2 text-sm text-[rgba(248,255,232,0.7)] font-bricolage">
                            <Loader2 className="w-4 h-4 animate-spin text-primary" />
                            <span>Reading resume details locally...</span>
                          </div>
                        )}

                        {!isExtractingResume && resumeStatus && (
                          <div
                            className={`flex items-center gap-2 text-sm font-bricolage ${
                              resumeStatus.kind === "success"
                                ? "text-primary"
                                : "text-[rgba(248,255,232,0.75)]"
                            }`}
                          >
                            {resumeStatus.kind === "success" && (
                              <CheckCircle2 className="w-4 h-4 shrink-0" />
                            )}
                            <span>{resumeStatus.message}</span>
                          </div>
                        )}
                      </div>
                    ) : (
                      <label htmlFor="resume" className="cursor-pointer">
                        <Upload className="w-12 h-12 text-primary/50 mx-auto mb-4" />
                        <p className="text-foreground font-medium mb-2 font-bricolage">
                          Upload your resume or drag and drop it here
                        </p>
                        <p className="text-[rgba(248,255,232,0.5)] text-sm font-bricolage">
                          Only .doc, .docx, .pdf, .odt, .rtf
                        </p>
                      </label>
                    )}
                  </div>
                  {inlineErrors.resume && (
                    <p className="text-red-400 text-sm mt-2">
                      {inlineErrors.resume}
                    </p>
                  )}
                </div>
              )}

              {/* Basic Info */}
              {showBasicInfoCard && (
                <div className="bg-background rounded-2xl p-6 md:p-8 border border-primary/10">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-dela text-2xl text-foreground uppercase">
                      Basic Info
                    </h2>
                    <button
                      type="button"
                      onClick={clearBasicInfo}
                      className="text-sm text-primary hover:underline font-bricolage"
                    >
                      Clear
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {isVisible("firstName") && (
                      <div className="space-y-2">
                        <Label
                          htmlFor="firstName"
                          className="text-foreground font-bricolage"
                        >
                          {labelFor("firstName", "First Name")}
                          {isRequired("firstName") && " *"}
                        </Label>
                        <Input
                          id="firstName"
                          {...register("firstName", {
                            onChange: () => {
                              autofilledFieldsRef.current.delete("firstName");
                              clearFieldError("firstName");
                            },
                          })}
                          placeholder={placeholderFor(
                            "firstName",
                            "Enter your first name",
                          )}
                          className="bg-secondary border-primary/20 text-foreground placeholder:text-[rgba(248,255,232,0.4)] focus:border-primary"
                        />
                        {inlineErrors.firstName && (
                          <p className="text-red-400 text-sm">
                            {inlineErrors.firstName}
                          </p>
                        )}
                      </div>
                    )}

                    {isVisible("lastName") && (
                      <div className="space-y-2">
                        <Label
                          htmlFor="lastName"
                          className="text-foreground font-bricolage"
                        >
                          {labelFor("lastName", "Last Name")}
                          {isRequired("lastName") && " *"}
                        </Label>
                        <Input
                          id="lastName"
                          {...register("lastName", {
                            onChange: () => {
                              autofilledFieldsRef.current.delete("lastName");
                              clearFieldError("lastName");
                            },
                          })}
                          placeholder={placeholderFor(
                            "lastName",
                            "Enter your last name",
                          )}
                          className="bg-secondary border-primary/20 text-foreground placeholder:text-[rgba(248,255,232,0.4)] focus:border-primary"
                        />
                        {inlineErrors.lastName && (
                          <p className="text-red-400 text-sm">
                            {inlineErrors.lastName}
                          </p>
                        )}
                      </div>
                    )}

                    {isVisible("email") && (
                      <div className="space-y-2">
                        <Label
                          htmlFor="email"
                          className="text-foreground font-bricolage"
                        >
                          {labelFor("email", "Email")}
                          {isRequired("email") && " *"}
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          {...register("email", {
                            onChange: () => {
                              autofilledFieldsRef.current.delete("email");
                              clearFieldError("email");
                            },
                          })}
                          placeholder={placeholderFor(
                            "email",
                            "Enter your email",
                          )}
                          className="bg-secondary border-primary/20 text-foreground placeholder:text-[rgba(248,255,232,0.4)] focus:border-primary"
                        />
                        {inlineErrors.email && (
                          <p className="text-red-400 text-sm">
                            {inlineErrors.email}
                          </p>
                        )}
                      </div>
                    )}

                    {isVisible("phone") && (
                      <div className="space-y-2">
                        <Label
                          htmlFor="phone"
                          className="text-foreground font-bricolage"
                        >
                          {labelFor("phone", "Mobile (+91)")}
                          {isRequired("phone") && " *"}
                        </Label>
                        <Input
                          id="phone"
                          type="tel"
                          inputMode="numeric"
                          autoComplete="tel-national"
                          {...register("phone", {
                            onChange: (
                              e: React.ChangeEvent<HTMLInputElement>,
                            ) => {
                              autofilledFieldsRef.current.delete("phone");
                              clearFieldError("phone");
                              const raw = e.target.value;
                              const cleaned = raw.includes("+")
                                ? normalizeIndianMobile(raw)
                                : sanitizeIndianMobileInput(raw);
                              if (cleaned !== raw) {
                                e.target.value = cleaned;
                                setValue("phone", cleaned, {
                                  shouldValidate: false,
                                });
                              }
                            },
                          })}
                          onPaste={(
                            e: React.ClipboardEvent<HTMLInputElement>,
                          ) => {
                            e.preventDefault();
                            autofilledFieldsRef.current.delete("phone");
                            clearFieldError("phone");
                            const normalized = normalizeIndianMobile(
                              e.clipboardData.getData("text"),
                            );
                            setValue("phone", normalized, {
                              shouldValidate: false,
                              shouldDirty: true,
                            });
                          }}
                          placeholder={placeholderFor(
                            "phone",
                            "Enter 10-digit mobile number",
                          )}
                          className="bg-secondary border-primary/20 text-foreground placeholder:text-[rgba(248,255,232,0.4)] focus:border-primary"
                        />
                        {inlineErrors.phone && (
                          <p className="text-red-400 text-sm">
                            {inlineErrors.phone}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Address Information */}
              {isVisible("address") && (
                <div className="bg-background rounded-2xl p-6 md:p-8 border border-primary/10">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-dela text-2xl text-foreground uppercase">
                      Address Information{isRequired("address") && " *"}
                    </h2>
                    <button
                      type="button"
                      onClick={clearAddressInfo}
                      className="text-sm text-primary hover:underline font-bricolage"
                    >
                      Clear
                    </button>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label
                        htmlFor="street"
                        className="text-foreground font-bricolage"
                      >
                        Street{isRequired("address") && " *"}
                      </Label>
                      <Input
                        id="street"
                        {...register("street", {
                          onChange: () => clearFieldError("address"),
                        })}
                        placeholder="Enter street address"
                        className="bg-secondary border-primary/20 text-foreground placeholder:text-[rgba(248,255,232,0.4)] focus:border-primary"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label
                          htmlFor="city"
                          className="text-foreground font-bricolage"
                        >
                          City{isRequired("address") && " *"}
                        </Label>
                        <Input
                          id="city"
                          {...register("city", {
                            onChange: () => clearFieldError("address"),
                          })}
                          placeholder="Enter your city"
                          className="bg-secondary border-primary/20 text-foreground placeholder:text-[rgba(248,255,232,0.4)] focus:border-primary"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label
                          htmlFor="state"
                          className="text-foreground font-bricolage"
                        >
                          State/Province{isRequired("address") && " *"}
                        </Label>
                        <Input
                          id="state"
                          {...register("state", {
                            onChange: () => clearFieldError("address"),
                          })}
                          placeholder="Enter your state"
                          className="bg-secondary border-primary/20 text-foreground placeholder:text-[rgba(248,255,232,0.4)] focus:border-primary"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label
                          htmlFor="zipCode"
                          className="text-foreground font-bricolage"
                        >
                          Zip/Postal Code{isRequired("address") && " *"}
                        </Label>
                        <Input
                          id="zipCode"
                          {...register("zipCode", {
                            onChange: () => clearFieldError("address"),
                          })}
                          placeholder="Enter your zip code"
                          className="bg-secondary border-primary/20 text-foreground placeholder:text-[rgba(248,255,232,0.4)] focus:border-primary"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label
                          htmlFor="country"
                          className="text-foreground font-bricolage"
                        >
                          Country{isRequired("address") && " *"}
                        </Label>
                        <Input
                          id="country"
                          {...register("country", {
                            onChange: () => clearFieldError("address"),
                          })}
                          placeholder="Enter your country"
                          className="bg-secondary border-primary/20 text-foreground placeholder:text-[rgba(248,255,232,0.4)] focus:border-primary"
                        />
                      </div>
                    </div>
                    {inlineErrors.address && (
                      <p className="text-red-400 text-sm">
                        {inlineErrors.address}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Professional Details */}
              {showProfessionalCard && (
                <div className="bg-background rounded-2xl p-6 md:p-8 border border-primary/10">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-dela text-2xl text-foreground uppercase">
                      Professional Details
                    </h2>
                    <button
                      type="button"
                      onClick={clearProfessionalDetails}
                      className="text-sm text-primary hover:underline font-bricolage"
                    >
                      Clear
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {isVisible("currentSalary") && (
                      <div className="space-y-2">
                        <Label
                          htmlFor="currentSalary"
                          className="text-foreground font-bricolage"
                        >
                          {labelFor("currentSalary", "Current Salary (LPA)")}
                          {isRequired("currentSalary") && " *"}
                        </Label>
                        <Input
                          id="currentSalary"
                          {...register("currentSalary", {
                            onChange: () => clearFieldError("currentSalary"),
                          })}
                          placeholder={placeholderFor(
                            "currentSalary",
                            "e.g., 8 LPA",
                          )}
                          className="bg-secondary border-primary/20 text-foreground placeholder:text-[rgba(248,255,232,0.4)] focus:border-primary"
                        />
                        {inlineErrors.currentSalary && (
                          <p className="text-red-400 text-sm">
                            {inlineErrors.currentSalary}
                          </p>
                        )}
                      </div>
                    )}

                    {isVisible("currentJobTitle") && (
                      <div className="space-y-2">
                        <Label
                          htmlFor="currentJobTitle"
                          className="text-foreground font-bricolage"
                        >
                          {labelFor("currentJobTitle", "Current Job Title")}
                          {isRequired("currentJobTitle") && " *"}
                        </Label>
                        <Input
                          id="currentJobTitle"
                          {...register("currentJobTitle", {
                            onChange: () => clearFieldError("currentJobTitle"),
                          })}
                          placeholder={placeholderFor(
                            "currentJobTitle",
                            "Enter your current job title",
                          )}
                          className="bg-secondary border-primary/20 text-foreground placeholder:text-[rgba(248,255,232,0.4)] focus:border-primary"
                        />
                        {inlineErrors.currentJobTitle && (
                          <p className="text-red-400 text-sm">
                            {inlineErrors.currentJobTitle}
                          </p>
                        )}
                      </div>
                    )}

                    {isVisible("expectedSalary") && (
                      <div className="space-y-2">
                        <Label
                          htmlFor="expectedSalary"
                          className="text-foreground font-bricolage"
                        >
                          {labelFor("expectedSalary", "Expected Salary (LPA)")}
                          {isRequired("expectedSalary") && " *"}
                        </Label>
                        <Input
                          id="expectedSalary"
                          {...register("expectedSalary", {
                            onChange: () => clearFieldError("expectedSalary"),
                          })}
                          placeholder={placeholderFor(
                            "expectedSalary",
                            "e.g., 12 LPA",
                          )}
                          className="bg-secondary border-primary/20 text-foreground placeholder:text-[rgba(248,255,232,0.4)] focus:border-primary"
                        />
                        {inlineErrors.expectedSalary && (
                          <p className="text-red-400 text-sm">
                            {inlineErrors.expectedSalary}
                          </p>
                        )}
                      </div>
                    )}

                    {isVisible("noticePeriod") && (
                      <div className="space-y-2">
                        <Label
                          htmlFor="noticePeriod"
                          className="text-foreground font-bricolage"
                        >
                          {labelFor("noticePeriod", "Notice Period")}
                          {isRequired("noticePeriod") && " *"}
                        </Label>
                        <Input
                          id="noticePeriod"
                          {...register("noticePeriod", {
                            onChange: () => clearFieldError("noticePeriod"),
                          })}
                          placeholder={placeholderFor(
                            "noticePeriod",
                            "e.g., Immediate, 15 days, 30 days",
                          )}
                          className="bg-secondary border-primary/20 text-foreground placeholder:text-[rgba(248,255,232,0.4)] focus:border-primary"
                        />
                        {inlineErrors.noticePeriod && (
                          <p className="text-red-400 text-sm">
                            {inlineErrors.noticePeriod}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Educational Details */}
              {isVisible("education") && (
                <div
                  id="education-section"
                  className="bg-background rounded-2xl p-6 md:p-8 border border-primary/10"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-dela text-2xl text-foreground uppercase">
                      {labelFor("education", "Educational Details")}
                      {isRequired("education") && " *"}
                    </h2>
                    <button
                      type="button"
                      onClick={addEducation}
                      className="flex items-center gap-2 text-sm text-primary hover:underline font-bricolage"
                    >
                      <Plus className="w-4 h-4" /> Add
                    </button>
                  </div>

                  <div className="space-y-4">
                    {education.map((edu) => (
                      <div
                        key={edu.id}
                        className="bg-secondary rounded-xl p-4 border border-primary/10"
                      >
                        {education.length > 1 && (
                          <div className="flex justify-end mb-3">
                            <button
                              type="button"
                              onClick={() => removeEducation(edu.id)}
                              className="text-red-400 hover:text-red-300"
                              aria-label="Remove education"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <Input
                            value={edu.degree}
                            onChange={(e) =>
                              updateEducation(edu.id, "degree", e.target.value)
                            }
                            placeholder="Degree/Qualification"
                            className="bg-background border-primary/20 text-foreground placeholder:text-[rgba(248,255,232,0.4)]"
                          />
                          <Input
                            value={edu.institution}
                            onChange={(e) =>
                              updateEducation(
                                edu.id,
                                "institution",
                                e.target.value,
                              )
                            }
                            placeholder="Institution"
                            className="bg-background border-primary/20 text-foreground placeholder:text-[rgba(248,255,232,0.4)]"
                          />
                          <Input
                            value={edu.year}
                            onChange={(e) =>
                              updateEducation(edu.id, "year", e.target.value)
                            }
                            placeholder="Year of Completion"
                            className="bg-background border-primary/20 text-foreground placeholder:text-[rgba(248,255,232,0.4)]"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  {inlineErrors.education && (
                    <p className="text-red-400 text-sm mt-3">
                      {inlineErrors.education}
                    </p>
                  )}
                </div>
              )}

              {/* Experience Details */}
              {(isVisible("experience") || isVisible("isFresher")) && (
                <div
                  id="experience-section"
                  className="bg-background rounded-2xl p-6 md:p-8 border border-primary/10"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-dela text-2xl text-foreground uppercase">
                      {labelFor("experience", "Experience Details")}
                      {isRequired("experience") && " *"}
                    </h2>
                    <div className="flex items-center gap-5">
                      {isVisible("isFresher") && (
                        <div className="flex items-center gap-2">
                          <Checkbox
                            id="fresher"
                            checked={isFresher}
                            onCheckedChange={(checked) =>
                              toggleFresher(checked === true)
                            }
                            className="border-primary/40 data-[state=checked]:bg-primary data-[state=checked]:text-background"
                          />
                          <Label
                            htmlFor="fresher"
                            className="text-foreground font-bricolage cursor-pointer"
                          >
                            {labelFor("isFresher", "I'm a fresher")}
                          </Label>
                        </div>
                      )}
                      {!isFresher && isVisible("experience") && (
                        <button
                          type="button"
                          onClick={addExperience}
                          className="flex items-center gap-2 text-sm text-primary hover:underline font-bricolage"
                        >
                          <Plus className="w-4 h-4" /> Add
                        </button>
                      )}
                    </div>
                  </div>

                  {isFresher ? (
                    <p className="text-[rgba(248,255,232,0.5)] text-center py-4 font-bricolage">
                      No experience needed — we&apos;ll take it from here.
                    </p>
                  ) : experience.length === 0 ? (
                    <p className="text-[rgba(248,255,232,0.5)] text-center py-4 font-bricolage">
                      Click &quot;Add&quot; to add your experience details, or tick
                      &quot;I&apos;m a fresher&quot;
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {experience.map((exp) => (
                        <div
                          key={exp.id}
                          className="bg-secondary rounded-xl p-4 border border-primary/10"
                        >
                          <div className="flex justify-end mb-3">
                            <button
                              type="button"
                              onClick={() => removeExperience(exp.id)}
                              className="text-red-400 hover:text-red-300"
                              aria-label="Remove experience"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <Input
                              value={exp.company}
                              onChange={(e) =>
                                updateExperience(
                                  exp.id,
                                  "company",
                                  e.target.value,
                                )
                              }
                              placeholder="Company Name"
                              className="bg-background border-primary/20 text-foreground placeholder:text-[rgba(248,255,232,0.4)]"
                            />
                            <Input
                              value={exp.title}
                              onChange={(e) =>
                                updateExperience(exp.id, "title", e.target.value)
                              }
                              placeholder="Job Title"
                              className="bg-background border-primary/20 text-foreground placeholder:text-[rgba(248,255,232,0.4)]"
                            />
                            <Input
                              value={exp.duration}
                              onChange={(e) =>
                                updateExperience(
                                  exp.id,
                                  "duration",
                                  e.target.value,
                                )
                              }
                              placeholder="Duration (e.g., Jan 2022 - Present)"
                              className="bg-background border-primary/20 text-foreground placeholder:text-[rgba(248,255,232,0.4)]"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  {inlineErrors.experience && (
                    <p className="text-red-400 text-sm mt-3">
                      {inlineErrors.experience}
                    </p>
                  )}
                </div>
              )}

              {/* Employment Details (Referral) */}
              {isVisible("referral") && (
                <div className="bg-background rounded-2xl p-6 md:p-8 border border-primary/10 uppercase">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-dela text-2xl text-foreground">
                      Employment Details (IJP/Referral)
                      {isRequired("referral") && " *"}
                    </h2>
                    <button
                      type="button"
                      onClick={clearReferralDetails}
                      className="text-sm text-primary hover:underline font-bricolage"
                    >
                      Clear
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label
                        htmlFor="employeeName"
                        className="text-foreground font-bricolage"
                      >
                        Employee Name
                      </Label>
                      <Input
                        id="employeeName"
                        {...register("employeeName", {
                          onChange: () => clearFieldError("referral"),
                        })}
                        placeholder="Referrer's name"
                        className="bg-secondary border-primary/20 text-foreground placeholder:text-[rgba(248,255,232,0.4)] focus:border-primary"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor="employeeCode"
                        className="text-foreground font-bricolage"
                      >
                        Employee Code
                      </Label>
                      <Input
                        id="employeeCode"
                        {...register("employeeCode", {
                          onChange: () => clearFieldError("referral"),
                        })}
                        placeholder="Employee code"
                        className="bg-secondary border-primary/20 text-foreground placeholder:text-[rgba(248,255,232,0.4)] focus:border-primary"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor="employeeEmail"
                        className="text-foreground font-bricolage"
                      >
                        Employee Email
                      </Label>
                      <Input
                        id="employeeEmail"
                        type="email"
                        {...register("employeeEmail", {
                          onChange: () => {
                            clearFieldError("referral");
                            clearFieldError("referral.employeeEmail");
                          },
                        })}
                        placeholder="Referrer's email"
                        className="bg-secondary border-primary/20 text-foreground placeholder:text-[rgba(248,255,232,0.4)] focus:border-primary"
                      />
                      {inlineErrors["referral.employeeEmail"] && (
                        <p className="text-red-400 text-sm normal-case">
                          {inlineErrors["referral.employeeEmail"]}
                        </p>
                      )}
                    </div>
                  </div>
                  {inlineErrors.referral && (
                    <p className="text-red-400 text-sm mt-3 normal-case">
                      {inlineErrors.referral}
                    </p>
                  )}
                </div>
              )}

              {/* Social Links — Original Dropdown Restored */}
              {isVisible("socialLinks") && (
                <div className="bg-background rounded-2xl p-6 md:p-8 border border-primary/10">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-dela text-2xl text-foreground">
                      Social Links{isRequired("socialLinks") && " *"}
                    </h2>
                    <button
                      type="button"
                      onClick={clearSocialLinks}
                      className="text-sm text-primary hover:underline font-bricolage"
                    >
                      Clear
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-3 items-end">
                      <div className="space-y-2">
                        <Label className="text-foreground font-bricolage">
                          Choose Platform
                        </Label>
                        <Select
                          value={selectedSocialPlatform}
                          onValueChange={(value) =>
                            setSelectedSocialPlatform(value as SocialPlatform)
                          }
                        >
                          <SelectTrigger
                            id="social-links-select"
                            className="bg-secondary border-primary/20 text-foreground focus:ring-[#E2FEA5]/30 focus:ring-offset-0"
                          >
                            <SelectValue placeholder="Choose social media" />
                          </SelectTrigger>
                          <SelectContent className="z-[10000] bg-secondary border-primary/20 text-foreground">
                            {SOCIAL_PLATFORMS.map((platform) => (
                              <SelectItem
                                key={platform.value}
                                value={platform.value}
                                className="focus:bg-primary focus:text-forest-dark"
                              >
                                {platform.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <Button
                        type="button"
                        onClick={addSocialLink}
                        disabled={!selectedSocialPlatform}
                        className="h-10 rounded-lg px-5 bg-primary text-forest-dark hover:bg-[#FCFAC2] font-bricolage disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Plus className="w-4 h-4" /> Add Field
                      </Button>
                    </div>

                    {socialLinks.length === 0 ? (
                      <p className="text-[rgba(248,255,232,0.5)] text-center py-4 font-bricolage normal-case">
                        Choose a platform first, then add its profile link field.
                      </p>
                    ) : (
                      socialLinks.map((socialLink) => (
                        <div
                          key={socialLink.id}
                          className="grid grid-cols-1 md:grid-cols-[220px_1fr_auto] gap-3 items-end"
                        >
                          <div className="space-y-2">
                            <Label className="text-foreground font-bricolage">
                              Platform
                            </Label>
                            <div className="flex h-10 items-center rounded-md border border-primary/20 bg-secondary px-3 text-sm text-foreground font-bricolage">
                              {getPlatformLabel(socialLink.platform)}
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label
                              htmlFor={`social-url-${socialLink.id}`}
                              className="text-foreground font-bricolage"
                            >
                              Profile Link
                            </Label>
                            <Input
                              id={`social-url-${socialLink.id}`}
                              type="url"
                              value={socialLink.url}
                              onChange={(e) =>
                                updateSocialUrl(socialLink.id, e.target.value)
                              }
                              onBlur={(e) =>
                                validateSocialLinkField(
                                  socialLink.id,
                                  e.target.value,
                                )
                              }
                              placeholder="https://"
                              className="bg-secondary border-primary/20 text-foreground placeholder:text-[rgba(248,255,232,0.4)] focus:border-primary"
                            />
                            {socialLinkErrors[socialLink.id] && (
                              <p className="text-red-400 text-sm">
                                {socialLinkErrors[socialLink.id]}
                              </p>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => removeSocialLink(socialLink.id)}
                            className="h-10 w-10 rounded-lg border border-red-400/30 text-red-400 hover:text-red-300 hover:border-red-300 transition-colors flex items-center justify-center"
                            aria-label="Remove social link"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))
                    )}
                    {inlineErrors.socialLinks && (
                      <p className="text-red-400 text-sm">
                        {inlineErrors.socialLinks}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Additional Custom Questions (dynamic mode only, matching approved card style) */}
              {recruitmentEnabled &&
                formConfig.customFields.some((cf) => cf.visible) && (
                  <div className="bg-background rounded-2xl p-6 md:p-8 border border-primary/10">
                    <h2 className="font-dela text-2xl text-foreground mb-6 uppercase">
                      Additional Questions
                    </h2>
                    <div className="space-y-6">
                      {formConfig.customFields
                        .filter((cf) => cf.visible)
                        .map((cf) => {
                          const errKey = `customAnswers.${cf.id}`;
                          const val = customAnswers[cf.id];
                          return (
                            <div key={cf.id} className="space-y-2">
                              <Label
                                htmlFor={`cf-${cf.id}`}
                                className="text-foreground font-bricolage"
                              >
                                {cf.label}
                                {cf.required && " *"}
                              </Label>
                              {cf.type === "textarea" ? (
                                <textarea
                                  id={`cf-${cf.id}`}
                                  rows={3}
                                  value={String(val ?? "")}
                                  onChange={(e) => {
                                    clearFieldError(errKey);
                                    setCustomAnswers({
                                      ...customAnswers,
                                      [cf.id]: e.target.value,
                                    });
                                  }}
                                  placeholder={cf.placeholder}
                                  className="w-full rounded-md border border-primary/20 bg-secondary px-3 py-2 text-sm text-foreground placeholder:text-[rgba(248,255,232,0.4)] focus:border-primary focus:outline-none"
                                />
                              ) : cf.type === "select" ? (
                                <select
                                  id={`cf-${cf.id}`}
                                  value={String(val ?? "")}
                                  onChange={(e) => {
                                    clearFieldError(errKey);
                                    setCustomAnswers({
                                      ...customAnswers,
                                      [cf.id]: e.target.value,
                                    });
                                  }}
                                  className="w-full h-10 rounded-md border border-primary/20 bg-secondary px-3 text-sm text-foreground focus:border-primary focus:outline-none"
                                >
                                  <option value="">Select an option</option>
                                  {(cf.options ?? []).map((opt) => (
                                    <option key={opt} value={opt}>
                                      {opt}
                                    </option>
                                  ))}
                                </select>
                              ) : cf.type === "checkbox" ? (
                                <div className="flex items-center gap-2">
                                  <Checkbox
                                    id={`cf-${cf.id}`}
                                    checked={val === true}
                                    onCheckedChange={(checked) => {
                                      clearFieldError(errKey);
                                      setCustomAnswers({
                                        ...customAnswers,
                                        [cf.id]: checked === true,
                                      });
                                    }}
                                    className="border-primary/40 data-[state=checked]:bg-primary data-[state=checked]:text-background"
                                  />
                                  <Label
                                    htmlFor={`cf-${cf.id}`}
                                    className="text-foreground font-bricolage cursor-pointer"
                                  >
                                    {cf.placeholder || "Yes"}
                                  </Label>
                                </div>
                              ) : (
                                <Input
                                  id={`cf-${cf.id}`}
                                  type={cf.type === "phone" ? "tel" : cf.type}
                                  value={String(val ?? "")}
                                  onChange={(e) => {
                                    clearFieldError(errKey);
                                    setCustomAnswers({
                                      ...customAnswers,
                                      [cf.id]:
                                        cf.type === "number" &&
                                        e.target.value !== ""
                                          ? Number(e.target.value)
                                          : e.target.value,
                                    });
                                  }}
                                  placeholder={cf.placeholder}
                                  className="bg-secondary border-primary/20 text-foreground placeholder:text-[rgba(248,255,232,0.4)] focus:border-primary"
                                />
                              )}
                              {inlineErrors[errKey] && (
                                <p className="text-red-400 text-sm">
                                  {inlineErrors[errKey]}
                                </p>
                              )}
                            </div>
                          );
                        })}
                    </div>
                  </div>
                )}

              {/* Attachment Information */}
              {isVisible("resume") && (
                <div className="bg-background rounded-2xl p-6 md:p-8 border border-primary/10 uppercase">
                  <h2 className="font-dela text-2xl text-foreground mb-6">
                    Attachment Information
                  </h2>

                  <div className="space-y-2">
                    <Label className="text-foreground font-bricolage">
                      Resume{isRequired("resume") && " *"} (Already uploaded
                      above)
                    </Label>
                    <p className="text-[rgba(248,255,232,0.5)] text-sm font-bricolage">
                      {resumeFile
                        ? `Uploaded: ${resumeFile.name}`
                        : "Please upload your resume above"}
                    </p>
                  </div>
                </div>
              )}

              {/* Submit Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-start pt-6">
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={() => router.push("/careers")}
                  className="rounded-full px-8 py-6 text-base font-semibold font-bricolage"
                  style={{
                    backgroundColor: "transparent",
                    color: "#F8FFE8",
                    border: "2px solid rgba(248, 255, 232, 0.3)",
                  }}
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="group rounded-full px-10 py-6 text-base font-semibold "
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-[#0a0a0a] border-t-transparent rounded-full animate-spin mr-2" />
                      Submitting...
                    </>
                  ) : (
                    "Submit Application"
                  )}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </main>

      <EnhancedFooter showCTA={false} mascotBgClass="bg-secondary" />
    </div>
  );
};

export default Apply;
