/**
 * Business details used across the public website.
 *
 * Nothing here is invented. Real values come from environment variables
 * (see .env.example) and, from Milestone 3, from the Admin > Settings page.
 * Until a value is set, the website shows a neutral fallback and never a fake number.
 */
/** Accepts "example.com" or "https://example.com/" and always returns a valid https address (or localhost when unset). */
function normaliseUrl(v?: string) {
  const t = (v ?? "").trim().replace(/\/+$/, "");
  if (!t) return "http://localhost:3000";
  const full = /^https?:\/\//i.test(t) ? t : `https://${t}`;
  try { return new URL(full).origin; } catch { return "http://localhost:3000"; }
}

export const site = {
  name: "Holistic Realestate",
  tagline: "Real estate channel partner and property advisory",
  role: "Holistic Realestate is a channel partner. It is not the developer of the projects it markets.",
  url: normaliseUrl(process.env.NEXT_PUBLIC_SITE_URL),
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  /** Digits only with country code, for example 919876543210 */
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
  city: process.env.NEXT_PUBLIC_BASE_CITY ?? "",
} as const;

export function whatsappLink(message = "Hello Holistic Realestate, I would like to know more about your projects.") {
  if (!site.whatsapp) return "/contact";
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const mainNav = [
  { label: "Projects", href: "/projects" },
  { label: "Developers", href: "/developers" },
  { label: "Locations", href: "/locations" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
