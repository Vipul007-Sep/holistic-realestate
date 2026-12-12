import type { Metadata } from "next";
import Link from "next/link";
import { requireStaff } from "@/lib/admin/auth";
import { leadStatuses, showIst, statusLabel, type LeadStatus } from "@/lib/crm";

export const metadata: Metadata = { title: "Leads" };

export default async function Leads({ searchParams }: PageProps<"/admin/leads">) {
  const { supabase, profile } = await requireStaff();
  const sp = await searchParams;
  const status = typeof sp.status === "string" && (leadStatuses as readonly string[]).includes(sp.status) ? (sp.status as LeadStatus) : null;
  const q = typeof sp.q === "string" ? sp.q.trim().slice(0, 60).replace(/[%,()]/g, "") : "";
  let query = supabase.from("leads").select("id, name, phone, status, kind, source, created_at, assigned_to, profiles(full_name)").is("archived_at", null).order("created_at", { ascending: false }).limit(200);
  if (status) query = query.eq("status", status);
  if (q) query = query.or(`name.ilike.%${q}%,phone.ilike.%${q}%`);
  const { data } = await query;
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-4xl">Leads</h1>
        {profile.role === "owner" && <a href="/admin/export" className="text-sm underline">Download backup (CSV)</a>}
      </div>
      <form className="mt-4 flex flex-wrap gap-2" role="search">
        <input name="q" defaultValue={q} placeholder="Search name or phone" aria-label="Search leads" className="rounded-lg border border-line bg-white px-3 py-2 text-sm" />
        <select name="status" defaultValue={status ?? ""} aria-label="Filter by status" className="rounded-lg border border-line bg-white px-3 py-2 text-sm">
          <option value="">All statuses</option>
          {leadStatuses.map((s) => <option key={s} value={s}>{statusLabel[s]}</option>)}
        </select>
        <button className="rounded-lg bg-emerald px-4 py-2 text-sm text-ivory">Filter</button>
      </form>
      <ul className="mt-4 divide-y divide-line rounded-[var(--radius-card)] bg-paper ring-1 ring-line">
        {(data ?? []).map((l) => (
          <li key={l.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 p-4">
            <Link href={`/admin/leads/${l.id}`} className="font-semibold underline-offset-2 hover:underline">{l.name}</Link>
            <span className="text-sm">{l.phone}</span>
            <span className="rounded-full bg-ivory-2 px-2.5 py-0.5 text-xs">{statusLabel[l.status as LeadStatus]}</span>
            <span className="text-xs text-muted">{l.kind === "partner" ? "Developer enquiry · " : ""}{l.source} · {showIst(l.created_at)}</span>
            <span className="ml-auto text-xs text-muted">{(l.profiles as unknown as { full_name: string } | null)?.full_name ?? "Unassigned"}</span>
          </li>
        ))}
        {!data?.length && <li className="p-6 text-sm text-muted">No leads {status || q ? "match this filter" : "yet"}.{profile.role === "sales" ? " You see only leads assigned to you." : ""}</li>}
      </ul>
    </>
  );
}
