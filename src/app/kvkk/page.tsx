import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni",
  description: `${site.name} kişisel verilerin korunması ve işlenmesi hakkında aydınlatma metni.`,
};

// TODO: Yayından önce bir avukat veya mali müşavire kontrol ettirin.
// Vergi/kimlik bilgileri, saklama süreleri ve e-posta adresi işletmeye göre güncellenmelidir.
export default function KvkkPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      <p className="eyebrow text-bronze">Kişisel verilerin korunması</p>
      <h1 className="mt-4 font-heading text-4xl sm:text-5xl">KVKK Aydınlatma Metni</h1>

      <div className="mt-12 space-y-10 leading-7 text-muted [&_h2]:mb-3 [&_h2]:font-heading [&_h2]:text-2xl [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-ink [&_ul]:space-y-1">
        <section>
          <h2>1. Veri sorumlusu</h2>
          <p>
            6698 sayılı Kişisel Verilerin Korunması Kanunu (&quot;KVKK&quot;) uyarınca kişisel verileriniz, veri sorumlusu
            sıfatıyla <strong>{site.name}</strong> ({site.address}) tarafından aşağıda açıklanan kapsamda işlenmektedir.
          </p>
        </section>

        <section>
          <h2>2. İşlenen kişisel veriler</h2>
          <p>WhatsApp, telefon veya mağazamız aracılığıyla bizimle paylaştığınız:</p>
          <ul className="mt-3">
            <li>Kimlik bilgisi: ad, soyad</li>
            <li>İletişim bilgisi: telefon numarası, adres</li>
            <li>Talep bilgisi: pencere ölçüleri, ürün ve kumaş tercihleri, mesaj içerikleri, fotoğraflar</li>
          </ul>
          <p className="mt-3">
            Web sitemiz çerez veya ziyaretçi takip aracı kullanmaz. Sitedeki teklif formu bilgilerinizi kaydetmez; yalnızca
            yazdıklarınızla hazırlanmış bir WhatsApp mesajı açar.
          </p>
        </section>

        <section>
          <h2>3. İşleme amaçları</h2>
          <ul>
            <li>Fiyat teklifi hazırlanması ve sorularınızın yanıtlanması</li>
            <li>Ölçü ve keşif randevusunun planlanması</li>
            <li>Siparişin hazırlanması, teslimatı ve montajı</li>
            <li>Satış sonrası destek ile yasal saklama ve fatura yükümlülüklerinin yerine getirilmesi</li>
          </ul>
        </section>

        <section>
          <h2>4. Hukuki sebep ve toplama yöntemi</h2>
          <p>
            Verileriniz; WhatsApp, telefon ve mağaza görüşmeleri yoluyla, KVKK madde 5/2-c (bir sözleşmenin kurulması veya
            ifası için gerekli olması), 5/2-ç (hukuki yükümlülüğün yerine getirilmesi) ve 5/2-f (meşru menfaat) hukuki
            sebeplerine dayanılarak işlenir.
          </p>
        </section>

        <section>
          <h2>5. Aktarım</h2>
          <p>
            Verileriniz yalnızca yukarıdaki amaçlarla sınırlı olarak ve gerektiğinde montaj veya kargo hizmeti aldığımız
            iş ortaklarımıza ve yasal olarak yetkili kamu kurumlarına aktarılabilir. WhatsApp üzerinden yapılan
            yazışmalar, hizmet sağlayıcısı WhatsApp (Meta) altyapısında işlenir; bu hizmeti kullanmayı tercih
            ettiğinizde verileriniz söz konusu sağlayıcının yurt dışındaki sunucularında da bulunabilir.
          </p>
        </section>

        <section>
          <h2>6. Saklama süresi</h2>
          <p>
            Verileriniz işleme amacının gerektirdiği süre boyunca ve ilgili mevzuatta öngörülen yasal saklama süreleri
            kadar saklanır; süre sonunda silinir, yok edilir veya anonim hale getirilir.
          </p>
        </section>

        <section>
          <h2>7. Haklarınız</h2>
          <p>KVKK madde 11 uyarınca; kişisel verilerinizin</p>
          <ul className="mt-3">
            <li>işlenip işlenmediğini öğrenme ve işlenmişse bilgi talep etme,</li>
            <li>işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme,</li>
            <li>aktarıldığı üçüncü kişileri bilme,</li>
            <li>eksik veya yanlış işlenmişse düzeltilmesini, şartları oluştuğunda silinmesini isteme,</li>
            <li>bu işlemlerin aktarıldığı kişilere bildirilmesini isteme,</li>
            <li>münhasıran otomatik sistemlerle analiz edilmesi sonucu aleyhinize bir sonuç doğmasına itiraz etme,</li>
            <li>kanuna aykırı işlenmesi sebebiyle zarara uğramanız halinde zararın giderilmesini talep etme</li>
          </ul>
          <p className="mt-3">haklarına sahipsiniz.</p>
        </section>

        <section>
          <h2>8. Başvuru</h2>
          <p>
            Haklarınıza ilişkin taleplerinizi {site.address} adresine yazılı olarak veya {site.phone} numarası üzerinden
            bize iletebilirsiniz. Başvurularınız en geç 30 gün içinde sonuçlandırılır.
          </p>
        </section>
      </div>
    </article>
  );
}
