import { SiteNav } from "@/components/layout/SiteNav";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { DemoBanner } from "@/components/site";

/** The public website frame. The private /admin area has its own, without the public menu. */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <DemoBanner />
      <SiteNav />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </>
  );
}
