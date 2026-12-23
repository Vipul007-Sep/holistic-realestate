/**
 * Business details used across the public website.
 *
 * Nothing here is invented. Real values come from environment variables
 * (see .env.example).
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
  // Business contact details supplied by the owner. Environment variables, if set, take priority.
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+91 701 554 7447",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "holisticrealestate01@gmail.com",
  /** Digits only with country code, for example 919876543210 */
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "917015547447",
  city: process.env.NEXT_PUBLIC_BASE_CITY || "Sohna, Gurugram",
  address: process.env.NEXT_PUBLIC_OFFICE_ADDRESS || "Shop no. 7, near Civil Hospital, Damdama Mor, Sohna, Gurugram (HR) - 122103",
  /** Social pages. An icon is shown only once its address is set. */
  social: {
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://www.instagram.com/holistic.realestate",
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || "https://www.facebook.com/share/1fTYgA8tEE/",
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "",
  },
} as const;

export function whatsappLink(message = "Hello Holistic Realestate, I would like to know more about your projects.") {
  if (!site.whatsapp) return "/contact";
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Header menu. Items with `groups` or `links` open a dropdown. */
export type NavLink = { label: string; href: string };
export type NavGroup = { label: string; href: string; links: NavLink[] };
export type NavItem = { label: string; href: string; mega?: NavGroup[]; links?: NavLink[] };

const t = (cat: string | null, type: string) => `/projects?${cat ? `category=${cat}&` : ""}type=${type}`;

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Properties",
    href: "/projects",
    mega: [
      { label: "Residential", href: "/projects?category=residential", links: [
        { label: "High Rise Apartments", href: t("residential", "high-rise-apartments") },
        { label: "Independent Floors", href: t("residential", "independent-floors") },
        { label: "Builder Floors", href: t("residential", "builder-floors") },
        { label: "Residential Plots", href: "/projects?category=plots" },
        { label: "Villas", href: "/projects?category=villas" },
      ] },
      { label: "Commercial", href: "/projects?category=commercial", links: [
        { label: "Commercial Shops", href: t("commercial", "commercial-shops") },
        { label: "Office Spaces", href: t("commercial", "office-spaces") },
        { label: "Showrooms", href: t("commercial", "showrooms") },
        { label: "Commercial Plots", href: t(null, "commercial-plots") },
        { label: "SCO Plots", href: t(null, "sco-plots") },
      ] },
      { label: "Industrial", href: "/projects?type=industrial-plots", links: [
        { label: "Industrial Plots", href: t(null, "industrial-plots") },
        { label: "Warehouses", href: t(null, "warehouses") },
        { label: "Factories", href: t(null, "factories") },
        { label: "Industrial Sheds", href: t(null, "industrial-sheds") },
      ] },
      { label: "Other Property", href: "/projects", links: [
        { label: "Studio Apartments", href: t(null, "studio-apartments") },
        { label: "Serviced Apartments", href: t(null, "serviced-apartments") },
        { label: "Penthouse", href: t(null, "penthouse") },
        { label: "Duplex Apartments", href: t(null, "duplex-apartments") },
      ] },
    ],
  },
  {
    label: "Projects",
    href: "/projects",
    links: [
      { label: "New Launch Projects", href: "/projects?sort=updated" },
      { label: "Upcoming Projects", href: "/projects?status=upcoming" },
      { label: "Developers", href: "/developers" },
    ],
  },
  {
    label: "Locations",
    href: "/locations",
    links: [
      { label: "Sohna", href: "/projects?locality=Sohna" },
      { label: "Sohna Road", href: "/projects?locality=Sohna%20Road" },
      { label: "Gurgaon", href: "/locations/gurugram" },
    ],
  },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];
