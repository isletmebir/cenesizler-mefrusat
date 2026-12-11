"use client";

import { useState } from "react";
import { categories } from "@/data/products";
import { whatsappLink } from "@/data/site";
import { WhatsAppIcon } from "./WhatsAppButton";

// Sunucu gerektirmez: form bilgileri WhatsApp mesajı olarak açılır.
export default function ContactForm() {
  const [form, setForm] = useState({ name: "", product: "", width: "", height: "", note: "" });
  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const lines = [
      "Merhaba, web sitesinden teklif almak istiyorum.",
      form.name && `Ad: ${form.name}`,
      form.product && `Ürün: ${form.product}`,
      (form.width || form.height) && `Ölçü: en ${form.width || "?"} cm × boy ${form.height || "?"} cm`,
      form.note && `Not: ${form.note}`,
    ].filter(Boolean);
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  const input = "w-full border-0 border-b border-line bg-transparent px-0 py-3 outline-none placeholder:text-muted/60 focus:border-ink";
  const label = "eyebrow block text-muted";

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      <div>
        <label htmlFor="name" className={label}>Adınız</label>
        <input id="name" className={input} value={form.name} onChange={set("name")} required />
      </div>
      <div>
        <label htmlFor="product" className={label}>İlgilendiğiniz ürün</label>
        <select id="product" className={input} value={form.product} onChange={set("product")}>
          <option value="">Seçiniz (isteğe bağlı)</option>
          {categories.map((c) => (
            <option key={c.slug} value={c.name}>{c.name}</option>
          ))}
        </select>
      </div>
      <div className="grid grid-cols-2 gap-8">
        <div>
          <label htmlFor="width" className={label}>Pencere eni (cm)</label>
          <input id="width" type="number" min="0" inputMode="numeric" className={input} value={form.width} onChange={set("width")} />
        </div>
        <div>
          <label htmlFor="height" className={label}>Pencere boyu (cm)</label>
          <input id="height" type="number" min="0" inputMode="numeric" className={input} value={form.height} onChange={set("height")} />
        </div>
      </div>
      <div>
        <label htmlFor="note" className={label}>Mesajınız</label>
        <textarea id="note" rows={3} className={input} value={form.note} onChange={set("note")} />
      </div>
      <div>
        <button type="submit" className="inline-flex w-full items-center justify-center gap-2.5 bg-ink px-7 py-4 font-semibold text-white transition-colors hover:bg-bronze">
          <WhatsAppIcon />
          WhatsApp ile Gönder
        </button>
        <p className="mt-4 text-center text-xs text-muted">Ölçüyü bilmiyorsanız boş bırakın; ölçüyü biz alırız.</p>
      </div>
    </form>
  );
}
