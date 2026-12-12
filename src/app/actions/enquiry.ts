"use server";

import { saveEnquiry } from "@/lib/enquiries";
import { customerEnquirySchema, partnerEnquirySchema, type FormState } from "@/lib/validation/enquiry";
import type { ZodType } from "zod";

function run(schema: ZodType, kind: "customer" | "partner", fd: FormData) {
  const raw = Object.fromEntries([...fd].filter(([, v]) => typeof v === "string")) as Record<string, string>;
  return { raw, parsed: schema.safeParse(raw), kind };
}

async function finish({ raw, parsed, kind }: ReturnType<typeof run>): Promise<FormState> {
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const i of parsed.error.issues) errors[String(i.path[0])] ??= i.message;
    // A filled spam trap gets a quiet generic message.
    if (errors.hp_field) return { status: "error", message: "We could not send this form. Please try again." };
    return { status: "error", message: "Please check the highlighted fields.", errors, values: raw };
  }
  const result = await saveEnquiry(kind, parsed.data as Record<string, unknown>);
  if (result === "saved") return { status: "success", message: "Thank you. We have your details and will contact you shortly." };
  if (result === "demo-not-saved") return { status: "success", message: "Demo mode: this looks like a real success message, but nothing was saved." };
  if (result === "too-many") return { status: "error", message: "We have already received several enquiries from this number. We will contact you soon.", values: raw };
  if (result === "failed") return { status: "error", message: "Something went wrong and we could not save this. Please use WhatsApp or call us.", values: raw };
  return {
    status: "error",
    message: "Online enquiries are not switched on yet, so we have not received this. Please use WhatsApp or call us instead.",
    values: raw,
  };
}

export async function submitCustomerEnquiry(_prev: FormState, fd: FormData) {
  return finish(run(customerEnquirySchema, "customer", fd));
}
export async function submitPartnerEnquiry(_prev: FormState, fd: FormData) {
  return finish(run(partnerEnquirySchema, "partner", fd));
}
