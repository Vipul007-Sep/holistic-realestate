import Link from "next/link";
import { requireStaff } from "@/lib/admin/auth";
import { Card, Notice } from "../fields";

export default async function Dashboard({ searchParams }: PageProps<"/admin">) {
  const { supabase } = await requireStaff();
  const sp = await searchParams;
  const count = async (table: string) => {
    const { count } = await supabase.from(table).select("id", { count: "exact", head: true }).is("archived_at", null);
    return count ?? 0;
  };
  const [devs, projects] = await Promise.all([count("developers"), count("projects")]);
  const { count: published } = await supabase.from("projects").select("id", { count: "exact", head: true }).eq("publish_status", "published").is("archived_at", null);
  return (
    <>
      <h1 className="text-4xl">Dashboard</h1>
      <div className="mt-4"><Notice error={sp.error === "forbidden" ? "Your role cannot open that page." : undefined} /></div>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <Card><p className="text-sm text-muted">Developers</p><p className="font-display text-4xl">{devs}</p><Link className="text-sm underline" href="/admin/developers">Manage</Link></Card>
        <Card><p className="text-sm text-muted">Projects</p><p className="font-display text-4xl">{projects}</p><Link className="text-sm underline" href="/admin/projects">Manage</Link></Card>
        <Card><p className="text-sm text-muted">Live on the website</p><p className="font-display text-4xl">{published ?? 0}</p></Card>
      </div>
      <p className="mt-8 max-w-[60ch] text-sm text-muted">Leads, follow-ups, site visits and commissions arrive in Milestone 4.</p>
    </>
  );
}
