# Çenesizler Mefruşat — web sitesi

Next.js ile yapılmış, GitHub Pages'te yayınlanan statik site.

## Güncelleme

`main` dalına yapılan her gönderim (push) siteyi otomatik olarak derler ve yayınlar
(`.github/workflows/deploy.yml`). İlerlemeyi reponun **Actions** sekmesinden izleyebilirsiniz.

## Sık yapılan değişiklikler

| Ne                                    | Nerede                          |
| ------------------------------------- | ------------------------------- |
| Telefon, adres, saatler, işletme adı  | `src/data/site.ts`              |
| Ürünler ve açıklamaları               | `src/data/products.ts`          |
| Galeri fotoğrafları                   | `public/galeri/` klasörüne atın |
| Site fotoğrafları                     | `src/assets/images/`            |

Galeri fotoğrafları dosya adına göre sıralanır (`01-`, `02-` … ile sıra verebilirsiniz) ve
açıklamalar aynı klasördeki `aciklamalar.json` dosyasına yazılır (yoksa dosya adı kullanılır). Telefon fotoğrafları büyük olur; yüklemeden önce
uzun kenarı 2000 piksele küçültmeniz sayfanın hızlı açılmasını sağlar.

## Alan adı bağlama

Reponun **Settings → Pages → Custom domain** bölümüne alan adını yazın ve alan adı
sağlayıcınızda GitHub'ın gösterdiği DNS kayıtlarını ekleyin. Site kök dizinden yayınlanmaya
başlar; kodda değişiklik gerekmez.

## Yerelde çalıştırma

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # statik çıktı: out/
```
