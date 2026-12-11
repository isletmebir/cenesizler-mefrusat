import Image from "next/image";
import tulCam from "@/assets/images/hero-tul-cam.jpg";
import hero from "@/assets/images/fon.jpg";
import keten from "@/assets/images/keten-doku.jpg";
import salon from "@/assets/images/salon-tul-fon.jpg";
import CategoryCard from "@/components/CategoryCard";
import { Reveal, ScrollFx, ScrollText } from "@/components/motion";
import Showcase from "@/components/Showcase";
import { ArrowLink, ButtonLink, CtaBand, SectionHeading, WhatsAppCta } from "@/components/ui";
import { categories } from "@/data/products";
import { site } from "@/data/site";

const heroLabels = ["Ücretsiz ölçü ve keşif", "Ölçüye özel dikim", "Profesyonel montaj"];

// Uydurma rakam yok: hepsi sitedeki bilgilere dayanıyor
const facts = [
  { value: `${categories.length}`, label: "Ürün grubu" },
  { value: "Ücretsiz", label: "Ölçü ve keşif" },
  { value: "%100", label: "Ölçüye özel dikim" },
  { value: "Yerinde", label: "Montaj hizmeti" },
];

const steps = [
  { title: "İletişim", text: "WhatsApp, telefon ya da mağazamız üzerinden bize ulaşın." },
  { title: "Ölçü", text: "Randevu gününde pencerelerinizin ölçüsünü yerinde alalım." },
  { title: "Seçim", text: "Kumaş, renk ve modeli numuneler üzerinden birlikte seçelim." },
  { title: "Montaj", text: "Perdeniz dikilir ve evinize özenle takılır." },
];

// Sabitlenen bölümde sırayla gösterilecek ürünler
const showcase = categories.slice(0, 4).map(({ slug, name, short, image }) => ({ slug, name, short, image }));

export default function Home() {
  return (
    <>
      {/* Giriş: kaydırdıkça görsel büyür, yazılar yukarı kayıp kaybolur */}
      <section className="relative isolate flex h-[100svh] min-h-[640px] max-h-[920px] flex-col overflow-hidden bg-ink text-white">
        <ScrollFx kind="bg" className="absolute inset-0 -z-20">
          <Image
            src={hero}
            alt="Pencerenin iki yanında toplanmış bej fon perdeler"
            fill
            priority
            placeholder="blur"
            sizes="100vw"
            className="object-cover"
          />
        </ScrollFx>
        <div className="absolute inset-0 -z-10 bg-[#3a2a20]/60" />

        <ScrollFx kind="content" className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 pt-24 pb-10 sm:pb-0">
          <Reveal y={30}>
            <p className="eyebrow text-accent">{site.city} · Ölçüye özel perde</p>
          </Reveal>
          <h1 className="mt-5 font-heading text-[2.6rem] sm:text-7xl lg:text-[6.5rem]">
            <Reveal as="span" delay={120} y={60}>Işığa yakışan</Reveal>
            <Reveal as="span" delay={260} y={60} className="sm:pl-[18%] lg:pl-[30%]">özel perdeler</Reveal>
          </h1>
          <Reveal delay={420} y={30} className="mt-8 max-w-md sm:ml-[8%]">
            <p className="text-[15px] leading-7 text-white/80">
              Tül, fon, stor ve zebra perdede seçkin kumaşlar. Pencerenizi yerinde ölçüyor, ölçüsüne göre dikiyor ve
              özenle takıyoruz.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <WhatsAppCta label="Ücretsiz Ölçü İsteyin" variant="accent" />
              <ArrowLink href="/urunler" light>Koleksiyon</ArrowLink>
            </div>
          </Reveal>
        </ScrollFx>

        <div className="mx-auto w-full max-w-7xl px-6">
          <Reveal delay={600} y={20}>
            <ul className="hidden justify-between gap-4 border-t border-white/20 py-5 text-sm text-white/80 sm:flex">
              {heroLabels.map((l) => <li key={l}>{l}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Kaydırdıkça aydınlanan cümle */}
      <section className="mx-auto max-w-5xl px-6 py-24 md:py-40">
        <ScrollText
          className="font-heading text-3xl leading-[1.25] sm:text-5xl sm:leading-[1.15]"
          text="Her pencere farklıdır. Bu yüzden her perdeyi ölçüsüne göre, tek tek hazırlıyor ve evinize özenle takıyoruz."
        />
      </section>

      {/* Hakkımızda */}
      <section className="mx-auto max-w-7xl px-6 pb-16 md:pb-24">
        <div className="grid items-start gap-10 md:grid-cols-[260px_1fr_1fr] lg:gap-16">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden bg-stone md:aspect-[3/4]">
              <Image src={tulCam} alt="Pencere camından ışık alan tül perde" fill placeholder="blur" sizes="(min-width: 768px) 260px, 100vw" className="reveal-zoom object-cover" />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <p className="eyebrow text-bronze">Hakkımızda</p>
            <h2 className="mt-4 font-heading text-4xl sm:text-5xl">Pencerenize özel, ölçüsünde perde</h2>
          </Reveal>
          <Reveal delay={240} className="md:pt-8">
            <p className="leading-7 text-muted">
              {site.name} olarak {site.city}&apos;da evlere ve iş yerlerine perde hazırlıyoruz. Kumaşları mağazamızda
              yerinde görebilir, ölçü için ekibimizi evinize çağırabilirsiniz. Her perde, pencerenizin ölçüsüne ve
              zevkinize göre dikilir.
            </p>
            <div className="mt-8">
              <ArrowLink href="/hakkimizda">Bizi tanıyın</ArrowLink>
            </div>
          </Reveal>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-y-10 border-t border-line pt-10 md:grid-cols-4">
          {facts.map((f, i) => (
            <Reveal key={f.label} delay={i * 100}>
              <dt className="sr-only">{f.label}</dt>
              <dd className="font-heading text-4xl text-ink sm:text-5xl">{f.value}</dd>
              <dd className="mt-2 text-sm text-muted">{f.label}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* Sabitlenen bölüm: kaydırdıkça ürünler birbirine geçer */}
      <Showcase items={showcase} />

      {/* Koleksiyon */}
      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Koleksiyon" title="Tüm ürünlerimiz" />
            <Reveal className="-mt-4 mb-10 shrink-0 md:mt-0 md:mb-14"><ArrowLink href="/urunler">Ürünler sayfası</ArrowLink></Reveal>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 sm:gap-y-14 lg:grid-cols-4">
            {categories.map((c, i) => (
              <Reveal key={c.slug} delay={(i % 4) * 90}>
                <CategoryCard category={c} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mağaza daveti */}
      <section className="bg-stone">
        <div className="mx-auto grid max-w-7xl items-center md:grid-cols-2">
          <Reveal y={0} className="h-full">
            <div className="relative aspect-[4/3] overflow-hidden md:aspect-auto md:h-full md:min-h-[600px]">
              <Image src={keten} alt="Keten perde kumaşı" fill placeholder="blur" sizes="(min-width: 768px) 50vw, 100vw" className="reveal-zoom object-cover" />
            </div>
          </Reveal>
          <Reveal delay={150} className="px-6 py-14 md:px-16 md:py-20 lg:px-20">
            <p className="eyebrow text-bronze">Mağazamız</p>
            <h2 className="mt-4 font-heading text-4xl sm:text-5xl">Kumaşa dokunun, farkı görün</h2>
            <p className="mt-6 leading-7 text-muted">
              Geniş kumaş ve renk seçkimizi mağazamızda yerinde inceleyebilirsiniz. Işık geçirgenliğini, dokusunu ve
              dökümünü görerek seçim yapmak, doğru perdeye ulaşmanın en kolay yolu.
            </p>
            <dl className="mt-10 grid gap-6 border-t border-line pt-8 text-sm sm:grid-cols-2">
              <div>
                <dt className="eyebrow text-muted">Adres</dt>
                <dd className="mt-2">{site.address}</dd>
              </div>
              <div>
                <dt className="eyebrow text-muted">Çalışma saatleri</dt>
                {site.hours.map((h) => <dd key={h.days} className="mt-2">{h.days}: {h.time}</dd>)}
              </div>
            </dl>
            <div className="mt-10">
              <ButtonLink href="/iletisim">Yol tarifi ve iletişim</ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Süreç */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <SectionHeading eyebrow="Süreç" title="Dört adımda yeni perdeniz" />
        <ol className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 120} className="border-t border-line pt-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-bronze text-sm text-white">{i + 1}</span>
                <h3 className="mt-5 font-heading text-2xl">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <CtaBand image={salon} />
    </>
  );
}
