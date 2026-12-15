import Image from "next/image";
import Link from "next/link";
import { mainNav, site, whatsappLink } from "@/config/site";
import { Arc } from "@/components/brand";
import { ButtonLink, Container } from "@/components/ui";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-emerald text-ivory">
      <Arc className="pointer-events-none absolute -bottom-10 -right-[8%] w-[62%] text-gold opacity-15" />
      <Container className="relative z-10 py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            {/* The logo has a dark wordmark, so it always sits on ivory. It is never recoloured. */}
            <div className="inline-block bg-ivory px-6 py-4">
              <Image src="/brand/logo-horizontal.png" alt="Holistic Realestate" width={1025} height={234} unoptimized className="h-12 w-auto" />
            </div>
            <p className="mt-5 max-w-[34ch] text-[14.5px] leading-7 text-ivory/80">
              {site.tagline}. We introduce buyers to projects by independent developers.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {site.whatsapp ? (
                <ButtonLink href={whatsappLink()} variant="gold" size="sm">WhatsApp us</ButtonLink>
              ) : (
                <ButtonLink href="/contact" variant="gold" size="sm">Contact us</ButtonLink>
              )}
            </div>
          </div>

          <FooterList title="Explore" items={mainNav.slice(1, 4)} />
          <FooterList
            title="Company"
            items={[
              { label: "About us", href: "/about" },
              { label: "Partner with us", href: "/partner-with-us" },
              { label: "Contact", href: "/contact" },
            ]}
          />
          <div>
            <h2 className="mb-3.5 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">Reach us</h2>
            <ul className="space-y-1 text-sm text-ivory/85">
              {site.phone && <li className="tabular-nums">{site.phone}</li>}
              {site.email && <li>{site.email}</li>}
              {site.city && <li>{site.city}</li>}
              {!site.phone && !site.email && !site.city && <li className="text-ivory/80">Send us an enquiry from the <Link href="/contact" className="underline underline-offset-2">Contact page</Link>.</li>}
            </ul>
          </div>
        </div>

        <div className="mt-12 grid gap-6 border-t border-ivory/15 pt-6 text-xs leading-6 text-ivory/65 md:grid-cols-[2fr_1fr]">
          <p>
            {site.role} Projects belong to their developers and are marketed under the developers&apos; own RERA registrations.
            Images are developer artist impressions. Prices, availability and specifications can change and must be confirmed with the developer.
          </p>
          <p>
            © {year} {site.name}
            <br />
            <Link href="/privacy" className="underline-offset-2 hover:underline">
              Privacy
            </Link>
            {" · "}
            <Link href="/terms" className="underline-offset-2 hover:underline">
              Terms
            </Link>
          </p>
        </div>
      </Container>
    </footer>
  );
}

function FooterList({ title, items }: { title: string; items: readonly { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="mb-3.5 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">{title}</h2>
      <ul className="space-y-1">
        {items.map((i) => (
          <li key={i.href}>
            <Link href={i.href} className="text-sm text-ivory/85 hover:text-gold">
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
