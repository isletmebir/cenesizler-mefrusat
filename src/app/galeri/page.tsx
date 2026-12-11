import type { Metadata } from "next";
import hero from "@/assets/images/salon-tul-fon.jpg";
import Gallery from "@/components/Gallery";
import { Reveal } from "@/components/motion";
import { CtaBand, PageHero, WhatsAppCta } from "@/components/ui";
import fon from "@/assets/images/fon.jpg";
import { gallery } from "@/data/gallery";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Galeri",
  description: `${site.name} mağazası ve ${site.city}'da yaptığımız perde uygulamalarından fotoğraflar.`,
};

export default function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="Galeri" title="Uygulamalarımız" text="Mağazamızdan ve evlere taktığımız perdelerden kareler." image={hero} />

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        {gallery.length > 0 ? (
          <Gallery images={gallery} />
        ) : (
          <Reveal className="mx-auto max-w-xl py-10 text-center">
            <p className="eyebrow text-bronze">Çok yakında</p>
            <h2 className="mt-4 font-heading text-3xl sm:text-4xl">Fotoğraflar hazırlanıyor</h2>
            <p className="mt-5 leading-relaxed text-muted">
              Uygulama fotoğraflarımızı yakında burada paylaşacağız. Örnek görmek isterseniz WhatsApp&apos;tan yazın, size
              gönderelim.
            </p>
            <div className="mt-8 flex justify-center">
              <WhatsAppCta message="Merhaba, perde uygulama örneklerinizi görmek istiyorum." />
            </div>
          </Reveal>
        )}
      </section>

      <CtaBand image={fon} />
    </>
  );
}
