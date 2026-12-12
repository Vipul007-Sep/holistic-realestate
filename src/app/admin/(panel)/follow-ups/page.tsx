import type { Metadata } from "next";
import Link from "next/link";
import { requireStaff } from "@/lib/admin/auth";
import { completeFollowUp } from "../../crm-actions";
import { showIst } from "@/lib/crm";
import { Button } from "@/components/ui";

export const metadata: Metadata = { title: "Follow-ups" };

export default async function FollowUps() {
  const { supabase } = await requireStaff();
  const { data } = await supabase.from("follow_ups").select("id, lead_id, due_at, note, leads(name, phone)").is("done_at", null).order("due_at").limit(200);
  const nowIso = new Date().toISOString(); // ISO strings compare correctly as text
  return (
    <>
      <h1 className="text-4xl">Follow-ups</h1>
      <ul className="mt-6 divide-y divide-line rounded-[var(--radius-card)] bg-paper ring-1 ring-line">
        {(data ?? []).map((f) => {
          const lead = f.leads as unknown as { name: string; phone: string } | null;
          const overdue = f.due_at < nowIso;
          return (
            <li key={f.id} className="flex flex-wrap items-center gap-3 p-4">
              <span className={`rounded-full px-2.5 py-0.5 text-xs ${overdue ? "bg-red-100 text-red-900" : "bg-ivory-2"}`}>{overdue ? "Overdue · " : ""}{showIst(f.due_at)}</span>
              <Link href={`/admin/leads/${f.lead_id}`} className="font-semibold hover:underline">{lead?.name}</Link>
              <span className="text-sm text-muted">{lead?.phone} {f.note ? `· ${f.note}` : ""}</span>
              <form action={completeFollowUp} className="ml-auto flex gap-2">
                <input type="hidden" name="id" value={f.id} /><input type="hidden" name="lead_id" value={f.lead_id} /><input type="hidden" name="back" value="list" />
                <input name="outcome" placeholder="Outcome (optional)" aria-label="Outcome" className="rounded-lg border border-line bg-white px-2 py-1 text-sm" />
                <Button type="submit" size="sm">Done</Button>
              </form>
            </li>
          );
        })}
        {!data?.length && <li className="p-6 text-sm text-muted">Nothing pending. Add follow-ups from a lead page.</li>}
      </ul>
    </>
  );
}
