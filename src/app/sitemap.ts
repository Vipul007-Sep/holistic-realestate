import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { getCities, getDevelopers, searchProjects } from "@/lib/data";

/** Lists only real pages: published projects, confirmed developers, cities with projects. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ items }, devs, cities] = await Promise.all([searchProjects({ page: 1 }), getDevelopers(), getCities()]);
  const u = (p: string) => `${site.url}${p}`;
  return [
    ...["", "/projects", "/developers", "/locations", "/about", "/contact", "/partner-with-us"].map((p) => ({ url: u(p) })),
    ...items.map((p) => ({ url: u(`/projects/${p.slug}`), lastModified: p.lastVerified })),
    ...devs.map((d) => ({ url: u(`/developers/${d.slug}`) })),
    ...cities.map((c) => ({ url: u(`/locations/${c.slug}`) })),
  ];
}
