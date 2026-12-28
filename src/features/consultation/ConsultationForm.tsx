"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useId, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { httpConsultationGateway } from "./gateway";
import type { ConsultationGateway, ConsultationRequest, FieldErrors } from "./types";
import { validateField, validateRequest } from "./validation";

type Option = { value: string; label: string };
type Status = "idle" | "submitting" | "success" | "error";

type Props = {
  serviceOptions: Option[];
  /** Inject a different gateway (CRM, email service, test double) without touching the UI. */
  gateway?: ConsultationGateway;
};

/** Called only from the submit handler, never during render. */
const elapsedSince = (start: number) => performance.now() - start;
const noopSubscribe = () => () => {};
const readServiceParam = () => new URLSearchParams(window.location.search).get("service") ?? "";

const EMPTY: ConsultationRequest = { name: "", email: "", phone: "", service: "", message: "" };
const EASE = [0.22, 1, 0.36, 1] as const;

export function ConsultationForm({ serviceOptions, gateway = httpConsultationGateway }: Props) {
  const [draft, setValues] = useState<ConsultationRequest>(EMPTY);
  // A service passed as ?service=slug (from service pages and CTAs) pre-selects the dropdown.
  const requested = useSyncExternalStore(noopSubscribe, readServiceParam, () => "");
  const preselected = serviceOptions.some((o) => o.value === requested) ? requested : "";
  const values: ConsultationRequest = { ...draft, service: draft.service || preselected };
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ConsultationRequest, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [reference, setReference] = useState("");
  const renderedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const uid = useId();
  const reduce = useReducedMotion();

  // Start the timer used by the spam check once the form is on screen.
  useEffect(() => {
    renderedAt.current = performance.now();
  }, []);

  const update = (field: keyof ConsultationRequest, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    if (touched[field]) setErrors((e) => ({ ...e, [field]: validateField(field, value) }));
  };

  const blur = (field: keyof ConsultationRequest) => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors((e) => ({ ...e, [field]: validateField(field, values[field]) }));
  };

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateRequest(values);
    setErrors(found);
    setTouched({ name: true, email: true, phone: true, service: true, message: true });
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus("submitting");
    const honeypot = (formRef.current?.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
    const result = await gateway.submit({ ...values, website: honeypot, elapsedMs: elapsedSince(renderedAt.current) });

    if (result.ok) {
      setReference(result.reference);
      setStatus("success");
    } else if (result.kind === "validation") {
      setErrors(result.errors);
      setStatus("idle");
    } else {
      setServerMessage(result.message);
      setStatus("error");
    }
  }

  // Move focus (and the viewport) to the outcome once it has mounted.
  const announce = (el: HTMLElement | null) => {
    if (!el) return;
    el.focus({ preventScroll: true });
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  };

  const reset = () => {
    setValues(EMPTY);
    setErrors({});
    setTouched({});
    setStatus("idle");
    renderedAt.current = performance.now();
  };

  const fieldProps = (field: keyof ConsultationRequest) => ({
    id: `${uid}-${field}`,
    name: field,
    value: values[field],
    "aria-invalid": Boolean(errors[field]) || undefined,
    "aria-describedby": errors[field] ? `${uid}-${field}-error` : undefined,
    onBlur: () => blur(field),
  });

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <motion.div
            key="success"
            ref={resultRef}
            tabIndex={-1}
            role="status"
            className="outline-none"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            onAnimationStart={() => announce(resultRef.current)}
          >
            <SuccessMark />
            <h3 className="mt-6 text-h2">Consultation requested</h3>
            <p className="mt-4 max-w-[48ch] text-lead text-slate">
              Thank you, {values.name.split(" ")[0]}. A partner will call you on {values.phone} within one working day.
              Your reference is <span className="tabular font-medium text-ink">{reference}</span>.
            </p>
            <p className="mt-3 text-[0.9rem] text-slate">This is a demo, so no request was actually sent.</p>
            <Button variant="outline" className="mt-8" onClick={reset}>Send another request</Button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            noValidate
            onSubmit={onSubmit}
            aria-busy={status === "submitting"}
            className="grid gap-6"
            initial={false}
            exit={{ opacity: 0 }}
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <Field label="Full name" id={`${uid}-name`} error={errors.name}>
                <input type="text" autoComplete="name" className={inputClass(errors.name)} onChange={(e) => update("name", e.target.value)} {...fieldProps("name")} />
              </Field>
              <Field label="Phone" id={`${uid}-phone`} error={errors.phone} hint="We'll call you back on this number.">
                <input type="tel" inputMode="tel" autoComplete="tel" className={inputClass(errors.phone)} onChange={(e) => update("phone", e.target.value)} {...fieldProps("phone")} />
              </Field>
            </div>
            <Field label="Email" id={`${uid}-email`} error={errors.email}>
              <input type="email" inputMode="email" autoComplete="email" className={inputClass(errors.email)} onChange={(e) => update("email", e.target.value)} {...fieldProps("email")} />
            </Field>
            <Field label="Service you need" id={`${uid}-service`} error={errors.service}>
              <select className={cn(inputClass(errors.service), "appearance-none bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pr-10", selectArrow)} onChange={(e) => update("service", e.target.value)} {...fieldProps("service")}>
                <option value="" disabled>Choose a service</option>
                {serviceOptions.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
                <option value="not-sure">Not sure yet</option>
              </select>
            </Field>
            <Field label="How can we help?" optional id={`${uid}-message`} error={errors.message}>
              <textarea rows={4} className={cn(inputClass(errors.message), "h-auto resize-y py-3")} onChange={(e) => update("message", e.target.value)} placeholder="A few lines about your situation and any deadline" {...fieldProps("message")} />
            </Field>

            {/* Honeypot: hidden from people and assistive tech, tempting to bots. */}
            <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
              <label htmlFor={`${uid}-website`}>Leave this field empty</label>
              <input id={`${uid}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
            </div>

            <AnimatePresence>
              {status === "error" ? (
                <motion.div
                  ref={resultRef}
                  tabIndex={-1}
                  role="alert"
                  className="rounded-[2px] border border-[#9b2c2c]/30 bg-[#9b2c2c]/[0.06] p-4 text-[0.95rem] text-[#7f1d1d] outline-none"
                  initial={reduce ? false : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  onAnimationStart={() => announce(resultRef.current)}
                >
                  {serverMessage}
                </motion.div>
              ) : null}
            </AnimatePresence>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <Button type="submit" size="lg" disabled={status === "submitting"} className="min-w-[15rem]">
                {status === "submitting" ? (
                  <>
                    <Spinner />
                    Sending request
                  </>
                ) : (
                  "Book a consultation"
                )}
              </Button>
              <p className="max-w-[34ch] text-[0.85rem] text-slate">
                We use these details only to reply to you. See our <a href="/privacy" className="underline underline-offset-4">privacy notice</a>.
              </p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({ label, id, error, hint, optional, children }: { label: string; id: string; error?: string; hint?: string; optional?: boolean; children: React.ReactNode }) {
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="text-[0.95rem] font-medium">
        {label}
        {optional ? <span className="font-normal text-slate"> (optional)</span> : null}
      </label>
      {children}
      <AnimatePresence initial={false}>
        {error ? (
          <motion.p
            key="err"
            id={`${id}-error`}
            className="text-[0.88rem] text-[#9b2c2c]"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {error}
          </motion.p>
        ) : hint ? (
          <p key="hint" className="text-[0.85rem] text-slate">{hint}</p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function inputClass(error?: string) {
  return cn(
    "h-13 w-full rounded-[2px] border bg-white/70 px-4 text-base text-ink transition-[border-color,box-shadow] duration-300",
    "placeholder:text-slate/70 focus:outline-none focus-visible:outline-none",
    error
      ? "border-[#9b2c2c]/70 focus:shadow-[0_0_0_3px_rgba(155,44,44,0.15)]"
      : "border-ink/20 hover:border-ink/40 focus:border-champagne focus:shadow-[0_0_0_3px_color-mix(in_oklab,var(--color-champagne)_30%,transparent)]",
  );
}

const selectArrow =
  "bg-[url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8' fill='none' stroke='%23101D32' stroke-width='1.5'%3E%3Cpath d='M1 1.5l5 5 5-5'/%3E%3C/svg%3E\")]";

function Spinner() {
  return <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-ink/25 border-t-ink" />;
}

function SuccessMark() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true" className="text-champagne">
      <motion.circle cx="28" cy="28" r="26" stroke="currentColor" strokeWidth="1.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, ease: EASE }} />
      <motion.path d="M18 29l7 7 13-15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.5, ease: EASE }} />
    </svg>
  );
}
