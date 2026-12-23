import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Container, Eyebrow } from "@/components/ui";
import { isDemoMode, formatPrice, getDeveloper, placeLabel } from "@/lib/data";
import { categoryLabels, statusLabels, type Project } from "@/lib/data/types";

export function DemoBanner() {
  if (!isDemoMode) return null;
  return (
    <section aria-label="Sample data notice" className="bg-gold px-4 py-2 text-center text-xs font-semibold text-charcoal">
      SAMPLE DATA for design review. These projects, developers and prices are fictional. Never publish with demo mode on.
    </section>
  );
}

export function SectionHead({ eyebrow, title, children, light = false, align = "center" }: { eyebrow: string; title: ReactNode; children?: ReactNode; light?: boolean; align?: "center" | "left" }) {
  return (
    <div className={`mb-10 ${align === "center" ? "mx-auto max-w-6xl text-center" : "max-w-3xl"}`}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2 className="mt-3 text-[clamp(30px,4vw,52px)] leading-[1.05]">{title}</h2>
      {children && <p className={`mt-4 ${align === "center" ? "mx-auto max-w-4xl" : "max-w-[60ch]"} text-[17px] leading-8 ${light ? "text-ivory/80" : "text-muted"}`}>{children}</p>}
    </div>
  );
}

export function PageHeader({ eyebrow, title, intro, bg, children }: { eyebrow: string; title: ReactNode; intro?: ReactNode; bg?: string; children?: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-emerald text-ivory">
      {bg && <Image src={`/backgrounds/${bg}.webp`} alt="" aria-hidden="true" unoptimized fill sizes="100vw" className="hl-drift -z-10 object-cover" />}
      {bg && <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(42_9_18/0.92),rgb(42_9_18/0.7)_55%,rgb(42_9_18/0.5))]" />}
      <Container className="py-16 lg:py-28">
        <Eyebrow light>{eyebrow}</Eyebrow>
        <h1 className="hl-up hl-d1 mt-4 max-w-4xl text-[clamp(36px,5.4vw,72px)] leading-[1.02]">{title}</h1>
        {intro && <p className="hl-up hl-d2 mt-5 max-w-[62ch] text-lg leading-8 text-ivory/85">{intro}</p>}
        {children}
      </Container>
    </section>
  );
}

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="rounded-[22px] border border-dashed border-line bg-paper px-6 py-12 text-center">
      <h3 className="text-2xl">{title}</h3>
      {children && <div className="mx-auto mt-3 max-w-[54ch] text-[15px] leading-7 text-muted">{children}</div>}
    </div>
  );
}

export async function ProjectCard({ project: p, level = 3 }: { project: Project; level?: 2 | 3 }) {
  const Heading = level === 2 ? "h2" : "h3";
  const dev = await getDeveloper(p.developerSlug);
  const img = p.images[0];
  return (
    <article className="group hl-zoom relative flex flex-col overflow-hidden rounded-[6px] border border-line bg-paper transition-shadow duration-500 hover:shadow-[0_24px_50px_rgb(58_15_28/0.18)]">
      <div className="relative aspect-[4/3] bg-emerald-soft">
        {img ? (
          <Image src={img.src} alt={img.alt} unoptimized={img.src.startsWith("http") || img.src.startsWith("/projects/")} fill sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 92vw" className="object-cover" />
        ) : (
          <div className="grid h-full place-items-center text-xs uppercase tracking-[0.2em] text-ivory/90">Image awaited</div>
        )}
        <span className="absolute left-3 top-3 bg-ivory px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald">{categoryLabels[p.category]}</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <Heading className="text-[24px] leading-tight">
          <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0 focus-visible:outline-offset-[-3px]">{p.name}</Link>
        </Heading>
        <p className="mt-1 text-sm text-muted">{dev ? `By ${dev.name}` : ""}</p>
        <p className="mt-3 text-sm">{placeLabel(p)}</p>
        <p className="mt-1 text-sm text-muted">{p.configurations.join(" · ")}</p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <p className="font-display text-xl tabular-nums">{formatPrice(p)}</p>
          <p className="text-xs font-semibold uppercase tracking-wider text-gold-ink">{statusLabels[p.status]}</p>
        </div>
      </div>
    </article>
  );
}
