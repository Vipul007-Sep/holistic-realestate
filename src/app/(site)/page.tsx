import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { EmptyState, ProjectCard, SectionHead } from "@/components/site";
import { Button, ButtonLink, Container, Eyebrow } from "@/components/ui";
import { site, whatsappLink } from "@/config/site";
import { getCities, getDevelopers, getFeatured, getProjectsByCategory } from "@/lib/data";
import { categoryLabels, type Category } from "@/lib/data/types";

const field = "w-full rounded-none border border-gold/30 bg-ivory px-4 py-3.5 text-sm text-charcoal";

const trust = [
  ["Authorised listings only", "A developer appears only after we confirm permission."],
  ["RERA details shown", "Registration numbers are listed per project, as supplied."],
  ["Arranged site visits", "We schedule visits and prepare your questions."],
  ["Clear about our role", "We are a channel partner. The developer is the seller."],
];

const services = [
  ["i.", "Shortlisting", "A short list matched to your budget, city and purpose."],
  ["ii.", "Comparison", "Location, status, configurations and amenities, side by side."],
  ["iii.", "Site visits", "We arrange visits and bring the right questions to ask."],
  ["iv.", "Paperwork pointers", "A checklist of documents and approvals to verify with the developer."],
];

const steps = [
  ["01", "Tell us your needs", "Budget, city, type of home and timeline, by call, WhatsApp or form."],
  ["02", "Receive a shortlist", "Confirmed projects with the key details, never a long list."],
  ["03", "Visit on site", "We schedule the visits and prepare your questions."],
  ["04", "Decide with confidence", "Confirm price, terms and approvals with the developer, then decide."],
];

const faqs = [
  ["Are you the developer?", "No. Holistic Realestate is a channel partner. We introduce buyers to projects by independent developers, who remain the seller."],
  ["Are the prices on this site final?", "No. Prices and availability can change. Always confirm with the developer before you decide."],
  ["How do I verify a project?", "Check the RERA registration on your state RERA website. We show the number for each project, as supplied by the developer."],
];

const typeChips: [string, string][] = [["Apartments and floors", "residential"], ["Plots and land", "plots"], ["Villas", "villas"], ["Commercial", "commercial"]];
const budgetChips: [string, string][] = [["Under ₹1 Cr", "10000000"], ["Up to ₹2 Cr", "20000000"], ["Up to ₹5 Cr", "50000000"], ["Up to ₹10 Cr", "100000000"]];
const chip = "hl-chip inline-block border border-line bg-paper px-6 py-3.5 text-[15px] font-medium transition-colors duration-300 hover:border-emerald hover:bg-emerald hover:text-ivory";

function Rule({ light = false }: { light?: boolean }) {
  return <div className={`hl-line mb-7 h-px w-28 ${light ? "bg-gold" : "bg-gold-ink"}`} />;
}

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`hl-rv ${className}`}>{children}</div>;
}

export default async function Home() {
  const [featured, cities, devs] = await Promise.all([getFeatured(), getCities(), getDevelopers()]);
  const sections = await Promise.all((["residential", "commercial", "villas", "plots"] as Category[]).map(async (c) => [c, await getProjectsByCategory(c)] as const));
  const shown = sections.filter(([, l]) => l.length > 0);

  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-emerald text-ivory">
        <Image src="/backgrounds/hero.webp" alt="" aria-hidden="true" unoptimized fill priority sizes="100vw" className="hl-drift -z-10 object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_30%_70%,rgb(42_9_18/0.55),rgb(42_9_18/0.93)),linear-gradient(180deg,rgb(42_9_18/0.55),transparent_35%,rgb(42_9_18/0.96))]" />
        <Container className="relative flex min-h-[640px] flex-col justify-end pb-28 pt-24 lg:min-h-[800px] lg:pb-36">
          <Rule light />
          <p className="hl-up hl-d1 text-[12px] font-semibold uppercase tracking-[0.36em] text-gold">Apartments · Plots · Villas · Commercial</p>
          <h1 className="hl-up hl-d2 mt-5 max-w-[14ch] text-[clamp(46px,8.4vw,116px)] font-normal leading-[0.96]">
            Address <em className="text-gold">worthy</em> of your name.
          </h1>
          <p className="hl-up hl-d3 mt-7 max-w-[54ch] text-lg leading-8 text-ivory/85">
            Expert, transparent guidance to carefully chosen developments, from the first conversation to the keys in your hand.
          </p>
          <div className="hl-up hl-d4 mt-9 flex flex-wrap gap-4">
            <ButtonLink href="/projects" variant="gold">Explore projects</ButtonLink>
            <ButtonLink href={whatsappLink()} variant="outlineLight">{site.whatsapp ? "WhatsApp us" : "Talk to an advisor"}</ButtonLink>
          </div>
        </Container>
      </section>

      {/* SEARCH, overlapping the hero */}
      <Container className="relative z-10 -mt-14">
        <form action="/projects" method="get" aria-label="Search projects" className="grid gap-3 border border-gold/40 bg-emerald-deep/95 p-4 shadow-2xl backdrop-blur sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto]">
          <label className="sr-only" htmlFor="hq">Project or area</label><input id="hq" name="q" placeholder="Project, developer or area" className={field} />
          <label className="sr-only" htmlFor="hc">City</label>
          <select id="hc" name="city" className={field} defaultValue=""><option value="">All cities</option>{cities.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select>
          <label className="sr-only" htmlFor="ht">Property type</label>
          <select id="ht" name="category" className={field} defaultValue=""><option value="">All types</option>{Object.entries(categoryLabels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
          <label className="sr-only" htmlFor="hb">Budget</label>
          <select id="hb" name="max" className={field} defaultValue=""><option value="">Any budget</option>{budgetChips.map(([l, v]) => <option key={v} value={v}>{l}</option>)}</select>
          <Button type="submit" variant="gold" className="rounded-none">Search</Button>
        </form>
      </Container>

      {/* TRUST */}
      <Container className="pt-16">
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {trust.map(([t, d]) => (
            <li key={t} className="hl-rv border-t border-emerald pt-4">
              <p className="font-semibold">{t}</p>
              <p className="mt-1.5 text-sm leading-6 text-muted">{d}</p>
            </li>
          ))}
        </ul>
      </Container>

      {/* FEATURED */}
      <Container className="py-24">
        <Reveal><SectionHead eyebrow="Featured developments" title={<>Fewer homes. <em className="text-gold-ink">Better chosen.</em></>} /></Reveal>
        {featured.length ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{featured.map((p) => <ProjectCard key={p.slug} project={p} />)}</div>
        ) : (
          <EmptyState title="Featured projects will appear here">We publish a project only after its details are confirmed with the developer. <Link className="underline" href="/contact">Ask us</Link> what is available now.</EmptyState>
        )}
        <p className="mt-6 text-sm text-muted">Each project page lists price range, configurations, RERA number, possession status, amenities, floor plans and the developer, wherever the developer has supplied them.</p>
      </Container>

      {/* GUIDED ENQUIRY: every choice is a real link into the filtered project list */}
      <Container className="pb-24">
        <div className="grid border border-line bg-paper lg:grid-cols-[5fr_7fr]">
          <div className="bg-emerald p-10 text-ivory lg:p-14">
            <Eyebrow light>Your shortlist</Eyebrow>
            <h2 className="mt-4 text-[clamp(32px,4vw,52px)] leading-[1.05]">Tell us what home means to you.</h2>
            <p className="mt-5 max-w-[40ch] leading-8 text-ivory/80">Choose what you are looking for, and we show you confirmed projects. Prefer to talk? An adviser will call you.</p>
            <ButtonLink href="/contact" variant="gold" className="mt-8">Ask an advisor</ButtonLink>
          </div>
          <div className="p-10 lg:p-14">
            <p className="text-[12px] font-semibold uppercase tracking-[0.24em] text-gold-ink">1 · I am looking for</p>
            <ul className="mt-4 flex flex-wrap gap-3">{typeChips.map(([l, v]) => <li key={v}><Link className={chip} href={`/projects?category=${v}`}>{l}</Link></li>)}</ul>
            <p className="mt-9 text-[12px] font-semibold uppercase tracking-[0.24em] text-gold-ink">2 · My budget</p>
            <ul className="mt-4 flex flex-wrap gap-3">{budgetChips.map(([l, v]) => <li key={v}><Link className={chip} href={`/projects?max=${v}`}>{l}</Link></li>)}</ul>
          </div>
        </div>
      </Container>

      {shown.map(([c, list], i) => (
        <section key={c} className={i % 2 === 0 ? "bg-ivory-2 py-24" : "py-24"}>
          <Container>
            <Reveal><SectionHead eyebrow={categoryLabels[c]} title={categoryLabels[c]} /></Reveal>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{list.slice(0, 3).map((p) => <ProjectCard key={p.slug} project={p} />)}</div>
            <ButtonLink href={`/projects?category=${c}`} variant="outline" className="mt-9">View all {categoryLabels[c].toLowerCase()}</ButtonLink>
          </Container>
        </section>
      ))}

      {/* SERVICES */}
      <section className="bg-emerald py-24 text-ivory">
        <Container>
          <Reveal><SectionHead light eyebrow="What we do" title="Guidance at every step" /></Reveal>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(([n, t, d]) => (
              <li key={t} className="hl-rv border border-gold/30 bg-ivory/[0.03] p-8">
                <p className="font-display text-5xl italic leading-none text-gold">{n}</p>
                <h3 className="mt-4 text-[28px] leading-tight">{t}</h3>
                <p className="mt-3 text-[15px] leading-7 text-ivory/75">{d}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {cities.length > 0 && (
        <Container className="py-24">
          <Reveal><SectionHead eyebrow="Explore cities" title="Where we have projects" /></Reveal>
          <ul className="flex flex-wrap gap-3">{cities.map((c) => <li key={c.slug}><Link href={`/locations/${c.slug}`} className={chip}>{c.name} · {c.projectCount}</Link></li>)}</ul>
        </Container>
      )}

      {/* ROLE + DEVELOPERS */}
      <section className="relative isolate overflow-hidden bg-emerald-deep py-24 text-ivory">
        <Image src="/backgrounds/role.webp" alt="" aria-hidden="true" unoptimized fill sizes="100vw" className="-z-10 object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-emerald-deep/75" />
        <Container className="grid gap-14 lg:grid-cols-2">
          <div>
            <Reveal><SectionHead light eyebrow="One adviser. Many developers." title={<>An adviser, <em className="text-gold">never the seller.</em></>}>We help you compare honestly, visit confidently and ask the right questions. Price, approvals and availability are always confirmed with the developer.</SectionHead></Reveal>
            <div className="flex flex-wrap gap-3"><ButtonLink href="/developers" variant="gold">{devs.length ? "View developers" : "Developer directory"}</ButtonLink><ButtonLink href="/partner-with-us" variant="outlineLight">Partner with us</ButtonLink></div>
          </div>
          <ol className="self-center">
            {steps.map(([n, t, d]) => (
              <li key={n} className="hl-rv grid grid-cols-[72px_1fr] border-t border-gold/30 py-6 last:border-b">
                <span className="font-display text-4xl italic leading-none text-gold">{n}</span>
                <div><h3 className="text-[26px] leading-tight">{t}</h3><p className="mt-2 text-[15px] leading-7 text-ivory/75">{d}</p></div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* FAQ */}
      <Container className="grid gap-12 py-24 lg:grid-cols-[5fr_7fr]">
        <Reveal><SectionHead eyebrow="Questions" title="Good to know" /></Reveal>
        <div>
          {faqs.map(([q, a]) => (
            <details key={q} className="hl-faq hl-rv border-t border-line py-6 last:border-b">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-[26px] leading-snug">{q}<span aria-hidden="true" className="text-3xl text-gold-ink transition-transform duration-300">+</span></summary>
              <p className="mt-4 max-w-[64ch] leading-8 text-muted">{a}</p>
            </details>
          ))}
        </div>
      </Container>

      {/* CTA */}
      <section className="relative isolate overflow-hidden bg-emerald py-24 text-ivory">
        <Image src="/backgrounds/cta.webp" alt="" aria-hidden="true" unoptimized fill sizes="100vw" className="-z-10 object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(42_9_18/0.88),rgb(42_9_18/0.4))]" />
        <Container className="flex flex-wrap items-center justify-between gap-8">
          <div><Eyebrow light>Get in touch</Eyebrow><h2 className="mt-3 max-w-[18ch] text-[clamp(32px,4vw,56px)] leading-[1.05]">Begin a conversation.</h2></div>
          <div className="flex flex-wrap gap-3"><ButtonLink href="/contact" variant="gold">Send an enquiry</ButtonLink><ButtonLink href={whatsappLink()} variant="outlineLight">{site.whatsapp ? "WhatsApp" : "Contact us"}</ButtonLink></div>
        </Container>
      </section>
    </>
  );
}
