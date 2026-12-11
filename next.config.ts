import type { NextConfig } from "next";
import path from "path";
import createNextIntlPlugin from "next-intl/plugin";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

// Turbopack root için projenin çalıştığı dizin
const projectRoot = path.resolve(process.cwd());

const nextConfig: NextConfig = {
  // Prisma'nın Cloudflare Workers (workerd) derlemesinin seçilebilmesi için Next bu paketleri
  // paketlemez; OpenNext Worker'ı oluştururken doğru (WASM) sürümü ekler.
  serverExternalPackages: ["@prisma/client", ".prisma/client"],
  images: {
    // Vercel Hobby görsel optimizasyon kotası (aylık dönüşüm limiti) dolunca
    // önbellekte olmayan boyutlar 402 dönüyordu. /public/images zaten
    // sıkıştırılmış webp; dosyalar olduğu gibi CDN'den servis edilir.
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
      { protocol: "https", hostname: "yapigranit.com.tr" },
    ],
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "motion"],
  },
  // Turbopack workspace root — multi-lockfile uyarısını giderir
  turbopack: {
    root: projectRoot,
  },
  async redirects() {
    return [
      // www → çıplak domain (kalıcı). Aynı içerik iki adreste açılınca Google
      // sıralamayı ikiye bölüyor; Search Console'da www ayrı URL olarak
      // gösterim alıyordu. Middleware'den önce çalışır, path korunur.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.yapigranit.com" }],
        destination: "https://yapigranit.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.yapigranit.de" }],
        destination: "https://yapigranit.de/:path*",
        permanent: true,
      },
      // Broşür / QR'da kısa yazım da çalışsın
      {
        source: "/ogrenci-program",
        destination: "/ogrenci-programi",
        permanent: true,
      },
    ];
  },
  poweredByHeader: false,
  compress: true,
};

export default withNextIntl(nextConfig);

// `next dev` sırasında Worker binding'leri (D1 vb.) yerel simülasyonla gelsin
if (process.env.NODE_ENV === "development") void initOpenNextCloudflareForDev();
