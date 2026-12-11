"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

type Item = { slug: string; name: string; short: string; image: StaticImageData };

/**
 * Apple tarzı sabitlenen bölüm: ekran yerinde durur, kaydırdıkça
 * tam ekran ürün fotoğrafları ve yazılar birbirine geçer.
 * Akıcılık için her karede DOM doğrudan güncellenir (React yeniden çizimi yok).
 */
export default function Showcase({ items }: { items: Item[] }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const slides = el.querySelectorAll<HTMLElement>("[data-slide]");
    const captions = el.querySelectorAll<HTMLElement>("[data-caption]");
    const bar = el.querySelector<HTMLElement>("[data-bar]");
    let current = -1;
    let frame = 0;

    const show = (active: number) => {
      slides.forEach((s, i) => {
        s.style.opacity = i === active ? "1" : "0";
        s.style.transform = i === active ? "scale(1)" : "scale(1.08)";
      });
      captions.forEach((c, i) => {
        c.style.opacity = i === active ? "1" : "0";
        c.style.transform = `translateY(${i === active ? 0 : i < active ? -40 : 40}px)`;
        c.style.pointerEvents = i === active ? "auto" : "none";
        c.setAttribute("aria-hidden", String(i !== active));
        c.querySelector("a")?.setAttribute("tabindex", i === active ? "0" : "-1");
      });
    };

    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? Math.min(Math.max(-r.top / total, 0), 1) : 0;
      const active = Math.min(items.length - 1, Math.floor(p * items.length));
      if (active !== current) {
        current = active;
        show(active);
      }
      if (bar) bar.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [items.length]);

  const ease = "ease-[cubic-bezier(.2,.7,.2,1)]";

  return (
    <section ref={ref} className="relative bg-ink" style={{ height: `${items.length * 100}vh` }} aria-label="Öne çıkan ürünler">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {items.map((it, i) => (
          <div
            key={it.slug}
            data-slide
            className={`absolute inset-0 transition-[opacity,transform] duration-[1400ms] ${ease}`}
            style={{ opacity: i === 0 ? 1 : 0, transform: i === 0 ? "scale(1)" : "scale(1.08)" }}
          >
            <Image src={it.image} alt={it.name} fill sizes="100vw" placeholder="blur" className="object-cover" />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-[#22170f]/90 via-[#22170f]/35 to-[#22170f]/25" />

        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-14 text-white sm:pb-20">
          <p className="eyebrow text-accent">Öne çıkanlar</p>

          <div className="relative mt-4 h-56 sm:h-60">
            {items.map((it, i) => (
              <div
                key={it.slug}
                data-caption
                aria-hidden={i !== 0}
                className={`absolute inset-x-0 bottom-0 transition-[opacity,transform] duration-700 ${ease}`}
                style={{ opacity: i === 0 ? 1 : 0, transform: `translateY(${i === 0 ? 0 : 40}px)`, pointerEvents: i === 0 ? "auto" : "none" }}
              >
                <p className="text-sm tracking-[0.1em] text-white/60">
                  {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                </p>
                <h2 className="mt-2 font-heading text-5xl sm:text-7xl lg:text-8xl">{it.name}</h2>
                <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <p className="max-w-md text-white/80">{it.short}</p>
                  <Link
                    href={`/urunler/${it.slug}`}
                    tabIndex={i === 0 ? 0 : -1}
                    className="text-[13px] font-medium tracking-[0.08em] uppercase underline-offset-8 hover:underline"
                  >
                    İncele →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 h-[2px] w-full bg-white/20">
            <div data-bar className="h-full origin-left bg-accent" style={{ transform: "scaleX(0)" }} />
          </div>
        </div>
      </div>
    </section>
  );
}
