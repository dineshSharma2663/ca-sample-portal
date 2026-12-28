import type { ConsultationPayload, ConsultationRequest, FieldErrors } from "./types";

/** Shared by the browser (instant feedback) and the API route (the real check). */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** Indian mobile or landline, optionally with +91 / 0 prefix; also allows international numbers for NRIs. */
const PHONE = /^\+?[0-9][0-9\s-]{8,15}$/;

export const MIN_FILL_TIME_MS = 2500;

export function validateField(field: keyof ConsultationRequest, value: string): string | undefined {
  const v = value.trim();
  switch (field) {
    case "name":
      if (!v) return "Enter your name.";
      if (v.length < 2) return "Name should be at least 2 characters.";
      return;
    case "email":
      if (!v) return "Enter your email address.";
      if (!EMAIL.test(v)) return "Enter an email like name@example.com.";
      return;
    case "phone":
      if (!v) return "Enter a phone number so we can call you back.";
      if (!PHONE.test(v)) return "Enter a phone number with 10 digits, or include the country code.";
      return;
    case "service":
      if (!v) return "Choose the service you need, or pick “Not sure yet”.";
      return;
    case "message":
      if (v.length > 2000) return "Keep the message under 2,000 characters.";
      return;
  }
}

export function validateRequest(data: ConsultationRequest): FieldErrors {
  const errors: FieldErrors = {};
  (Object.keys(data) as Array<keyof ConsultationRequest>).forEach((field) => {
    const error = validateField(field, data[field] ?? "");
    if (error) errors[field] = error;
  });
  return errors;
}

/** True when the submission looks automated. Kept deliberately simple for the demo. */
export function looksLikeSpam(payload: Pick<ConsultationPayload, "website" | "elapsedMs" | "message">): boolean {
  if (payload.website.trim() !== "") return true;
  if (payload.elapsedMs < MIN_FILL_TIME_MS) return true;
  const links = (payload.message.match(/https?:\/\//g) ?? []).length;
  return links > 2;
}
