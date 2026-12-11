export const leadStatuses = ["new","contacted","qualified","site_visit_scheduled","site_visit_done","negotiation","booked","lost"] as const;
export type LeadStatus = (typeof leadStatuses)[number];
export const statusLabel: Record<LeadStatus, string> = {
  new: "New", contacted: "Contacted", qualified: "Qualified", site_visit_scheduled: "Site visit scheduled",
  site_visit_done: "Site visit done", negotiation: "Negotiation", booked: "Booked", lost: "Lost",
};
export const visitStatuses = ["scheduled", "done", "cancelled", "no_show"] as const;
export const bookingStages = ["enquiry", "confirmed", "completed", "cancelled"] as const;

/** The team works in India. Form times are read as Indian Standard Time. */
export const fromIst = (v: string) => new Date(`${v}:00+05:30`).toISOString();
export const showIst = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });

/** Digits only for wa.me links. Adds India's +91 when a 10-digit number is given. */
export function waDigits(phone: string) {
  const d = phone.replace(/\D/g, "");
  return d.length === 10 ? `91${d}` : d;
}
