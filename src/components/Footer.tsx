import Link from "next/link";
import { categories } from "@/data/products";
import { nav, site, whatsappLink } from "@/data/site";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="mt-auto bg-ink text-white/65">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-14 md:py-20 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo light />
          <p className="mt-6 max-w-xs text-sm leading-relaxed">{site.description}</p>
        </div>

        <FooterCol title="Sayfalar">
          {nav.map((item) => (
            <li key={item.href}><Link href={item.href} className="hover:text-white">{item.label}</Link></li>
          ))}
        </FooterCol>

        <FooterCol title="Koleksiyon">
          {categories.slice(0, 6).map((c) => (
            <li key={c.slug}><Link href={`/urunler/${c.slug}`} className="hover:text-white">{c.name}</Link></li>
          ))}
        </FooterCol>

        <FooterCol title="Mağaza">
          <li>{site.address}</li>
          <li><a href={site.phoneHref} className="hover:text-white">{site.phone}</a></li>
          <li>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp</a>
          </li>
          {site.hours.map((h) => (
            <li key={h.days}>{h.days}: {h.time}</li>
          ))}
        </FooterCol>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 text-xs text-white/40 sm:flex-row sm:justify-between">
          <span>© {site.name}. Tüm hakları saklıdır.</span>
          <Link href="/kvkk" className="hover:text-white">KVKK Aydınlatma Metni</Link>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="eyebrow mb-5 text-bronze-light">{title}</p>
      <ul className="space-y-3 text-sm">{children}</ul>
    </div>
  );
}
