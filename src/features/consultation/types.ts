export type ConsultationRequest = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

/** Spam signals sent alongside the request; never shown to the user. */
export type SpamSignals = {
  /** Honeypot field: real people never fill it. */
  website: string;
  /** Milliseconds between the form rendering and submitting. */
  elapsedMs: number;
};

export type ConsultationPayload = ConsultationRequest & SpamSignals;

export type FieldErrors = Partial<Record<keyof ConsultationRequest, string>>;

export type SubmitResult =
  | { ok: true; reference: string }
  | { ok: false; kind: "validation"; errors: FieldErrors }
  | { ok: false; kind: "error"; message: string };

/**
 * Anything that can deliver a consultation request: the demo API route,
 * a CRM, email, a Google Sheet. The form depends only on this interface.
 */
export interface ConsultationGateway {
  submit(payload: ConsultationPayload): Promise<SubmitResult>;
}
