import type { Developer, Project } from "./types";

/**
 * SAMPLE DATA, for design review only. Names, prices and places are fictional.
 * Shown only when DEMO_DATA=true. Never enable on the live website.
 */
export const demoDevelopers: Developer[] = [
  {
    slug: "sample-developer-one",
    name: "Sample Developer One",
    description: "A fictional developer used to preview how a partner profile looks.",
    cities: ["Mohali", "Gurugram"],
    partnershipConfirmed: true,
  },
  {
    slug: "sample-developer-two",
    name: "Sample Developer Two",
    description: "A second fictional developer used to preview filters and listings.",
    cities: ["Gurugram"],
    partnershipConfirmed: true,
  },
];

const common = {
  amenities: ["Clubhouse", "Landscaped gardens", "Covered parking", "24x7 security"],
  images: [
    { src: "/demo/sample-1.svg", alt: "Sample placeholder image", kind: "artist-impression" as const },
    { src: "/demo/sample-2.svg", alt: "Second sample placeholder image", kind: "artist-impression" as const },
  ],
  lastVerified: "2026-12-01",
};

export const demoProjects: Project[] = [
  { ...common, slug: "sample-residences", name: "Sample Residences", developerSlug: "sample-developer-one", city: "Mohali", locality: "Sample Sector", category: "residential", configurations: ["3 BHK", "4 BHK"], priceMin: 18000000, priceMax: 32000000, status: "under-construction", possession: "Dec 2028", description: "Fictional listing for design review.", featured: true },
  { ...common, slug: "sample-business-centre", name: "Sample Business Centre", developerSlug: "sample-developer-two", city: "Gurugram", locality: "Sample Road", category: "commercial", configurations: ["Office", "Retail"], status: "upcoming", description: "Fictional listing. Price on request.", featured: true },
  { ...common, slug: "sample-villas", name: "Sample Villas", developerSlug: "sample-developer-one", city: "Mohali", locality: "Sample Enclave", category: "villas", configurations: ["4 BHK villa"], priceMin: 45000000, status: "ready-to-move", possession: "Ready", description: "Fictional listing for design review.", featured: false },
  { ...common, slug: "sample-plots", name: "Sample Plots", developerSlug: "sample-developer-two", city: "Gurugram", locality: "Sample Belt", category: "plots", configurations: ["200 sq yd plot", "300 sq yd plot"], priceMin: 22000000, priceMax: 36000000, status: "ready-to-move", description: "Fictional listing for design review.", featured: false },
];
