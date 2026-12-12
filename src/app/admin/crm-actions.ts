"use server";

import { redirect } from "next/navigation";
import { requireStaff } from "@/lib/admin/auth";
import { bookingStages, fromIst, leadStatuses, statusLabel, visitStatuses, type LeadStatus } from "@/lib/crm";

const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const num = (f: FormData, k: string) => { const v = str(f, k).replace(/,/g, ""); return v === "" ? 0 : Number(v); };
const here = (id: string, err?: string) => `/admin/leads/${id}${err ? `?error=${encodeURIComponent(err)}` : "?saved=1"}`;

export async function updateStatus(fd: FormData) {
  const { supabase, user } = await requireStaff();
  const id = str(fd, "id"); const status = str(fd, "status") as LeadStatus; const reason = str(fd, "lost_reason").slice(0, 300);
  if (!leadStatuses.includes(status)) redirect(here(id, "Choose a valid status"));
  if (status === "lost" && reason.length < 3) redirect(here(id, "Please note why the lead was lost"));
  const { error } = await supabase.from("leads").update({ status, lost_reason: status === "lost" ? reason : null }).eq("id", id);
  if (error) redirect(here(id, "Could not update the status"));
  await supabase.from("lead_activities").insert({ lead_id: id, author: user.id, kind: "status_change", body: `Status changed to ${statusLabel[status]}${status === "lost" ? `: ${reason}` : ""}` });
  redirect(here(id));
}

export async function assignLead(fd: FormData) {
  const { supabase } = await requireStaff("admin");
  const id = str(fd, "id"); const to = str(fd, "assigned_to");
  const { error } = await supabase.from("leads").update({ assigned_to: to === "" ? null : to }).eq("id", id);
  redirect(here(id, error ? "Could not assign" : undefined));
}

export async function addNote(fd: FormData) {
  const { supabase, user } = await requireStaff();
  const id = str(fd, "id"); const body = str(fd, "body"); const kind = ["note", "call", "whatsapp"].includes(str(fd, "kind")) ? str(fd, "kind") : "note";
  if (body.length < 1 || body.length > 2000) redirect(here(id, "Write a note (up to 2000 characters)"));
  const { error } = await supabase.from("lead_activities").insert({ lead_id: id, author: user.id, kind, body });
  redirect(here(id, error ? "Could not save the note" : undefined));
}

export async function addFollowUp(fd: FormData) {
  const { supabase, user } = await requireStaff();
  const id = str(fd, "id"); const due = str(fd, "due_at");
  if (!due) redirect(here(id, "Choose a date and time"));
  const { data: lead } = await supabase.from("leads").select("assigned_to").eq("id", id).single();
  const { error } = await supabase.from("follow_ups").insert({ lead_id: id, assigned_to: lead?.assigned_to ?? user.id, due_at: fromIst(due), note: str(fd, "note").slice(0, 500) || null });
  redirect(here(id, error ? "Could not save the follow-up" : undefined));
}

export async function completeFollowUp(fd: FormData) {
  const { supabase } = await requireStaff();
  const id = str(fd, "id"); const lead = str(fd, "lead_id");
  const { error } = await supabase.from("follow_ups").update({ done_at: new Date().toISOString(), outcome: str(fd, "outcome").slice(0, 500) || null }).eq("id", id);
  redirect(str(fd, "back") === "list" ? "/admin/follow-ups" : here(lead, error ? "Could not update" : undefined));
}

export async function addSiteVisit(fd: FormData) {
  const { supabase } = await requireStaff();
  const id = str(fd, "id"); const when = str(fd, "scheduled_at"); const project = str(fd, "project_name");
  if (!when || project.length < 2) redirect(here(id, "Enter the project and the visit time"));
  const { error } = await supabase.from("site_visits").insert({ lead_id: id, project_name: project.slice(0, 160), scheduled_at: fromIst(when) });
  redirect(here(id, error ? "Could not save the visit" : undefined));
}

export async function updateSiteVisit(fd: FormData) {
  const { supabase } = await requireStaff();
  const lead = str(fd, "lead_id"); const status = str(fd, "status");
  if (!(visitStatuses as readonly string[]).includes(status)) redirect(here(lead, "Invalid visit status"));
  const { error } = await supabase.from("site_visits").update({ status, feedback: str(fd, "feedback").slice(0, 1500) || null }).eq("id", str(fd, "id"));
  redirect(here(lead, error ? "Could not update the visit" : undefined));
}

export async function saveBooking(fd: FormData) {
  const { supabase } = await requireStaff("admin");
  const lead = str(fd, "lead_id"); const bid = str(fd, "id"); const stage = str(fd, "stage"); const project = str(fd, "project_name");
  if (!(bookingStages as readonly string[]).includes(stage) || project.length < 2) redirect(here(lead, "Enter the project and a valid stage"));
  const row = { lead_id: lead, project_name: project.slice(0, 160), stage, booked_on: str(fd, "booked_on") || null, unit_info: str(fd, "unit_info").slice(0, 300) || null };
  const { error } = bid ? await supabase.from("bookings").update(row).eq("id", bid) : await supabase.from("bookings").insert(row);
  redirect(here(lead, error ? "Could not save the booking" : undefined));
}

export async function saveCommission(fd: FormData) {
  const { supabase } = await requireStaff("admin");
  const lead = str(fd, "lead_id"); const booking = str(fd, "booking_id");
  const [expected, claimed, received] = [num(fd, "expected"), num(fd, "claimed"), num(fd, "received")];
  if (![expected, claimed, received].every((n) => Number.isInteger(n) && n >= 0)) redirect(here(lead, "Amounts must be whole rupees"));
  // Only the owner can read or write commission; the database refuses anyone else.
  const { error } = await supabase.from("commission_records").upsert({ booking_id: booking, expected, claimed, received, agreement_note: str(fd, "agreement_note").slice(0, 500) || null }, { onConflict: "booking_id" });
  redirect(here(lead, error ? "Only the owner can save commission" : undefined));
}
