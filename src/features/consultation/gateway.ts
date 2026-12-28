import type { ConsultationGateway, ConsultationPayload, SubmitResult } from "./types";

/** Posts to this site's own API route. Replace the route's handler, not the form, to go live. */
export const httpConsultationGateway: ConsultationGateway = {
  async submit(payload: ConsultationPayload): Promise<SubmitResult> {
    try {
      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as SubmitResult;
      return data;
    } catch {
      return { ok: false, kind: "error", message: "We couldn't reach the server. Check your connection and try again, or call us directly." };
    }
  },
};
