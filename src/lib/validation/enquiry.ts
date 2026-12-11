import { z } from "zod";

const phone = z.string().trim().regex(/^\+?[0-9][0-9 ()-]{7,15}$/, "Enter a valid phone number");

/** Shared by the browser hints and the server check. The server check is the one that counts. */
export const customerEnquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(100),
  phone,
  email: z.union([z.literal(""), z.string().trim().email("Enter a valid email")]).optional(),
  message: z.string().trim().max(1500, "Please keep this under 1500 characters").optional(),
  kind: z.enum(["general", "project", "site-visit"]),
  project: z.string().max(120).optional(),
  preferredDate: z.string().max(40).optional(),
  consent: z.literal("on", { errorMap: () => ({ message: "Please tick the consent box so we can contact you" }) }),
  website: z.string().max(0), // hidden spam trap: humans leave it empty
});

export const partnerEnquirySchema = z.object({
  company: z.string().trim().min(2, "Enter the company name").max(150),
  contact: z.string().trim().min(2, "Enter a contact person").max(100),
  phone,
  email: z.string().trim().email("Enter a valid email"),
  location: z.string().trim().min(2, "Enter the project location").max(150),
  requirements: z.string().trim().max(1000).optional(),
  message: z.string().trim().max(1500).optional(),
  consent: z.literal("on", { errorMap: () => ({ message: "Please tick the consent box so we can contact you" }) }),
  website: z.string().max(0),
});

export type FormState = { status: "idle" | "success" | "error"; message?: string; errors?: Record<string, string>; values?: Record<string, string> };
