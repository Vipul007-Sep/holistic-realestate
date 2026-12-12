import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectCard } from "@/components/site";
import { Container, Eyebrow } from "@/components/ui";
import { categoryLabels } from "@/lib/data/types";
import { cityProjects, getCity } from "@/lib/data";

export async function generateMetadata(props: PageProps<"/locations/[city]">): Promise<Metadata> {
  const c = await getCity((await props.params).city);
  return c ? { title: `Projects in ${c.name}`, description: `${c.projectCount} verified projects in ${c.name} marketed by Holistic Realestate.`, alternates: { canonical: `/locations/${c.slug}` } } : {};
}

export default async function CityPage(props: PageProps<"/locations/[city]">) {
  const slug = (await props.params).city;
  const c = await getCity(slug);
  if (!c) notFound(); // a city without real projects has no page
  const projects = await cityProjects(slug);
  const cats = [...new Set(projects.map((p) => categoryLabels[p.category]))];
  return (
    <Container className="py-14">
      <Eyebrow>Location</Eyebrow>
      <h1 className="mb-3 mt-3 text-[clamp(34px,5vw,64px)] leading-[1.02]">Projects in {c.name}</h1>
      <p className="mb-10 text-muted">Available here: {cats.join(", ")}.</p>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{projects.map((p) => <ProjectCard key={p.slug} project={p} level={2} />)}</div>
    </Container>
  );
}
