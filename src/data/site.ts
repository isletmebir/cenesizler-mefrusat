// Dükkânla ilgili tüm bilgiler burada. "TODO" yazanları gerçek bilgilerle değiştirin.
export const site = {
  name: "Çenesizler Mefruşat",
  city: "Çorum",
  description:
    "Çorum'da tül, fon, stor, zebra, jaluzi ve plise perde. Evinize özel ölçüyle dikim ve montaj.",
  // Yayında GitHub Pages adresi otomatik gelir; alan adı bağlanınca o adres olur
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  phone: "0533 772 35 28",
  phoneHref: "tel:+905337723528",
  whatsapp: "905337723528", // telefonla aynı numara; WhatsApp farklıysa değiştirin
  address: "Yeniyol, Uğur Mumcu Cd. 31/B, 19100 Çorum Merkez/Çorum",
  street: "Yeniyol, Uğur Mumcu Cd. 31/B",
  postalCode: "19100",
  hours: [
    { days: "Pazartesi – Cumartesi", time: "09:00 – 19:00" },
    { days: "Pazar", time: "Kapalı" },
  ],
  // Google Haritalar'daki işletme kaydı (Çenesizler Mefruşat)
  mapsUrl: "https://maps.google.com/?cid=1876155883067747184",
};

export function whatsappLink(message?: string) {
  const text = message ?? `Merhaba, ${site.name} web sitesinden yazıyorum. Bilgi almak istiyorum.`;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const nav = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/urunler", label: "Ürünler" },
  { href: "/galeri", label: "Galeri" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/iletisim", label: "İletişim" },
];
