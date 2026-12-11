import type { MetadataRoute } from "next";
import { categories } from "@/data/products";
import { site } from "@/data/site";

// Statik dışa aktarımda (GitHub Pages) derleme sırasında bir kez üretilir
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/urunler", "/galeri", "/hakkimizda", "/iletisim", "/kvkk", ...categories.map((c) => `/urunler/${c.slug}`)];
  return pages.map((p) => ({ url: `${site.url}${p}/` }));
}
