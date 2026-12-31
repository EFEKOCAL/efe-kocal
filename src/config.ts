/*
 * Sitenin genel ayarları. İletişim alanlarını doldurdukça sitede otomatik görünür;
 * boş bırakılanlar gizlenir.
 */
export const SITE = {
  name: "Efe Koçal",
  title: "Efe Koçal — İnşaat, Gayrimenkul ve Mühendislik",
  description:
    "Mehmet Koçal'ın yıllara dayanan inşaat ve ticari tecrübesi, Efe Koçal'ın mühendislik bakışı. İnşaat, taahhüt ve gayrimenkul geliştirme.",
  locale: "tr_TR",
  role: "Bilgisayar Mühendisliği Öğrencisi · İnşaat & Gayrimenkul",
  city: "İstanbul",
  district: "Üsküdar",
  area: "Sultantepe, Üsküdar, İstanbul", // sitede görünen konum (ofis adresi değil, bölge)
  university: "Marmara Üniversitesi Bilgisayar Mühendisliği",
  // Google Search Console "HTML etiketi" doğrulama kodu (content="..." içindeki değer). DNS ile doğrulanırsa gerek yok.
  googleVerification: "",
  // Cloudflare Web Analytics site token'ı (Cloudflare → Web Analytics → efekocal.com → JS snippet'teki "token" değeri).
  // Boşken ölçüm kodu sayfaya eklenmez. Çerez kullanmaz.
  cfAnalyticsToken: "22462462191449c499f85c8450d14785",
};

export const CONTACT = {
  phone: "0532 7 800 800", // sitede bu haliyle görünür
  phoneLabel: "Mehmet Koçal",
  whatsapp: "905538544498", // başında + olmadan, ülke koduyla
  whatsappDisplay: "0553 854 44 98", // sitede bu haliyle görünür
  whatsappLabel: "Efe Koçal",
  // İnşaat ve tadilat sayfaları (Hizmetler, Projeler, Mağaza ve ofis tadilatı) ile keşif formu bu numaraya yazar
  whatsappYapi: "905327800800",
  whatsappYapiLabel: "Mehmet Koçal",
  whatsappMessage: "Merhaba, efekocal.com üzerinden ulaşıyorum. Şu iş için görüşmek istiyorum: ",
  email: "iletisim@efekocal.com", // Cloudflare Email Routing ile Gmail'e yönlenir; sayfa kodunda parçalı yazılır
  instagram: "thisisefekocal", // kullanıcı adı, @ olmadan
  linkedin: "https://www.linkedin.com/in/efe-ko%C3%A7al-283760254/",
  github: "https://github.com/EFEKOCAL",
};

export const NAV = [
  { href: "/yapi/", label: "Hizmetler" },
  {
    href: "/referanslar/",
    label: "Projeler",
    children: [
      { href: "/referanslar/#tamamlanan", label: "Tamamlanan Projeler" },
      { href: "/referanslar/#devam-eden", label: "Devam Eden Projeler" },
    ],
  },
  { href: "/hakkimda/", label: "Hakkımda" },
  { href: "/imar-hesaplayici/", label: "Hesaplayıcı" },
  { href: "/blog/", label: "Blog" },
  // Mühendislik sayfası içerik gelene kadar menüde yok (sayfa duruyor, noindex)
];

export const CATEGORIES = {
  taahhut: "Taahhüt & İnşaat",
  cephe: "Dış Cephe",
  ince: "İnce İşler & Boya",
  dekorasyon: "Dekorasyon & İç Mimari",
  peyzaj: "Peyzaj, Havuz & Spor Alanları",
  gayrimenkul: "Gayrimenkul",
} as const;

export const BLOG_CATEGORIES = {
  yapi: "İnşaat",
  gayrimenkul: "Gayrimenkul",
  teknoloji: "Teknoloji & Yapay Zekâ",
  notlar: "Notlar",
} as const;

export type Category = keyof typeof CATEGORIES;
export type BlogCategory = keyof typeof BLOG_CATEGORIES;
