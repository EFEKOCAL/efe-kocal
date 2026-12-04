/*
 * Dinar arsası: kat karşılığı satılık aktif iş.
 * Ana sayfadaki vitrin ve /arsa/dinar/ sayfası buradan beslenir.
 * Mesafeler kuş uçuşu ve yaklaşıktır (OpenStreetMap konumlarından hesaplandı).
 * İş bitince ana sayfadan kaldırmak için ACTIVE: false yap.
 */
import uydu from "../assets/arsa/dinar-uydu.webp";

export const DINAR = {
  ACTIVE: true,
  path: "/arsa/dinar/",
  title: "Dinar'da otogarın karşısında 10.554 m² arsa",
  short: "Afyonkarahisar Dinar, D320 karayoluna 170 m cepheli 10.554 m² arsa. Altta AVM, üstte konut ve kapalı otoparka uygun, kat karşılığı satılık.",
  // Google sonucunda görünen başlık ve açıklama (sonuna " | Efe Koçal" eklenir). Müteahhidin arayacağı kelimeler önde.
  // Yerel aramalar için: "Dinar satılık arsa", "Afyon kat karşılığı arsa", "Dinar otogar arsa" gibi.
  seoTitle: "Dinar kat karşılığı satılık arsa, Afyonkarahisar · 10.554 m²",
  seoDescription: "Afyonkarahisar Dinar'da kat karşılığı satılık arsa: Otogar Mahallesi'nde, otogarın karşısında, D320'ye 170 m cepheli 10.554 m². Emsal 3,00, ~31.660 m² inşaat alanı.",
  image: uydu,
  imageAlt: "Dinar 1289 ada 1 parsel, uydu görüntüsü üzerinde parsel sınırı. Kuzeyde D320 karayolu ve Dinar Otogarı.",
  credit: "Uydu görüntüsü ve parsel sınırı: TKGM Parsel Sorgu, Google altlık",
  mapsLink: "https://maps.app.goo.gl/3rovDLQoSfcsS9qk7",
  lat: 38.055233,
  lng: 30.144694,
  waMessage: "Merhaba, efekocal.com'daki Dinar arsası (1289 ada 1 parsel) için kat karşılığı görüşmek istiyorum.",
  // Öne çıkan rakamlar
  figures: [
    { value: "10.554 m²", label: "Tapu alanı, tek parsel" },
    { value: "170 m", label: "D320 karayolu cephesi" },
    { value: "~31.660 m²", label: "Emsal alanı (E 3,00)" },
    { value: "~200 m", label: "Dinar Otogarı" },
  ],
  imar: { emsal: "3,00", hmax: "18,50 m", alan: "~31.660 m²" },
  // Parsel sorgu bilgileri
  tapu: [
    ["İl / İlçe", "Afyonkarahisar / Dinar"],
    ["Mahalle", "Otogar"],
    ["Mevkii", "Miskinler"],
    ["Ada / Parsel", "1289 / 1"],
    ["Tapu alanı", "10.554,75 m²"],
    ["Yol cephesi", "170 m (D320)"],
    ["Emsal / Hmax", "3,00 / 18,50 m"],
    ["Nitelik", "Arsa (boş)"],
    ["Pafta", "L23-D-18-C3-D"],
    ["Arsa sahibi", "Koçal ailesi"],
  ] as [string, string][],
  location: [
    { title: "Otogarın karşısı", text: "Dinar Otobüs Terminali yolun karşı tarafında, yaklaşık 200 m." },
    { title: "Devlet hastanesine yakın", text: "Dinar Devlet Hastanesi yaklaşık 300 m." },
    { title: "D320 karayolu cephesi", text: "Denizli ile Isparta–Burdur arasındaki yola 170 m cephe. Ticari alan için görünür ve kolay ulaşılır." },
    { title: "Kavşak başında", text: "Batısında Çivril ve Keçiborlu yollarının ayrıldığı göbek kavşak var." },
    { title: "Ticari çevre", text: "Yolun karşısında Köfteci Yusuf; yakınında otomotiv bayileri, restoranlar, dershane ve lastikçiler var." },
    { title: "Merkez ve gar", text: "İlçe merkezi ve Dinar tren istasyonu yaklaşık 1,5 km." },
  ],
  // Arsanın önünden geçen şehirlerarası güzergâhlar (en hızlı rota, OSRM ile kontrol edildi)
  routes: [
    { from: "Denizli", to: "Isparta" },
    { from: "Denizli", to: "Burdur" },
    { from: "Denizli", to: "Konya" },
    { from: "Uşak", to: "Antalya" },
  ],
  // Sık sorulanlar: sayfada görünür ve FAQPage şemasına girer. Yalnızca yukarıdaki bilgilerden.
  faq: [
    {
      q: "Dinar'daki arsa tam olarak nerede?",
      a: "Afyonkarahisar'ın Dinar ilçesinde, Otogar Mahallesi Miskinler mevkiinde, 1289 ada 1 parsel. D320 karayolu üzerinde, Dinar Otogarı'nın karşısında.",
    },
    {
      q: "Arsa satılık mı, kat karşılığı mı?",
      a: "Arsa kat karşılığı satılık. Kat karşılığı çalışan müteahhitlerle görüşüyoruz; paylaşım oranı yüz yüze konuşulur.",
    },
    {
      q: "Arsaya ne kadar inşaat yapılabilir?",
      a: "Tapu alanı 10.554,75 m². İmar emsali 3,00, Hmax 18,50 m. Bu da yaklaşık 31.660 m² emsal inşaat alanı demek.",
    },
    {
      q: "Nasıl bir proje düşünülüyor?",
      a: "Altta D320 ve otogar cephesine bakan AVM ve ticari katlar, üstte konut katları, bodrumda kapalı otopark.",
    },
    {
      q: "Çevresinde neler var?",
      a: "Dinar Otogarı yaklaşık 200 m, Dinar Devlet Hastanesi yaklaşık 300 m, ilçe merkezi ve tren istasyonu yaklaşık 1,5 km. Çivril, Isparta, Burdur ve Afyonkarahisar yönlerine giden yollar arsanın önünden geçer.",
    },
    {
      q: "Arsayı görmek için ne yapmalıyım?",
      a: "WhatsApp'tan ya da telefonla yazın; Dinar'da arsayı birlikte gezelim, tapu ve imar belgelerini görüşmede paylaşalım.",
    },
  ],
  // Arsadan karayolu mesafeleri (yaklaşık)
  distances: [
    ["Çivril", "56 km", "55 dk"],
    ["Burdur", "58 km", "45 dk"],
    ["Isparta", "60 km", "45 dk"],
    ["Çardak Havalimanı", "60 km", "1 sa"],
    ["Afyonkarahisar", "110 km", "1,5 sa"],
    ["Denizli", "111 km", "1,5 sa"],
    ["Uşak", "113 km", "1,5 sa"],
    ["Antalya", "183 km", "2,5 sa"],
  ] as [string, string, string][],
};
