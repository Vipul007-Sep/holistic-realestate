import type { Metadata } from "next";
import { PageHeader, SectionHead } from "@/components/site";
import { ButtonLink, Container } from "@/components/ui";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "About us", description: "Holistic Realestate is a real estate channel partner offering property advisory across India.", alternates: { canonical: "/about" } };

const blocks = [
  ["Who we are", "Holistic Realestate is a property advisory and real estate channel partner run by two brothers. We help buyers and investors discover, compare and visit premium projects."],
  ["Our business model", `${site.role} We are paid by developers when a purchase completes, so our advice should always be checked against your own needs and the developer's documents.`],
  ["How we advise", "We listen first, shortlist only projects that fit your budget and purpose, share what the developer has confirmed, and arrange site visits. We tell you plainly what we have and have not verified."],
  ["Developer partnerships", "We list a developer only after the channel partnership is confirmed. Project details come from the developer and are marked with the date we last verified them."],
  ["Where we work", "We work across multiple cities in India. A city appears on this site only when we have published projects there."],
] as const;

export default function About() {
  return (
    <>
      <PageHeader bg="about" eyebrow="About us" title={<>Advice you can <em className="text-gold">verify</em></>} intro="Clear about who we are, who builds, and how we are paid." />
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-2">{blocks.map(([t, b]) => (<section key={t}><h2 className="text-3xl">{t}</h2><p className="mt-3 max-w-[56ch] leading-8 text-muted">{b}</p></section>))}</div>
        <SectionHead eyebrow="Talk to us" title="Why contact us" >One conversation to compare options, a straight answer on what is confirmed, and help arranging visits.</SectionHead>
        <ButtonLink href="/contact">Contact us</ButtonLink>
      </Container>
    </>
  );
}
