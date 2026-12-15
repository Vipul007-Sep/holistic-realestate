import Image from "next/image";
import Link from "next/link";
import { mainNav, site, whatsappLink } from "@/config/site";
import { ButtonLink, Container } from "@/components/ui";

/**
 * Main navigation. The mobile menu uses the browser's built-in <details> element,
 * so it needs no JavaScript and stays fast on slow phones.
 */
export function SiteNav() {
  return (
    <>
    {(site.phone || site.email || site.city) && (
      <div className="hidden bg-emerald text-[13px] text-ivory/90 lg:block">
        <Container className="flex justify-between py-2.5">
          <span>{[site.phone, site.email, site.city].filter(Boolean).join(" · ")}</span>
          <span>Channel partner · Not the developer</span>
        </Container>
      </div>
    )}
    <header className="sticky top-0 z-40 border-b border-line bg-ivory/95 backdrop-blur-sm">
      <Container className="flex items-center gap-6 py-3">
        <Link href="/" aria-label="Holistic Realestate home" className="shrink-0">
          <Image
            src="/brand/logo-horizontal.png"
            alt="Holistic Realestate"
            width={1025}
            height={234}
            priority
            unoptimized /* the logo is served untouched, exactly as supplied */
            className="h-9 w-auto sm:h-[46px]"
          />
        </Link>

        <nav aria-label="Main" className="mx-auto hidden lg:block">
          <ul className="flex gap-7">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="border-b border-transparent py-1.5 text-[12.5px] font-semibold uppercase tracking-[0.14em] hover:border-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto hidden items-center gap-5 lg:flex">
          {site.phone && (
            <a href={`tel:${site.phone}`} className="text-sm font-semibold tabular-nums">
              {site.phone}
            </a>
          )}
          <ButtonLink href={whatsappLink()} size="sm">
            Talk to an advisor
          </ButtonLink>
        </div>

        <details className="group relative ml-auto lg:hidden">
          <summary
            className="grid h-11 w-11 cursor-pointer list-none place-items-center rounded-full border border-line bg-paper"
            aria-label="Open menu"
          >
            <span className="block h-[1.5px] w-4 bg-charcoal shadow-[0_5px_0_var(--color-charcoal),0_-5px_0_var(--color-charcoal)]" />
          </summary>
          <nav
            aria-label="Mobile"
            className="absolute right-0 top-14 w-[min(86vw,320px)] rounded-[22px] border border-line bg-paper p-3 shadow-xl"
          >
            <ul>
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="block rounded-xl px-4 py-3 text-[15px] font-semibold hover:bg-ivory-2">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ButtonLink href={whatsappLink()} className="mt-2 w-full">
              Talk to an advisor
            </ButtonLink>
          </nav>
        </details>
      </Container>
    </header>
    </>
  );
}
