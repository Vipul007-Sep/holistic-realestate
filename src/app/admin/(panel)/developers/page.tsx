import type { Metadata } from "next";
import { requireStaff } from "@/lib/admin/auth";
import { ButtonLink } from "@/components/ui";
import { Notice } from "../../fields";
import Link from "next/link";

export const metadata: Metadata = { title: "Developers" };

export default async function Developers({ searchParams }: PageProps<"/admin/developers">) {
  const { supabase, profile } = await requireStaff();
  const sp = await searchParams;
  const { data } = await supabase.from("developers").select("id, name, slug, partnership_confirmed, archived_at").order("name");
  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="text-4xl">Developers</h1>
        {profile.role !== "sales" && <ButtonLink href="/admin/developers/new" size="sm">Add developer</ButtonLink>}
      </div>
      <div className="mt-4"><Notice saved={sp.saved} /></div>
      <ul className="mt-2 divide-y divide-line rounded-[var(--radius-card)] bg-paper ring-1 ring-line">
        {(data ?? []).map((d) => (
          <li key={d.id} className="flex flex-wrap items-center gap-3 p-4">
            <Link href={`/admin/developers/${d.id}`} className="font-semibold underline-offset-2 hover:underline">{d.name}</Link>
            <span className={`rounded-full px-2.5 py-0.5 text-xs ${d.partnership_confirmed ? "bg-emerald/10 text-emerald-deep" : "bg-ivory-2 text-gold-ink"}`}>
              {d.partnership_confirmed ? "Authorised · public" : "Not public yet"}
            </span>
            {d.archived_at && <span className="text-xs text-muted">Archived</span>}
          </li>
        ))}
        {!data?.length && <li className="p-6 text-sm text-muted">No developers yet. Add one only after you have their permission to list them.</li>}
      </ul>
    </>
  );
}
