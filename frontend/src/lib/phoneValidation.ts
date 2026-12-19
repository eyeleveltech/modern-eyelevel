/**
 * Shared client-side phone input sanitization and validation utilities.
 * - International helpers (`sanitizePhoneInput`, `validatePhoneNumber`) are used
 *   by Contact and Booking forms.
 * - Indian mobile helpers (`normalizeIndianMobile`, `sanitizeIndianMobileInput`,
 *   `validateIndianMobile`) are used by the Careers application form (`Mobile (+91)`).
 */

const ALLOWED_PHONE_CHARS = /^\+?[0-9\s()-]+$/;
const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;

/**
 * Strips alphabetical and unsupported characters while preserving digits,
 * spaces, hyphens, parentheses, and a single optional leading "+".
 */
export function sanitizePhoneInput(value: string): string {
  const cleaned = value.replace(/[^0-9+\s()-]/g, "");
  const hasLeadingPlus = cleaned.startsWith("+");
  const withoutPluses = cleaned.replace(/\+/g, "");
  return hasLeadingPlus ? `+${withoutPluses}` : withoutPluses;
}

/**
 * Returns a human-readable error message if invalid, or null if valid.
 */
export function validatePhoneNumber(
  value: string,
  requiredMessage = "Phone number is required"
): string | null {
  const trimmed = value.trim();
  if (!trimmed) {
    return requiredMessage;
  }

  if (!ALLOWED_PHONE_CHARS.test(trimmed)) {
    return "Phone number can only contain numbers, +, spaces, hyphens, and parentheses";
  }

  const digits = trimmed.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) {
    return "Please enter a valid phone number (7–15 digits)";
  }

  return null;
}

export function isValidPhoneNumber(value: string): boolean {
  return validatePhoneNumber(value) === null;
}

/**
 * Strips alphabetic/invalid characters for interactive typing in a
 * `Mobile (+91)` input without silently truncating extra digits.
 */
export function sanitizeIndianMobileInput(value: string): string {
  return value.replace(/[^0-9]/g, "");
}

/**
 * Normalizes valid Indian mobile formats into 10 national digits without
 * truncating invalid extra digits:
 *   +91-9876543210  -> 9876543210
 *   +91 9876543210  -> 9876543210
 *   +91 98765 43210 -> 9876543210
 *   0091 9876543210 -> 9876543210
 *   98765-43210     -> 9876543210
 *   09876543210     -> 9876543210
 *   9876543210      -> 9876543210
 */
export function normalizeIndianMobile(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return "";

  const digits = trimmed.replace(/\D/g, "");
  if (digits.length === 14 && digits.startsWith("0091")) {
    return digits.slice(4);
  }
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

/**
 * Validates an Indian 10-digit mobile number (starting with 6, 7, 8, or 9).
 * Rejects letters, incomplete numbers, and extra invalid digits.
 */
export function validateIndianMobile(
  value: string,
  requiredMessage = "Mobile number is required"
): string | null {
  const trimmed = value.trim();
  if (!trimmed) {
    return requiredMessage;
  }

  if (/[A-Za-z]/.test(trimmed)) {
    return "Mobile number cannot contain letters";
  }

  if (!ALLOWED_PHONE_CHARS.test(trimmed)) {
    return "Please enter a valid 10-digit Indian mobile number";
  }

  const normalized = normalizeIndianMobile(trimmed);
  if (normalized.length < 10) {
    return "Mobile number must be exactly 10 digits";
  }
  if (normalized.length > 10) {
    return "Mobile number must be exactly 10 digits (without country code)";
  }
  if (!INDIAN_MOBILE_REGEX.test(normalized)) {
    return "Enter a valid Indian mobile number starting with 6, 7, 8, or 9";
  }

  return null;
}

export function isValidIndianMobile(value: string): boolean {
  return validateIndianMobile(value) === null;
}
