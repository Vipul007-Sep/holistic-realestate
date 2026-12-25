import Image from "next/image";
import Link from "next/link";
import { site, whatsappLink } from "@/config/site";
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

          <FooterList
            title="Explore"
            items={[
              { label: "High Rise Apartments", href: "/projects?category=residential&type=high-rise-apartments" },
              { label: "Independent Floors", href: "/projects?category=residential&type=independent-floors" },
              { label: "Residential Plots", href: "/projects?category=plots" },
              { label: "Villas", href: "/projects?category=villas" },
              { label: "Commercial Shops", href: "/projects?category=commercial&type=commercial-shops" },
              { label: "Commercial Plots", href: "/projects?type=commercial-plots" },
              { label: "SCO Plots", href: "/projects?type=sco-plots" },
              { label: "Industrial Plots", href: "/projects?type=industrial-plots" },
              { label: "Studio Apartments", href: "/projects?type=studio-apartments" },
              { label: "New Launch Projects", href: "/projects?sort=updated" },
              { label: "Upcoming Projects", href: "/projects?status=upcoming" },
              { label: "Blogs", href: "/blogs" },
            ]}
          />
          <FooterList
            title="Company"
            items={[
              { label: "About Us", href: "/about" },
              { label: "Partner With Us", href: "/partner-with-us" },
              { label: "Contact Us", href: "/contact" },
              { label: "Privacy Policy", href: "/privacy" },
              { label: "Terms & Conditions", href: "/terms" },
            ]}
          />
          <div>
            <h2 className="mb-3.5 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">Reach us</h2>
            <ul className="space-y-2.5 text-sm text-ivory/85">
              {site.phone && <li><span className="text-ivory/60">Phone </span><a href={`tel:${site.phone.replace(/\s/g, "")}`} className="tabular-nums hover:text-gold">{site.phone}</a></li>}
              {site.email && <li><span className="text-ivory/60">Email </span><a href={`mailto:${site.email}`} className="break-all hover:text-gold">{site.email}</a></li>}
              {site.address && <li><span className="text-ivory/60">Office </span>{site.address}</li>}
              {site.whatsapp && <li><span className="text-ivory/60">WhatsApp </span><a href={whatsappLink()} className="hover:text-gold">+{site.whatsapp.replace(/^91/, "91 ")}</a></li>}
            </ul>
            <SocialLinks />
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

const icons = {
  instagram: "M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.2-3.2a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z",
  facebook: "M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-.9.4-1.7 1.8-1.7h1.6V3.8c-.3 0-1.3-.2-2.4-.2-2.5 0-4.1 1.5-4.1 4.2v2.7H7.5v3.3h2.9V22h3.1Z",
  linkedin: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4v11.5H3V9.5Zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4V9.5Z",
} as const;

/** Icons appear only for the pages whose address has been set, so no icon ever leads nowhere. */
function SocialLinks() {
  const list = (Object.keys(icons) as (keyof typeof icons)[]).filter((k) => site.social[k]);
  if (!list.length) return null;
  return (
    <ul className="mt-5 flex gap-3">
      {list.map((k) => (
        <li key={k}>
          <a href={site.social[k]} target="_blank" rel="noopener noreferrer" aria-label={`Holistic Realestate on ${k[0].toUpperCase()}${k.slice(1)}`}
            className="grid h-10 w-10 place-items-center border border-gold/50 text-gold transition-colors hover:bg-gold hover:text-emerald">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d={icons[k]} /></svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
