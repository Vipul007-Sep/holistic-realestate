"use client";

import { useState, useTransition } from "react";
import { uploadMedia } from "../../../actions";
import { Button } from "@/components/ui";
import { Field, Select } from "../../../fields";

/**
 * Shrinks the photo in the browser BEFORE upload: longest side 1600 px (floor plans 2400 px so
 * small print stays readable), saved as WebP. Fast pages, small storage, no 4 MB problem.
 */
async function shrink(file: File, kind: string): Promise<File> {
  const max = kind === "floor-plan" ? 2400 : 1600;
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
  if (scale === 1 && file.size < 400 * 1024 && file.type === "image/webp") return file;
  const w = Math.round(bitmap.width * scale), h = Math.round(bitmap.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = w; canvas.height = h;
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, w, h);
  const blob: Blob | null = await new Promise((res) => canvas.toBlob(res, "image/webp", kind === "floor-plan" ? 0.9 : 0.82));
  if (!blob || blob.size >= file.size) return file; // never make it worse
  return new File([blob], file.name.replace(/\.\w+$/, "") + ".webp", { type: "image/webp" });
}

export function UploadForm({ projectId }: { projectId: string }) {
  const [msg, setMsg] = useState("");
  const [pending, start] = useTransition();

  function action(fd: FormData) {
    start(async () => {
      const f = fd.get("file");
      if (f instanceof File && f.size > 0) {
        try {
          setMsg("Shrinking photo…");
          fd.set("file", await shrink(f, String(fd.get("kind") ?? "photo")));
        } catch {
          setMsg("Could not prepare this image. Try a JPG or PNG.");
          return;
        }
      }
      setMsg("Uploading…");
      await uploadMedia(fd); // redirects back to this page when finished
    });
  }

  return (
    <form action={action} className="mt-4 grid gap-3 rounded-[var(--radius-card)] bg-paper p-5 ring-1 ring-line sm:grid-cols-3">
      <input type="hidden" name="project_id" value={projectId} />
      <div>
        <label htmlFor="file" className="block text-sm font-semibold">Image</label>
        <input id="file" name="file" type="file" accept="image/jpeg,image/png,image/webp" required className="mt-1 text-sm" />
      </div>
      <Select label="Type" name="kind" options={[["photo", "Real photo"], ["artist-impression", "Artist impression"], ["floor-plan", "Floor plan"]]} />
      <Field label="Describe the image" name="alt" required />
      <div className="sm:col-span-3">
        <Button type="submit" size="sm" disabled={pending}>{pending ? "Please wait…" : "Upload"}</Button>
        <span role="status" className="ml-3 text-sm text-muted">{msg}</span>
      </div>
    </form>
  );
}
