import type { APIRoute } from "astro";
import { SITE } from "../config";

// Telefonda "ana ekrana ekle" için uygulama bilgisi
export const GET: APIRoute = () => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const manifest = {
    name: SITE.title,
    short_name: SITE.name,
    lang: "tr",
    start_url: `${base}/`,
    display: "browser",
    background_color: "#f4f1eb",
    theme_color: "#1d1c1a",
    icons: [
      { src: `${base}/apple-touch-icon.png`, sizes: "180x180", type: "image/png" },
      { src: `${base}/icon-512.png`, sizes: "512x512", type: "image/png" },
    ],
  };
  return new Response(JSON.stringify(manifest), { headers: { "Content-Type": "application/manifest+json" } });
};
