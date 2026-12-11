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
  const { count: newLeads } = await supabase.from("leads").select("id", { count: "exact", head: true }).eq("status", "new").is("archived_at", null);
  const { count: due } = await supabase.from("follow_ups").select("id", { count: "exact", head: true }).is("done_at", null).lte("due_at", new Date().toISOString());
  return (
    <>
      <h1 className="text-4xl">Dashboard</h1>
      <div className="mt-4"><Notice error={sp.error === "forbidden" ? "Your role cannot open that page." : undefined} /></div>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <Card><p className="text-sm text-muted">Developers</p><p className="font-display text-4xl">{devs}</p><Link className="text-sm underline" href="/admin/developers">Manage</Link></Card>
        <Card><p className="text-sm text-muted">Projects</p><p className="font-display text-4xl">{projects}</p><Link className="text-sm underline" href="/admin/projects">Manage</Link></Card>
        <Card><p className="text-sm text-muted">Live on the website</p><p className="font-display text-4xl">{published ?? 0}</p></Card>
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Card><p className="text-sm text-muted">New leads waiting</p><p className="font-display text-4xl">{newLeads ?? 0}</p><Link className="text-sm underline" href="/admin/leads?status=new">Open</Link></Card>
        <Card><p className="text-sm text-muted">Follow-ups due or overdue</p><p className="font-display text-4xl">{due ?? 0}</p><Link className="text-sm underline" href="/admin/follow-ups">Open</Link></Card>
      </div>
    </>
  );
}
