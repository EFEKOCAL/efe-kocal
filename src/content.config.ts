import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/*
 * Referans işler: src/content/projects/ içinde her iş bir .md dosyası.
 * Fotoğrafları aynı klasörde bir alt klasöre koyup göreli yolla ver:
 *   images: ["./silivri-villa/1.jpg", "./silivri-villa/2.jpg"]
 */
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // Google'da görünecek başlık. Boşsa "başlık — konum" kullanılır.
      seoTitle: z.string().optional(),
      // Birden fazla olabilir: [taahhut, cephe]
      categories: z.array(z.enum(["taahhut", "cephe", "ince", "dekorasyon", "peyzaj", "gayrimenkul"])).min(1),
      era: z.enum(["aile", "efe"]), // aile = Mehmet Koçal dönemi, efe = kendi işlerin
      summary: z.string(),
      location: z.string().optional(),
      year: z.string().optional(),
      client: z.string().optional(),
      // İşveren adına tıklanınca açılacak site içi sayfa (ör. blog yazısı): "/blog/selman-tan-kimdir/"
      clientLink: z.string().optional(),
      partner: z.string().optional(), // ortak yürütülen işlerde ortak firma, örn: "Elyapı"
      scope: z.array(z.string()).default([]),
      images: z.array(image()).default([]),
      // Fotoğrafların açıklaması, images ile aynı sırada. Alt metin ve Google'a giden görsel açıklaması olarak kullanılır.
      imageAlts: z.array(z.string()).default([]),
      // true: proje sayfasının kapağında tek geniş fotoğraf yerine solda dikey kapak + sağda sonraki 4 fotoğraf gösterilir (dikey kapaklar için).
      heroMosaic: z.boolean().default(false),
      // Bize ait olmayan fotoğrafların kaynağı ve lisansı (sitede görsellerin altında gösterilir)
      credits: z.array(z.string()).default([]),
      // m² cinsinden bizim yaptığımız inşaat alanı (yalnızca dosyada açıkça yazılı ise). Ana sayfadaki toplam rakamı buradan hesaplanır.
      area: z.number().optional(),
      // Sıfırdan inşa ettiğimiz villa sayısı (ana sayfadaki toplam villa rakamı).
      villas: z.number().optional(),
      // Projenin yapıldığı Türkiye illeri; yurt dışı buraya girmez (ana sayfadaki il sayısı).
      provinces: z.array(z.string()).default([]),
      featured: z.boolean().default(false),
      order: z.number().default(100), // küçük sayı = önce
    }),
});

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      category: z.enum(["yapi", "gayrimenkul", "teknoloji", "notlar"]),
      cover: image().optional(),
      draft: z.boolean().default(false),
      // true: blogda ve ana sayfada en üstte, "Öne çıkan" etiketiyle durur
      pinned: z.boolean().default(false),
      // Yazı bir kişiyi anlatıyorsa: Google'a "bu sayfa bu kişi hakkında" bilgisi (yapılandırılmış veri)
      person: z
        .object({
          name: z.string(),
          alternateName: z.array(z.string()).default([]),
          jobTitle: z.string().optional(),
          sameAs: z.array(z.string().url()).default([]),
          works: z.array(z.string()).default([]),
        })
        .optional(),
      // İlgili referansların dosya adları (ör. ["kosuyolu-sirket-binasi"]). İki yönlü link kurulur.
      projects: z.array(z.string()).default([]),
    }),
});

export const collections = { projects, blog };
