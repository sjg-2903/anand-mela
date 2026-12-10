/**
 * Shared enquiry validation. Used by the client forms (instant feedback) and by the
 * API route (authoritative server-side validation before anything touches the database).
 * This module must stay free of database / server-only imports.
 */

export const ENQUIRY_KINDS = ["sponsorship", "alumni", "contact"] as const;
export type EnquiryKind = (typeof ENQUIRY_KINDS)[number];

export type EnquiryData = {
  kind: EnquiryKind;
  name: string;
  organisation: string;
  designation: string;
  email: string;
  phone: string;
  category: string;
  supportType: string;
  estimatedContribution: string;
  details: string;
  message: string;
};

export type ValidationResult =
  | { ok: true; data: EnquiryData }
  | { ok: false; errors: Partial<Record<keyof EnquiryData | "website", string>> };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[\d\s()-]{7,20}$/;

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function validateEnquiry(raw: unknown): ValidationResult {
  const input = (raw ?? {}) as Record<string, unknown>;
  const errors: Partial<Record<keyof EnquiryData | "website", string>> = {};

  if (text(input.website)) {
    // Honeypot field: real users never see or fill it.
    errors.website = "Submission rejected.";
  }

  const kind = text(input.kind) as EnquiryKind;
  if (!ENQUIRY_KINDS.includes(kind)) {
    errors.kind = "Unknown enquiry type.";
  }

  const data: EnquiryData = {
    kind,
    name: text(input.name),
    organisation: text(input.organisation),
    designation: text(input.designation),
    email: text(input.email),
    phone: text(input.phone),
    category: text(input.category),
    supportType: text(input.supportType),
    estimatedContribution: text(input.estimatedContribution),
    details: text(input.details),
    message: text(input.message),
  };

  if (data.name.length < 2 || data.name.length > 120) errors.name = "Please enter your full name (2–120 characters).";
  if (!EMAIL_RE.test(data.email) || data.email.length > 254) errors.email = "Please enter a valid email address.";
  if (data.phone && !PHONE_RE.test(data.phone)) errors.phone = "Please enter a valid phone number or leave it blank.";
  if (data.message.length < 10 || data.message.length > 2000) {
    errors.message = "Please write a message between 10 and 2000 characters.";
  }
  if (data.organisation.length > 200) errors.organisation = "Organisation name is too long.";
  if (data.designation.length > 120) errors.designation = "Designation is too long.";
  if (data.estimatedContribution.length > 160) errors.estimatedContribution = "Please keep this under 160 characters.";
  if (data.details.length > 200) errors.details = "Please keep this under 200 characters.";

  if (kind === "sponsorship") {
    if (data.organisation.length < 2) errors.organisation = "Please enter your organisation name.";
    if (!data.designation) errors.designation = "Please enter your designation.";
    if (!data.category) errors.category = "Please choose a partnership category.";
    if (!data.supportType) errors.supportType = "Please choose the type of support you are considering.";
  }

  if (kind === "contact" && !data.category) {
    errors.category = "Please choose a topic.";
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true, data };
}
