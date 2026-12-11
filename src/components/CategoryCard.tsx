import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/data/products";

export default function CategoryCard({ category, index }: { category: Category; index?: number }) {
  return (
    <Link href={`/urunler/${category.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-stone">
        <Image
          src={category.image}
          alt={category.name}
          fill
          placeholder="blur"
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="reveal-zoom object-cover group-hover:opacity-90"
        />
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-4 border-b border-line pb-3 sm:mt-5 sm:pb-4">
        <h3 className="font-heading text-base sm:text-xl">{category.name}</h3>
        {index !== undefined && <span className="eyebrow hidden text-muted sm:inline">{String(index + 1).padStart(2, "0")}</span>}
      </div>
      <p className="mt-2 text-xs leading-relaxed text-muted sm:mt-3 sm:text-sm">{category.short}</p>
    </Link>
  );
}
