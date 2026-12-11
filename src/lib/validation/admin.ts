import { z } from "zod";

const slug = z.string().trim().toLowerCase().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens only");
const list = z.string().trim().transform((s) => s.split(/[\n,]/).map((x) => x.trim()).filter(Boolean));
const optText = z.string().trim().transform((s) => (s === "" ? null : s));
const optUrl = z.string().trim().transform((s) => (s === "" ? null : s)).refine((s) => s === null || /^https?:\/\//.test(s), "Must start with http:// or https://");
const optRupees = z.string().trim().transform((s) => (s === "" ? null : Number(s.replace(/,/g, "")))).refine((n) => n === null || (Number.isInteger(n) && n > 0), "Whole rupees only, e.g. 12500000");

export const developerSchema = z.object({
  slug,
  name: z.string().trim().min(2).max(120),
  description: z.string().trim().max(3000),
  website: optUrl,
  cities: list,
  partnership_confirmed: z.boolean(),
});

export const projectSchema = z
  .object({
    slug,
    name: z.string().trim().min(2).max(160),
    developer_id: z.string().uuid("Choose a developer"),
    city: z.string().trim().min(2).max(80),
    locality: z.string().trim().max(120),
    category: z.enum(["residential", "commercial", "plots", "villas"]),
    status: z.enum(["upcoming", "under-construction", "ready-to-move"]),
    configurations: list,
    price_min: optRupees,
    price_max: optRupees,
    possession: optText,
    rera_number: optText,
    description: z.string().trim().max(6000),
    amenities: list,
    map_url: optUrl,
    video_url: optUrl,
    advisory_note: optText,
    featured: z.boolean(),
    last_verified: optText,
    publish_status: z.enum(["draft", "review", "published"]),
  })
  .refine((p) => p.price_min === null || p.price_max === null || p.price_min <= p.price_max, {
    message: "Minimum price cannot be above maximum price",
    path: ["price_max"],
  })
  // Publishing needs the facts a buyer relies on. Never publish a half-empty project.
  .refine((p) => p.publish_status !== "published" || (p.description.length >= 30 && p.last_verified !== null), {
    message: "To publish, add a description and the date you last verified the details with the developer",
    path: ["publish_status"],
  });
