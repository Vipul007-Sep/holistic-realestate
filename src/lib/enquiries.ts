import "server-only";
import { isDemoMode } from "@/lib/data";
import { supabaseConfigured } from "@/lib/supabase/config";
import { publicClient } from "@/lib/supabase/public";

/**
 * Saves a website enquiry into the private "leads" table.
 * The website may only ADD a lead; the database rules stop it from reading, changing or
 * assigning anything, so no secret key is needed here.
 */
export type SaveResult = "saved" | "demo-not-saved" | "not-connected" | "too-many" | "failed";

const s = (v: unknown) => (typeof v === "string" && v.trim() !== "" ? v.trim() : null);

export async function saveEnquiry(kind: "customer" | "partner", d: Record<string, unknown>): Promise<SaveResult> {
  if (isDemoMode) return "demo-not-saved";
  if (!supabaseConfigured) return "not-connected";
  const common = { phone: s(d.phone), email: s(d.email), message: s(d.message), consent_at: new Date().toISOString() };
  const row: Record<string, string | null> =
    kind === "customer"
      ? { ...common, kind, name: s(d.name), source: `website-${s(d.kind) ?? "general"}`, project_slug: s(d.project), preferred_date: s(d.preferredDate) }
      : { ...common, kind, name: s(d.contact), source: "website-partner", company: s(d.company), location: s(d.location), requirements: s(d.requirements) };
  const { error } = await publicClient().from("leads").insert(row); // no .select(): the website cannot read leads back
  if (!error) return "saved";
  return error.message.includes("too_many_enquiries") ? "too-many" : "failed";
}
