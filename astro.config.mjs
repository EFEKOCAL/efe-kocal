import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// SITE_URL / BASE_PATH GitHub Actions'ta ayarlanır.
// Kendi domainine (efekocal.com) geçince BASE_PATH'i kaldırman yeterli.
export default defineConfig({
  site: process.env.SITE_URL || "https://efekocal.com",
  base: process.env.BASE_PATH || "/",
  // Taşınan sayfalar: eski adres Google'da kayıtlı, yeni adrese yönlendirilir.
  redirects: {
    "/referanslar/silivri-villa/": "/referanslar/silivri-selimpasa/",
  },
  integrations: [
    sitemap({
      // İçeriği henüz boş olan sayfalar site haritasına girmez.
      // Mühendislik sayfasına proje ya da yazı eklenince bu satırdan çıkar.
      filter: (page) => !page.includes("/muhendislik/"),
    }),
  ],
});
