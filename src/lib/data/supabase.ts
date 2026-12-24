import "server-only";
import { publicClient } from "@/lib/supabase/public";
import { mediaUrl } from "@/lib/supabase/config";
import type { ContentSection, Developer, Faq, Project } from "./types";

/**
 * Reads PUBLIC data only, as an anonymous visitor. The database rules (Row Level
 * Security) return only published projects of authorised developers, so even a
 * bug here cannot leak drafts.
 */
type DevRow = { slug: string; name: string; description: string; website: string | null; cities: string[]; partnership_confirmed: boolean };
type MediaRow = { storage_path: string; kind: "photo" | "artist-impression" | "floor-plan"; alt: string; label: string | null };
type ProjectRow = {
  slug: string; name: string; city: string; locality: string; category: Project["category"]; status: Project["status"];
  configurations: string[]; price_min: number | null; price_max: number | null; possession: string | null; rera_number: string | null;
  description: string; amenities: string[]; map_url: string | null; video_url: string | null; advisory_note: string | null;
  headline: string | null; meta_title: string | null; meta_description: string | null; content: ContentSection[] | null; faqs: Faq[] | null;
  featured: boolean; last_verified: string | null; updated_at: string;
  developers: { slug: string } | null; project_media: MediaRow[];
};

export async function dbDevelopers(): Promise<Developer[]> {
  const { data, error } = await publicClient().from("developers").select("slug,name,description,website,cities,partnership_confirmed").order("name");
  if (error || !data) return [];
  return (data as DevRow[]).map((d) => ({
    slug: d.slug, name: d.name, description: d.description, website: d.website ?? undefined,
    cities: d.cities, partnershipConfirmed: d.partnership_confirmed,
  }));
}

export async function dbProjects(): Promise<Project[]> {
  const { data, error } = await publicClient()
    .from("projects")
    .select("*, developers(slug), project_media(storage_path,kind,alt,label,sort_order)")
    .order("name");
  if (error || !data) return [];
  return (data as unknown as ProjectRow[]).filter((p) => p.developers).map((p) => {
    const media = p.project_media ?? [];
    return {
      slug: p.slug, name: p.name, developerSlug: p.developers!.slug, city: p.city, locality: p.locality,
      category: p.category, configurations: p.configurations,
      priceMin: p.price_min ?? undefined, priceMax: p.price_max ?? undefined, status: p.status,
      possession: p.possession ?? undefined, reraNumber: p.rera_number ?? undefined, description: p.description,
      amenities: p.amenities, mapUrl: p.map_url ?? undefined, videoUrl: p.video_url ?? undefined,
      images: media.filter((m) => m.kind !== "floor-plan").map((m) => ({ src: mediaUrl(m.storage_path), alt: m.alt, kind: m.kind as "photo" | "artist-impression" })),
      floorPlans: media.filter((m) => m.kind === "floor-plan").map((m) => ({ url: mediaUrl(m.storage_path), label: m.label ?? m.alt })),
      headline: p.headline ?? undefined, metaTitle: p.meta_title ?? undefined, metaDescription: p.meta_description ?? undefined,
      sections: Array.isArray(p.content) ? p.content : [], faqs: Array.isArray(p.faqs) ? p.faqs : [],
      advisoryNote: p.advisory_note ?? undefined, featured: p.featured,
      lastVerified: p.last_verified ?? p.updated_at.slice(0, 10),
    } satisfies Project;
  });
}
