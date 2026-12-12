import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectCard, SectionHead } from "@/components/site";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";
import { whatsappLink } from "@/config/site";
import { getDeveloper, getDeveloperProjects, safeUrl } from "@/lib/data";

export async function generateMetadata(props: PageProps<"/developers/[slug]">): Promise<Metadata> {
  const d = await getDeveloper((await props.params).slug);
  return d ? { title: d.name, description: `${d.name}: projects marketed by Holistic Realestate as channel partner.`, alternates: { canonical: `/developers/${d.slug}` } } : {};
}

export default async function DeveloperPage(props: PageProps<"/developers/[slug]">) {
  const d = await getDeveloper((await props.params).slug);
  if (!d) notFound();
  const projects = await getDeveloperProjects(d.slug);
  return (
    <>
      <Container className="py-14">
        <Eyebrow>Developer partner</Eyebrow>
        <h1 className="mb-4 mt-3 text-[clamp(34px,5vw,64px)] leading-[1.02]">{d.name}</h1>
        <p className="max-w-[64ch] text-lg leading-8 text-muted">{d.description}</p>
        <p className="mt-4 text-sm">Cities: {d.cities.join(", ")}{safeUrl(d.website) && <> · <a className="underline" href={safeUrl(d.website)} target="_blank" rel="noopener noreferrer">Official website</a></>}</p>
        <p className="mt-2 text-sm text-muted">Holistic Realestate markets these projects as a channel partner. {d.name} is the developer.</p>
        <ButtonLink href={whatsappLink(`Hello, I would like to know about projects by ${d.name}.`)} className="mt-6">Enquire about {d.name}</ButtonLink>
      </Container>
      {projects.length > 0 && <section className="bg-ivory-2 py-16"><Container><SectionHead eyebrow="Projects" title={`Marketed with ${d.name}`} />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{projects.map((p) => <ProjectCard key={p.slug} project={p} />)}</div></Container></section>}
    </>
  );
}
