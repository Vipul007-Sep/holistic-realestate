import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Gallery } from "@/components/Gallery";
import { ProjectCard, SectionHead } from "@/components/site";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";
import { site, whatsappLink } from "@/config/site";
import { formatPrice, getDeveloper, getProject, getSimilar, placeLabel, safeUrl } from "@/lib/data";
import { categoryLabels, statusLabels } from "@/lib/data/types";

export async function generateMetadata(props: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const p = await getProject((await props.params).slug);
  if (!p) return {};
  const title = p.metaTitle ? { absolute: p.metaTitle } : `${p.name}, ${p.locality}, ${p.city}`;
  const description = p.metaDescription ?? `${categoryLabels[p.category]} project in ${p.locality}, ${p.city}. ${p.configurations.join(", ")}. Enquire with Holistic Realestate, channel partner.`;
  const ogTitle = p.metaTitle ?? `${p.name}, ${p.locality}, ${p.city}`;
  return { title, description, alternates: { canonical: `/projects/${p.slug}` }, openGraph: { title: ogTitle, description, url: `/projects/${p.slug}`, images: p.images[0] ? [p.images[0].src] : undefined } };
}

const date = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

export default async function ProjectPage(props: PageProps<"/projects/[slug]">) {
  const p = await getProject((await props.params).slug);
  if (!p) notFound();
  const [dev, similar] = await Promise.all([getDeveloper(p.developerSlug), getSimilar(p)]);
  const facts: [string, string][] = [
    ["Property type", categoryLabels[p.category]],
    ["Configurations", p.configurations.join(", ")],
    ["Price", formatPrice(p)],
    ["Status", statusLabels[p.status]],
    ...(p.possession ? [["Possession", p.possession] as [string, string]] : []),
  ];
  const crumbs = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Projects", item: `${site.url}/projects` },
    { "@type": "ListItem", position: 2, name: p.name, item: `${site.url}/projects/${p.slug}` } ] };

  const faqLd = p.faqs?.length ? { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: p.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) } : null;
  const h1 = p.headline ?? p.name;
  const h1Size = p.headline ? "text-[clamp(30px,4.6vw,64px)] leading-[1.05]" : "text-[clamp(40px,7vw,96px)] leading-[0.98]";

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs).replace(/</g, "\\u003c") }} />
      {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, "\\u003c") }} />}
      {p.images[0] ? (
        <section className="relative isolate overflow-hidden bg-emerald text-ivory">
          <Image src={p.images[0].src} alt="" aria-hidden="true" unoptimized fill priority sizes="100vw" className="hl-drift -z-10 object-cover" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(42_9_18/0.35),rgb(42_9_18/0.94))]" />
          <Container className="flex min-h-[460px] flex-col justify-end pb-14 pt-20 lg:min-h-[600px]">
            <nav aria-label="Breadcrumb" className="mb-5 text-sm text-ivory/80"><Link href="/projects" className="underline">Projects</Link> / {p.name}</nav>
            <Eyebrow light>{categoryLabels[p.category]} · {p.city}</Eyebrow>
            <h1 className={`hl-up hl-d1 mb-3 mt-3 max-w-5xl ${h1Size}`}>{h1}</h1>
            <p className="hl-up hl-d2 text-lg text-ivory/85">{placeLabel(p)}{dev && <> · by <Link className="underline" href={`/developers/${dev.slug}`}>{dev.name}</Link></>}</p>
          </Container>
        </section>
      ) : (
        <Container className="py-10">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-muted"><Link href="/projects" className="underline">Projects</Link> / {p.name}</nav>
          <Eyebrow>{categoryLabels[p.category]} · {p.city}</Eyebrow>
          <h1 className="mb-2 mt-3 max-w-5xl text-[clamp(30px,4.6vw,64px)] leading-[1.05]">{h1}</h1>
          <p className="text-lg text-muted">{placeLabel(p)}{dev && <> · by <Link className="underline" href={`/developers/${dev.slug}`}>{dev.name}</Link></>}</p>
        </Container>
      )}
      <Container className="py-10"><Gallery images={p.images} name={p.name} /></Container>

      <Container className="grid gap-12 pb-16 lg:grid-cols-[1fr_380px]">
        <div className="space-y-12">
          <section aria-labelledby="facts"><h2 id="facts" className="sr-only">Key facts</h2>
            <dl className="grid gap-px overflow-hidden rounded-[22px] border border-line bg-line sm:grid-cols-2">
              {facts.map(([k, v]) => (<div key={k} className="bg-paper p-5"><dt className="text-xs font-semibold uppercase tracking-wider text-muted">{k}</dt><dd className="mt-1 font-display text-xl tabular-nums">{v}</dd></div>))}
            </dl>
            <p className="mt-3 text-xs text-muted">Indicative information last verified on {date(p.lastVerified)}. Prices and availability change; please confirm before deciding.</p>
          </section>

          <section aria-labelledby="dev-info"><h2 id="dev-info" className="text-3xl">About the project</h2>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-gold-ink">Developer information</p>
            <p className="mt-3 max-w-[68ch] leading-8">{p.description}</p>
          </section>

          {p.advisoryNote && (
            <section aria-labelledby="our-view" className="rounded-[22px] bg-ivory-2 p-6">
              <h2 id="our-view" className="text-2xl">Our advisory view</h2>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-gold-ink">Holistic Realestate&apos;s own comment, not the developer&apos;s</p>
              <p className="mt-3 leading-8">{p.advisoryNote}</p>
            </section>
          )}

          {p.sections?.map((s, i) => (
            <section key={s.title} aria-labelledby={`sec-${i}`}>
              <h2 id={`sec-${i}`} className="text-3xl">{s.title}</h2>
              {s.paragraphs?.map((t) => <p key={t} className="mt-3 max-w-[68ch] leading-8">{t}</p>)}
              {s.bullets && <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">{s.bullets.map((b) => <li key={b} className="border-b border-line py-2 text-[15px]">{b}</li>)}</ul>}
              {s.table && (
                <div className="mt-4 overflow-x-auto rounded-[14px] border border-line">
                  <table className="w-full min-w-[420px] border-collapse text-left text-[15px]">
                    <thead className="bg-ivory-2"><tr>{s.table.head.map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}</tr></thead>
                    <tbody>{s.table.rows.map((r) => <tr key={r.join("|")} className="border-t border-line">{r.map((c, j) => <td key={`${c}-${j}`} className="px-4 py-3">{c}</td>)}</tr>)}</tbody>
                  </table>
                </div>
              )}
            </section>
          ))}

          {p.amenities.length > 0 && (<section aria-labelledby="amen"><h2 id="amen" className="text-3xl">Amenities</h2>
            <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">{p.amenities.map((a) => <li key={a} className="border-b border-line py-2 text-[15px]">{a}</li>)}</ul></section>)}

          {safeUrl(p.videoUrl) && (<section aria-labelledby="vid"><h2 id="vid" className="text-3xl">Video walkthrough</h2>
            {/* preload="none": nothing downloads until the visitor presses play. */}
            <video controls preload="none" playsInline className="mt-4 aspect-video w-full rounded-[22px] bg-charcoal"><source src={safeUrl(p.videoUrl)} /></video></section>)}

          {(p.floorPlans?.length || p.brochureUrl) && (<section aria-labelledby="docs"><h2 id="docs" className="text-3xl">Floor plans and brochure</h2>
            <ul className="mt-4 space-y-2">{p.floorPlans?.map((f) => <li key={f.url}><a className="underline" href={f.url}>{f.label}</a></li>)}{p.brochureUrl && <li><a className="underline" href={p.brochureUrl}>Download brochure</a></li>}</ul></section>)}

          {p.faqs && p.faqs.length > 0 && (
            <section aria-labelledby="faq"><h2 id="faq" className="text-3xl">Frequently Asked Questions</h2>
              <div className="mt-4">{p.faqs.map((f) => (
                <details key={f.q} className="hl-faq border-b border-line py-4"><summary className="cursor-pointer text-lg"><h3 className="inline">{f.q}</h3></summary><p className="mt-3 max-w-[68ch] leading-7 text-muted">{f.a}</p></details>
              ))}</div>
            </section>
          )}

          <section aria-labelledby="loc"><h2 id="loc" className="text-3xl">Location and approvals</h2>
            <p className="mt-3">{placeLabel(p)}.{safeUrl(p.mapUrl) && <> <a className="underline" href={safeUrl(p.mapUrl)} target="_blank" rel="noopener noreferrer">View on map</a>.</>}</p>
            <p className="mt-3 text-[15px] leading-7">
              {p.reraNumber ? <>RERA registration (as provided by the developer): <strong className="tabular-nums">{p.reraNumber}</strong>. Please verify it on your state&apos;s RERA website before booking.</> : "RERA registration details have not been provided for this listing yet. Ask us, and verify on your state's RERA website before booking."}
            </p>
          </section>

          {dev && (<section aria-labelledby="devp" className="rounded-[22px] border border-line bg-paper p-6"><h2 id="devp" className="text-2xl">The developer</h2>
            <p className="mt-2 leading-7">{dev.description}</p>
            <p className="mt-4 text-sm text-muted">Holistic Realestate is a channel partner. {dev.name} is the developer and owner of this project.</p>
            <ButtonLink href={`/developers/${dev.slug}`} variant="outline" size="sm" className="mt-4">View developer</ButtonLink></section>)}
        </div>

        <aside className="self-start rounded-[22px] border border-line bg-paper p-6 lg:sticky lg:top-24" aria-labelledby="enq">
          <h2 id="enq" className="text-2xl">Enquire about {p.name}</h2>
          <p className="mb-5 mt-2 text-sm text-muted">Tell us how to reach you. We will respond with current availability.</p>
          <EnquiryForm kind="project" project={p.name} />
          <div className="mt-5 grid gap-3">
            <ButtonLink href={whatsappLink(`Hello, I am interested in ${p.name} (${p.city}). Please share details.`)} variant="outline" className="border-whatsapp-ink text-whatsapp-ink">WhatsApp enquiry</ButtonLink>
            <ButtonLink href="#visit" variant="outline">Request a site visit</ButtonLink>
          </div>
        </aside>
      </Container>

      <section id="visit" className="bg-ivory-2 py-16"><Container className="grid gap-10 lg:grid-cols-2">
        <SectionHead eyebrow="Site visit" title="See it in person">Choose a date and we will coordinate the visit with the developer&apos;s sales team.</SectionHead>
        <div className="rounded-[22px] bg-paper p-6"><EnquiryForm kind="site-visit" project={p.name} /></div></Container></section>

      {similar.length > 0 && (<Container className="py-16"><SectionHead eyebrow="Similar projects" title="You may also consider" />
        <div className="grid gap-6 md:grid-cols-3">{similar.map((s) => <ProjectCard key={s.slug} project={s} />)}</div></Container>)}
    </>
  );
}
