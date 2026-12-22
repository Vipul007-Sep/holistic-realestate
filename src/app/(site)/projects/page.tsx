import type { Metadata } from "next";
import Link from "next/link";
import { Button, Container } from "@/components/ui";
import { EmptyState, PageHeader, ProjectCard } from "@/components/site";
import { getCities, getDevelopers, searchProjects, type ProjectFilters } from "@/lib/data";
import { categoryLabels, statusLabels, type Category, type ProjectStatus } from "@/lib/data/types";
import { whatsappLink } from "@/config/site";

export const metadata: Metadata = {
  title: "Search projects",
  description: "Search premium residential, commercial, plot and villa projects by city, developer, budget and status.",
  alternates: { canonical: "/projects" },
};

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) || undefined;
const num = (v?: string) => (v && /^\d+$/.test(v) ? Number(v) : undefined);
const budgets = [[0, "No limit"], [5000000, "₹50 Lakh"], [10000000, "₹1 Cr"], [20000000, "₹2 Cr"], [50000000, "₹5 Cr"], [100000000, "₹10 Cr"]] as const;
const field = "w-full rounded-xl border border-line bg-paper px-3 py-2.5 text-sm";

export default async function ProjectsPage(props: PageProps<"/projects">) {
  const sp = await props.searchParams;
  const q = Object.fromEntries(Object.entries(sp).map(([k, v]) => [k, one(v)]));
  const cat = q.category && q.category in categoryLabels ? (q.category as Category) : undefined;
  const status = q.status && q.status in statusLabels ? (q.status as ProjectStatus) : undefined;
  const sortOk = ["featured", "price-asc", "price-desc", "name", "updated"] as const;
  const filters: ProjectFilters = {
    q: q.q, city: q.city, locality: q.locality, developer: q.developer, category: cat, config: q.config, type: q.type, status,
    possession: q.possession, min: num(q.min), max: num(q.max), page: num(q.page),
    sort: sortOk.find((s) => s === q.sort),
  };
  const [{ items, total, page, pages }, cities, developers] = await Promise.all([searchProjects(filters), getCities(), getDevelopers()]);
  const active = Object.entries(q).some(([k, v]) => v && k !== "page" && k !== "sort");
  const pageHref = (n: number) => `/projects?${new URLSearchParams({ ...(Object.fromEntries(Object.entries(q).filter(([, v]) => v)) as Record<string, string>), page: String(n) })}`;

  return (
    <>
      <PageHeader bg="projects" eyebrow="Project discovery" title={<>Find your <em className="text-gold">next address</em></>} intro="Search verified developments by city, developer, budget and status. Prices shown are indicative and confirmed with the developer." />
      <Container className="grid gap-10 py-12 lg:grid-cols-[300px_1fr]">
        <form method="get" action="/projects" className="space-y-4 self-start rounded-[22px] border border-line bg-paper p-5 lg:sticky lg:top-24" aria-label="Filter projects">
          <label className="block text-[13px] font-semibold">Search by name or area<input name="q" defaultValue={q.q} className={`${field} mt-1.5 font-normal`} /></label>
          <label className="block text-[13px] font-semibold">City
            <select name="city" defaultValue={q.city ?? ""} className={`${field} mt-1.5 font-normal`}><option value="">All cities</option>{cities.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select></label>
          <label className="block text-[13px] font-semibold">Locality<input name="locality" defaultValue={q.locality} className={`${field} mt-1.5 font-normal`} /></label>
          <label className="block text-[13px] font-semibold">Developer
            <select name="developer" defaultValue={q.developer ?? ""} className={`${field} mt-1.5 font-normal`}><option value="">All developers</option>{developers.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}</select></label>
          <label className="block text-[13px] font-semibold">Property type
            <select name="category" defaultValue={cat ?? ""} className={`${field} mt-1.5 font-normal`}><option value="">All types</option>{Object.entries(categoryLabels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
          <label className="block text-[13px] font-semibold">Configuration<input name="config" placeholder="e.g. 3 BHK" defaultValue={q.config} className={`${field} mt-1.5 font-normal`} /></label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block text-[13px] font-semibold">Min budget
              <select name="min" defaultValue={q.min ?? ""} className={`${field} mt-1.5 font-normal`}><option value="">Any</option>{budgets.slice(1).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label>
            <label className="block text-[13px] font-semibold">Max budget
              <select name="max" defaultValue={q.max ?? ""} className={`${field} mt-1.5 font-normal`}><option value="">Any</option>{budgets.slice(1).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label>
          </div>
          <label className="block text-[13px] font-semibold">Project status
            <select name="status" defaultValue={status ?? ""} className={`${field} mt-1.5 font-normal`}><option value="">Any</option>{Object.entries(statusLabels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
          <label className="block text-[13px] font-semibold">Possession<input name="possession" placeholder="e.g. 2028" defaultValue={q.possession} className={`${field} mt-1.5 font-normal`} /></label>
          <input type="hidden" name="sort" value={filters.sort ?? "featured"} />
          <div className="flex gap-3"><Button type="submit" className="flex-1">Search</Button>
            <Link href="/projects" className="inline-flex items-center rounded-full border border-line px-5 text-sm font-semibold">Reset</Link></div>
        </form>

        <div>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted" aria-live="polite">{total} {total === 1 ? "project" : "projects"}{active && " match your search"}</p>
            <form method="get" action="/projects" className="flex items-center gap-2 text-sm">
              {Object.entries(q).filter(([k, v]) => v && k !== "sort" && k !== "page").map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
              <label htmlFor="sort" className="font-semibold">Sort</label>
              <select id="sort" name="sort" defaultValue={filters.sort ?? "featured"} className="rounded-xl border border-line bg-paper px-3 py-2">
                <option value="featured">Featured</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="name">Name</option><option value="updated">Recently verified</option></select>
              <Button type="submit" size="sm" variant="outline">Apply</Button>
            </form>
          </div>
          {items.length === 0 ? (
            active ? (
              <EmptyState title="No projects match these filters">Try widening your budget or clearing a filter. You can also <a className="underline" href={whatsappLink("Hello, I could not find a project that matches my search.")}>tell us what you need on WhatsApp</a>.</EmptyState>
            ) : (
              <EmptyState title="Projects are being added">We only publish a project after its details are confirmed with the developer. If you are looking for something specific, contact us and we will advise you directly.</EmptyState>
            )
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">{items.map((p) => <ProjectCard key={p.slug} project={p} level={2} />)}</div>
          )}
          {pages > 1 && (
            <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-4 text-sm font-semibold">
              {page > 1 && <Link href={pageHref(page - 1)} rel="prev">← Previous</Link>}
              <span className="text-muted">Page {page} of {pages}</span>
              {page < pages && <Link href={pageHref(page + 1)} rel="next">Next →</Link>}
            </nav>
          )}
        </div>
      </Container>
    </>
  );
}
