import type { CollectionEntry } from "astro:content";

/**
 * Bir yazı ne zaman yayında?
 *  - draft: true  → asla (kalite kontrolü bekliyor)
 *  - draft: false ve date bugün ya da geçmişte → yayında
 *  - draft: false ve date ileri bir tarihte → o gün gelince otomatik yayına girer
 *    (GitHub Actions her sabah siteyi yeniden derler)
 */
export function isPublished(p: CollectionEntry<"blog">) {
  return !p.data.draft && p.data.date.valueOf() <= Date.now();
}
