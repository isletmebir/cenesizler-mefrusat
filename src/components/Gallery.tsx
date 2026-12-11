"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { GalleryImage } from "@/data/gallery";
import { Reveal } from "./motion";

// Oklar: telefonda fotoğrafın üstünde de seçilebilsin diye yarı saydam yuvarlak zemin
const arrow =
  "absolute top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-xl text-white/90 backdrop-blur-sm transition-colors hover:bg-black/70 hover:text-white sm:h-14 sm:w-14 sm:bg-transparent sm:text-3xl sm:backdrop-blur-none";

export default function Gallery({ images }: { images: GalleryImage[] }) {
  const [open, setOpen] = useState<number | null>(null);
  // geçiş yönü: 1 sonraki (sağdan gelir), -1 önceki (soldan gelir), 0 ilk açılış
  const [dir, setDir] = useState<1 | -1 | 0>(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);

  const go = useCallback(
    (d: 1 | -1) => {
      setDir(d);
      setOpen((i) => (i === null ? i : (i + d + images.length) % images.length));
    },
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
      <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
        {images.map((img, i) => (
          <li key={img.src}>
            <Reveal delay={(i % 3) * 90}>
              <button
                type="button"
                onClick={() => {
                  setDir(0);
                  setOpen(i);
                }}
                className="group relative block aspect-[4/5] w-full overflow-hidden bg-stone"
                aria-label={`${img.alt} — büyüt`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  className="reveal-zoom object-cover transition-[filter] duration-500 group-hover:brightness-90"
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
            <figure
              key={`${current.src}-${dir}`}
              className={`flex h-full max-w-full flex-col items-center justify-center ${dir === 1 ? "lb-next" : dir === -1 ? "lb-prev" : "lb-open"}`}
            >
              <Image
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
                sizes="100vw"
                className="min-h-0 w-auto max-w-full shrink object-contain"
              />
              <figcaption className="mt-3 flex shrink-0 items-baseline gap-3 text-center text-[13px] text-white/75">
                <span>{current.alt}</span>
                <span className="text-xs tracking-[0.1em] text-white/45">
                  {open! + 1} / {images.length}
                </span>
              </figcaption>
            </figure>
            <button type="button" onClick={() => setOpen(null)} className="absolute top-4 right-4 p-3 text-3xl leading-none text-white/80 hover:text-white" aria-label="Kapat">
              ×
            </button>
            {images.length > 1 && (
              <>
                <button type="button" onClick={() => go(-1)} className={`${arrow} left-2 sm:left-4`} aria-label="Önceki fotoğraf">
                  ←
                </button>
                <button type="button" onClick={() => go(1)} className={`${arrow} right-2 sm:right-4`} aria-label="Sonraki fotoğraf">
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
