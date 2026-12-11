"use client";

import { useEffect, useRef, useState } from "react";

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Ekrana girince aşağıdan yumuşakça beliren kapsayıcı.
 * İçindeki `.reveal-zoom` görseller de hafifçe yakınlaşarak açılır.
 * JS çalışmazsa içerik zaten görünür (gizleme yalnızca html.js varken yapılır).
 */
export function Reveal({
  children,
  delay = 0,
  y = 40,
  className = "",
  as: Tag = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "span";
}) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    // desteklenmiyorsa "hazır" denmez; layout'taki emniyet 4 sn sonra içeriği gösterir
    if (!el || typeof IntersectionObserver === "undefined") return;
    document.documentElement.setAttribute("data-motion", "");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as React.Ref<HTMLDivElement & HTMLSpanElement>}
      className={`reveal ${Tag === "span" ? "block" : ""} ${shown ? "is-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms`, ["--reveal-y" as string]: `${y}px` }}
    >
      {children}
    </Tag>
  );
}

/**
 * Sayfanın en üstündeki bölüm için kaydırmaya bağlı efekt.
 * "bg": görsel yavaşça aşağı kayar ve büyür (parallax)
 * "content": yazılar yukarı kayarak kaybolur
 */
export function ScrollFx({ kind, children, className = "" }: { kind: "bg" | "content"; children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const p = Math.min(Math.max(window.scrollY / window.innerHeight, 0), 1);
      if (kind === "bg") {
        el.style.transform = `translate3d(0, ${p * 22}%, 0) scale(${1 + p * 0.12})`;
      } else {
        el.style.opacity = String(Math.max(1 - p * 1.6, 0));
        el.style.transform = `translate3d(0, ${-p * 110}px, 0)`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [kind]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}

/** Kaydırdıkça kelimeleri tek tek aydınlanan büyük cümle */
export function ScrollText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [progress, setProgress] = useState(1);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // metin ekranın %85'ine geldiğinde başlar, ortasını geçince tamamlanır
      const p = (vh * 0.85 - r.top) / (r.height + vh * 0.35);
      setProgress(Math.min(Math.max(p, 0), 1));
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
  }, []);

  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <span
          key={i}
          className="transition-opacity duration-300"
          style={{ opacity: Math.min(Math.max(progress * words.length * 1.15 - i, 0.15), 1) }}
        >
          {w}{" "}
        </span>
      ))}
    </p>
  );
}
