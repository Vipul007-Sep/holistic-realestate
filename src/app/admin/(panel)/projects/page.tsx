import type { Metadata } from "next";
import Link from "next/link";
import { requireStaff } from "@/lib/admin/auth";
import { ButtonLink } from "@/components/ui";
import { Notice } from "../../fields";

export const metadata: Metadata = { title: "Projects" };

export default async function Projects({ searchParams }: PageProps<"/admin/projects">) {
  const { supabase, profile } = await requireStaff();
  const sp = await searchParams;
  const { data } = await supabase.from("projects").select("id, name, city, publish_status, archived_at, developers(name)").order("updated_at", { ascending: false });
  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="text-4xl">Projects</h1>
        {profile.role !== "sales" && <ButtonLink href="/admin/projects/new" size="sm">Add project</ButtonLink>}
      </div>
      <div className="mt-4"><Notice saved={sp.saved} /></div>
      <ul className="mt-2 divide-y divide-line rounded-[var(--radius-card)] bg-paper ring-1 ring-line">
        {(data ?? []).map((p) => (
          <li key={p.id} className="flex flex-wrap items-center gap-3 p-4">
            <Link href={`/admin/projects/${p.id}`} className="font-semibold underline-offset-2 hover:underline">{p.name}</Link>
            <span className="text-sm text-muted">{p.city} · {(p.developers as unknown as { name: string } | null)?.name}</span>
            <span className="rounded-full bg-ivory-2 px-2.5 py-0.5 text-xs">{p.publish_status}</span>
            {p.archived_at && <span className="text-xs text-muted">Archived</span>}
          </li>
        ))}
        {!data?.length && <li className="p-6 text-sm text-muted">No projects yet. Add a developer first, then a project.</li>}
      </ul>
    </>
  );
}
