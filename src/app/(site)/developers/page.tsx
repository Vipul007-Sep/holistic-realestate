import type { Metadata } from "next";
import Link from "next/link";
import { EmptyState, PageHeader } from "@/components/site";
import { Container } from "@/components/ui";
import { getDeveloperProjects, getDevelopers } from "@/lib/data";

export const metadata: Metadata = { title: "Developers", description: "Developers whose projects Holistic Realestate markets as an authorised channel partner.", alternates: { canonical: "/developers" } };

export default async function DevelopersPage() {
  const devs = await getDevelopers();
  const counts = await Promise.all(devs.map(async (d) => (await getDeveloperProjects(d.slug)).length));
  return (
    <>
      <PageHeader bg="developers" eyebrow="Our developer partners" title={<>Developers we <em className="text-gold">represent</em></>} intro="A developer appears here only after the channel partnership has been confirmed in writing." />
      <Container className="py-14">
        {devs.length === 0 ? (
          <EmptyState title="Partner profiles are coming soon">We publish a developer only after the partnership is authorised. Are you a developer? <Link className="underline" href="/partner-with-us">Partner with us</Link>.</EmptyState>
        ) : (
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {devs.map((d, i) => (
              <li key={d.slug} className="relative rounded-[22px] border border-line bg-paper p-6">
                <h2 className="text-2xl"><Link href={`/developers/${d.slug}`} className="after:absolute after:inset-0">{d.name}</Link></h2>
                <p className="mt-2 line-clamp-3 text-[15px] leading-7 text-muted">{d.description}</p>
                <p className="mt-4 text-sm">{d.cities.join(" · ")}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-gold-ink">{counts[i]} {counts[i] === 1 ? "project" : "projects"} with us</p>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </>
  );
}
