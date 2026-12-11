import "server-only";
import { redirect } from "next/navigation";
import { serverClient } from "@/lib/supabase/server";
import { supabaseConfigured } from "@/lib/supabase/config";

export type Role = "owner" | "admin" | "sales";

/** Gate for every admin page and action. Not signed in or not active staff: sent away. */
export async function requireStaff(minimum: "sales" | "admin" = "sales") {
  if (!supabaseConfigured) redirect("/admin/login");
  const supabase = await serverClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect("/admin/login");
  const { data: profile } = await supabase
    .from("profiles").select("full_name, role, active").eq("id", data.user.id).maybeSingle();
  if (!profile || !profile.active) redirect("/admin/login?error=no-access");
  if (minimum === "admin" && profile.role === "sales") redirect("/admin?error=forbidden");
  return { supabase, user: data.user, profile: profile as { full_name: string; role: Role; active: boolean } };
}
