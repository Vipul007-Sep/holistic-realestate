import type { Metadata } from "next";
import Image from "next/image";
import { Arc, Pillars } from "@/components/brand";
import { ArchFrame, Button, ButtonLink, Container, Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false, follow: false },
};

const colours = [
  ["Deep burgundy", "#3A0F1C", "bg-emerald", "Hero and footer surfaces, primary buttons"],
  ["Burgundy deep", "#2A0912", "bg-emerald-deep", "Button hover, darkest panels"],
  ["Champagne", "#E3C9A0", "bg-gold", "Ribbon, accents, gold button. Never for small text on ivory"],
  ["Bronze ink", "#8A5A2B", "bg-gold-ink", "Gold used for small text on ivory (passes contrast)"],
  ["Warm ivory", "#F7F1EA", "bg-ivory", "Page background"],
  ["Ivory 2", "#EEE4D6", "bg-ivory-2", "Alternate sections"],
  ["Warm charcoal", "#26131A", "bg-charcoal", "Body text"],
  ["Muted", "#5E4A50", "bg-muted", "Secondary text"],
] as const;

export default function DesignSystemPage() {
  return (
    <Container className="space-y-20 py-16">
      <header className="space-y-4">
        <Eyebrow>Design system · Concept B</Eyebrow>
        <h1 className="text-5xl">Deep Burgundy and Champagne</h1>
        <p className="max-w-[60ch] text-lg leading-8 text-muted">
          Every colour, font and component on the public website comes from this page. Internal page, not indexed by search engines.
        </p>
      </header>

      <section aria-labelledby="logo" className="space-y-6">
        <h2 id="logo" className="text-3xl">
          Official logo
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-[22px] border border-line bg-paper p-8">
            <Image src="/brand/logo-horizontal.png" alt="Holistic Realestate horizontal logo" width={1025} height={234} className="h-auto w-full" />
            <p className="mt-4 text-sm text-muted">Horizontal. Navigation and footer.</p>
          </div>
          <div className="rounded-[22px] border border-line bg-paper p-8">
            <Image src="/brand/logo-stacked.png" alt="Holistic Realestate stacked logo" width={796} height={623} className="h-auto w-full mix-blend-multiply" />
            <p className="mt-4 text-sm text-muted">Stacked. Large placements. Has a white background, so place on white or ivory only.</p>
          </div>
          <div className="rounded-[22px] border border-line bg-paper p-8">
            <Image src="/brand/logo-mark.png" alt="HR monogram" width={261} height={234} className="h-40 w-auto" />
            <p className="mt-4 text-sm text-muted">Monogram, cropped from the horizontal logo. Small spaces only.</p>
          </div>
        </div>
        <p className="text-sm text-muted">Never recolour, stretch or redraw the logo. On dark green, place it on an ivory plate as the footer does.</p>
      </section>

      <section aria-labelledby="colour" className="space-y-6">
        <h2 id="colour" className="text-3xl">
          Colour
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {colours.map(([name, hex, cls, use]) => (
            <li key={name} className="overflow-hidden rounded-[18px] border border-line bg-paper">
              <div className={`h-24 ${cls}`} />
              <div className="p-4">
                <p className="font-semibold">{name}</p>
                <p className="text-sm tabular-nums text-muted">{hex}</p>
                <p className="mt-1 text-[13px] text-muted">{use}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="type" className="space-y-6">
        <h2 id="type" className="text-3xl">
          Typography
        </h2>
        <div className="grid gap-8 md:grid-cols-2">
          <div className="space-y-3 rounded-[22px] border border-line bg-paper p-8">
            <Eyebrow>Headings · Bodoni Moda</Eyebrow>
            <p className="font-display text-4xl leading-none sm:text-6xl">Considered homes</p>
            <p className="font-display text-3xl italic text-emerald">Advised with care</p>
          </div>
          <div className="space-y-3 rounded-[22px] border border-line bg-paper p-8">
            <Eyebrow>Body · Manrope</Eyebrow>
            <p className="text-lg leading-8">
              We compare projects across developers, check the paperwork and visit with you. Prices, areas and dates are shown in plain, readable figures such as <span className="tabular-nums">1,774 sq. ft.</span>
            </p>
            <p className="text-sm text-muted">Fonts are self-hosted through npm packages. No request goes to Google when a visitor loads the site.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="buttons" className="space-y-6">
        <h2 id="buttons" className="text-3xl">
          Buttons
        </h2>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="#buttons">Primary</ButtonLink>
          <ButtonLink href="#buttons" variant="gold">
            Gold
          </ButtonLink>
          <ButtonLink href="#buttons" variant="outline">
            Outline
          </ButtonLink>
          <span className="rounded-full bg-emerald p-1">
            <ButtonLink href="#buttons" variant="outlineLight">
              Outline on emerald
            </ButtonLink>
          </span>
          <Button size="sm">Small button</Button>
        </div>
      </section>

      <section aria-labelledby="shapes" className="space-y-6">
        <h2 id="shapes" className="text-3xl">
          Signature shapes
        </h2>
        <div className="grid items-end gap-6 sm:grid-cols-3">
          <ArchFrame alt="Arch image frame placeholder" shape="arch" sizes="30vw" />
          <ArchFrame alt="Leaf image frame placeholder" shape="leaf-left" sizes="30vw" />
          <ArchFrame alt="Leaf image frame placeholder" shape="leaf-right" sizes="30vw" />
        </div>
        <div className="flex flex-wrap items-center gap-10 rounded-[22px] bg-emerald p-8 text-gold">
          <Arc className="w-72 max-w-full" />
          <div className="flex items-center gap-3 text-ivory">
            <Pillars />
            <span className="text-sm">Pillars: section marker taken from the three towers in the logo</span>
          </div>
        </div>
      </section>
    </Container>
  );
}
