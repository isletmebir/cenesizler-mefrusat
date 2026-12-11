import type { Metadata } from "next";
import Image from "next/image";
import salonTul from "@/assets/images/hero-salon.jpg";
import keten from "@/assets/images/keten-doku.jpg";
import salon from "@/assets/images/salon-tul-fon.jpg";
import { Reveal } from "@/components/motion";
import { CtaBand, PageHero } from "@/components/ui";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description: `${site.name}, ${site.city}'da ölçüye özel perde dikimi ve montajı yapan perde mağazası.`,
};

const values = [
  { title: "Özen", text: "Her pencereyi ayrı bir proje olarak ele alır, ölçüden montaja kadar titizlikle çalışırız." },
  { title: "Kalite", text: "Uzun ömürlü, dökümü güzel ve kolay bakım gerektiren kumaşlarla çalışırız." },
  { title: "Güven", text: "Net fiyat, zamanında teslim ve satış sonrasında da ulaşabileceğiniz bir mağaza." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="Hakkımızda" title={site.name} text={`${site.city}'da evlere ve iş yerlerine ölçüye özel perde.`} image={keten} />

      {/* TODO: Dükkânın kendi hikâyesiyle değiştirin (kuruluş yılı, aile işletmesi vb.) */}
      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-16 md:py-28 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
        <Reveal y={0}>
          <div className="relative aspect-[4/3] overflow-hidden bg-stone sm:aspect-[3/4]">
            <Image src={salonTul} alt="Tül perdeden gün ışığı alan salon" fill placeholder="blur" sizes="(min-width: 1024px) 40vw, 100vw" className="reveal-zoom object-cover" />
          </div>
        </Reveal>

        <Reveal delay={150} className="lg:pt-10">
          <p className="eyebrow text-bronze">Hikâyemiz</p>
          <p className="mt-6 font-heading text-2xl leading-[1.35] sm:text-3xl">
            Bir perde, bir odanın havasını baştan değiştirir. Biz de her pencere için doğru perdeyi bulmayı iş edindik.
          </p>
          <div className="mt-10 space-y-6 leading-relaxed text-muted">
            <p>
              {site.name} olarak tül, fon, stor, zebra, jaluzi ve plise perdede geniş bir kumaş ve model seçkisi
              sunuyoruz. Mağazamızda kumaşları yerinde görebilir, dokunabilir ve renkleri karşılaştırabilirsiniz.
            </p>
            <p>
              Pencerelerinizin ölçüsünü yerinde alıyor, seçtiğiniz kumaşı ölçüsüne göre hazırlıyor ve montajını
              yapıyoruz. Amacımız, her evin kendine yakışan perdeye kavuşması.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="border-t border-line bg-paper">
        <div className="mx-auto grid max-w-7xl md:grid-cols-3">
          {values.map((v, i) => (
            <div key={v.title} className={`px-6 py-8 md:px-10 md:py-16 ${i > 0 ? "border-t border-line md:border-t-0 md:border-l" : ""}`}>
              <Reveal delay={i * 120}>
                <h3 className="font-heading text-2xl">{v.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted">{v.text}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <CtaBand image={salon} />
    </>
  );
}
