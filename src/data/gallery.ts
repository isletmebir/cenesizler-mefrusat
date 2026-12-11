import "server-only";
import fs from "node:fs";
import path from "node:path";

/**
 * Galeri fotoğrafları: public/galeri klasörüne atılan her .jpg / .png / .webp
 * dosyası derleme sırasında otomatik olarak galeriye eklenir.
 * Açıklamalar aynı klasördeki aciklamalar.json dosyasından okunur
 * ({ "dosya-adi.jpg": "Açıklama" }); orada yoksa dosya adından üretilir:
 * "salon-perde.jpg" → "Salon perde".
 * Sıralama dosya adına göredir; başa "01-", "02-" gibi numara koyarak sırayı belirleyebilirsiniz.
 */
export type GalleryImage = { src: string; width: number; height: number; alt: string };

const DIR = path.join(process.cwd(), "public", "galeri");
const EXT = /\.(jpe?g|png|webp)$/i;

function jpegSize(b: Buffer) {
  let orientation = 1;
  let i = 2;
  while (i + 9 < b.length) {
    if (b[i] !== 0xff) { i++; continue; }
    const marker = b[i + 1];
    const len = b.readUInt16BE(i + 2);
    // APP1 / Exif: yönlendirme etiketi (telefon fotoğrafları yan yatık kaydedilebilir)
    if (marker === 0xe1 && b.toString("ascii", i + 4, i + 8) === "Exif") {
      const t = i + 10;
      const le = b.toString("ascii", t, t + 2) === "II";
      const u16 = (o: number) => (le ? b.readUInt16LE(o) : b.readUInt16BE(o));
      const u32 = (o: number) => (le ? b.readUInt32LE(o) : b.readUInt32BE(o));
      const ifd = t + u32(t + 4);
      if (ifd + 2 < b.length) {
        const n = u16(ifd);
        for (let k = 0; k < n; k++) {
          const e = ifd + 2 + k * 12;
          if (e + 10 > b.length) break;
          if (u16(e) === 0x0112) orientation = u16(e + 8);
        }
      }
    }
    // SOF0..SOF15 (DHT/JPG/DAC hariç): boyutlar
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      const h = b.readUInt16BE(i + 5);
      const w = b.readUInt16BE(i + 7);
      return orientation >= 5 ? { width: h, height: w } : { width: w, height: h };
    }
    i += 2 + len;
  }
  return null;
}

function imageSize(file: string) {
  const b = fs.readFileSync(file);
  if (b[0] === 0xff && b[1] === 0xd8) return jpegSize(b);
  if (b.toString("ascii", 1, 4) === "PNG") return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") {
    const kind = b.toString("ascii", 12, 16);
    if (kind === "VP8 ") return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
    if (kind === "VP8L") {
      const bits = b.readUInt32LE(21);
      return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
    }
    if (kind === "VP8X") return { width: b.readUIntLE(24, 3) + 1, height: b.readUIntLE(27, 3) + 1 };
  }
  return null;
}

function altFromName(name: string) {
  const base = name
    .replace(EXT, "")
    .replace(/^\d+[-_ ]*/, "")
    .replace(/[-_]+/g, " ")
    .trim();
  if (!base || /^(img|dsc|pxl|photo|whatsapp)/i.test(base)) return "Çenesizler Mefruşat uygulama fotoğrafı";
  return base.charAt(0).toLocaleUpperCase("tr") + base.slice(1);
}

function captions(): Record<string, string> {
  const file = path.join(DIR, "aciklamalar.json");
  if (!fs.existsSync(file)) return {};
  return JSON.parse(fs.readFileSync(file, "utf-8"));
}

function load(): GalleryImage[] {
  if (!fs.existsSync(DIR)) return [];
  const names = captions();
  return fs
    .readdirSync(DIR)
    .filter((f) => EXT.test(f))
    .sort((a, b) => a.localeCompare(b, "tr", { numeric: true }))
    .flatMap((f) => {
      const size = imageSize(path.join(DIR, f));
      if (!size) return [];
      // next/image, public/ içindeki dosyalara basePath'i kendisi eklemez
      return [{ src: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/galeri/${encodeURIComponent(f)}`, ...size, alt: names[f] ?? altFromName(f) }];
    });
}

// Klasör her istekte değişmediği için bir kez, modül yüklenirken okunur
export const gallery: GalleryImage[] = load();
