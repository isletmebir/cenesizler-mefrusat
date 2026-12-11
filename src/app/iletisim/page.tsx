import type { Metadata } from "next";
import tul from "@/assets/images/tul.jpg";
import ContactForm from "@/components/ContactForm";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/ui";
import { site, whatsappLink } from "@/data/site";

export const metadata: Metadata = {
  title: "İletişim",
  description: `${site.name} iletişim bilgileri, adres ve çalışma saatleri. Ücretsiz ölçü ve teklif için bize ulaşın.`,
};

export default function ContactPage() {
  const rows = [
    { label: "Adres", value: site.address, href: site.mapsUrl },
    { label: "Telefon", value: site.phone, href: site.phoneHref },
    { label: "WhatsApp", value: "Mesaj gönderin", href: whatsappLink() },
  ];

  return (
    <>
      <PageHero eyebrow="İletişim" title="Bize ulaşın" text="Ölçü, fiyat veya model hakkındaki sorularınız için buradayız." image={tul} />
      <section className="mx-auto grid max-w-7xl gap-14 px-6 lg:gap-20 py-16 md:py-28 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <h2 className="font-heading text-3xl sm:text-4xl">Mağazamız</h2>
          <dl className="mt-10 border-t border-line">
            {rows.map((r) => (
              <div key={r.label} className="grid gap-2 border-b border-line py-6 sm:grid-cols-[140px_1fr]">
                <dt className="eyebrow pt-1 text-muted">{r.label}</dt>
                <dd>
                  <a href={r.href} target={r.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="hover:text-bronze">
                    {r.value}
                  </a>
                </dd>
              </div>
            ))}
            <div className="grid gap-2 border-b border-line py-6 sm:grid-cols-[140px_1fr]">
              <dt className="eyebrow pt-1 text-muted">Saatler</dt>
              <dd className="space-y-1">
                {site.hours.map((h) => <p key={h.days}>{h.days}: {h.time}</p>)}
              </dd>
            </div>
          </dl>
          <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-10 inline-flex border border-ink px-7 py-3.5 text-sm font-semibold hover:bg-ink hover:text-white">
            Haritada göster
          </a>
        </Reveal>

        <Reveal delay={150} className="-mx-6 bg-paper p-6 sm:mx-0 sm:p-12">
          <p className="eyebrow text-bronze">Teklif formu</p>
          <h2 className="mt-3 mb-10 font-heading text-3xl sm:text-4xl">Pencereniz için fiyat alın</h2>
          <ContactForm />
        </Reveal>
      </section>
    </>
  );
}
