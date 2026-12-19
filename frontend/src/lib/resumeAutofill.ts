/**
 * Local, browser-side resume text extraction and evidence-based field parsing.
 * - Lazy-loads `pdfjs-dist` (PDF) and `mammoth` (DOCX) only when a file is chosen.
 * - Preserves PDF.js coordinates, font sizes, line grouping, column separation,
 *   and hyperlink annotations (`getAnnotations`).
 * - Never sends resume data to external services, never logs PII, never writes storage.
 * - Bounds pages, character length, and runtime so large/corrupt files cannot freeze the UI.
 */

import {
  normalizeIndianMobile,
  validateIndianMobile,
} from "@/lib/phoneValidation";

export type ExtractedSocialPlatform =
  | "linkedin"
  | "behance"
  | "dribbble"
  | "artstation"
  | "deviantart"
  | "adobe-portfolio"
  | "personal-website"
  | "github"
  | "blogger"
  | "youtube"
  | "instagram"
  | "pinterest"
  | "x-twitter"
  | "facebook"
  | "reddit"
  | "quora";

export interface ExtractedSocialLink {
  platform: ExtractedSocialPlatform;
  url: string;
}

export interface ExtractedEducation {
  degree?: string;
  institution?: string;
  year?: string;
}

export interface ExtractedAddress {
  street?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
}

export interface ExtractedResumeFields {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  linkedinUrl?: string;
  portfolioLinks: ExtractedSocialLink[];
  education?: ExtractedEducation;
  address?: ExtractedAddress;
}

export type ResumeExtractionStatus =
  | "extracted"
  | "empty"
  | "unsupported"
  | "failed";

export interface ResumeExtractionResult {
  status: ResumeExtractionStatus;
  fields: ExtractedResumeFields;
}

interface PdfTextFragment {
  str: string;
  x: number;
  y: number;
  width: number;
  fontSize: number;
  page: number;
}

interface LogicalLine {
  text: string;
  page: number;
  y: number;
  minX: number;
  maxX: number;
  maxFontSize: number;
  pageWidth: number;
}

interface StructuredDocument {
  lines: LogicalLine[];
  text: string;
  annotationUrls: string[];
  pageCount: number;
  bodyFontSize: number;
}

const MAX_PDF_PAGES = 10;
const MAX_EXTRACTED_CHARS = 100_000;
const EXTRACTION_TIMEOUT_MS = 12_000;
const MAX_PORTFOLIO_LINKS = 10;

const PDF_MIME = "application/pdf";
const DOCX_MIME =
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

const EMPTY_FIELDS: ExtractedResumeFields = {
  portfolioLinks: [],
};

// Whole-word/phrase checks so substrings inside real names aren't falsely rejected.
const NON_NAME_PHRASES = [
  "curriculum vitae",
  "professional summary",
  "personal details",
  "personal information",
  "about me",
  "work experience",
  "technical skills",
  "soft skills",
  "higher secondary",
  "full-stack",
  "full stack",
  "front-end",
  "front end",
  "back-end",
  "back end",
  "software engineer",
  "software developer",
  "web developer",
  "graphic designer",
  "ui/ux",
  "project engineer",
  "digital marketing",
  "data analyst",
  "data scientist",
  "product manager",
  "machine learning",
  "artificial intelligence",
];

const NON_NAME_WORDS = new Set([
  "resume",
  "cv",
  "profile",
  "summary",
  "objective",
  "experience",
  "experiences",
  "education",
  "skills",
  "projects",
  "project",
  "training",
  "certifications",
  "certification",
  "achievements",
  "awards",
  "languages",
  "contact",
  "address",
  "phone",
  "mobile",
  "tel",
  "email",
  "mail",
  "linkedin",
  "github",
  "gitlab",
  "portfolio",
  "website",
  "page",
  "references",
  "declaration",
  "career",
  "employment",
  "developer",
  "designer",
  "engineer",
  "manager",
  "specialist",
  "analyst",
  "consultant",
  "intern",
  "director",
  "lead",
  "senior",
  "junior",
  "associate",
  "coordinator",
  "executive",
  "marketer",
  "writer",
  "strategist",
  "architect",
  "university",
  "college",
  "institute",
  "school",
  "academy",
  "technologies",
  "solutions",
  "systems",
  "pvt",
  "ltd",
  "inc",
  "llc",
  "chennai",
  "bangalore",
  "bengaluru",
  "mumbai",
  "delhi",
  "pune",
  "hyderabad",
  "kolkata",
  "india",
  "software",
  "frontend",
  "backend",
  "fullstack",
  "graphic",
  "marketing",
  "creative",
  "present",
]);

const SECTION_HEADING_REGEX =
  /^(?:professional\s+summary|summary|profile|objective|about(?:\s+me)?|work\s+experience|experience|employment(?:\s+history)?|internships?|projects?|key\s+projects|academic\s+projects|technical\s+skills|skills|core\s+competencies|education|academic(?:s|\s+background)?|qualifications?|training|certifications?|courses?|achievements?|awards?|publications?|languages?|interests?|hobbies|references?|declaration|contact(?:\s+details|\s+info)?)\s*:?$/i;

const DEGREE_KEYWORDS_REGEX =
  /\b(?:B\.?\s*E\.?|B\.?\s*Tech\.?|M\.?\s*E\.?|M\.?\s*Tech\.?|B\.?\s*Sc\.?|M\.?\s*Sc\.?|B\.?\s*C\.?\s*A\.?|M\.?\s*C\.?\s*A\.?|B\.?\s*B\.?\s*A\.?|M\.?\s*B\.?\s*A\.?|B\.?\s*Com\.?|M\.?\s*Com\.?|B\.?\s*A\.?|M\.?\s*A\.?|B\.?\s*Des\.?|M\.?\s*Des\.?|Ph\.?\s*D\.?|Bachelor(?:'s)?|Master(?:'s)?|Diploma)\b/i;

const SCHOOL_KEYWORDS_REGEX =
  /\b(?:higher\s+secondary|secondary\s+school|high\s+school|senior\s+secondary|hsc|sslc|ssc|cbse|icse|matriculation|10th|12th|class\s+(?:x|xii|10|12))\b/i;

const IGNORED_URL_HOSTS = new Set([
  "schema.org",
  "www.schema.org",
  "w3.org",
  "www.w3.org",
  "fonts.googleapis.com",
  "fonts.gstatic.com",
  "example.com",
  "www.example.com",
  "localhost",
  "127.0.0.1",
]);

function normalizeText(value: string): string {
  return value
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .replace(/[\u00A0\u2000-\u200A\u202F\u205F]/g, " ")
    .replace(/[\u2010-\u2015\u2212]/g, "-")
    .replace(/[│┃￨｜]/g, "|")
    .trim();
}

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = window.setTimeout(() => {
      reject(new Error("Resume extraction timed out"));
    }, ms);

    promise.then(
      (value) => {
        window.clearTimeout(timer);
        resolve(value);
      },
      (err) => {
        window.clearTimeout(timer);
        reject(err);
      },
    );
  });
}

export function normalizeUrlForComparison(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl.trim());
    const host = parsed.hostname.toLowerCase().replace(/^www\./, "");
    const path = parsed.pathname.replace(/\/+$/, "");
    return `${host}${path}${parsed.search}`.toLowerCase();
  } catch {
    return rawUrl.trim().toLowerCase().replace(/\/+$/, "");
  }
}

function classifyPlatform(rawUrl: string): ExtractedSocialPlatform {
  try {
    const host = new URL(rawUrl).hostname.toLowerCase().replace(/^www\./, "");
    if (host === "linkedin.com" || host.endsWith(".linkedin.com")) {
      return "linkedin";
    }
    if (host === "github.com" || host.endsWith(".github.com")) return "github";
    if (host === "behance.net" || host.endsWith(".behance.net")) {
      return "behance";
    }
    if (host === "dribbble.com" || host.endsWith(".dribbble.com")) {
      return "dribbble";
    }
    if (host === "artstation.com" || host.endsWith(".artstation.com")) {
      return "artstation";
    }
    if (host === "deviantart.com" || host.endsWith(".deviantart.com")) {
      return "deviantart";
    }
    if (host.endsWith("myportfolio.com")) return "adobe-portfolio";
    if (host.endsWith("blogspot.com") || host === "blogger.com") {
      return "blogger";
    }
    if (
      host === "youtube.com" ||
      host.endsWith(".youtube.com") ||
      host === "youtu.be"
    ) {
      return "youtube";
    }
    if (host === "instagram.com" || host.endsWith(".instagram.com")) {
      return "instagram";
    }
    if (host === "pinterest.com" || host.endsWith(".pinterest.com")) {
      return "pinterest";
    }
    if (
      host === "x.com" ||
      host === "twitter.com" ||
      host.endsWith(".twitter.com")
    ) {
      return "x-twitter";
    }
    if (host === "facebook.com" || host.endsWith(".facebook.com")) {
      return "facebook";
    }
    if (host === "reddit.com" || host.endsWith(".reddit.com")) return "reddit";
    if (host === "quora.com" || host.endsWith(".quora.com")) return "quora";
  } catch {
    // Fallback below
  }
  return "personal-website";
}

function cleanMatchedUrl(
  raw: string,
  emailDomain?: string,
  hadExplicitProtocol = false,
): string | null {
  const stripped = raw.trim().replace(/[.,;:!?)\]"'>|]+$/g, "");
  if (!stripped || stripped.includes("@")) return null;

  const hasProtocol = /^https?:\/\//i.test(stripped);
  const withProtocol = hasProtocol ? stripped : `https://${stripped}`;

  try {
    const parsed = new URL(withProtocol);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return null;
    }
    const host = parsed.hostname.toLowerCase().replace(/^www\./, "");
    if (!host.includes(".") || IGNORED_URL_HOSTS.has(host)) {
      return null;
    }
    // Do not mistake an email provider/domain (e.g. gmail.com) for a portfolio site.
    if (
      !hasProtocol &&
      !hadExplicitProtocol &&
      emailDomain &&
      host === emailDomain.toLowerCase() &&
      parsed.pathname === "/"
    ) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

function isContactLine(text: string): boolean {
  return (
    /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/.test(text) ||
    /(?:linkedin\.com|github\.com|gitlab\.com|behance\.net|dribbble\.com)/i.test(
      text,
    ) ||
    /(?:\+91[\s.-]?|0091[\s.-]?)?[6-9]\d{4}[\s.-]?\d{5}\b/.test(text)
  );
}

function extractEmail(text: string): string | undefined {
  const normalized = normalizeText(text).replace(/[|]+/g, " ");
  const match = normalized.match(
    /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/,
  );
  if (!match) return undefined;
  return match[0].replace(/[.,;:!?]+$/g, "").trim();
}

function extractPhone(lines: LogicalLine[], text: string): string | undefined {
  // Prioritize contact lines near the top of the resume first.
  const rankedLines = [
    ...lines.slice(0, 12).filter((line) => isContactLine(line.text)),
    ...lines.slice(0, 12),
    ...lines.slice(12),
  ];

  const candidateRegex =
    /(?:(?:\+|00)91[\s.-]?)?(?:[6-9]\d{4}[\s.-]?\d{5}|[6-9]\d{2}[\s.-]?\d{3}[\s.-]?\d{4}|[6-9]\d{9})/g;

  const tryExtractFromString = (source: string): string | undefined => {
    const cleanedSource = normalizeText(source).replace(/[|]+/g, " ");
    const matches = cleanedSource.match(candidateRegex) ?? [];

    for (const raw of matches) {
      const trimmed = raw.trim();
      if (/^(?:19|20)\d{2}\s*[-–]\s*(?:19|20)\d{2}$/.test(trimmed)) continue;
      if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) continue;

      const normalized = normalizeIndianMobile(trimmed);
      if (validateIndianMobile(normalized) === null) {
        return normalized;
      }
    }
    return undefined;
  };

  for (const line of rankedLines) {
    const found = tryExtractFromString(line.text);
    if (found) return found;
  }

  return tryExtractFromString(text);
}

function extractLinks(
  text: string,
  annotationUrls: string[],
  email?: string,
): {
  linkedinUrl?: string;
  portfolioLinks: ExtractedSocialLink[];
} {
  const emailDomain = email ? email.split("@")[1]?.toLowerCase() : undefined;
  const cleanedText = normalizeText(text).replace(/[|]+/g, " ");

  const explicitUrls = cleanedText.match(/https?:\/\/[^\s<>()]+/gi) ?? [];
  const bareUrls =
    cleanedText.match(
      /\b(?:www\.)?(?:linkedin\.com\/(?:in|pub)\/[A-Za-z0-9_%-]+|github\.com\/[A-Za-z0-9_.-]+|gitlab\.com\/[A-Za-z0-9_.-]+|behance\.net\/[A-Za-z0-9_.-]+|dribbble\.com\/[A-Za-z0-9_.-]+|artstation\.com\/[A-Za-z0-9_.-]+|[A-Za-z0-9-]+\.myportfolio\.com(?:\/[^\s<>()]*)?)\/?/gi,
    ) ?? [];

  const seen = new Set<string>();
  let linkedinUrl: string | undefined;
  const portfolioLinks: ExtractedSocialLink[] = [];

  const addCandidate = (raw: string, explicitProtocol: boolean) => {
    const cleaned = cleanMatchedUrl(raw, emailDomain, explicitProtocol);
    if (!cleaned) return;

    const key = normalizeUrlForComparison(cleaned);
    if (seen.has(key)) return;
    seen.add(key);

    const platform = classifyPlatform(cleaned);
    if (platform === "linkedin") {
      if (!linkedinUrl && /linkedin\.com\/(?:in|pub)\//i.test(cleaned)) {
        linkedinUrl = cleaned;
      }
      return;
    }

    if (portfolioLinks.length < MAX_PORTFOLIO_LINKS) {
      portfolioLinks.push({ platform, url: cleaned });
    }
  };

  for (const raw of annotationUrls) {
    addCandidate(raw, true);
  }
  for (const raw of explicitUrls) {
    addCandidate(raw, true);
  }
  for (const raw of bareUrls) {
    addCandidate(raw, false);
  }

  return { linkedinUrl, portfolioLinks };
}

function normalizeNameToken(token: string): string {
  const clean = token.replace(/\.$/, "");
  if (!clean) return "";

  // Single-letter initial (e.g. "k" or "K.") -> uppercase "K"
  if (clean.length === 1) {
    return clean.toUpperCase();
  }

  // ALL-CAPS word -> Title Case while preserving hyphenated/apostrophe parts.
  if (clean === clean.toUpperCase() && /[A-Z]/.test(clean)) {
    return clean
      .toLowerCase()
      .replace(/(^|['-])(\p{L})/gu, (_, sep: string, ch: string) => {
        return `${sep}${ch.toUpperCase()}`;
      });
  }

  // Capitalize leading letter if lowercase.
  return clean[0].toUpperCase() + clean.slice(1);
}

function splitCleanName(rawName: string): {
  firstName?: string;
  lastName?: string;
} {
  const cleaned = normalizeText(rawName)
    .replace(/\s+/g, " ")
    .replace(/^[•·\-–—:|]+|[•·\-–—:|,]+$/g, "")
    .trim();

  if (!cleaned || cleaned.length < 2 || cleaned.length > 56) return {};
  if (/[@:/\\|•·,;!?()[\]{}\d]/.test(cleaned)) return {};

  const lower = cleaned.toLowerCase();
  if (NON_NAME_PHRASES.some((phrase) => lower.includes(phrase))) return {};

  const words = cleaned.split(" ").filter(Boolean);
  if (words.length < 1 || words.length > 5) return {};

  const wordRegex = /^[\p{L}][\p{L}'.-]*\.?$/u;
  if (!words.every((w) => wordRegex.test(w))) return {};

  if (
    words.some((w) =>
      NON_NAME_WORDS.has(w.toLowerCase().replace(/\.$/, "")),
    )
  ) {
    return {};
  }

  const normalized = words.map(normalizeNameToken).filter(Boolean);
  if (normalized.length === 0) return {};

  if (normalized.length === 1) {
    return { firstName: normalized[0] };
  }

  return {
    firstName: normalized[0],
    lastName: normalized.slice(1).join(" "),
  };
}

function extractFullName(
  lines: LogicalLine[],
  bodyFontSize: number,
): { firstName?: string; lastName?: string } {
  // 1) Explicit label: "Name: ..." / "Full Name: ..."
  for (const line of lines.slice(0, 12)) {
    const labelMatch = line.text.match(/^(?:full\s+)?name\s*[:\-]\s*(.+)$/i);
    if (labelMatch) {
      const parsed = splitCleanName(labelMatch[1]);
      if (parsed.firstName) return parsed;
    }
  }

  // 2) Evidence-based scoring of prominent first-page header lines.
  const page1Lines = lines.filter((line) => line.page === 1).slice(0, 12);
  const contactLineIndex = page1Lines.findIndex((line) =>
    isContactLine(line.text),
  );

  let bestScore = 0;
  let bestResult: { firstName?: string; lastName?: string } = {};

  page1Lines.forEach((line, idx) => {
    const candidate = splitCleanName(line.text);
    if (!candidate.firstName) return;

    let score = 0;
    const words = line.text.trim().split(/\s+/).filter(Boolean);

    // Prefer 2–4 word names over a single word.
    if (words.length >= 2 && words.length <= 4) {
      score += 3;
    } else if (words.length === 1) {
      score += 1;
    }

    // Top-of-page prominence.
    if (idx === 0) score += 4;
    else if (idx === 1) score += 3;
    else if (idx === 2) score += 2;
    else if (idx <= 5) score += 1;

    // Larger font size than body text (strongest signal on real PDFs).
    if (bodyFontSize > 0 && line.maxFontSize > 0) {
      const ratio = line.maxFontSize / bodyFontSize;
      if (ratio >= 1.5) score += 5;
      else if (ratio >= 1.2) score += 3;
      else if (ratio >= 1.05) score += 1;
    }

    // Immediately above contact information.
    if (contactLineIndex > 0 && idx < contactLineIndex && contactLineIndex - idx <= 2) {
      score += 3;
    }

    // Centered header bonus when PDF coordinates are available.
    if (line.pageWidth > 0 && line.maxX > line.minX) {
      const lineCenter = (line.minX + line.maxX) / 2;
      const pageCenter = line.pageWidth / 2;
      if (Math.abs(lineCenter - pageCenter) <= line.pageWidth * 0.12) {
        score += 2;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestResult = candidate;
    }
  });

  return bestScore >= 4 ? bestResult : {};
}

function extractEducation(lines: LogicalLine[]): ExtractedEducation | undefined {
  const startIdx = lines.findIndex((line) =>
    /^education(?:\s+details|\s+background)?\s*:?$/i.test(line.text.trim()),
  );
  if (startIdx < 0) return undefined;

  const heading = lines[startIdx];
  const hasCoords = heading.pageWidth > 0 && heading.maxX >= heading.minX;

  // Detect an independent section heading sharing the same Y baseline in another column.
  let colMinX = 0;
  let colMaxX = Number.POSITIVE_INFINITY;
  if (hasCoords) {
    const baselineTol = Math.max(6, heading.maxFontSize * 0.8);
    const sameRowHeadings = lines.filter(
      (line, idx) =>
        idx !== startIdx &&
        line.page === heading.page &&
        Math.abs(line.y - heading.y) <= baselineTol &&
        SECTION_HEADING_REGEX.test(line.text.trim()) &&
        (line.minX > heading.maxX + 20 || line.maxX < heading.minX - 20),
    );

    for (const sibling of sameRowHeadings) {
      if (sibling.minX > heading.maxX) {
        const boundary = Math.min(colMaxX, sibling.minX - 8);
        colMaxX = Math.max(heading.maxX + 8, boundary);
      } else if (sibling.maxX < heading.minX) {
        const boundary = Math.max(colMinX, sibling.maxX + 8);
        colMinX = Math.min(heading.minX - 8, boundary);
      }
    }
  }

  const isMultiColumn =
    hasCoords && (colMinX > 0 || Number.isFinite(colMaxX));

  const sectionLines: LogicalLine[] = [];
  for (let i = startIdx + 1; i < lines.length && sectionLines.length < 18; i++) {
    const line = lines[i];
    if (!line.text.trim()) continue;

    if (isMultiColumn && line.page === heading.page) {
      const inEducationColumn =
        line.minX >= colMinX - 8 && line.minX < colMaxX;
      if (!inEducationColumn) continue;
    }

    if (SECTION_HEADING_REGEX.test(line.text.trim())) break;
    sectionLines.push(line);
  }

  if (sectionLines.length === 0) return undefined;

  // Score candidate lines to prefer degree-level education over school education.
  let bestDegreeLine: LogicalLine | undefined;
  let bestDegreeScore = -1;

  for (const line of sectionLines) {
    const text = line.text;
    const isDegree = DEGREE_KEYWORDS_REGEX.test(text);
    const isSchool = SCHOOL_KEYWORDS_REGEX.test(text);
    let score = 0;
    if (isDegree) score += 10;
    if (isSchool) score -= 8;
    if (/\b(?:19|20)\d{2}\b/.test(text)) score += 2;
    if (text.includes("|")) score += 1;

    if (score > bestDegreeScore && score >= 4) {
      bestDegreeScore = score;
      bestDegreeLine = line;
    }
  }

  if (!bestDegreeLine) return undefined;

  // Combine immediate wrapped line if institution/year spans across lines.
  const idxInSection = sectionLines.indexOf(bestDegreeLine);
  const nextLine = sectionLines[idxInSection + 1];
  const combinedText =
    nextLine &&
    !DEGREE_KEYWORDS_REGEX.test(nextLine.text) &&
    !SCHOOL_KEYWORDS_REGEX.test(nextLine.text) &&
    nextLine.text.length < 90
      ? `${bestDegreeLine.text} | ${nextLine.text}`
      : bestDegreeLine.text;

  const parts = combinedText
    .split("|")
    .map((p) => normalizeText(p))
    .filter(Boolean);

  let degree: string | undefined;
  let institution: string | undefined;
  let year: string | undefined;

  // Extract graduation year (prefer end year of range like "2022 - 2026" -> "2026").
  const rangeMatch = combinedText.match(/\b((?:19|20)\d{2})\s*-\s*((?:19|20)\d{2})\b/);
  if (rangeMatch) {
    year = rangeMatch[2];
  } else {
    const singleYear = combinedText.match(/\b((?:19|20)\d{2})\b/);
    if (singleYear) year = singleYear[1];
  }

  for (const part of parts) {
    if (!degree && DEGREE_KEYWORDS_REGEX.test(part)) {
      degree = part
        .replace(/\b(?:19|20)\d{2}(?:\s*-\s*(?:19|20)\d{2})?\b/g, "")
        .replace(/[,\s-]+$/g, "")
        .trim();
      continue;
    }
    if (
      !institution &&
      /\b(?:college|university|institute|school|academy|iit|nit|vit|iiit)\b/i.test(
        part,
      )
    ) {
      institution = part
        .replace(/\b(?:19|20)\d{2}(?:\s*-\s*(?:19|20)\d{2})?\b/g, "")
        .replace(/[,\s-]+$/g, "")
        .trim();
    }
  }

  if (!degree && !institution && !year) return undefined;
  return { degree, institution, year };
}

function extractAddress(lines: LogicalLine[]): ExtractedAddress | undefined {
  // Strictly require explicit address label; never infer from employer/college lines.
  const labelledLine = lines.find((line) =>
    /^(?:residential\s+|current\s+|permanent\s+|contact\s+)?address\s*[:\-]\s*.+/i.test(
      line.text.trim(),
    ),
  );
  if (!labelledLine) return undefined;

  const raw = labelledLine.text
    .replace(
      /^(?:residential\s+|current\s+|permanent\s+|contact\s+)?address\s*[:\-]\s*/i,
      "",
    )
    .trim();
  if (!raw || raw.length < 5) return undefined;

  const zipMatch = raw.match(/\b(\d{6})\b/);
  const zipCode = zipMatch ? zipMatch[1] : undefined;
  const parts = raw
    .split(",")
    .map((p) => p.replace(/\b\d{6}\b/g, "").trim())
    .filter(Boolean);

  if (parts.length === 0) return undefined;

  const address: ExtractedAddress = {};
  if (parts.length >= 1) address.street = parts[0];
  if (parts.length >= 2) address.city = parts[1];
  if (parts.length >= 3) address.state = parts[2];
  if (parts.length >= 4) address.country = parts[3];
  if (zipCode) address.zipCode = zipCode;
  return address;
}

function parseStructuredResume(doc: StructuredDocument): ExtractedResumeFields {
  const text = doc.text.slice(0, MAX_EXTRACTED_CHARS);
  if (!text.trim() && doc.annotationUrls.length === 0) {
    return { portfolioLinks: [] };
  }

  const email = extractEmail(text);
  const phone = extractPhone(doc.lines, text);
  const { linkedinUrl, portfolioLinks } = extractLinks(
    text,
    doc.annotationUrls,
    email,
  );
  const { firstName, lastName } = extractFullName(doc.lines, doc.bodyFontSize);
  const education = extractEducation(doc.lines);
  const address = extractAddress(doc.lines);

  return {
    firstName,
    lastName,
    email,
    phone,
    linkedinUrl,
    portfolioLinks,
    education,
    address,
  };
}

function hasAnyExtractedField(fields: ExtractedResumeFields): boolean {
  return Boolean(
    fields.firstName ||
      fields.lastName ||
      fields.email ||
      fields.phone ||
      fields.linkedinUrl ||
      fields.portfolioLinks.length > 0 ||
      fields.education?.degree ||
      fields.education?.institution ||
      fields.education?.year ||
      fields.address?.street,
  );
}

function reconstructLinesFromFragments(
  fragments: PdfTextFragment[],
  page: number,
  pageWidth: number,
): LogicalLine[] {
  if (fragments.length === 0) return [];

  // Sort top-to-bottom (Y desc in PDF coordinate space), then left-to-right (X asc).
  const sorted = [...fragments].sort((a, b) => {
    if (Math.abs(a.y - b.y) > Math.max(3, Math.min(a.fontSize, b.fontSize) * 0.45)) {
      return b.y - a.y;
    }
    return a.x - b.x;
  });

  // Cluster fragments into visual rows by baseline Y proximity.
  const rows: PdfTextFragment[][] = [];
  for (const frag of sorted) {
    const lastRow = rows[rows.length - 1];
    if (!lastRow) {
      rows.push([frag]);
      continue;
    }
    const refY = lastRow[0].y;
    const refSize = Math.max(lastRow[0].fontSize, frag.fontSize, 8);
    if (Math.abs(frag.y - refY) <= Math.max(3.5, refSize * 0.45)) {
      lastRow.push(frag);
    } else {
      rows.push([frag]);
    }
  }

  const lines: LogicalLine[] = [];

  for (const row of rows) {
    row.sort((a, b) => a.x - b.x);

    // Split row into separate logical segments if there is a wide column gap.
    const segments: PdfTextFragment[][] = [[]];
    for (let i = 0; i < row.length; i++) {
      const curr = row[i];
      const prev = row[i - 1];
      if (prev) {
        const prevEnd = prev.x + prev.width;
        const gap = curr.x - prevEnd;
        const avgFont = Math.max((prev.fontSize + curr.fontSize) / 2, 8);
        // Large horizontal gap (> ~4.5x font size) likely separates distinct columns
        // unless it's a right-aligned date on an experience/education row.
        // Also split two independent section headings sharing the same baseline.
        const isLikelyDate = /\b(?:19|20)\d{2}\b|present/i.test(curr.str);
        const bothHeadings =
          SECTION_HEADING_REGEX.test(prev.str.trim()) &&
          SECTION_HEADING_REGEX.test(curr.str.trim());
        if (
          (bothHeadings && gap > Math.max(24, avgFont * 2.0)) ||
          (gap > Math.max(55, avgFont * 4.5) && !isLikelyDate && curr.x > pageWidth * 0.42)
        ) {
          segments.push([curr]);
          continue;
        }
      }
      segments[segments.length - 1].push(curr);
    }

    for (const seg of segments) {
      if (seg.length === 0) continue;

      let text = "";
      let maxFontSize = 0;
      let minX = seg[0].x;
      let maxX = seg[0].x + seg[0].width;

      for (let i = 0; i < seg.length; i++) {
        const frag = seg[i];
        const prev = seg[i - 1];
        maxFontSize = Math.max(maxFontSize, frag.fontSize);
        minX = Math.min(minX, frag.x);
        maxX = Math.max(maxX, frag.x + frag.width);

        if (prev) {
          const prevEnd = prev.x + prev.width;
          const gap = frag.x - prevEnd;
          const avgFont = Math.max((prev.fontSize + frag.fontSize) / 2, 8);
          if (
            gap > avgFont * 0.14 &&
            !text.endsWith(" ") &&
            !frag.str.startsWith(" ")
          ) {
            text += " ";
          }
        }
        text += frag.str;
      }

      const normalized = normalizeText(text);
      if (!normalized) continue;

      lines.push({
        text: normalized,
        page,
        y: seg[0].y,
        minX,
        maxX,
        maxFontSize,
        pageWidth,
      });
    }
  }

  return lines;
}

function estimateBodyFontSize(lines: LogicalLine[]): number {
  const sizes: number[] = [];
  for (const line of lines) {
    if (line.maxFontSize > 0 && line.text.length >= 12) {
      sizes.push(Math.round(line.maxFontSize * 10) / 10);
    }
  }
  if (sizes.length === 0) return 10;
  sizes.sort((a, b) => a - b);
  return sizes[Math.floor(sizes.length / 2)];
}

async function extractPdfDocument(file: File): Promise<StructuredDocument> {
  const pdfjs = await import("pdfjs-dist");

  if (!pdfjs.GlobalWorkerOptions.workerSrc) {
    pdfjs.GlobalWorkerOptions.workerSrc = new URL(
      "pdfjs-dist/build/pdf.worker.min.mjs",
      import.meta.url,
    ).toString();
  }

  const data = new Uint8Array(await file.arrayBuffer());
  const loadingTask = pdfjs.getDocument({
    data,
    disableFontFace: true,
    useSystemFonts: true,
  });

  const pdf = await loadingTask.promise;
  try {
    const pageCount = Math.min(pdf.numPages, MAX_PDF_PAGES);
    const allLines: LogicalLine[] = [];
    const annotationUrls: string[] = [];
    let totalLength = 0;

    if (process.env.NODE_ENV === "development") {
      console.info("[resumeAutofill] pdf loaded", {
        totalPages: pdf.numPages,
        pagesToRead: pageCount,
        workerSrcConfigured: Boolean(pdfjs.GlobalWorkerOptions.workerSrc),
      });
    }

    for (let pageNum = 1; pageNum <= pageCount; pageNum++) {
      if (totalLength >= MAX_EXTRACTED_CHARS) break;

      const page = await pdf.getPage(pageNum);
      try {
        const viewport = page.getViewport({ scale: 1 });
        const content = await page.getTextContent();
        const fragments: PdfTextFragment[] = [];

        for (const item of content.items) {
          if (!("str" in item)) continue;
          const str = item.str;
          if (!str) continue;

          const transform = Array.isArray(item.transform)
            ? item.transform
            : [1, 0, 0, 1, 0, 0];
          const x = Number(transform[4]) || 0;
          const y = Number(transform[5]) || 0;
          const fontSize = Math.hypot(
            Number(transform[0]) || 0,
            Number(transform[1]) || 0,
          ) || Math.abs(Number(transform[3]) || 0) || 10;
          const width = Number(item.width) || 0;

          fragments.push({ str, x, y, width, fontSize, page: pageNum });
        }

        const pageLines = reconstructLinesFromFragments(
          fragments,
          pageNum,
          viewport.width,
        );
        for (const line of pageLines) {
          allLines.push(line);
          totalLength += line.text.length + 1;
          if (totalLength >= MAX_EXTRACTED_CHARS) break;
        }

        // Recover clickable hyperlink destinations (e.g., behind "LinkedIn" / "GitHub" labels).
        try {
          const annotations = await page.getAnnotations({ intent: "display" });
          for (const annot of annotations) {
            if (annot?.subtype !== "Link") continue;
            const url =
              typeof annot.url === "string"
                ? annot.url
                : typeof annot.unsafeUrl === "string"
                  ? annot.unsafeUrl
                  : null;
            if (url && /^https?:\/\//i.test(url)) {
              annotationUrls.push(url);
            }
          }
        } catch {
          // Ignore annotation errors on unusual PDFs; text extraction still proceeds.
        }
      } finally {
        page.cleanup();
      }
    }

    const text = allLines.map((l) => l.text).join("\n").slice(0, MAX_EXTRACTED_CHARS);
    return {
      lines: allLines,
      text,
      annotationUrls,
      pageCount: pdf.numPages,
      bodyFontSize: estimateBodyFontSize(allLines),
    };
  } finally {
    if (typeof loadingTask.destroy === "function") {
      await loadingTask.destroy();
    }
  }
}

async function extractDocxDocument(file: File): Promise<StructuredDocument> {
  const mammothModule = await import("mammoth");
  const mammoth = mammothModule.default ?? mammothModule;
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer });
  const text = (result?.value ?? "").slice(0, MAX_EXTRACTED_CHARS);
  const rawLines = text
    .split(/\r?\n/)
    .map((line) => normalizeText(line))
    .filter(Boolean);

  const lines: LogicalLine[] = rawLines.map((line, index) => ({
    text: line,
    page: 1,
    y: rawLines.length - index,
    minX: 0,
    maxX: 0,
    maxFontSize: 0,
    pageWidth: 0,
  }));

  return {
    lines,
    text,
    annotationUrls: [],
    pageCount: 1,
    bodyFontSize: 0,
  };
}

function getFileExtension(fileName: string): string {
  const idx = fileName.lastIndexOf(".");
  return idx >= 0 ? fileName.slice(idx).toLowerCase() : "";
}

/**
 * Extracts reliable contact, profile, and education fields from text-based PDF
 * or DOCX resumes. Always resolves (never throws) so upload flow stays resilient.
 */
export async function extractResumeDetails(
  file: File,
): Promise<ResumeExtractionResult> {
  const ext = getFileExtension(file.name);
  const isPdf = file.type === PDF_MIME || ext === ".pdf";
  const isDocx = file.type === DOCX_MIME || ext === ".docx";

  if (!isPdf && !isDocx) {
    return {
      status: "unsupported",
      fields: { ...EMPTY_FIELDS, portfolioLinks: [] },
    };
  }

  try {
    const doc = await withTimeout(
      isPdf ? extractPdfDocument(file) : extractDocxDocument(file),
      EXTRACTION_TIMEOUT_MS,
    );

    const fields = parseStructuredResume(doc);
    if (process.env.NODE_ENV === "development") {
      const detectedFieldNames = [
        fields.firstName ? "firstName" : null,
        fields.lastName ? "lastName" : null,
        fields.email ? "email" : null,
        fields.phone ? "phone" : null,
        fields.linkedinUrl ? "linkedinUrl" : null,
        fields.portfolioLinks.length > 0
          ? `portfolioLinks(${fields.portfolioLinks.length})`
          : null,
        fields.education?.degree ? "education.degree" : null,
        fields.education?.institution ? "education.institution" : null,
        fields.education?.year ? "education.year" : null,
        fields.address?.street ? "address" : null,
      ].filter(Boolean);
      console.info("[resumeAutofill] parsed", {
        format: isPdf ? "pdf" : "docx",
        pageCount: doc.pageCount,
        lineCount: doc.lines.length,
        annotationLinkCount: doc.annotationUrls.length,
        extractedChars: doc.text.length,
        detectedFieldNames,
      });
    }

    return {
      status: hasAnyExtractedField(fields) ? "extracted" : "empty",
      fields,
    };
  } catch (err) {
    if (process.env.NODE_ENV === "development") {
      const errorName = err instanceof Error ? err.name : typeof err;
      const errorMessage = err instanceof Error ? err.message : String(err);
      console.warn("[resumeAutofill] extraction failed", {
        format: isPdf ? "pdf" : "docx",
        errorName,
        errorMessage,
      });
    }
    return {
      status: "failed",
      fields: { ...EMPTY_FIELDS, portfolioLinks: [] },
    };
  }
}
