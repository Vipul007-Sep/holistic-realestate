/**
 * Shapes of the public data. In Milestone 3 these are filled from the database
 * (only rows marked "published"). Until then the site shows real empty states.
 */
export type Category = "residential" | "commercial" | "plots" | "villas";
export type ProjectStatus = "upcoming" | "under-construction" | "ready-to-move";

export const categoryLabels: Record<Category, string> = {
  residential: "Residential",
  commercial: "Commercial",
  plots: "Plots & land",
  villas: "Villas & luxury homes",
};
export const statusLabels: Record<ProjectStatus, string> = {
  upcoming: "Upcoming",
  "under-construction": "Under construction",
  "ready-to-move": "Ready to move",
};

export type ProjectImage = { src: string; alt: string; kind: "photo" | "artist-impression" };

export type Developer = {
  slug: string;
  name: string;
  description: string;
  website?: string;
  cities: string[];
  /** A developer is shown publicly only after the partnership is confirmed. */
  partnershipConfirmed: boolean;
};

/** One block of a project page: a heading with paragraphs, bullets and/or a small table. */
export type ContentSection = { title: string; paragraphs?: string[]; bullets?: string[]; table?: { head: string[]; rows: string[][] } };
export type Faq = { q: string; a: string };

export type Project = {
  slug: string;
  /** Page H1 and SEO fields from the content documents. Optional. */
  headline?: string;
  metaTitle?: string;
  metaDescription?: string;
  sections?: ContentSection[];
  faqs?: Faq[];
  name: string;
  developerSlug: string;
  city: string;
  locality: string;
  category: Category;
  configurations: string[];
  /** Rupees. Leave undefined for "price on request". */
  priceMin?: number;
  priceMax?: number;
  status: ProjectStatus;
  possession?: string;
  reraNumber?: string;
  description: string;
  amenities: string[];
  mapUrl?: string;
  videoUrl?: string;
  images: ProjectImage[];
  floorPlans?: { url: string; label: string }[];
  brochureUrl?: string;
  /** Holistic Realestate's own advisory comment. Shown separately from developer information. */
  advisoryNote?: string;
  featured: boolean;
  /** ISO date when the owners last verified the details with the developer. */
  lastVerified: string;
};

export type City = { slug: string; name: string; projectCount: number };
