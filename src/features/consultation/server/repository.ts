import "server-only";
import type { ConsultationRequest } from "../types";

/** Where accepted requests go. Implement this for email, a CRM or a database. */
export interface ConsultationRepository {
  save(request: ConsultationRequest): Promise<{ reference: string }>;
}

let counter = 0;

/** Demo implementation: logs to the server console and returns a reference. Nothing is stored. */
export const mockConsultationRepository: ConsultationRepository = {
  async save(request) {
    counter += 1;
    const reference = `NS-DEMO-${String(counter).padStart(4, "0")}`;
    console.info("[demo] consultation request", { reference, service: request.service });
    await new Promise((r) => setTimeout(r, 700));
    return { reference };
  },
};
