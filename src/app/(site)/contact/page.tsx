import type { Metadata } from "next";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { PageHeader } from "@/components/site";
import { ButtonLink, Container } from "@/components/ui";
import { site, whatsappLink } from "@/config/site";

export const metadata: Metadata = { title: "Contact us", description: "Call, WhatsApp or write to Holistic Realestate.", alternates: { canonical: "/contact" } };

export default function ContactPage() {
  const rows: [string, string | undefined, string?][] = [
    ["Phone", site.phone, site.phone && `tel:${site.phone.replace(/\s/g, "")}`],
    ["Email", site.email, site.email && `mailto:${site.email}`],
    ["Location", site.city],
  ];
  const any = rows.some(([, v]) => v);
  return (
    <>
      <PageHeader bg="contact" eyebrow="Contact" title={<>Let&apos;s talk about <em className="text-gold">your search</em></>} />
      <Container className="grid gap-12 py-14 lg:grid-cols-[1fr_520px]">
        <div>
          <dl className="space-y-5">{rows.filter(([, v]) => v).map(([k, v, h]) => (<div key={k}><dt className="text-xs font-semibold uppercase tracking-wider text-gold-ink">{k}</dt><dd className="mt-1 text-xl">{h ? <a className="underline" href={h}>{v}</a> : v}</dd></div>))}</dl>
          {!any && <p className="text-muted">Phone and email details are coming soon. Please use the enquiry form.</p>}
          {site.whatsapp && <ButtonLink href={whatsappLink()} variant="gold" className="mt-8">Chat on WhatsApp</ButtonLink>}
        </div>
        <div className="rounded-[22px] border border-line bg-paper p-6"><EnquiryForm /></div>
      </Container>
    </>
  );
}
