"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { GalleryImage } from "@/data/gallery";
import { Reveal } from "./motion";

export default function Gallery({ images }: { images: GalleryImage[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);

  const go = useCallback(
    (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
    // açıkken arkadaki sayfa kaymasın
    document.documentElement.style.overflow = open === null ? "" : "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go]);

  const current = open === null ? null : images[open];

  return (
    <>
      <ul className="columns-2 gap-3 sm:gap-5 lg:columns-3">
        {images.map((img, i) => (
          <li key={img.src} className="mb-3 break-inside-avoid sm:mb-5">
            <Reveal delay={(i % 3) * 90}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group relative block w-full overflow-hidden bg-stone"
                aria-label={`${img.alt} — büyüt`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  className="reveal-zoom h-auto w-full transition-[filter] duration-500 group-hover:brightness-90"
                />
              </button>
            </Reveal>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && setOpen(null)}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
        className="m-0 h-full max-h-none w-full max-w-none bg-[#1b120c]/95 p-0 text-white backdrop:bg-black/60"
      >
        {current && (
          <div className="relative flex h-full w-full items-center justify-center p-4 sm:p-16" onClick={(e) => e.target === e.currentTarget && setOpen(null)}>
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              sizes="100vw"
              className="max-h-full w-auto max-w-full object-contain"
            />
            <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm tracking-[0.1em] text-white/70">
              {open! + 1} / {images.length}
            </p>
            <button type="button" onClick={() => setOpen(null)} className="absolute top-4 right-4 p-3 text-3xl leading-none text-white/80 hover:text-white" aria-label="Kapat">
              ×
            </button>
            {images.length > 1 && (
              <>
                <button type="button" onClick={() => go(-1)} className="absolute left-2 top-1/2 hidden -translate-y-1/2 p-4 text-3xl text-white/70 hover:text-white sm:block" aria-label="Önceki fotoğraf">
                  ←
                </button>
                <button type="button" onClick={() => go(1)} className="absolute right-2 top-1/2 hidden -translate-y-1/2 p-4 text-3xl text-white/70 hover:text-white sm:block" aria-label="Sonraki fotoğraf">
                  →
                </button>
              </>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
