"use server";

import { randomUUID } from "node:crypto";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireStaff } from "@/lib/admin/auth";
import { serverClient } from "@/lib/supabase/server";
import { supabaseConfigured } from "@/lib/supabase/config";
import { developerSchema, projectSchema } from "@/lib/validation/admin";

const str = (f: FormData, k: string) => String(f.get(k) ?? "");
const flag = (f: FormData, k: string) => f.get(k) === "on";
const back = (path: string, msg: string): never => redirect(`${path}${path.includes("?") ? "&" : "?"}error=${encodeURIComponent(msg)}`);

export async function signIn(formData: FormData) {
  if (!supabaseConfigured) redirect("/admin/login?error=not-configured");
  const supabase = await serverClient();
  const { error } = await supabase.auth.signInWithPassword({ email: str(formData, "email").trim(), password: str(formData, "password") });
  // One generic message: never reveal whether the email exists.
  if (error) redirect("/admin/login?error=invalid");
  redirect("/admin");
}

export async function signOut() {
  const supabase = await serverClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function saveDeveloper(formData: FormData) {
  const { supabase } = await requireStaff("admin");
  const id = str(formData, "id");
  const parsed = developerSchema.safeParse({
    slug: str(formData, "slug"), name: str(formData, "name"), description: str(formData, "description"),
    website: str(formData, "website"), cities: str(formData, "cities"), partnership_confirmed: flag(formData, "partnership_confirmed"),
  });
  const here = `/admin/developers/${id || "new"}`;
  if (!parsed.success) return back(here, parsed.error.issues[0].message);
  const q = id
    ? supabase.from("developers").update(parsed.data).eq("id", id)
    : supabase.from("developers").insert(parsed.data);
  const { error } = await q;
  if (error) return back(here, error.code === "23505" ? "That web address (slug) is already used" : "Could not save. Please try again.");
  revalidatePath("/admin/developers"); revalidatePath("/developers");
  redirect("/admin/developers?saved=1");
}

export async function saveProject(formData: FormData) {
  const { supabase } = await requireStaff("admin");
  const id = str(formData, "id");
  const parsed = projectSchema.safeParse({
    slug: str(formData, "slug"), name: str(formData, "name"), developer_id: str(formData, "developer_id"),
    city: str(formData, "city"), locality: str(formData, "locality"), category: str(formData, "category"),
    status: str(formData, "status"), configurations: str(formData, "configurations"),
    price_min: str(formData, "price_min"), price_max: str(formData, "price_max"), possession: str(formData, "possession"),
    rera_number: str(formData, "rera_number"), description: str(formData, "description"), amenities: str(formData, "amenities"),
    map_url: str(formData, "map_url"), video_url: str(formData, "video_url"), advisory_note: str(formData, "advisory_note"),
    featured: flag(formData, "featured"), last_verified: str(formData, "last_verified"), publish_status: str(formData, "publish_status"),
  });
  const here = `/admin/projects/${id || "new"}`;
  if (!parsed.success) return back(here, parsed.error.issues[0].message);
  const q = id
    ? supabase.from("projects").update(parsed.data).eq("id", id).select("id").single()
    : supabase.from("projects").insert(parsed.data).select("id").single();
  const { data, error } = await q;
  if (error) return back(here, error.code === "23505" ? "That web address (slug) is already used" : "Could not save. Please try again.");
  revalidatePath("/projects"); revalidatePath("/");
  redirect(`/admin/projects/${data.id}?saved=1`);
}

async function archiveRow(table: "developers" | "projects", formData: FormData) {
  const { supabase } = await requireStaff("admin");
  const id = str(formData, "id");
  const restore = str(formData, "restore") === "1";
  await supabase.from(table).update({ archived_at: restore ? null : new Date().toISOString() }).eq("id", id);
  revalidatePath(`/admin/${table}`);
  redirect(`/admin/${table}`);
}
// Each public action is fixed to one table. A browser can never choose the table.
export async function archiveDeveloper(formData: FormData) { return archiveRow("developers", formData); }
export async function archiveProject(formData: FormData) { return archiveRow("projects", formData); }

const ALLOWED = new Map([["image/jpeg", "jpg"], ["image/png", "png"], ["image/webp", "webp"]]);

export async function uploadMedia(formData: FormData) {
  const { supabase } = await requireStaff("admin");
  const projectId = str(formData, "project_id");
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(projectId)) return back("/admin/projects", "Invalid project");
  const here = `/admin/projects/${projectId}`;
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) return back(here, "Choose an image file first");
  const ext = ALLOWED.get(file.type);
  if (!ext) return back(here, "Only JPG, PNG or WebP images are allowed");
  if (file.size > 5 * 1024 * 1024) return back(here, "Image is bigger than 5 MB. Please compress it first.");
  const kind = ["photo", "artist-impression", "floor-plan"].includes(str(formData, "kind")) ? str(formData, "kind") : "photo";
  const alt = str(formData, "alt").trim().slice(0, 200);
  if (alt.length < 3) return back(here, "Describe the image in a few words (alt text). It helps accessibility and search.");
  const path = `${projectId}/${randomUUID()}.${ext}`; // random name: unpublished files cannot be guessed
  const up = await supabase.storage.from("project-media").upload(path, file, { contentType: file.type });
  if (up.error) return back(here, "Upload failed. Please try again.");
  const { error } = await supabase.from("project_media").insert({ project_id: projectId, storage_path: path, kind, alt });
  if (error) { await supabase.storage.from("project-media").remove([path]); return back(here, "Could not save the image record."); }
  revalidatePath(here);
  redirect(`${here}?saved=1`);
}

export async function deleteMedia(formData: FormData) {
  const { supabase } = await requireStaff("admin");
  const id = str(formData, "id");
  const { data } = await supabase.from("project_media").select("storage_path, project_id").eq("id", id).single();
  if (data) {
    await supabase.storage.from("project-media").remove([data.storage_path]);
    await supabase.from("project_media").delete().eq("id", id);
    revalidatePath(`/admin/projects/${data.project_id}`);
    redirect(`/admin/projects/${data.project_id}`);
  }
}
