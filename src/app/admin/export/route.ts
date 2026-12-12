import { NextResponse } from "next/server";
import { requireStaff } from "@/lib/admin/auth";

/** Owner-only CSV backup of leads. Free Supabase has no automatic backups, so use this regularly. */
const cell = (v: unknown) => {
  let t = v == null ? "" : String(v);
  if (/^[=+\-@\t\r]/.test(t)) t = `'${t}`; // stops spreadsheet formula injection
  return `"${t.replace(/"/g, '""')}"`;
};

export async function GET() {
  const { supabase, profile } = await requireStaff("admin");
  if (profile.role !== "owner") return new NextResponse("Owner only", { status: 403 });
  const { data } = await supabase.from("leads").select("created_at,kind,name,phone,email,status,source,project_slug,company,location,message,lost_reason").order("created_at", { ascending: false });
  const cols = ["created_at","kind","name","phone","email","status","source","project_slug","company","location","message","lost_reason"];
  const csv = [cols.join(","), ...(data ?? []).map((r) => cols.map((c) => cell((r as Record<string, unknown>)[c])).join(","))].join("\n");
  return new NextResponse(csv, { headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": `attachment; filename="leads-${new Date().toISOString().slice(0, 10)}.csv"`, "cache-control": "no-store" } });
}
