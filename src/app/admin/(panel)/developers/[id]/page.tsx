import { notFound } from "next/navigation";
import { requireStaff } from "@/lib/admin/auth";
import { archiveDeveloper, saveDeveloper } from "../../../actions";
import { Button } from "@/components/ui";
import { Card, Check, Field, Notice } from "../../../fields";

export default async function EditDeveloper({ params, searchParams }: PageProps<"/admin/developers/[id]">) {
  const { supabase } = await requireStaff("admin");
  const { id } = await params;
  const sp = await searchParams;
  const isNew = id === "new";
  const d = isNew ? null : (await supabase.from("developers").select("*").eq("id", id).maybeSingle()).data;
  if (!isNew && !d) notFound();
  return (
    <>
      <h1 className="text-4xl">{isNew ? "Add developer" : d!.name}</h1>
      <div className="mt-4"><Notice error={sp.error} /></div>
      <Card>
        <form action={saveDeveloper} className="grid gap-4 sm:grid-cols-2">
          <input type="hidden" name="id" value={isNew ? "" : id} />
          <Field label="Name" name="name" defaultValue={d?.name} required />
          <Field label="Web address (slug)" name="slug" defaultValue={d?.slug} required hint="Lowercase, hyphens. Example: ashiana-housing" />
          <Field label="Official website" name="website" defaultValue={d?.website} hint="Starts with https://" />
          <Field label="Cities (comma separated)" name="cities" defaultValue={d?.cities?.join(", ")} />
          <div className="sm:col-span-2"><Field label="About the developer" name="description" defaultValue={d?.description} textarea hint="Only facts you can prove. No invented awards or numbers." /></div>
          <div className="sm:col-span-2">
            <Check name="partnership_confirmed" checked={d?.partnership_confirmed} label="Authorisation confirmed. Show this developer publicly."
              hint="Tick only after the developer has agreed in writing that Holistic Realestate may use their name, logo and images." />
          </div>
          <div className="sm:col-span-2"><Button type="submit">Save developer</Button></div>
        </form>
      </Card>
      {!isNew && (
        <form action={archiveDeveloper} className="mt-6">
          <input type="hidden" name="id" value={id} />
          <input type="hidden" name="restore" value={d!.archived_at ? "1" : "0"} />
          <Button type="submit" variant="outline" size="sm">{d!.archived_at ? "Restore developer" : "Archive developer (hide, keep history)"}</Button>
        </form>
      )}
    </>
  );
}
