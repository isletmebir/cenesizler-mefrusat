import type { NextConfig } from "next";

// GitHub Pages: site "kullanici.github.io/repo-adi/" altında yayınlanır.
// BASE_PATH yayın sırasında otomatik verilir ("/repo-adi"); kendi alan adınızı
// bağladığınızda boş olur ve site kök dizinden yayınlanır. Yerelde boştur.
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Sunucusuz, düz HTML/CSS/JS olarak "out/" klasörüne dışa aktarım
  output: "export",
  basePath,
  trailingSlash: true,
  // GitHub Pages'te görsel optimizasyon sunucusu yok; görseller olduğu gibi sunulur
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
