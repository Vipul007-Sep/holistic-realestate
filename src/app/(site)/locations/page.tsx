import type { Metadata } from "next";
import Link from "next/link";
import { EmptyState, PageHeader } from "@/components/site";
import { Container } from "@/components/ui";
import { getCities } from "@/lib/data";

export const metadata: Metadata = { title: "Locations", description: "Cities where Holistic Realestate currently has published projects.", alternates: { canonical: "/locations" } };

export default async function LocationsPage() {
  const cities = await getCities();
  return (
    <>
      <PageHeader bg="locations" eyebrow="Locations" title={<>Cities we <em className="text-gold">cover</em></>} intro="A city is listed only when we have published projects there." />
      <Container className="py-14">
        {cities.length === 0 ? <EmptyState title="City pages appear with our first projects">We add a city only when it has real, verified projects.</EmptyState> : (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{cities.map((c) => (
            <li key={c.slug} className="relative rounded-[22px] border border-line bg-paper p-6"><h2 className="text-3xl"><Link href={`/locations/${c.slug}`} className="after:absolute after:inset-0">{c.name}</Link></h2>
              <p className="mt-2 text-sm text-muted">{c.projectCount} {c.projectCount === 1 ? "project" : "projects"}</p></li>))}</ul>)}
      </Container>
    </>
  );
}
