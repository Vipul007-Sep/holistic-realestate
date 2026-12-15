"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { ProjectImage } from "@/lib/data/types";

/** Image grid with a full-screen viewer. Uses the browser's own <dialog> (Esc closes it). */
export function Gallery({ images, name }: { images: ProjectImage[]; name: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  if (images.length === 0)
    return <div className="grid aspect-[16/9] place-items-center rounded-[22px] bg-emerald-soft text-xs uppercase tracking-[0.2em] text-ivory/60">Photographs will be added once supplied by the developer</div>;

  const open = (n: number) => { setI(n); dialog.current?.showModal(); };
  const step = (d: number) => setI((x) => (x + d + images.length) % images.length);
  const label = (m: ProjectImage) => (m.kind === "artist-impression" ? "Artist impression" : "Photograph");

  return (
    <>
      <div className="grid gap-3 md:grid-cols-[2fr_1fr]">
        <button type="button" onClick={() => open(0)} aria-label={`${label(images[0])}. Open gallery for ${name}`} className="relative block aspect-[16/10] w-full overflow-hidden rounded-[22px] bg-emerald-soft">
          <Image src={images[0].src} alt={images[0].alt} unoptimized={images[0].src.startsWith("http") || images[0].src.startsWith("/projects/")} fill priority sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" />
          <span className="absolute bottom-3 left-3 rounded-full bg-ivory/95 px-3 py-1 text-[11px] font-semibold">{label(images[0])}</span>
        </button>
        <div className={`grid gap-3 md:grid-cols-1 ${images.length > 2 ? "grid-cols-2" : "grid-cols-1"}`}>
          {images.slice(1, 3).map((m, n) => (
            <button key={m.src} type="button" onClick={() => open(n + 1)} aria-label={`View image ${n + 2} of ${images.length}`} className="relative block aspect-[16/10] w-full overflow-hidden rounded-[22px] bg-emerald-soft">
              <Image src={m.src} alt={m.alt} unoptimized={m.src.startsWith("http") || m.src.startsWith("/projects/")} fill sizes="(min-width:1024px) 30vw, 50vw" className="object-cover" />
            </button>
          ))}
        </div>
      </div>
      <dialog ref={dialog} className="m-0 h-full max-h-none w-full max-w-none bg-charcoal/95 p-0 backdrop:bg-black" aria-label={`${name} gallery`} onClick={(e) => e.target === dialog.current && dialog.current?.close()}>
        <div className="flex h-full flex-col text-ivory">
          <div className="flex items-center justify-between p-4 text-sm">
            <span>{i + 1} / {images.length} · {label(images[i])}</span>
            <button type="button" onClick={() => dialog.current?.close()} className="rounded-full border border-ivory/40 px-4 py-2">Close</button>
          </div>
          <div className="relative flex-1">
            <Image src={images[i].src} alt={images[i].alt} unoptimized={images[i].src.startsWith("http") || images[i].src.startsWith("/projects/")} fill sizes="100vw" className="object-contain" />
          </div>
          {images.length > 1 && (
            <div className="flex justify-center gap-3 p-4">
              <button type="button" onClick={() => step(-1)} className="rounded-full border border-ivory/40 px-5 py-2">Previous</button>
              <button type="button" onClick={() => step(1)} className="rounded-full border border-ivory/40 px-5 py-2">Next</button>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
