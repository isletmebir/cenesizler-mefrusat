import type { Metadata } from "next";
import fon from "@/assets/images/fon.jpg";
import salon from "@/assets/images/salon-tul-fon.jpg";
import CategoryCard from "@/components/CategoryCard";
import { Reveal } from "@/components/motion";
import { CtaBand, PageHero } from "@/components/ui";
import { categories } from "@/data/products";

export const metadata: Metadata = {
  title: "Ürünler",
  description: "Tül, fon, stor, zebra, jaluzi, plise, dikey perde ve korniş çeşitleri. Çorum'da ölçüye özel dikim.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Koleksiyon"
        title="Ürünlerimiz"
        text="Beğendiğiniz modeli seçin, ölçüsünü biz alalım. Tüm kumaşları mağazamızda yerinde görebilirsiniz."
        image={fon}
      />
      <section className="mx-auto max-w-7xl px-6 py-14 md:py-24">
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 sm:gap-y-14 lg:grid-cols-4">
          {categories.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 4) * 90}>
              <CategoryCard category={c} index={i} />
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand image={salon} />
    </>
  );
}
