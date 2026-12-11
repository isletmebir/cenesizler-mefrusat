"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav, site, whatsappLink } from "@/data/site";
import Logo from "./Logo";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  // Ana sayfada fotoğrafın üzerinde şeffaf, diğer sayfalarda koyu zemin
  const overlay = pathname === "/";

  return (
    <header
      className={`inset-x-0 top-0 z-40 text-white ${
        overlay ? "absolute border-b border-white/15" : "sticky bg-ink"
      } ${open ? "bg-ink" : ""}`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Logo light onClick={() => setOpen(false)} />

        <nav className="hidden items-center gap-9 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-[13px] tracking-[0.08em] uppercase ${isActive(item.href) ? "text-accent" : "text-white/85 hover:text-white"}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={whatsappLink("Merhaba, ücretsiz ölçü randevusu almak istiyorum.")}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden bg-accent px-5 py-2.5 text-[13px] font-medium tracking-[0.08em] text-white uppercase hover:bg-bronze sm:inline-block"
          >
            Ücretsiz Ölçü
          </a>
          <button
            type="button"
            className="p-2 lg:hidden"
            aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M3 8h18M3 16h18" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-ink px-6 pb-8 lg:hidden">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`block border-b border-white/10 py-4 text-lg tracking-[0.08em] uppercase ${isActive(item.href) ? "text-accent" : ""}`}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={whatsappLink("Merhaba, ücretsiz ölçü randevusu almak istiyorum.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 block bg-accent py-4 text-center text-sm font-medium tracking-[0.08em] uppercase"
          >
            Ücretsiz Ölçü
          </a>
          <a href={site.phoneHref} className="mt-4 block text-center text-sm text-white/60">{site.phone}</a>
        </nav>
      )}
    </header>
  );
}
