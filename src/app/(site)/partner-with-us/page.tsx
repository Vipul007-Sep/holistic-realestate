import type { Metadata } from "next";
import { PartnerForm } from "@/components/forms/EnquiryForm";
import { PageHeader } from "@/components/site";
import { Container } from "@/components/ui";

export const metadata: Metadata = { title: "Partner with us", description: "Builders and developers: explore a channel partnership with Holistic Realestate.", alternates: { canonical: "/partner-with-us" } };

export default function PartnerPage() {
  return (
    <>
      <PageHeader bg="partner" eyebrow="For developers" title={<>Partner <em className="text-gold">with us</em></>} intro="If you are a builder or developer looking for a channel partner, tell us about your project. We will get in touch to discuss." />
      <Container className="grid gap-12 py-14 lg:grid-cols-[1fr_520px]">
        <div className="max-w-[56ch] space-y-4 leading-8 text-muted">
          <p>We represent developers as a channel partner: we introduce qualified buyers, arrange site visits and keep you informed on progress.</p>
          <p>Terms are agreed in writing with each developer. A project is published on this site only after authorisation, and only with material you approve.</p>
        </div>
        <div className="rounded-[22px] border border-line bg-paper p-6"><PartnerForm /></div>
      </Container>
    </>
  );
}
