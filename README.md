# Efe Koçal — Kişisel Site

Yapı & gayrimenkul işleri, referanslar, mühendislik tarafı ve blog. [Astro](https://astro.build) ile
yapılmış statik site; GitHub Pages'ta ücretsiz yayınlanır.

## Çalıştırma

```
npm install
npm run dev        # http://localhost:4321
npm run build      # çıktı: dist/
```

## İçerik nerede?

| Ne | Dosya |
|---|---|
| İletişim bilgileri, üniversite, menü | `src/config.ts` |
| Hizmetler (kapsam, SSS) | `src/data/services.ts` |
| Referans işler | `src/content/projects/*.md` |
| Blog yazıları | `src/content/blog/*.md` |
| Mühendislik projeleri | `src/pages/muhendislik.astro` → `work` listesi |
| Tasarım | `src/styles/global.css` |

### Yeni referans iş

1. `src/content/projects/` içine `is-adi.md` oluştur (var olanlardan birini kopyala).
2. Fotoğrafları `src/content/projects/is-adi/` klasörüne koy.
3. Dosyanın başına ekle: `images: ["./is-adi/1.jpg", "./is-adi/2.jpg"]`
   Fotoğraflar otomatik küçültülüp optimize edilir.
4. `era: efe` kendi işlerin, `era: aile` babanın dönemindeki işler. `featured: true` ana sayfada gösterir.
5. Başka bir firmayla ortak yürütülen işlerde `partner: "Elyapı"` ekle. Kartta "Elyapı ortaklığı" etiketi,
   detay sayfasında "Ortaklık" satırı çıkar ve Referanslar sayfasına o firmanın filtresi kendiliğinden eklenir.

### Yeni blog yazısı

`src/content/blog/yazi-adi.md` oluştur:

```md
---
title: "Başlık"
description: "Google'da görünecek 1-2 cümlelik özet"
date: 2027-01-15
category: yapi        # yapi | gayrimenkul | teknoloji | notlar
draft: false          # true yaparsan yayınlanmaz
projects: ["kosuyolu-sirket-binasi"]   # ilgili referans(lar): yazı ile referans birbirine linklenir
---

Yazı metni...
```

## Yayına alma (GitHub Pages)

1. GitHub'da `efe-kocal` adında bir repo aç ve bu klasörü push et.
2. Repo → **Settings → Pages → Source: GitHub Actions**.
3. Her `main` push'unda `.github/workflows/deploy.yml` siteyi derleyip yayınlar:
   `https://<kullanıcı-adın>.github.io/efe-kocal/`

### Domain alınca (efekocal.com)

1. `public/CNAME` dosyası oluştur, içine `efekocal.com` yaz.
2. `deploy.yml` içinde `SITE_URL: https://efekocal.com` yap, `BASE_PATH` satırını sil.
3. Domain sağlayıcında DNS'i GitHub Pages'e yönlendir, Settings → Pages → Custom domain.
