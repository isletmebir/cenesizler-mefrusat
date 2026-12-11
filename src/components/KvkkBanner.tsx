"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

/**
 * İlk girişte sayfanın altında çıkan KVKK bilgilendirme bandı.
 * Seçim tarayıcıda saklanır (yalnızca bu tercih; başka hiçbir bilgi tutulmaz)
 * ve bir daha gösterilmez. Gizli sekme gibi kayıt yapılamayan durumlarda
 * seçim sayfa açık kaldığı sürece hatırlanır.
 */
const KEY = "kvkk-tercih";
const EVENT = "kvkk-tercih-degisti";
let memory: string | null = null;

function read(): string | null {
  try {
    return localStorage.getItem(KEY) ?? memory;
  } catch {
    return memory;
  }
}

function save(value: "kabul" | "red") {
  memory = value;
  try {
    localStorage.setItem(KEY, value);
  } catch {
    /* kayıt yapılamıyorsa bellekteki değer yeter */
  }
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

export default function KvkkBanner() {
  // Sunucuda "gösterme"; tarayıcıda kayıtlı tercih yoksa göster
  const choice = useSyncExternalStore(subscribe, read, () => "sunucu");
  if (choice !== null) return null;

  return (
    <div
      role="region"
      aria-label="Kişisel verilerin korunması bilgilendirmesi"
      className="kvkk-in fixed inset-x-0 bottom-0 z-[60] border-t border-white/10 bg-ink/95 text-white backdrop-blur"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-5 md:flex-row md:items-center md:justify-between md:gap-10">
        <p className="text-sm leading-relaxed text-white/80">
          WhatsApp veya telefon ile bize ilettiğiniz ad, telefon, adres ve ölçü bilgileriniz; teklif, ölçü randevusu ve
          montaj işlemleri için 6698 sayılı KVKK kapsamında saklanır.{" "}
          <Link href="/kvkk" className="whitespace-nowrap text-accent underline underline-offset-4 hover:text-white">
            Aydınlatma Metni
          </Link>
        </p>
        <div className="flex shrink-0 gap-3">
          <button
            type="button"
            onClick={() => save("red")}
            className="flex-1 border border-white/40 px-6 py-3 text-[13px] font-medium tracking-[0.08em] uppercase hover:bg-white hover:text-ink md:flex-none"
          >
            Reddet
          </button>
          <button
            type="button"
            onClick={() => save("kabul")}
            className="flex-1 bg-accent px-6 py-3 text-[13px] font-medium tracking-[0.08em] uppercase hover:bg-bronze md:flex-none"
          >
            Kabul Et
          </button>
        </div>
      </div>
    </div>
  );
}
