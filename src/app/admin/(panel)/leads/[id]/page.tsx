import { notFound } from "next/navigation";
import { requireStaff } from "@/lib/admin/auth";
import { addFollowUp, addNote, addSiteVisit, assignLead, completeFollowUp, saveBooking, saveCommission, updateSiteVisit, updateStatus } from "../../../crm-actions";
import { bookingStages, leadStatuses, showIst, statusLabel, visitStatuses, waDigits, type LeadStatus } from "@/lib/crm";
import { Button } from "@/components/ui";
import { Card, Field, Notice, Select } from "../../../fields";

const h2 = "text-2xl";
const inp = "rounded-lg border border-line bg-white px-3 py-2 text-sm";

export default async function LeadPage({ params, searchParams }: PageProps<"/admin/leads/[id]">) {
  const { supabase, profile } = await requireStaff();
  const { id } = await params;
  const sp = await searchParams;
  const { data: l } = await supabase.from("leads").select("*").eq("id", id).maybeSingle();
  if (!l) notFound();
  const isAdmin = profile.role !== "sales";
  const [acts, fups, visits, books, staff] = await Promise.all([
    supabase.from("lead_activities").select("id, kind, body, created_at, profiles(full_name)").eq("lead_id", id).order("created_at", { ascending: false }),
    supabase.from("follow_ups").select("*").eq("lead_id", id).order("due_at"),
    supabase.from("site_visits").select("*").eq("lead_id", id).order("scheduled_at", { ascending: false }),
    supabase.from("bookings").select("*").eq("lead_id", id).order("created_at"),
    isAdmin ? supabase.from("profiles").select("id, full_name, role").eq("active", true) : { data: [] },
  ]);
  const commissions = profile.role === "owner" && books.data?.length
    ? (await supabase.from("commission_records").select("*").in("booking_id", books.data.map((b) => b.id))).data ?? [] : [];
  const msg = `Hello ${l.name}, this is Holistic Realestate regarding your property enquiry.`;
  return (
    <>
      <h1 className="text-4xl">{l.name}</h1>
      <div className="mt-4"><Notice error={sp.error} saved={sp.saved} /></div>
      <Card>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <a className="underline" href={`tel:${l.phone}`}>Call {l.phone}</a>
          <a className="underline" href={`https://wa.me/${waDigits(l.phone)}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          {l.email && <a className="underline" href={`mailto:${l.email}`}>{l.email}</a>}
          <span className="text-muted">{l.kind === "partner" ? "Developer enquiry" : "Customer"} · {l.source} · received {showIst(l.created_at)} · consent given {showIst(l.consent_at)}</span>
        </div>
        {l.project_slug && <p className="mt-2 text-sm">Interested in: {l.project_slug}{l.preferred_date ? ` (preferred ${l.preferred_date})` : ""}</p>}
        {l.company && <p className="mt-2 text-sm">Company: {l.company}{l.location ? ` · ${l.location}` : ""}</p>}
        {l.requirements && <p className="mt-2 text-sm">Requirements: {l.requirements}</p>}
        {l.message && <p className="mt-2 whitespace-pre-wrap text-sm">&ldquo;{l.message}&rdquo;</p>}
      </Card>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className={h2}>Status</h2>
          <form action={updateStatus} className="mt-3 grid gap-3">
            <input type="hidden" name="id" value={id} />
            <Select label="Stage" name="status" value={l.status} options={leadStatuses.map((s) => [s, statusLabel[s as LeadStatus]])} />
            <Field label="If lost, why?" name="lost_reason" defaultValue={l.lost_reason} />
            <Button type="submit" size="sm">Update status</Button>
          </form>
          {isAdmin && (
            <form action={assignLead} className="mt-5 grid gap-3">
              <input type="hidden" name="id" value={id} />
              <Select label="Assigned to" name="assigned_to" value={l.assigned_to ?? ""} options={[["", "Unassigned"], ...(staff.data ?? []).map((s): [string, string] => [s.id, `${s.full_name || "Staff"} (${s.role})`])]} />
              <Button type="submit" size="sm" variant="outline">Assign</Button>
            </form>
          )}
        </Card>

        <Card>
          <h2 className={h2}>Notes and calls</h2>
          <form action={addNote} className="mt-3 grid gap-3">
            <input type="hidden" name="id" value={id} />
            <Select label="Type" name="kind" options={[["note", "Note"], ["call", "Call"], ["whatsapp", "WhatsApp"]]} />
            <Field label="What happened?" name="body" textarea required />
            <Button type="submit" size="sm">Add</Button>
          </form>
          <ul className="mt-4 space-y-3 text-sm">
            {(acts.data ?? []).map((a) => (
              <li key={a.id}><span className="text-xs text-muted">{showIst(a.created_at)} · {a.kind} · {(a.profiles as unknown as { full_name: string } | null)?.full_name ?? "System"}</span><p className="whitespace-pre-wrap">{a.body}</p></li>
            ))}
          </ul>
        </Card>

        <Card>
          <h2 className={h2}>Follow-ups</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {(fups.data ?? []).map((f) => (
              <li key={f.id} className="flex flex-wrap items-center gap-2">
                <span className={f.done_at ? "text-muted line-through" : "font-semibold"}>{showIst(f.due_at)}</span><span>{f.note}</span>
                {f.done_at ? <span className="text-xs text-muted">done{f.outcome ? `: ${f.outcome}` : ""}</span> : (
                  <form action={completeFollowUp} className="ml-auto flex gap-2"><input type="hidden" name="id" value={f.id} /><input type="hidden" name="lead_id" value={id} />
                    <input name="outcome" placeholder="Outcome" aria-label="Outcome" className={inp} /><Button type="submit" size="sm">Done</Button></form>
                )}
              </li>
            ))}
          </ul>
          <form action={addFollowUp} className="mt-4 grid gap-3">
            <input type="hidden" name="id" value={id} />
            <Field label="Due (India time)" name="due_at" type="datetime-local" required />
            <Field label="Reminder note" name="note" />
            <Button type="submit" size="sm">Add follow-up</Button>
          </form>
        </Card>

        <Card>
          <h2 className={h2}>Site visits</h2>
          <ul className="mt-3 space-y-3 text-sm">
            {(visits.data ?? []).map((v) => (
              <li key={v.id}>
                <p className="font-semibold">{v.project_name} · {showIst(v.scheduled_at)} · {v.status}</p>
                <form action={updateSiteVisit} className="mt-1 flex flex-wrap gap-2">
                  <input type="hidden" name="id" value={v.id} /><input type="hidden" name="lead_id" value={id} />
                  <select name="status" defaultValue={v.status} aria-label="Visit status" className={inp}>{visitStatuses.map((s) => <option key={s}>{s}</option>)}</select>
                  <input name="feedback" defaultValue={v.feedback ?? ""} placeholder="Feedback" aria-label="Feedback" className={`${inp} flex-1`} />
                  <Button type="submit" size="sm" variant="outline">Save</Button>
                </form>
              </li>
            ))}
          </ul>
          <form action={addSiteVisit} className="mt-4 grid gap-3">
            <input type="hidden" name="id" value={id} />
            <Field label="Project" name="project_name" defaultValue={l.project_slug} required />
            <Field label="Visit time (India time)" name="scheduled_at" type="datetime-local" required />
            <Button type="submit" size="sm">Schedule visit</Button>
          </form>
        </Card>
      </div>

      <section className="mt-6" aria-labelledby="bk">
        <Card>
          <h2 id="bk" className={h2}>Booking{profile.role === "owner" ? " and commission" : ""}</h2>
          {(books.data ?? []).map((b) => {
            const c = commissions.find((x) => x.booking_id === b.id);
            return (
              <div key={b.id} className="mt-3 border-t border-line pt-3 text-sm">
                <p className="font-semibold">{b.project_name} · {b.stage}{b.booked_on ? ` · ${b.booked_on}` : ""}</p>
                {profile.role === "owner" && (
                  <form action={saveCommission} className="mt-2 grid gap-3 sm:grid-cols-4">
                    <input type="hidden" name="lead_id" value={id} /><input type="hidden" name="booking_id" value={b.id} />
                    <Field label="Expected ₹" name="expected" defaultValue={c?.expected ?? 0} />
                    <Field label="Claimed ₹" name="claimed" defaultValue={c?.claimed ?? 0} />
                    <Field label="Received ₹" name="received" defaultValue={c?.received ?? 0} />
                    <Field label="Agreement note" name="agreement_note" defaultValue={c?.agreement_note} />
                    <p className="text-xs text-muted sm:col-span-3">Outstanding: ₹{Math.max(0, (c?.claimed ?? 0) - (c?.received ?? 0)).toLocaleString("en-IN")} · Private to the owner.</p>
                    <Button type="submit" size="sm">Save commission</Button>
                  </form>
                )}
              </div>
            );
          })}
          {isAdmin ? (
            <form action={saveBooking} className="mt-4 grid gap-3 sm:grid-cols-4">
              <input type="hidden" name="lead_id" value={id} />
              <Field label="Project" name="project_name" defaultValue={l.project_slug} required />
              <Select label="Stage" name="stage" options={bookingStages.map((s) => [s, s])} />
              <Field label="Booking date" name="booked_on" type="date" />
              <Field label="Unit details" name="unit_info" />
              <Button type="submit" size="sm">Add booking</Button>
            </form>
          ) : <p className="mt-2 text-sm text-muted">Only owners and admins can create bookings.</p>}
        </Card>
      </section>
    </>
  );
}
