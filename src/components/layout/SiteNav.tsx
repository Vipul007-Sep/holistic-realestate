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
      <aside aria-label="Contact details" className="hidden bg-emerald text-[13px] text-ivory/90 lg:block">
        <Container className="flex justify-between py-2.5">
          <span>{[site.phone, site.email, site.city].filter(Boolean).join(" · ")}</span>
          <span>Channel partner · Not the developer</span>
        </Container>
      </aside>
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
            {mainNav.map((item) => {
              const hasMenu = Boolean(item.mega || item.links);
              return (
                <li key={item.label} className={`group ${item.mega ? "" : "relative"}`}>
                  <Link href={item.href} className="flex items-center gap-1.5 border-b border-transparent py-1.5 text-[12.5px] font-semibold uppercase tracking-[0.14em] group-hover:border-gold group-focus-within:border-gold">
                    {item.label}
                    {hasMenu && <span aria-hidden="true" className="text-[9px] text-gold-ink">▾</span>}
                  </Link>
                  {hasMenu && (
                    <div className={`invisible absolute top-full z-50 pt-3 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100 ${item.mega ? "inset-x-0 mx-auto w-[980px] max-w-[calc(100vw-2rem)]" : "left-0 w-64"}`}>
                      <div className="border border-line bg-paper shadow-[0_24px_50px_rgb(58_15_28/0.18)]">
                        <div className="h-0.5 bg-gold" />
                        {item.mega ? (
                          <div className="grid grid-cols-4 gap-6 p-8">
                            {item.mega.map((g) => (
                              <div key={g.label}>
                                <Link href={g.href} className="font-display text-[22px] leading-tight hover:text-gold-ink">{g.label}</Link>
                                <ul className="mt-3 space-y-2 border-t border-line pt-3">
                                  {g.links.map((l) => (
                                    <li key={l.label}><Link href={l.href} className="text-sm text-muted hover:text-emerald">{l.label}</Link></li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <ul className="p-3">
                            {item.links!.map((l) => (
                              <li key={l.label}><Link href={l.href} className="block px-4 py-2.5 text-sm font-medium hover:bg-ivory-2 hover:text-gold-ink">{l.label}</Link></li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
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
            className="absolute right-0 top-14 max-h-[calc(100vh-8rem)] w-[min(86vw,320px)] overflow-y-auto rounded-[22px] border border-line bg-paper p-3 shadow-xl"
          >
            <ul>
              {mainNav.map((item) => {
                const groups = item.mega ?? (item.links ? [{ label: item.label, href: item.href, links: item.links }] : null);
                if (!groups) {
                  return <li key={item.label}><Link href={item.href} className="block rounded-xl px-4 py-3 text-[15px] font-semibold hover:bg-ivory-2">{item.label}</Link></li>;
                }
                return (
                  <li key={item.label}>
                    <details className="group/m">
                      <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl px-4 py-3 text-[15px] font-semibold hover:bg-ivory-2">
                        {item.label}<span aria-hidden="true" className="text-gold-ink transition-transform group-open/m:rotate-180">▾</span>
                      </summary>
                      <div className="mb-1 ml-3 border-l border-line pl-3">
                        {groups.map((g) => (
                          <div key={g.label} className="py-1">
                            {item.mega && <Link href={g.href} className="block px-3 py-2 text-[13px] font-semibold uppercase tracking-wider text-gold-ink">{g.label}</Link>}
                            {g.links.map((l) => <Link key={l.label} href={l.href} className="block px-3 py-2 text-sm hover:bg-ivory-2">{l.label}</Link>)}
                          </div>
                        ))}
                      </div>
                    </details>
                  </li>
                );
              })}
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
