import type { Metadata } from "next";
import { Jost } from "next/font/google";
import KvkkBanner from "@/components/KvkkBanner";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { site } from "@/data/site";
import "./globals.css";

const jost = Jost({ variable: "--font-jost", subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.city} Perde Mağazası`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: { siteName: site.name, locale: "tr_TR", type: "website" },
};

// Google'ın işletmeyi tanıması için yerel işletme bilgisi
const localBusiness = {
  "@context": "https://schema.org",
  "@type": "HomeGoodsStore",
  name: site.name,
  description: site.description,
  url: site.url,
  telephone: site.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.street,
    postalCode: site.postalCode,
    addressLocality: site.city,
    addressCountry: "TR",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "19:00",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={`${jost.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        {/* JS varsa animasyonlar için içerik başta gizlenir. Animasyon kodu 4 sn içinde
            hazır olmazsa (hata, yavaş bağlantı) gizleme kaldırılır; içerik asla kaybolmaz. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "var d=document.documentElement;d.classList.add('js');setTimeout(function(){if(!d.hasAttribute('data-motion'))d.classList.remove('js')},4000)",
          }}
        />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness).replace(/</g, "\\u003c") }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
        <KvkkBanner />
      </body>
    </html>
  );
}
