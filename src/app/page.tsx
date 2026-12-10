import { Arc, Pillars } from "@/components/brand";
import { ArchFrame, ButtonLink, Container, Eyebrow } from "@/components/ui";
import { whatsappLink } from "@/config/site";

/**
 * Milestone 1 placeholder home page.
 * It only proves the design system. The full homepage is built in Milestone 2.
 */
export default function Home() {
  return (
    <section className="relative overflow-hidden bg-emerald text-ivory">
      <Arc className="pointer-events-none absolute -bottom-24 left-[8%] w-[104%] text-gold opacity-50" />
      <Container className="relative z-10 grid items-center gap-12 py-16 lg:grid-cols-[7fr_5fr] lg:py-24">
        <div>
          <span className="flex items-center gap-3">
            <Pillars />
            <Eyebrow light>Channel partner · Property advisory</Eyebrow>
          </span>
          <h1 className="mb-6 mt-5 text-[clamp(42px,6.4vw,96px)] leading-[0.98]">
            Where great <em className="text-gold">developers</em> meet the right buyer.
          </h1>
          <p className="max-w-[46ch] text-lg leading-8 text-ivory/80">
            Foundation build. The full homepage, project discovery and enquiry forms arrive in the next milestone.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/design-system" variant="gold">
              View design system
            </ButtonLink>
            <ButtonLink href={whatsappLink()} variant="outlineLight">
              WhatsApp
            </ButtonLink>
          </div>
        </div>
        <ArchFrame alt="Placeholder for the hero photograph" priority className="mx-auto w-full max-w-md lg:max-w-none" />
      </Container>
    </section>
  );
}
