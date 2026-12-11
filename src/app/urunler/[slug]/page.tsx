import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import CategoryCard from "@/components/CategoryCard";
import { Reveal } from "@/components/motion";
import { ButtonLink, WhatsAppCta } from "@/components/ui";
import { categories, getCategory } from "@/data/products";
import { site } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return { title: `${category.name} ${site.city}`, description: category.description };
}

export default function CategoryPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-[80vh]" />}>
      <CategoryContent params={params} />
    </Suspense>
  );
}

async function CategoryContent({ params }: Props) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const others = categories.filter((c) => c.slug !== category.slug).slice(0, 4);

  return (
    <>
      <section className="mx-auto grid max-w-7xl gap-12 px-6 pt-6 pb-16 md:pt-10 md:pb-24 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <Reveal y={0} className="lg:sticky lg:top-28 lg:self-start">
          <div className="relative aspect-[4/3] overflow-hidden bg-stone sm:aspect-[4/5]">
            <Image src={category.image} alt={category.name} fill priority placeholder="blur" sizes="(min-width: 1024px) 55vw, 100vw" className="reveal-zoom object-cover" />
          </div>
        </Reveal>

        <Reveal delay={150} className="lg:pt-6">
          <nav className="eyebrow text-muted">
            <Link href="/urunler" className="hover:text-ink">Ürünler</Link>
            <span className="mx-3">/</span>
            <span className="text-ink">{category.name}</span>
          </nav>

          <h1 className="mt-6 font-heading text-4xl leading-[1.1] sm:text-5xl">{category.name}</h1>
          <p className="mt-5 leading-relaxed text-muted sm:text-lg">{category.description}</p>

          <div className="mt-12 border-t border-line">
            <Detail title="Özellikler">
              <ul className="space-y-3">
                {category.features.map((f) => (
                  <li key={f} className="flex gap-4">
                    <span className="mt-2.5 h-px w-4 shrink-0 bg-bronze" />
                    {f}
                  </li>
                ))}
              </ul>
            </Detail>
            <Detail title="Kullanım alanları">{category.rooms.join(" · ")}</Detail>
            <Detail title="Fiyatlandırma">
              Fiyat; pencere ölçüsüne, seçilen kumaşa ve modele göre belirlenir. Ölçülerinizi gönderin ya da
              ücretsiz ölçü randevusu alın, size net fiyat verelim.
            </Detail>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <WhatsAppCta label="Fiyat Sorun" message={`Merhaba, ${category.name} için fiyat bilgisi almak istiyorum. Pencere ölçüm: `} />
            <ButtonLink href="/iletisim" variant="outline">Ölçü randevusu</ButtonLink>
          </div>
        </Reveal>
      </section>

      <section className="border-t border-line bg-paper">
        <div className="mx-auto max-w-7xl px-6 py-14 md:py-24">
          <h2 className="mb-10 font-heading text-3xl sm:text-4xl">Diğer ürünler</h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 sm:gap-y-14 lg:grid-cols-4">
            {others.map((c, i) => (
              <Reveal key={c.slug} delay={i * 90}>
                <CategoryCard category={c} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Detail({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-3 border-b border-line py-7 sm:grid-cols-[180px_1fr]">
      <h2 className="eyebrow pt-1 text-muted">{title}</h2>
      <div className="leading-relaxed">{children}</div>
    </div>
  );
}
