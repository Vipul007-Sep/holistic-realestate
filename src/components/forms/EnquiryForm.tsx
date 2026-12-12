"use client";

import { createContext, useActionState, useContext, useId, type ReactNode } from "react";
import { submitCustomerEnquiry, submitPartnerEnquiry } from "@/app/actions/enquiry";
import { Button } from "@/components/ui";
import type { FormState } from "@/lib/validation/enquiry";

const Ids = createContext("");
const initial: FormState = { status: "idle" };
const input =
  "w-full rounded-xl border border-line bg-paper px-4 py-3 text-[15px] text-charcoal placeholder:text-muted/70 focus:border-emerald focus:outline-none aria-[invalid=true]:border-red-700";

function Field({ label, name, error, children, hint }: { label: string; name: string; error?: string; children: ReactNode; hint?: string }) {
  const p = useContext(Ids);
  return (
    <div>
      <label htmlFor={p + name} className="mb-1.5 block text-[13px] font-semibold">{label}</label>
      {children}
      {hint && !error && <p className="mt-1 text-xs text-muted">{hint}</p>}
      {error && <p id={`${p}${name}-err`} className="mt-1 text-xs font-medium text-red-800">{error}</p>}
    </div>
  );
}

function Shell({ state, children, pending }: { state: FormState; children: ReactNode; pending: boolean }) {
  return (
    <>
      {state.status === "success" && <p role="status" className="mb-4 rounded-xl bg-emerald px-4 py-3 text-sm text-ivory">{state.message}</p>}
      {state.status === "error" && <p role="alert" className="mb-4 rounded-xl border border-red-800/40 bg-red-50 px-4 py-3 text-sm text-red-900">{state.message}</p>}
      {children}
      <Button type="submit" disabled={pending} className="mt-5 w-full disabled:opacity-60">{pending ? "Sending…" : "Send enquiry"}</Button>
    </>
  );
}

const Consent = ({ error }: { error?: string }) => {
  const p = useContext(Ids);
  return (
  <div>
    <label className="flex items-start gap-3 text-[13px] leading-5 text-muted">
      <input type="checkbox" name="consent" id={p + "consent"} className="mt-0.5 size-4 accent-emerald" aria-invalid={!!error} />
      <span>I agree that Holistic Realestate may contact me by phone, WhatsApp or email about this enquiry, as described in the <a href="/privacy" className="underline">privacy notice</a>.</span>
    </label>
    {error && <p className="mt-1 text-xs font-medium text-red-800">{error}</p>}
  </div>
  );
};

/** Hidden from people, visible to simple spam bots. */
const Trap = () => (
  <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
    <label>Leave this empty<input type="text" name="hp_field" tabIndex={-1} autoComplete="off" aria-hidden="true" /></label>
  </div>
);

export function EnquiryForm({ kind = "general", project }: { kind?: "general" | "project" | "site-visit"; project?: string }) {
  const [s, action, pending] = useActionState(submitCustomerEnquiry, initial);
  const p = useId();
  const e = s.errors ?? {};
  const v = s.values ?? {};
  return (
    <Ids.Provider value={p}>
    <form action={action} noValidate className="relative space-y-4">
      <input type="hidden" name="kind" value={kind} />
      {project && <input type="hidden" name="project" value={project} />}
      <Trap />
      <Shell state={s} pending={pending}>
        <Field label="Your name" name="name" error={e.name}><input id={p + "name"} name="name" autoComplete="name" defaultValue={v.name} className={input} aria-invalid={!!e.name} aria-describedby={e.name ? p + "name-err" : undefined} /></Field>
        <Field label="Phone number" name="phone" error={e.phone}><input id={p + "phone"} name="phone" type="tel" autoComplete="tel" inputMode="tel" defaultValue={v.phone} className={input} aria-invalid={!!e.phone} aria-describedby={e.phone ? p + "phone-err" : undefined} /></Field>
        <Field label="Email (optional)" name="email" error={e.email}><input id={p + "email"} name="email" type="email" autoComplete="email" defaultValue={v.email} className={input} aria-invalid={!!e.email} /></Field>
        {kind === "site-visit" && <Field label="Preferred date" name="preferredDate"><input id={p + "preferredDate"} name="preferredDate" type="date" className={input} /></Field>}
        <Field label={kind === "site-visit" ? "Notes (optional)" : "Your requirements (optional)"} name="message" error={e.message}><textarea id={p + "message"} name="message" rows={3} defaultValue={v.message} className={input} placeholder="City, budget, type of property…" /></Field>
        <Consent error={e.consent} />
      </Shell>
    </form>
    </Ids.Provider>
  );
}

export function PartnerForm() {
  const [s, action, pending] = useActionState(submitPartnerEnquiry, initial);
  const p = useId();
  const e = s.errors ?? {};
  const v = s.values ?? {};
  const t = (name: string, label: string, extra: Record<string, string> = {}) => (
    <Field label={label} name={name} error={e[name]}>
      <input id={p + name} name={name} defaultValue={v[name]} className={input} aria-invalid={!!e[name]} {...extra} />
    </Field>
  );
  return (
    <Ids.Provider value={p}>
    <form action={action} noValidate className="relative space-y-4">
      <Trap />
      <Shell state={s} pending={pending}>
        {t("company", "Developer / company name", { autoComplete: "organization" })}
        {t("contact", "Contact person", { autoComplete: "name" })}
        <div className="grid gap-4 sm:grid-cols-2">
          {t("phone", "Phone number", { type: "tel", inputMode: "tel", autoComplete: "tel" })}
          {t("email", "Email", { type: "email", autoComplete: "email" })}
        </div>
        {t("location", "Project location")}
        <Field label="Partnership requirements (optional)" name="requirements"><textarea id={p + "requirements"} name="requirements" rows={2} defaultValue={v.requirements} className={input} /></Field>
        <Field label="Message (optional)" name="message"><textarea id={p + "message"} name="message" rows={3} defaultValue={v.message} className={input} /></Field>
        <Consent error={e.consent} />
      </Shell>
    </form>
    </Ids.Provider>
  );
}
