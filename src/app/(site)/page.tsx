import Link from "next/link";
import { Arc, Pillars } from "@/components/brand";
import { EmptyState, ProjectCard, SectionHead } from "@/components/site";
import { ArchFrame, ButtonLink, Button, Container, Eyebrow } from "@/components/ui";
import { whatsappLink } from "@/config/site";
import { getCities, getDevelopers, getFeatured, getProjectsByCategory } from "@/lib/data";
import { categoryLabels, type Category } from "@/lib/data/types";

const field = "w-full rounded-xl border border-ivory/30 bg-ivory px-3 py-3 text-sm text-charcoal";

const services = [
  ["Project shortlisting", "A short list matched to your budget, city and purpose."],
  ["Developer information", "Details taken from the developer, with the date we last verified them."],
  ["Site visits", "We arrange and accompany visits with the developer's sales team."],
  ["Booking support", "Guidance through the booking process. Documents and terms are always the developer's."],
];

export default async function Home() {
  const [featured, cities, devs] = await Promise.all([getFeatured(), getCities(), getDevelopers()]);
  const sections = await Promise.all((["residential", "commercial", "villas", "plots"] as Category[]).map(async (c) => [c, await getProjectsByCategory(c)] as const));
  const shown = sections.filter(([, l]) => l.length > 0);

  return (
    <>
      <section className="relative overflow-hidden bg-emerald text-ivory">
        <Arc className="pointer-events-none absolute -bottom-24 left-[8%] w-[104%] text-gold opacity-50" />
        <Container className="relative z-10 grid items-center gap-12 py-16 lg:grid-cols-[7fr_5fr] lg:py-24">
          <div>
            <span className="flex items-center gap-3"><Pillars /><Eyebrow light>Channel partner · Property advisory</Eyebrow></span>
            <h1 className="mb-6 mt-5 text-[clamp(42px,6.4vw,96px)] leading-[0.98]">Where great <em className="text-gold">developers</em> meet the right buyer.</h1>
            <p className="max-w-[46ch] text-lg leading-8 text-ivory/80">Discover premium residences, commercial spaces, villas and plots from developers we represent, with straight answers on what is confirmed.</p>
            <form action="/projects" method="get" className="mt-8 grid gap-3 rounded-[22px] bg-emerald-deep/60 p-4 sm:grid-cols-[1.4fr_1fr_1fr_auto]" aria-label="Search projects">
              <label className="sr-only" htmlFor="hq">Project or area</label><input id="hq" name="q" placeholder="Project or area" className={field} />
              <label className="sr-only" htmlFor="hc">City</label>
              <select id="hc" name="city" className={field} defaultValue=""><option value="">All cities</option>{cities.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select>
              <label className="sr-only" htmlFor="ht">Property type</label>
              <select id="ht" name="category" className={field} defaultValue=""><option value="">All types</option>{Object.entries(categoryLabels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
              <Button type="submit" variant="gold">Search</Button>
            </form>
            <div className="mt-5"><ButtonLink href={whatsappLink()} variant="outlineLight" size="sm">WhatsApp us</ButtonLink></div>
          </div>
          {/* Hero photograph: supply authorised architectural photography, then pass src here. */}
          <ArchFrame alt="Placeholder for the hero photograph" priority className="mx-auto w-full max-w-md lg:max-w-none" />
        </Container>
      </section>

      <Container className="py-20">
        <SectionHead eyebrow="Featured developments" title="Selected for you" />
        {featured.length ? <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{featured.map((p) => <ProjectCard key={p.slug} project={p} />)}</div>
          : <EmptyState title="Featured projects will appear here">We publish a project only after its details are confirmed with the developer. <Link className="underline" href="/contact">Ask us</Link> what is available now.</EmptyState>}
      </Container>

      {shown.map(([c, list], i) => (
        <section key={c} className={i % 2 === 0 ? "bg-ivory-2 py-20" : "py-20"}>
          <Container><SectionHead eyebrow={categoryLabels[c]} title={categoryLabels[c]} />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{list.slice(0, 3).map((p) => <ProjectCard key={p.slug} project={p} />)}</div>
            <ButtonLink href={`/projects?category=${c}`} variant="outline" className="mt-8">View all {categoryLabels[c].toLowerCase()}</ButtonLink></Container>
        </section>
      ))}

      {cities.length > 0 && (<Container className="py-20"><SectionHead eyebrow="Explore cities" title="Where we have projects" />
        <ul className="flex flex-wrap gap-3">{cities.map((c) => <li key={c.slug}><Link href={`/locations/${c.slug}`} className="inline-block rounded-full border border-line bg-paper px-5 py-3 text-sm font-semibold">{c.name} · {c.projectCount}</Link></li>)}</ul></Container>)}

      <section className="bg-emerald py-20 text-ivory"><Container className="grid gap-12 lg:grid-cols-2">
        <div><SectionHead light eyebrow="Developer partnerships" title="Builders we represent">We list a developer only after the channel partnership is confirmed in writing.</SectionHead>
          <div className="flex flex-wrap gap-3"><ButtonLink href="/developers" variant="gold">{devs.length ? "View developers" : "Developer directory"}</ButtonLink><ButtonLink href="/partner-with-us" variant="outlineLight">Partner with us</ButtonLink></div></div>
        <div><SectionHead light eyebrow="Why Holistic Realestate" title="Honest about our role" />
          <ul className="space-y-3 text-ivory/85"><li>We are a channel partner, not the builder.</li><li>Every listing shows when it was last verified.</li><li>RERA details are shown as given by the developer, for you to verify.</li></ul></div>
      </Container></section>

      <Container className="py-20"><SectionHead eyebrow="Our services" title="How we help" />
        <div className="grid gap-px overflow-hidden rounded-[22px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">{services.map(([t, d]) => <div key={t} className="bg-paper p-6"><h3 className="text-xl">{t}</h3><p className="mt-2 text-sm leading-6 text-muted">{d}</p></div>)}</div></Container>

      <section className="bg-ivory-2 py-20"><Container className="flex flex-wrap items-center justify-between gap-6">
        <SectionHead eyebrow="Get in touch" title="Tell us what you are looking for" />
        <div className="flex flex-wrap gap-3"><ButtonLink href="/contact">Send an enquiry</ButtonLink><ButtonLink href={whatsappLink()} variant="outline">WhatsApp</ButtonLink></div></Container></section>
    </>
  );
}
