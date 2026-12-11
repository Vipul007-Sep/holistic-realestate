import { notFound } from "next/navigation";
import { requireStaff } from "@/lib/admin/auth";
import { archiveProject, deleteMedia, saveProject, uploadMedia } from "../../../actions";
import { Button } from "@/components/ui";
import { Card, Check, Field, Notice, Select } from "../../../fields";
import { mediaUrl } from "@/lib/supabase/config";
import { categoryLabels, statusLabels } from "@/lib/data/types";

export default async function EditProject({ params, searchParams }: PageProps<"/admin/projects/[id]">) {
  const { supabase } = await requireStaff("admin");
  const { id } = await params;
  const sp = await searchParams;
  const isNew = id === "new";
  const [{ data: p }, { data: devs }, { data: media }] = await Promise.all([
    isNew ? { data: null } : supabase.from("projects").select("*").eq("id", id).maybeSingle(),
    supabase.from("developers").select("id, name").is("archived_at", null).order("name"),
    isNew ? { data: [] } : supabase.from("project_media").select("*").eq("project_id", id).order("sort_order").order("created_at"),
  ]);
  if (!isNew && !p) notFound();
  return (
    <>
      <h1 className="text-4xl">{isNew ? "Add project" : p!.name}</h1>
      <div className="mt-4"><Notice error={sp.error} saved={sp.saved} /></div>
      {!devs?.length && <p className="mb-4 rounded-lg bg-ivory-2 p-3 text-sm">Add a developer first.</p>}
      <Card>
        <form action={saveProject} className="grid gap-4 sm:grid-cols-2">
          <input type="hidden" name="id" value={isNew ? "" : id} />
          <Field label="Project name" name="name" defaultValue={p?.name} required />
          <Field label="Web address (slug)" name="slug" defaultValue={p?.slug} required hint="Lowercase, hyphens" />
          <Select label="Developer" name="developer_id" value={p?.developer_id} options={(devs ?? []).map((d) => [d.id, d.name])} />
          <Select label="Category" name="category" value={p?.category ?? "residential"} options={Object.entries(categoryLabels)} />
          <Field label="City" name="city" defaultValue={p?.city} required />
          <Field label="Locality / sector" name="locality" defaultValue={p?.locality} />
          <Select label="Construction status" name="status" value={p?.status ?? "upcoming"} options={Object.entries(statusLabels)} />
          <Field label="Possession" name="possession" defaultValue={p?.possession} hint="As stated by the developer, e.g. Dec 2028" />
          <Field label="Configurations" name="configurations" defaultValue={p?.configurations?.join(", ")} hint="Comma separated, e.g. 3 BHK, 4 BHK" />
          <Field label="RERA number" name="rera_number" defaultValue={p?.rera_number} hint="Copy exactly from the RERA website. Leave empty if unknown." />
          <Field label="Price from (whole rupees)" name="price_min" defaultValue={p?.price_min} hint="Leave empty for 'price on request'" />
          <Field label="Price up to (whole rupees)" name="price_max" defaultValue={p?.price_max} />
          <div className="sm:col-span-2"><Field label="Description" name="description" defaultValue={p?.description} textarea /></div>
          <Field label="Amenities" name="amenities" defaultValue={p?.amenities?.join(", ")} hint="Comma separated" />
          <Field label="Google Maps link" name="map_url" defaultValue={p?.map_url} />
          <Field label="Video link" name="video_url" defaultValue={p?.video_url} />
          <Field label="Date last verified with developer" name="last_verified" type="date" defaultValue={p?.last_verified} />
          <div className="sm:col-span-2"><Field label="Holistic advisory note (optional)" name="advisory_note" defaultValue={p?.advisory_note} textarea hint="Your own opinion. Shown separately from developer information." /></div>
          <Check name="featured" checked={p?.featured} label="Feature on the home page" />
          <Select label="Visibility" name="publish_status" value={p?.publish_status ?? "draft"}
            options={[["draft", "Draft (hidden)"], ["review", "In review (hidden)"], ["published", "Published (live)"]]} />
          <p className="text-xs text-muted sm:col-span-2">A project appears on the website only when it is Published and its developer is marked Authorised.</p>
          <div className="sm:col-span-2"><Button type="submit">Save project</Button></div>
        </form>
      </Card>

      {!isNew && (
        <section className="mt-10" aria-labelledby="media-h">
          <h2 id="media-h" className="text-2xl">Images</h2>
          <p className="mt-1 text-sm text-muted">JPG, PNG or WebP, up to 5 MB. Mark artist impressions honestly. Only upload images the developer has authorised.</p>
          <ul className="mt-4 grid gap-4 sm:grid-cols-3">
            {(media ?? []).map((m) => (
              <li key={m.id} className="rounded-xl bg-paper p-3 ring-1 ring-line">
                {/* eslint-disable-next-line @next/next/no-img-element -- admin preview of a just-uploaded file */}
                <img src={mediaUrl(m.storage_path)} alt={m.alt} className="aspect-[4/3] w-full rounded-lg object-cover" />
                <p className="mt-2 text-xs">{m.kind} · {m.alt}</p>
                <form action={deleteMedia}><input type="hidden" name="id" value={m.id} /><Button type="submit" variant="outline" size="sm" className="mt-2">Remove</Button></form>
              </li>
            ))}
          </ul>
          <form action={uploadMedia} className="mt-4 grid gap-3 rounded-[var(--radius-card)] bg-paper p-5 ring-1 ring-line sm:grid-cols-3">
            <input type="hidden" name="project_id" value={id} />
            <div><label htmlFor="file" className="block text-sm font-semibold">Image</label><input id="file" name="file" type="file" accept="image/jpeg,image/png,image/webp" required className="mt-1 text-sm" /></div>
            <Select label="Type" name="kind" options={[["photo", "Real photo"], ["artist-impression", "Artist impression"], ["floor-plan", "Floor plan"]]} />
            <Field label="Describe the image" name="alt" required />
            <div className="sm:col-span-3"><Button type="submit" size="sm">Upload</Button></div>
          </form>
          <form action={archiveProject} className="mt-8">
            <input type="hidden" name="id" value={id} />
            <input type="hidden" name="restore" value={p!.archived_at ? "1" : "0"} />
            <Button type="submit" variant="outline" size="sm">{p!.archived_at ? "Restore project" : "Archive project (hide, keep history)"}</Button>
          </form>
        </section>
      )}
    </>
  );
}
