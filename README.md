# Efe Koçal — Yapı, Gayrimenkul ve Mühendislik

**🌐 Canlı site: [efekocal.github.io/efe-kocal](https://efekocal.github.io/efe-kocal/)**

Taahhüt, dış cephe, ince işler, dekorasyon ve gayrimenkul geliştirme; 2005'ten bu yana yapılan işlerin
referansları ve bu işlerden derlenen blog yazıları. [Astro](https://astro.build) ile yapılmış statik
site, GitHub Pages'ta yayınlanır.

## Çalıştırma

```
npm install
npm run dev        # http://localhost:4321
npm run build      # çıktı: dist/
```

## İçerik nerede?

| Ne | Dosya |
|---|---|
| İletişim bilgileri, konum, menü | `src/config.ts` |
| Hizmetler | `src/data/services.ts` |
| Referans işler | `src/content/projects/*.md` |
| Blog yazıları | `src/content/blog/*.md` |
| Mühendislik projeleri | `src/pages/muhendislik.astro` → `work` listesi |
| Tasarım | `src/styles/global.css` |

### Yeni referans iş

1. `src/content/projects/` içine `is-adi.md` oluştur (var olanlardan birini kopyala).
2. Fotoğrafları `src/content/projects/is-adi/` klasörüne koy ve dosyanın başına ekle:
   `images: ["./is-adi/1.jpg", "./is-adi/2.jpg"]`. Fotoğraflar otomatik küçültülür.
3. `categories`: `taahhut`, `cephe`, `ince`, `dekorasyon`, `gayrimenkul` (birden fazla olabilir).
4. Başka bir firmayla ortak işlerde `partner: "Elyapı"`; kartta etiket ve Referanslar'da filtre çıkar.
5. `featured: true` ana sayfada öne çıkarır, `order` sırayı belirler (küçük sayı önce).
6. Bize ait olmayan fotoğraflarda `credits` ile kaynak ve lisans yazılır.

### Yeni blog yazısı

`src/content/blog/yazi-adi.md`:

```md
---
title: "Başlık"
description: "Google'da görünecek 1–2 cümlelik özet"
date: 2027-01-15
category: yapi                          # yapi | gayrimenkul | teknoloji | notlar
draft: true                             # true: yayınlanmaz (kalite kontrolü bekliyor)
projects: ["kosuyolu-sirket-binasi"]    # ilgili referanslar; yazı ile referans birbirine linklenir
---
```

**Zamanlı yayın:** `draft: false` olan bir yazı `date` tarihi geldiğinde yayına girer. GitHub Actions
siteyi her sabah 07:00'de (TSİ) yeniden derler.

## Yayın

`main` dalına her gönderimde `.github/workflows/deploy.yml` siteyi derleyip GitHub Pages'a yayınlar.

### efekocal.com'a geçiş

1. `public/CNAME` dosyasına `efekocal.com` yaz.
2. `deploy.yml` içinde `SITE_URL: https://efekocal.com` ve `BASE_PATH: /` yap.
3. Domainin DNS'ini GitHub Pages'e yönlendir; Settings → Pages → Custom domain.
4. Bu README'deki canlı site linkini güncelle.
