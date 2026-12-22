import type { Metadata } from "next";
import { Container } from "@/components/ui";
import { EmptyState, PageHeader } from "@/components/site";
import { ButtonLink } from "@/components/ui";

export const metadata: Metadata = {
  title: "Blogs",
  description: "Guides and updates on buying property in Sohna and Gurugram from Holistic Realestate.",
  alternates: { canonical: "/blogs" },
};

export default function BlogsPage() {
  return (
    <>
      <PageHeader bg="about" eyebrow="Blogs" title={<>Guides and <em className="text-gold">updates</em></>} intro="Practical reading for property buyers in Sohna and Gurugram." />
      <Container className="py-20">
        <EmptyState title="Our first articles are on the way">
          We publish an article only after it has been checked. Until then, ask us anything about a project or a location.
        </EmptyState>
        <ButtonLink href="/contact" className="mt-8">Ask an advisor</ButtonLink>
      </Container>
    </>
  );
}
