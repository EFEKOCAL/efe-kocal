import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { CATEGORIES, CONTACT, SITE } from "../config";
import { SERVICES } from "../data/services";
import { isPublished, byPinnedThenDate } from "../lib/posts";
import { DINAR } from "../data/dinar";

// /llms.txt — yapay zekâ arama motorları için sitenin düz metin özeti (llmstxt.org önerisi).
export const GET: APIRoute = async ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const abs = (p: string) => new URL(base + p, site).href;
  const projects = (await getCollection("projects")).sort((a, b) => a.data.order - b.data.order);
  const posts = (await getCollection("blog", isPublished)).sort(byPinnedThenDate);

  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.description}`,
    "",
    `Bölge: ${SITE.area}. WhatsApp: ${CONTACT.whatsappDisplay} (${CONTACT.whatsappLabel}). Telefon: ${CONTACT.phone} (${CONTACT.phoneLabel}). E-posta ve keşif formu: iletişim sayfasında.`,
    "",
    ...(DINAR.ACTIVE ? ["## Aktif iş", `- [${DINAR.title}](${abs(DINAR.path)}): ${DINAR.short}`, ""] : []),
    "## Hizmetler",
    ...SERVICES.map((s) => `- [${s.title}](${abs(`/yapi/${s.slug}/`)}): ${s.short}`),
    `- [Mağaza ve ofis tadilatı](${abs("/magaza-ofis-tadilati/")}): İstanbul'da mağaza, ofis, kafe, restoran ve otel tadilatı, anahtar teslim.`,
    "",
    "## Projeler",
    ...projects.map((p) => {
      const d = p.data;
      const meta = [d.location, d.year, d.categories.map((c) => CATEGORIES[c]).join(", ")].filter(Boolean).join(" · ");
      return `- [${d.title}](${abs(`/referanslar/${p.id}/`)}): ${d.summary} (${meta})`;
    }),
    "",
    "## Yazılar",
    ...posts.map((p) => `- [${p.data.title}](${abs(`/blog/${p.id}/`)}): ${p.data.description}`),
    "",
    "## Diğer",
    `- [Hakkımda](${abs("/hakkimda/")})`,
    `- [İletişim ve keşif formu](${abs("/iletisim/")})`,
  ];
  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
