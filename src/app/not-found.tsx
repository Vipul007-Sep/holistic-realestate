import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-28 text-center">
      <h1 className="text-5xl">Page not found</h1>
      <p className="mx-auto mt-4 max-w-[46ch] text-muted">This page may have moved, or the project may no longer be listed.</p>
      <ButtonLink href="/projects" className="mt-8">Search projects</ButtonLink>
    </Container>
  );
}
