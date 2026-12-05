import type { Category } from "../config";

/*
 * Hizmet sayfalarının içeriği. Sadece bilgi: kapsam maddeleri gerçek referanslardan alınır.
 * Anlatım / açıklama cümlesi yazma.
 */
export type Service = {
  slug: string;
  category: Category;
  title: string;
  short: string; // kartlarda ve Google açıklamasında görünen tek satır
  scope: string[];
  forWho: string[];
  faq: { q: string; a: string }[];
  // Hizmetler sayfasındaki kartta gösterilecek proje fotoğrafı: proje dosya adı + fotoğraf dosya adı
  photo?: { project: string; file: string };
};

export const SERVICES: Service[] = [
  {
    slug: "taahhut-insaat",
    photo: { project: "el-garden-hotel", file: "01-dis-cephe.jpg" },
    category: "taahhut",
    title: "Taahhüt & İnşaat",
    short: "Konut, villa, otel, okul ve ticari yapılarda temelden anahtar teslim inşaat ve kolon güçlendirme.",
    scope: [
      "Temelden anahtar teslim inşaat",
      "Kaba inşaat ve betonarme",
      "Kolon güçlendirme",
      "Deprem hasarı sonrası güçlendirme",
      "Çatı yenileme",
      "Arıtma tesisi ek bina inşaatı",
      "Pompa istasyonu tadilatı (64 istasyon)",
      "Villa ve müstakil konut",
      "Otel inşaatı, mobilya dahil anahtar teslim",
      "Okul ek binası",
      "Şirket binası",
      "Araç asansörlü yeraltı otoparkı",
      "Açık ve kapalı otopark tadilatı",
      "Kentsel dönüşüm",
      "Yap-sat projeler",
    ],
    forWho: ["Arsa sahipleri", "Konut sahipleri", "Otel ve ticari yapı yatırımcıları", "Kurumlar"],
    faq: [
      {
        q: "Mimari ve statik projeyi kim hazırlıyor?",
        a: "Yetkili mimar ve mühendisler. Uygulama tarafımızca yapılır.",
      },
      {
        q: "Teklif nasıl hazırlanıyor?",
        a: "Yerinde keşif, ardından kalem kalem yazılı teklif. Dahil olan ve olmayan işler teklifte belirtilir.",
      },
    ],
  },
  {
    slug: "dis-cephe",
    photo: { project: "kosuyolu-sirket-binasi", file: "12-dis-cephe.jpg" },
    category: "cephe",
    title: "Dış Cephe",
    short: "AVM, mağaza, otel, okul, villa ve yalı cepheleri; cephe restorasyonu, elastik macun ve mekanik ankrajlı mermer kaplama.",
    scope: [
      "AVM ve mağaza dış cepheleri",
      "İç cephe",
      "Otel iç ve dış cephe restorasyonu",
      "Dış cepheye özel karışım elastik macun",
      "Mekanik ankraj konstrüksiyonlu mermer cephe kaplama",
      "Villa ve yalı cepheleri",
      "Okul cepheleri",
      "Cephe boyası",
    ],
    forWho: ["AVM ve mağaza zincirleri", "Oteller", "Okullar", "Villa ve bina sahipleri"],
    faq: [
      {
        q: "Apartman cephesi için kat maliklerinin onayı gerekir mi?",
        a: "Cephe ortak alandır; genellikle kat malikleri kurulu kararı gerekir.",
      },
    ],
  },
  {
    slug: "ince-isler-boya",
    photo: { project: "kosuyolu-sirket-binasi", file: "08-salon.jpg" },
    category: "ince",
    title: "İnce İşler & Boya",
    short: "Alçı, alçıpan, asma tavan, iç boya ve yağlı boya. Hastane, AVM, otel ve çok daireli siteler.",
    scope: [
      "Alçı",
      "Alçıpan bölme ve asma tavan",
      "İç boya",
      "Yağlı boya",
      "Metal aksam yağlı boyası",
      "AVM parvi alanı yağlı boyası",
      "Çok daireli sitelerde ince işler",
      "Sıva",
      "Villa iç ve dış ince işleri",
    ],
    forWho: ["Hastaneler", "AVM'ler", "Oteller", "Konut siteleri", "Müteahhitler"],
    faq: [],
  },
  {
    slug: "dekorasyon-ic-mimari",
    photo: { project: "erbil-majidi-mall", file: "01-collezione-vitrin.jpg" },
    category: "dekorasyon",
    title: "Dekorasyon & İç Mimari",
    short: "Anahtar teslim mağaza, AVM ve otel iç mekânları; okul ve konut tadilatları.",
    scope: [
      "Anahtar teslim mağaza: alçıpan, seramik, mobilya, asma tavan, klima, elektrikli kepenk, kamera",
      "AVM dekorasyonu",
      "Otel iç mekânı ve mobilyası",
      "Otel restoran dekorasyonu",
      "Otel odalarının komple tadilatı",
      "Orduevi komple plan tadilatı ve dekorasyonu",
      "Bowling salonu yenileme",
      "Spor salonu tadilatı",
      "Okul dekorasyon tadilatları",
      "Daire ve ofis tadilatı",
      "Open office iç dekorasyon",
    ],
    forWho: ["Mağazalar ve markalar", "AVM'ler", "Oteller", "Okullar", "Ev ve ofis sahipleri"],
    faq: [
      {
        q: "Malzemeyi müşteri seçebilir mi?",
        a: "Evet. Bütçeye uygun seçenekler sunulur; müşterinin seçtiği malzemeyle de uygulama yapılır.",
      },
    ],
  },
  {
    slug: "peyzaj-havuz-spor-alanlari",
    photo: { project: "el-garden-hotel", file: "07-bahce-selale.jpg" },
    category: "peyzaj",
    title: "Peyzaj, Havuz & Spor Alanları",
    short: "Site, villa ve otel dış alanları: spor sahası, çocuk oyun parkı, açık hava spor aletleri, yürüyüş yolları, havuz ve peyzaj.",
    scope: [
      "Spor sahası yapımı: tenis ve basketbol",
      "Tel çit ve saha aydınlatması",
      "Çocuk oyun parkı",
      "Açık hava spor aletleri",
      "Traverten kaplı site içi yürüyüş yolları",
      "Villa havuzu (25–45 m²)",
      "Otel havuzu",
      "Peyzaj",
    ],
    forWho: ["Konut siteleri", "Villa sahipleri", "Oteller", "Müteahhitler"],
    faq: [],
  },
  {
    slug: "gayrimenkul-gelistirme",
    photo: { project: "silivri-selimpasa", file: "01-villa-cephe.jpg" },
    category: "gayrimenkul",
    title: "Gayrimenkul Geliştirme",
    short: "Kentsel dönüşüm, belediye ile hasılat paylaşımı, yap-sat ve kat karşılığı projeler.",
    scope: [
      "Kentsel dönüşüm",
      "Belediye ile hasılat paylaşımı",
      "Yap-sat villa projeleri",
      "Kat karşılığı projeler",
      "Arsa ön değerlendirmesi",
    ],
    forWho: ["Arsa sahipleri", "Kat malikleri", "Belediyeler", "Yatırımcılar"],
    faq: [
      {
        q: "Kat karşılığı sözleşmede hangi maddeler yer almalı?",
        a: "Paylaşım oranı, teslim süresi, gecikme cezası, malzeme listesi ve teminatlar.",
      },
    ],
  },
];
