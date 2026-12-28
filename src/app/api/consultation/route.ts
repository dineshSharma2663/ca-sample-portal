import { mockConsultationRepository } from "@/features/consultation/server/repository";
import type { ConsultationPayload, SubmitResult } from "@/features/consultation/types";
import { looksLikeSpam, validateRequest } from "@/features/consultation/validation";

const repository = mockConsultationRepository;

function str(value: unknown): string {
  return typeof value === "string" ? value.slice(0, 4000) : "";
}

export async function POST(request: Request) {
  let body: Partial<ConsultationPayload>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, kind: "error", message: "The request couldn't be read. Please try again." } satisfies SubmitResult, { status: 400 });
  }

  const data = {
    name: str(body.name),
    email: str(body.email),
    phone: str(body.phone),
    service: str(body.service),
    message: str(body.message),
  };

  const errors = validateRequest(data);
  if (Object.keys(errors).length > 0) {
    return Response.json({ ok: false, kind: "validation", errors } satisfies SubmitResult, { status: 422 });
  }

  const spam = looksLikeSpam({
    website: str(body.website),
    elapsedMs: typeof body.elapsedMs === "number" ? body.elapsedMs : 0,
    message: data.message,
  });

  // Pretend success for bots so they learn nothing; skip saving.
  if (spam) {
    return Response.json({ ok: true, reference: "NS-DEMO-0000" } satisfies SubmitResult);
  }

  try {
    const { reference } = await repository.save(data);
    return Response.json({ ok: true, reference } satisfies SubmitResult);
  } catch {
    return Response.json({ ok: false, kind: "error", message: "Something went wrong on our side. Please try again, or call or WhatsApp us." } satisfies SubmitResult, { status: 500 });
  }
}
