import { demoDevelopers, demoProjects } from "./fixtures";
import { supabaseConfigured } from "@/lib/supabase/config";
import { dbDevelopers, dbProjects } from "./supabase";
import type { Category, City, Developer, Project, ProjectStatus } from "./types";

/**
 * Single door to project data. Reads from Supabase when connected (see ./supabase.ts); the pages do not change.
 * With no data source configured, everything is empty on purpose.
 */
export const isDemoMode = process.env.DEMO_DATA === "true";

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// Demo mode wins (design review). Otherwise the database, if connected. Otherwise empty.
async function allDevelopers(): Promise<Developer[]> {
  const list = isDemoMode ? demoDevelopers : supabaseConfigured ? await dbDevelopers() : [];
  return list.filter((d) => d.partnershipConfirmed);
}
async function allProjects(): Promise<Project[]> {
  const devs = new Set((await allDevelopers()).map((d) => d.slug));
  const list = isDemoMode ? demoProjects : supabaseConfigured ? await dbProjects() : [];
  return list.filter((p) => devs.has(p.developerSlug));
}

export type ProjectFilters = {
  q?: string; city?: string; locality?: string; developer?: string; category?: Category;
  config?: string; type?: string; min?: number; max?: number; status?: ProjectStatus; possession?: string;
  sort?: "featured" | "price-asc" | "price-desc" | "name" | "updated"; page?: number;
};
export const PAGE_SIZE = 12;

/** Property sub-types from the Properties menu. Matched against what the developer wrote about the project. */
const typePatterns: Record<string, RegExp> = {
  "high-rise-apartments": /high.?rise|tower|storey|apartment/i,
  "independent-floors": /independent floor/i,
  "builder-floors": /builder floor/i,
  "commercial-shops": /shop|retail/i,
  "office-spaces": /office/i,
  showrooms: /showroom/i,
  "commercial-plots": /commercial plot/i,
  "sco-plots": /\bsco\b/i,
  "studio-apartments": /studio/i,
  "serviced-apartments": /serviced/i,
  penthouse: /penthouse/i,
  "duplex-apartments": /duplex/i,
  "industrial-plots": /industrial/i,
  warehouses: /warehous|logistics/i,
  factories: /factory|factories|manufactur/i,
  "industrial-sheds": /\bsheds?\b/i,
};

export async function searchProjects(f: ProjectFilters) {
  const has = (a: string, b?: string) => !b || a.toLowerCase().includes(b.toLowerCase());
  let list = (await allProjects()).filter(
    (p) =>
      (!f.q || [p.name, p.city, p.locality].some((x) => has(x, f.q))) &&
      (!f.city || slugify(p.city) === f.city) &&
      has(p.locality, f.locality) &&
      (!f.developer || p.developerSlug === f.developer) &&
      (!f.category || p.category === f.category) &&
      (!f.type || !typePatterns[f.type] || typePatterns[f.type].test([p.name, p.description, ...p.configurations, ...p.amenities].join(" "))) &&
      (!f.config || p.configurations.some((c) => has(c, f.config))) &&
      (!f.status || p.status === f.status) &&
      has(p.possession ?? "", f.possession) &&
      // A project with no published price is kept: "price on request" is not "too expensive".
      (f.min === undefined || p.priceMax === undefined && p.priceMin === undefined || (p.priceMax ?? p.priceMin ?? 0) >= f.min) &&
      (f.max === undefined || p.priceMin === undefined || p.priceMin <= f.max),
  );
  const sort = f.sort ?? "featured";
  list = [...list].sort((a, b) =>
    sort === "price-asc" ? (a.priceMin ?? Infinity) - (b.priceMin ?? Infinity)
    : sort === "price-desc" ? (b.priceMin ?? -1) - (a.priceMin ?? -1)
    : sort === "name" ? a.name.localeCompare(b.name)
    : sort === "updated" ? b.lastVerified.localeCompare(a.lastVerified)
    : Number(b.featured) - Number(a.featured) || a.name.localeCompare(b.name),
  );
  const page = Math.max(1, f.page ?? 1);
  return { total: list.length, page, pages: Math.max(1, Math.ceil(list.length / PAGE_SIZE)), items: list.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE) };
}

export const getProject = async (slug: string) => (await allProjects()).find((p) => p.slug === slug);
export const getFeatured = async () => (await allProjects()).filter((p) => p.featured);
export const getProjectsByCategory = async (c: Category) => (await allProjects()).filter((p) => p.category === c);
export const getDevelopers = allDevelopers;
export const getDeveloper = async (slug: string) => (await allDevelopers()).find((d) => d.slug === slug);
export const getDeveloperProjects = async (slug: string) => (await allProjects()).filter((p) => p.developerSlug === slug);
export const getSimilar = async (p: Project) =>
  (await allProjects()).filter((x) => x.slug !== p.slug && (x.city === p.city || x.category === p.category)).slice(0, 3);

/** Only cities that really have at least one published project. No empty city pages. */
export async function getCities(): Promise<City[]> {
  const counts = new Map<string, number>();
  for (const p of await allProjects()) counts.set(p.city, (counts.get(p.city) ?? 0) + 1);
  return [...counts].map(([name, projectCount]) => ({ slug: slugify(name), name, projectCount })).sort((a, b) => a.name.localeCompare(b.name));
}
export const getCity = async (slug: string) => (await getCities()).find((c) => c.slug === slug);
export const cityProjects = async (slug: string) => (await allProjects()).filter((p) => slugify(p.city) === slug);

export function formatPrice(p: Project) {
  const f = (n: number) => (n >= 1e7 ? `₹${+(n / 1e7).toFixed(2)} Cr` : `₹${+(n / 1e5).toFixed(1)} Lakh`);
  if (p.priceMin && p.priceMax) return `${f(p.priceMin)} – ${f(p.priceMax)}`;
  if (p.priceMin) return `From ${f(p.priceMin)}`;
  return "Price on request";
}
/** Only allow normal web links. Anything else (javascript:, data:) is dropped before it reaches a page. */
export const safeUrl = (u?: string | null) => (u && /^https?:\/\//i.test(u) ? u : undefined);
/** "Sector 5, Gurugram", or just "Gurugram" when locality is empty or repeats the city. */
export const placeLabel = (p: { locality?: string; city: string }) =>
  p.locality && p.locality.trim().toLowerCase() !== p.city.trim().toLowerCase() ? `${p.locality}, ${p.city}` : p.city;
export { slugify };
