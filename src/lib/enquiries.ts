import { isDemoMode } from "@/lib/data";

/**
 * Where enquiries are stored. Milestone 4 replaces this with a Supabase insert into
 * the private "leads" table. Until then nothing is stored, and the forms say so honestly.
 */
export type SaveResult = "saved" | "demo-not-saved" | "not-connected";

/* eslint-disable @typescript-eslint/no-unused-vars -- parameters are used once the database exists */
export async function saveEnquiry(_kind: "customer" | "partner", _data: Record<string, unknown>): Promise<SaveResult> {
  if (isDemoMode) return "demo-not-saved";
  return "not-connected";
}
