import type { Metadata } from "next";
import { PageHeader } from "@/components/site";
import { Container } from "@/components/ui";

export const metadata: Metadata = { title: "Privacy", robots: { index: false } };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy" />
      <Container className="max-w-3xl py-14 leading-8 text-muted">
        <p className="rounded-xl border border-gold bg-paper p-4 text-charcoal">
          Draft placeholder. The final Privacy text must be written or reviewed by a qualified lawyer before launch
          (including the Digital Personal Data Protection Act, 2023 and RERA advertising rules). See docs/SECURITY.md.
        </p>
      </Container>
    </>
  );
}
