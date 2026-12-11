import type { StaticImageData } from "next/image";
import tul from "@/assets/images/tul.jpg";
import fon from "@/assets/images/fon.jpg";
import stor from "@/assets/images/stor.jpg";
import zebra from "@/assets/images/zebra.jpg";
import jaluzi from "@/assets/images/jaluzi.jpg";
import plise from "@/assets/images/plise.jpg";
import dikey from "@/assets/images/dikey.jpg";
import kornis from "@/assets/images/kornis.jpg";

// Ürün grupları. Görseller şimdilik Unsplash'tan yer tutucu; dükkânın kendi fotoğraflarıyla değiştirilecek.
export type Category = {
  slug: string;
  name: string;
  short: string;
  description: string;
  features: string[];
  rooms: string[];
  image: StaticImageData;
};

export const categories: Category[] = [
  {
    slug: "tul-perde",
    name: "Tül Perde",
    short: "Işığı yumuşatan, odaya ferahlık katan hafif kumaşlar.",
    description:
      "Tül perdeler gün ışığını içeri alırken dışarıdan görünürlüğü azaltır. Düz, desenli, keten görünümlü ve işlemeli seçenekleri pencerenizin ölçüsüne göre dikiyoruz.",
    features: ["Düz, desenli ve keten görünümlü seçenekler", "Pencere ölçüsüne göre pile oranı", "Kurşunlu veya kurşunsuz etek"],
    rooms: ["Salon", "Yatak odası", "Mutfak"],
    image: tul,
  },
  {
    slug: "fon-perde",
    name: "Fon Perde",
    short: "Kalın dokulu, şık ve karartma seçenekli modeller.",
    description:
      "Fon perdeler tülün iki yanında odaya renk ve doku katar. Kadife, keten, jakarlı ve karartma (blackout) kumaşlarda geniş renk seçeneği sunuyoruz.",
    features: ["Kadife, keten, jakarlı kumaşlar", "Karartma (blackout) seçeneği", "Tül ile uyumlu renk seçimi"],
    rooms: ["Salon", "Yatak odası", "Çocuk odası"],
    image: fon,
  },
  {
    slug: "stor-perde",
    name: "Stor Perde",
    short: "Sade, kullanışlı ve modern pencere çözümü.",
    description:
      "Stor perdeler yukarı sarılarak açılır, az yer kaplar ve kolay temizlenir. Işık geçiren, yarı karartma ve tam karartma kumaş seçenekleri mevcuttur.",
    features: ["Zincirli veya yaylı mekanizma", "Işık geçiren ve karartma kumaşlar", "Pencere içine veya üstüne montaj"],
    rooms: ["Mutfak", "Banyo", "Ofis"],
    image: stor,
  },
  {
    slug: "zebra-perde",
    name: "Zebra Perde",
    short: "Çift katlı yapıyla ışığı istediğiniz kadar ayarlayın.",
    description:
      "Zebra perdeler şeffaf ve opak bantların üst üste kaydırılmasıyla ışık ayarı sağlar. Modern görünümü ve kolay kullanımıyla en çok tercih edilen modellerdendir.",
    features: ["Hassas ışık ayarı", "Çok sayıda renk ve doku", "Kolay temizlik"],
    rooms: ["Salon", "Ofis", "Çalışma odası"],
    image: zebra,
  },
  {
    slug: "jaluzi-perde",
    name: "Jaluzi Perde",
    short: "Alüminyum ve ahşap lamellerle dayanıklı çözüm.",
    description:
      "Jaluzi perdelerde lameller döndürülerek ışık ve görünürlük kontrol edilir. Alüminyum ve ahşap seçenekleriyle nemli alanlarda da rahatlıkla kullanılabilir.",
    features: ["Alüminyum ve ahşap lamel", "Neme dayanıklı seçenekler", "Lamel açısıyla ışık kontrolü"],
    rooms: ["Banyo", "Mutfak", "Ofis"],
    image: jaluzi,
  },
  {
    slug: "plise-perde",
    name: "Plise Perde",
    short: "Akordeon katlı, cam balkon ve çatı pencereleri için.",
    description:
      "Plise perdeler akordeon gibi katlanan kumaşlardan oluşur. Cam balkon, çatı pencereleri ve standart dışı pencereler için idealdir; aşağıdan ve yukarıdan açılabilir.",
    features: ["Cam balkonlara uygun", "Yukarıdan ve aşağıdan açılım", "Özel ölçülü pencerelere uyum"],
    rooms: ["Cam balkon", "Çatı katı", "Kış bahçesi"],
    image: plise,
  },
  {
    slug: "dikey-perde",
    name: "Dikey Perde",
    short: "Geniş pencere ve ofisler için dikey lamelli sistem.",
    description:
      "Dikey (vertikal) perdeler geniş camlarda ve iş yerlerinde pratik bir çözüm sunar. Lameller döndürülerek ışık ayarlanır, yana toplanarak tamamen açılır.",
    features: ["Geniş camlara uygun", "Lamel döndürerek ışık ayarı", "İş yerleri için pratik"],
    rooms: ["Ofis", "Mağaza", "Geniş salon"],
    image: dikey,
  },
  {
    slug: "kornis-ve-aksesuar",
    name: "Korniş ve Aksesuar",
    short: "Rustik, ray ve tavan kornişleri, bağlama ve aksesuarlar.",
    description:
      "Perdenizi tamamlayan rustik borular, ray sistemleri, tavan kornişleri, perde bağları ve aksesuarlar. Perdeyle birlikte montajını yapıyoruz.",
    features: ["Rustik ve ray korniş", "Tavan ve duvar montajı", "Bağlama ve aksesuarlar"],
    rooms: ["Tüm odalar"],
    image: kornis,
  },
];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}
