import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// SITE_URL / BASE_PATH GitHub Actions'ta ayarlanır.
// Kendi domainine (efekocal.com) geçince BASE_PATH'i kaldırman yeterli.
export default defineConfig({
  site: process.env.SITE_URL || "https://efekocal.com",
  base: process.env.BASE_PATH || "/",
  integrations: [sitemap()],
});
