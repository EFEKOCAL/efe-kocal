import type { CollectionEntry } from "astro:content";

/** Fotoğraflı projeler önce, fotoğrafsızlar sonra; her grup kendi içinde `order` sırasıyla. */
export const byPhotosThenOrder = (a: CollectionEntry<"projects">, b: CollectionEntry<"projects">) =>
  Number(b.data.images.length > 0) - Number(a.data.images.length > 0) || a.data.order - b.data.order;
