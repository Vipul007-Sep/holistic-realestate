import { SiteNav } from "@/components/layout/SiteNav";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { DemoBanner } from "@/components/site";
import { site, whatsappLink } from "@/config/site";

/** The public website frame. The private /admin area has its own, without the public menu. */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <DemoBanner />
      <SiteNav />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      {/* Floating WhatsApp button: shown only once a real number is set. */}
      {site.whatsapp && (
        <aside aria-label="WhatsApp chat">
          <a href={whatsappLink()} aria-label="Chat with us on WhatsApp" className="hl-pulse fixed bottom-5 right-5 z-40 rounded-full bg-whatsapp-ink px-5 py-3.5 text-sm font-semibold text-white shadow-xl">
            WhatsApp us
          </a>
        </aside>
      )}
    </>
  );
}
