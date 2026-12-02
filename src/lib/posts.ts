import type { CollectionEntry } from "astro:content";

/**
 * Bir yazı ne zaman yayında?
 *  - draft: true  → asla (kalite kontrolü bekliyor)
 *  - draft: false ve date bugün ya da geçmişte → yayında
 *  - draft: false ve date ileri bir tarihte → o gün gelince otomatik yayına girer
 *    (GitHub Actions her sabah siteyi yeniden derler)
 */
/** Sabitlenen yazılar önce, sonra yeniden eskiye. */
export function byPinnedThenDate(a: CollectionEntry<"blog">, b: CollectionEntry<"blog">) {
  return Number(b.data.pinned) - Number(a.data.pinned) || b.data.date.valueOf() - a.data.date.valueOf();
}

export function isPublished(p: CollectionEntry<"blog">) {
  return !p.data.draft && p.data.date.valueOf() <= Date.now();
}
