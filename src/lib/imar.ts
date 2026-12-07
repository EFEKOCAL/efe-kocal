/**
 * İmar hesaplayıcı: "Arsama ne yapılır?" ön fizibilite hesabı.
 * Akış: arsa ve imar → yapılaşma seçenekleri → daire planı → satış.
 * Saf hesap fonksiyonları; build sırasında (statik HTML) ve tarayıcıda aynı kod çalışır.
 * Çizimler ve seçenek kartı HTML'i imar-svg.ts içindedir.
 * Fiyat varsayılanı yoktur: fiyatlar yalnızca kullanıcı girdisidir. Maliyet hesabı yok.
 */

/** Daire tipi kodu: 11 = 1+1, 21 = 2+1, 31 = 3+1, 41 = 4+1 (hash'te "+" kullanılmaz). */
export type Tip = "11" | "21" | "31" | "41";
export const TIPLER: Tip[] = ["11", "21", "31", "41"];
export const ETIKET: Record<Tip, string> = { "11": "1+1", "21": "2+1", "31": "3+1", "41": "4+1" };
/** Daire tiplerinin varsayılan net alanları (m²); varsayımdır, kullanıcı değiştirir. */
export const TIP_ALAN: Record<Tip, number> = { "11": 60, "21": 90, "31": 120, "41": 160 };
const rec = <T>(f: (t: Tip) => T): Record<Tip, T> => ({ "11": f("11"), "21": f("21"), "31": f("31"), "41": f("41") });

export type Kullanim = "konut" | "karma" | "ticaret";
export type Nizam = "ayrik" | "blok" | "bitisik";

export interface ImarInput {
  a: number; // net parsel alanı (m²)
  cephe: number | null; // ön cephe genişliği (m); null = arsa kare kabul edilir
  kul: Kullanim;
  niz: Nizam;
  taks: number | null; // null = planda yok (ayrık/blokta 0,40, Md. 5/6)
  kaks: number | null; // null = emsal verilmemiş (kat sınırı zorunlu, Md. 21/4)
  kat: number | null; // kat adedi sınırı (mod = "kat")
  ky: number; // kat yüksekliği (m)
  mod: "kat" | "hmax";
  hmax: number | null; // azami bina yüksekliği (m)
  sub: number; // subasman (m); en fazla 1,20 (Md. 9/1-c)
  yol: number | null; // yol genişliği (m); kat/Hmax boşsa Md. 9/1-a tablosu
  on: number; yan: number; arka: number; // bahçe mesafeleri (Md. 23)
  min: number; // en küçük bina eni ve derinliği (m); pratik sınır
  verim: number; // verimlilik oranı (%)
  sec: string; // seçili seçenek anahtarı (c2r1)
  fill: Tip | "yok"; // "kalanı doldur" tipi
  n: Record<Tip, number>; // elle girilen adetler (fill tipi için her zaman 0)
  s: Record<Tip, number>; // tip başına net m²
  p: Record<Tip, number | null>; // daire başı satış fiyatı (₺); yalnızca kullanıcı girer
}

export const DEFAULTS: ImarInput = {
  a: 600, cephe: 20, kul: "konut", niz: "ayrik", taks: 0.4, kaks: 1.2, kat: null, ky: 3, mod: "kat", hmax: null, sub: 0.5,
  yol: null, on: 5, yan: 3, arka: 3, min: 6, verim: 85, sec: "", fill: "yok",
  n: rec(() => 0), s: { ...TIP_ALAN }, p: rec(() => null),
};

/** Form alanları ve hash için düz anahtar/değer haritası (n11, s21, p31 ...). sanitize aynı anahtarları okur. */
export function flat(i: ImarInput): Record<string, number | string | null> {
  const o: Record<string, number | string | null> = {
    a: i.a, c: i.cephe, kul: i.kul, niz: i.niz, kaks: i.kaks, taks: i.taks, mod: i.mod, kat: i.kat, hmax: i.hmax, sub: i.sub,
    ky: i.ky, yol: i.yol, on: i.on, yan: i.yan, arka: i.arka, min: i.min, verim: i.verim, sec: i.sec, fill: i.fill,
  };
  TIPLER.forEach((t) => { o["n" + t] = i.n[t]; o["s" + t] = i.s[t]; o["p" + t] = i.p[t]; });
  return o;
}

type Raw = Record<string, unknown>;

/** Emsal harici alanlar (balkon, merdiven vb.) emsale esas alanın en fazla %30'u (Md. 5/8). */
export const EMSAL_DISI = 0.3;
/** Planda TAKS yoksa ayrık/blok nizamda üst sınır (Md. 5/6). */
export const TAKS_VARSAYILAN = 0.4;
/** Kat sınırı hiç yoksa denenen en çok kat. */
const KAT_TARAMA = 60;
const MAX_C = 8, MAX_R = 4;

/** Bir katın daire kapasitesi: tek bir (bina × kat) hücresi; villa tipinde tüm bina tek hücredir. */
export interface Slot { b: number; f0: number; f1: number; alan: number; kap: number; daireler: Tip[] }

export interface SatisSatir {
  tip: Tip; etiket: string; adet: number; m2: number;
  fiyat: number | null; hasilat: number | null; m2Fiyat: number | null; not: string;
}
export interface Satis { satirlar: SatisSatir[]; toplam: number | null; toplamMetin: string; not: string }

export interface Secenek {
  key: string; c: number; r: number; k: number; n: number;
  tur: "Tek bina" | "Villa tipi" | "Blok";
  etiket: string; baslik: string;
  bw: number; bd: number; tabanBina: number; toplamTaban: number; kapasite: number;
  emsal: number; kullanilan: number; kullanim: number; kullanilamayan: number;
  yukseklik: number; yan: number; arka: number; art: number; sol: number; W: number; Dd: number; gap: number;
  katAlan: number[]; // bir binanın katlarının alanı (alttan üste)
}

export interface ImarResult {
  input: ImarInput;
  alan: number;
  G: number; D: number; // cephe ve derinlik (m)
  cepheKare: boolean;
  derNot: string;
  eksik: boolean; // ne KAKS ne kat sınırı var
  taksEff: number;
  taksVarsayilan: boolean;
  taban: number; // TAKS × A (bitişikte TAKS boşsa Infinity)
  zarf: { W: number; Dd: number; alan: number; n: number } | null;
  emsal: number; // KAKS × A; yoksa seçili seçeneğin taban × kat sınırı
  kullanilan: number; // seçili seçeneğin kullandığı emsal
  kullanilamayan: number;
  katSiniri: number | null;
  katKaynak: string;
  hmaxModu: boolean;
  hmaxYetmez: boolean;
  opts: Secenek[];
  sel: Secenek | null;
  neden: string; // seçenek yoksa nedeni
  katSayisi: number;
  slots: Slot[];
  slotAd: string; // "kat" ya da "bina" (villa tipi)
  toplamDaire: number;
  adet: Record<Tip, number>;
  sira: Tip[];
  karisim: string;
  kalan: number;
  asim: number;
  artan: number;
  tekTip: Record<Tip, number>;
  tekTipNot: string;
  mixBilgi: string;
  daireOzet: string;
  satilabilir: number;
  satis: Satis;
  brutMax: number;
  yukseklik: number;
  villaNet: number; // villa tipi seçenekte bir binanın satılabilir net alanı
  uyarilar: string[];
  bilgiler: string[];
}

const num = (v: unknown, def: number, min: number, max: number) => {
  const n = typeof v === "number" ? v : parseFloat(String(v ?? "").replace(",", "."));
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : def;
};
/** Boş/null -> null; hiç verilmemiş (undefined) -> varsayılan; sayı -> aralığa getirilmiş. */
const opt = (v: unknown, def: number | null, min: number, max: number): number | null => {
  if (v === undefined) return def;
  if (v === null || String(v).trim() === "") return null;
  const n = typeof v === "number" ? v : parseFloat(String(v).replace(",", "."));
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : def;
};

/** Girdileri makul aralığa getirir. Bilinmeyen anahtarlar yok sayılır. */
export function sanitize(raw: Raw): ImarInput {
  const D = DEFAULTS;
  const katN = opt(raw.kat, null, 0, 200);
  const kaksN = opt(raw.kaks, D.kaks, 0, 20);
  const hmaxN = opt(raw.hmax, null, 0, 500);
  const cepheN = opt(raw.c, D.cephe, 0, 10000);
  const yolN = opt(raw.yol, null, 0, 200);
  // Hash'te "+" boşluğa dönüşebilir; "3+1", "3 1" ve "31" aynı kabul edilir.
  const fillRaw = String(raw.fill ?? "").replace(/[ +]/g, "");
  const fill: Tip | "yok" = TIPLER.includes(fillRaw as Tip) ? (fillRaw as Tip) : "yok";
  const n = rec((t) => (t === fill ? 0 : Math.round(num(raw["n" + t], 0, 0, 999))));
  const s = rec((t) => num(raw["s" + t], D.s[t], 20, 500));
  const p = rec((t) => {
    const x = opt(raw["p" + t], null, 0, 1e11);
    return x && x > 0 ? x : null;
  });
  const kul = raw.kul === "karma" || raw.kul === "ticaret" ? raw.kul : "konut";
  const niz = raw.niz === "blok" || raw.niz === "bitisik" ? raw.niz : "ayrik";
  const sec = /^c\d+r\d+$/.test(String(raw.sec ?? "")) ? String(raw.sec) : "";
  return {
    a: num(raw.a, D.a, 1, 1000000),
    cephe: cepheN && cepheN > 0 ? cepheN : null,
    kul, niz,
    taks: opt(raw.taks, D.taks, 0.01, 1),
    kaks: kaksN && kaksN > 0 ? kaksN : null,
    kat: katN && Math.round(katN) > 0 ? Math.round(katN) : null,
    ky: num(raw.ky, D.ky, 1, 10),
    mod: raw.mod === "hmax" ? "hmax" : "kat",
    hmax: hmaxN && hmaxN > 0 ? hmaxN : null,
    sub: num(raw.sub, D.sub, 0, 1.2),
    yol: yolN && yolN > 0 ? yolN : null,
    on: num(raw.on, D.on, 0, 100), yan: num(raw.yan, D.yan, 0, 100), arka: num(raw.arka, D.arka, 0, 100),
    min: num(raw.min, D.min, 3, 50),
    verim: num(raw.verim, D.verim, 60, 100),
    sec, fill, n, s, p,
  };
}

// ---------- Yönetmelik yardımcıları ----------
/** Md. 9/1-a: planda kat/yükseklik yoksa yol genişliğine göre en çok kat. */
export function yolKat(y: number): number {
  return y <= 7 ? 2 : y <= 10 ? 3 : y <= 12 ? 4 : y <= 15 ? 5 : y <= 20 ? 6 : y <= 25 ? 8 : y <= 35 ? 10 : y <= 50 ? 14 : 18;
}

/** Md. 23/1-ç ve 23/1-d: dörtten fazla katlı binada yan ve arka her kat için +0,50 m. Kat = yükseklik / 3, 2,50 m'yi aşan artık 1 kat. */
function katArt(n: number, ky: number): number {
  const H = n * ky;
  const katSay = Math.floor(H / 3 + 1e-9) + (H - Math.floor(H / 3 + 1e-9) * 3 > 2.5 + 1e-9 ? 1 : 0);
  return Math.max(0, katSay - 4) * 0.5;
}

/** Md. 6/2: konut/ticarette asgari parsel genişliği. */
function minGenislik(kat: number, niz: Nizam, yan: number): number {
  const yanT = niz === "ayrik" ? 2 * yan : niz === "blok" ? yan : 0;
  return kat <= 4 ? yanT + 6 : kat >= 10 ? yanT + 12 : yanT + 6 + 0.6 * (kat - 4);
}

interface Geo { G: number; D: number; niz: Nizam; on: number; yan: number; arka: number; ky: number; min: number; taksLim: number; alan: number }
interface Zarf { yan: number; arka: number; art: number; sol: number; W: number; Dd: number; gap: number }

/** Çekme zarfı: n katlı bina için yan/arka mesafeleri (Md. 23) ve yapılaşabilir dikdörtgen. */
function zarfN(g: Geo, n: number): Zarf {
  const art = katArt(n, g.ky);
  const yan = g.yan + art, arka = g.arka + art;
  const sol = g.niz === "ayrik" ? yan : 0;
  const sag = g.niz === "ayrik" ? yan : g.niz === "blok" ? yan : 0;
  return { yan, arka, art, sol, W: g.G - sol - sag, Dd: g.D - g.on - arka, gap: 2 * yan };
}

/**
 * Seçenek motoru: (c sütun × r sıra) düzenleri için en uygun kat sayısını bulur.
 * Binalar eşit, aralarındaki mesafe iki binanın yan mesafeleri toplamıdır (Md. 24).
 */
export function secenekler(
  g: Geo, kaks: number | null, limit: number, hm: boolean, sub: number,
): { liste: Secenek[]; neden: string } {
  const emsalKaks = kaks !== null ? kaks * g.alan : null;
  const nMax = Math.max(1, Math.min(limit, KAT_TARAMA));
  const cMax = g.niz === "bitisik" ? 1 : MAX_C;
  const hepsi: Secenek[] = [];

  for (let c = 1; c <= cMax; c++) for (let r = 1; r <= MAX_R; r++) {
    const k = c * r;
    let secili: Secenek | null = null;
    let tamam = false;
    for (let n = emsalKaks === null ? nMax : 1; n <= nMax && !tamam; n++) {
      const z = zarfN(g, n);
      const bw = (z.W - (c - 1) * z.gap) / c;
      const bdMax = (z.Dd - (r - 1) * z.gap) / r;
      if (bw < g.min - 1e-9 || bdMax < g.min - 1e-9) continue;
      const tabanBina = Math.min(bw * bdMax, (g.taksLim * g.alan) / k);
      const bd = tabanBina / bw;
      if (bd < g.min - 1e-9) continue;
      const toplamTaban = k * tabanBina;
      const kapasite = n * toplamTaban;
      const emsal = emsalKaks ?? kapasite;
      const karsilar = kapasite >= emsal * (1 - 1e-9);
      if (!karsilar && secili && kapasite <= secili.kapasite + 1e-9) continue;
      const kullanilan = Math.min(emsal, kapasite);
      const katAlan: number[] = [];
      for (let f = 0; f < n; f++) katAlan.push(Math.min(tabanBina, kullanilan / k - f * tabanBina));
      const tur = k === 1 ? "Tek bina" : tabanBina <= 200 && n <= 3 ? "Villa tipi" : "Blok";
      secili = {
        key: `c${c}r${r}`, c, r, k, n, tur,
        etiket: tur === "Villa tipi" ? `Villa tipi · ${k} müstakil bina` : tur === "Blok" ? `${k} blok` : "Tek bina",
        baslik: `${tur === "Tek bina" ? "Tek bina" : tur === "Villa tipi" ? `${k} villa` : `${k} blok`} · ${n} kat`,
        bw, bd, tabanBina, toplamTaban, kapasite, emsal, kullanilan,
        kullanim: emsal > 0 ? kullanilan / emsal : 1, kullanilamayan: Math.max(0, emsal - kullanilan),
        yukseklik: hm ? sub + n * g.ky : n * g.ky,
        yan: z.yan, arka: z.arka, art: z.art, sol: z.sol, W: z.W, Dd: z.Dd, gap: z.gap, katAlan,
      };
      if (karsilar) tamam = true;
    }
    if (secili) hepsi.push(secili);
  }

  // Aynı bina sayısı + kat sayısı için yalnızca en iyisi
  const tek = new Map<string, Secenek>();
  for (const o of hepsi) {
    const key = `${o.k}-${o.n}`;
    const eski = tek.get(key);
    if (!eski || o.kullanim > eski.kullanim + 1e-9) tek.set(key, o);
  }
  const sirali = [...tek.values()].sort((x, y) =>
    Math.abs(y.kullanim - x.kullanim) > 1e-6 ? y.kullanim - x.kullanim : x.k !== y.k ? x.k - y.k : y.n - x.n);
  let liste = sirali.slice(0, 6);
  const tekBina = sirali.find((o) => o.k === 1);
  if (tekBina && !liste.includes(tekBina)) liste = [...liste.slice(0, 5), tekBina];
  if (liste.length) return { liste, neden: "" };

  // Neden yok?
  const z = zarfN(g, 1);
  let neden: string;
  if (z.W <= 0 || z.Dd <= 0) {
    neden = `Bahçe mesafeleri düşülünce yapılaşabilir alan kalmıyor (cephe ${fmt(g.G)} m, derinlik ${fmt(g.D)} m). Bahçe mesafelerini ya da cepheyi gözden geçirin (Md. 23/1).`;
  } else if (z.W < g.min || z.Dd < g.min) {
    neden = `Bahçe mesafeleri düşülünce yapılaşabilir alan ${fmt(z.W)} × ${fmt(z.Dd)} m kalıyor; bu, en küçük bina ölçüsü olan ${fmt(g.min)} m'den dar olduğu için hiçbir bina sığmıyor.`;
  } else if (Math.min(z.W * z.Dd, g.taksLim * g.alan) / z.W < g.min) {
    neden = `TAKS ile izin verilen taban alanı (${fmt(g.taksLim * g.alan)} m²) çok küçük; en küçük bina ölçüsüne (${fmt(g.min)} × ${fmt(g.min)} m) bile yetmiyor.`;
  } else {
    neden = "Bu kat sınırı, bahçe mesafeleri ve TAKS ile geçerli bir yerleşim bulunamadı.";
  }
  return { liste: [], neden };
}

export function hesapla(raw: Raw = flat(DEFAULTS)): ImarResult {
  const i = sanitize(raw);
  const alan = i.a;
  const cepheKare = i.cephe === null;
  const G = i.cephe ?? Math.sqrt(alan);
  const D = alan / G;
  const taksEff = i.taks ?? TAKS_VARSAYILAN;
  const taksVarsayilan = i.taks === null;
  const bitisikTaksYok = i.niz === "bitisik" && taksVarsayilan;
  const taksLim = bitisikTaksYok ? Infinity : taksEff;
  const taban = taksLim * alan;
  const uyarilar: string[] = [];
  const bilgiler: string[] = [];

  // Yükseklik sınırı: Hmax → (Hmax − subasman) / kat yüksekliği aşağı yuvarlanır (Md. 9/1-c); yoksa yol genişliği (Md. 9/1-a)
  const hm = i.mod === "hmax" && i.hmax !== null;
  let limit: number | null = hm ? Math.floor((i.hmax! - i.sub) / i.ky + 1e-9) : i.mod === "kat" ? i.kat : null;
  let katKaynak = hm ? `Hmax ${fmt(i.hmax!, 2)} m, subasman ${fmt(i.sub, 2)} m, kat yüksekliği ${fmt(i.ky, 2)} m (Md. 9/1-c)` : limit !== null ? "İmar durumundaki kat adedi" : "";
  if (limit === null && i.yol !== null) {
    limit = yolKat(i.yol);
    katKaynak = `Yol genişliği ${fmt(i.yol)} m → planda kat yoksa en çok ${limit} kat (Md. 9/1-a)`;
    bilgiler.push(`Kat adedi ve Hmax girilmediği için yol genişliğine göre en çok ${limit} kat alındı (Md. 9/1-a).`);
  }
  if (limit !== null && limit < 0) limit = 0;
  const hmaxYetmez = hm && limit === 0;
  const eksik = i.kaks === null && limit === null;
  let limitEff = limit;
  if (limit === null && i.kaks !== null) {
    limitEff = KAT_TARAMA;
    katKaynak = `Sınır girilmedi; en çok ${KAT_TARAMA} kat denendi`;
    bilgiler.push("Kat adedi, Hmax ve yol genişliği girilmediği için kat sınırı yok; yalnızca emsal ve bahçe mesafeleri sınırlıyor. İmar durumundaki kat sınırını girmeniz önerilir.");
  }

  const geo: Geo = { G, D, niz: i.niz, on: i.on, yan: i.yan, arka: i.arka, ky: i.ky, min: i.min, taksLim, alan };
  let opts: Secenek[] = [];
  let neden = "";
  if (eksik) neden = "Emsal (KAKS) ya da kat adedi / Hmax / yol genişliği gerekli.";
  else if (hmaxYetmez) neden = "Hmax bu kat yüksekliğiyle tek kata bile yetmiyor.";
  else {
    const s = secenekler(geo, i.kaks, limitEff!, hm, i.sub);
    opts = s.liste;
    neden = s.neden;
  }
  const sel = opts.find((o) => o.key === i.sec) ?? opts[0] ?? null;

  const emsal = sel ? sel.emsal : i.kaks !== null ? i.kaks * alan : 0;
  const kullanilan = sel ? sel.kullanilan : 0;
  const kullanilamayan = sel ? sel.kullanilamayan : 0;
  const katSayisi = sel ? sel.n : 0;
  const z1 = zarfN(geo, sel ? sel.n : 1);
  const zarf = z1.W > 0 && z1.Dd > 0 ? { W: z1.W, Dd: z1.Dd, alan: z1.W * z1.Dd, n: sel ? sel.n : 1 } : null;
  const satilabilir = (kullanilan * i.verim) / 100;
  const yukseklik = sel ? sel.yukseklik : 0;

  // Yerleşim hücreleri: bina × kat (villa tipinde bina başına tek hücre), üst kattan başlayarak
  const slots: Slot[] = [];
  const villa = sel?.tur === "Villa tipi";
  if (sel) {
    if (villa) {
      const tp = sel.katAlan.reduce((x, y) => x + y, 0);
      for (let b = 0; b < sel.k; b++) slots.push({ b, f0: 0, f1: sel.n - 1, alan: tp, kap: (tp * i.verim) / 100, daireler: [] });
    } else {
      for (let f = sel.n - 1; f >= 0; f--) for (let b = 0; b < sel.k; b++)
        slots.push({ b, f0: f, f1: f, alan: sel.katAlan[f], kap: (sel.katAlan[f] * i.verim) / 100, daireler: [] });
    }
  }
  const slotAd = villa ? "bina" : "kat";
  const ready = slots.length > 0;
  const villaNet = villa && ready ? Math.floor(slots[0].kap * 10) / 10 : 0;

  // Daire karışımı: yerleşim hücre bazındadır (hücreler arasında bölünme yok).
  const fill = i.fill;
  const sira: Tip[] = fill === "yok" ? [...TIPLER] : [...TIPLER.filter((t) => t !== fill), fill];
  const manuel = ready ? TIPLER.reduce((x, t) => x + (t === fill ? 0 : i.n[t] * i.s[t]), 0) : 0;
  const girilenSayi = TIPLER.reduce((x, t) => x + (t === fill ? 0 : i.n[t]), 0);
  const kalan = ready ? satilabilir - manuel : 0;
  const asim = ready && kalan < -1e-9 ? -kalan : 0;
  const adet = rec(() => 0);
  const sigmadi = rec(() => 0);
  const bos = slots.map((k) => k.kap);
  if (ready) {
    const kuyruk: Tip[] = [];
    [...TIPLER].filter((t) => t !== fill).sort((x, y) => i.s[y] - i.s[x]).forEach((t) => { for (let k = 0; k < i.n[t]; k++) kuyruk.push(t); });
    for (const t of kuyruk) {
      const hedef = bos.findIndex((b) => b >= i.s[t] - 1e-9);
      if (hedef < 0) { sigmadi[t]++; continue; }
      slots[hedef].daireler.push(t);
      bos[hedef] -= i.s[t];
      adet[t]++;
    }
    if (fill !== "yok" && asim === 0) {
      for (let k = 0; k < slots.length; k++) {
        const c = Math.floor(bos[k] / i.s[fill] + 1e-9);
        for (let x = 0; x < c; x++) slots[k].daireler.push(fill);
        bos[k] -= c * i.s[fill];
        adet[fill] += c;
      }
    }
  }
  const toplamDaire = TIPLER.reduce((x, t) => x + adet[t], 0);
  const artan = ready ? bos.reduce((x, y) => x + Math.max(0, y), 0) : 0;
  const tekTip = rec((t) => (ready ? slots.reduce((x, k) => x + Math.floor(k.kap / i.s[t] + 1e-9), 0) : 0));
  const karisim = sira.filter((t) => adet[t] > 0).map((t) => `${adet[t]} × ${ETIKET[t]}`).join(" · ");
  const tekTipNot = ready ? `Tek tip olsaydı (${slotAd} bazında): ` + TIPLER.map((t) => `${ETIKET[t]} → ${tekTip[t]}`).join(" · ") : "";
  const mixBilgi = !ready ? "" : asim > 0
    ? `Seçilen daireler satılabilir alanı ${m2(asim)} aşıyor.`
    : fill !== "yok" ? `${ETIKET[fill]} otomatik: ${adet[fill]} daire · Artan alan: ${m2(artan)}`
    : toplamDaire > 0 ? `Yerleşen ${toplamDaire} daire · Artan alan: ${m2(artan)}` : "";
  const daireOzet = !ready ? "Önce bir yapılaşma seçeneği gerekli."
    : toplamDaire === 0 && girilenSayi === 0 && fill === "yok" ? `Satılabilir net alan ${m2(satilabilir)} · henüz daire girilmedi`
    : `Satılabilir net alan ${m2(satilabilir)} · ${toplamDaire} daire${karisim ? " (" + karisim + ")" : ""}`;

  // Satış: fiyatlar yalnızca kullanıcıdan gelir
  const satirlar: SatisSatir[] = TIPLER.map((t) => {
    const fiyat = i.p[t];
    const hasilat = fiyat !== null && adet[t] > 0 ? adet[t] * fiyat : null;
    const m2Fiyat = fiyat !== null ? fiyat / i.s[t] : null;
    const base = `${adet[t]} daire · ${fmt(i.s[t])} m²`;
    const not = adet[t] === 0 ? "" : fiyat === null ? base
      : `${base} · Hasılat: ${para(hasilat!)} · m² fiyatı: ${para(m2Fiyat!)}/m²`;
    return { tip: t, etiket: ETIKET[t], adet: adet[t], m2: i.s[t], fiyat, hasilat, m2Fiyat, not };
  });
  const girilen = satirlar.filter((x) => x.hasilat !== null);
  const toplam = girilen.length ? girilen.reduce((x, y) => x + y.hasilat!, 0) : null;
  const eksikFiyat = satirlar.some((x) => x.adet > 0 && x.fiyat === null);
  const satis: Satis = {
    satirlar, toplam,
    toplamMetin: toplam === null ? "Fiyat girildiğinde toplam satış tutarı burada görünür." : `Toplam satış: ${para(toplam)}`,
    not: toplam !== null && eksikFiyat ? "Eksik fiyat var; toplam yalnızca fiyat girilen tipleri kapsıyor." : "",
  };

  // Uyarılar
  if (!sel && neden) uyarilar.push(neden);
  const kRef = sel ? sel.n : Math.max(1, Math.min(limitEff ?? 1, Math.ceil(((i.kaks ?? 0) * alan) / Math.max(1, Math.min(taban, alan)) - 1e-9)));
  if (!eksik && !hmaxYetmez) {
    const gerekenG = minGenislik(kRef, i.niz, i.yan);
    if (G < gerekenG - 1e-9)
      uyarilar.push(`Cephe ${fmt(G)} m; ${kRef} katlı yapı için asgari parsel genişliği ${fmt(gerekenG, 2)} m (Md. 6/2).`);
    else if (kRef <= 4 && G - minGenislik(4, i.niz, i.yan) < 1e-9)
      bilgiler.push(`Cephe (${fmt(G)} m) 4 kata kadar asgari parsel genişliğine (${fmt(minGenislik(4, i.niz, i.yan), 2)} m) tam eşit; 5 kat ve üstü için yetmez (Md. 6/2).`);
    if (i.niz !== "bitisik" && D < i.on + 13 - 1e-9)
      uyarilar.push(`Derinlik ${fmt(D)} m; ön bahçeli nizamda asgari parsel derinliği ön bahçe + 13 = ${fmt(i.on + 13)} m (Md. 6/3).`);
    else if (D < i.on + 13 - 1e-9)
      uyarilar.push(`Derinlik ${fmt(D)} m; asgari parsel derinliği ön bahçe + 13 = ${fmt(i.on + 13)} m (Md. 6/3).`);
  }
  if (sel && sel.kullanilamayan > 0.5)
    uyarilar.push(`Bu seçenekte emsalin ${m2(sel.kullanilamayan)} kısmı kullanılamıyor (kat sınırı, TAKS ya da bahçe mesafeleri).`);
  {
    const n = sel ? sel.n : 4;
    if (i.kul === "konut" && i.ky > (n <= 3 ? 4 : 3.6) + 1e-9)
      uyarilar.push("Konutta kat yüksekliği en fazla 3,60 m; bodrum hariç 3 katı geçmeyen binada 4,00 m (Md. 28/1).");
    else if (i.kul === "ticaret" && i.ky > 4 + 1e-9)
      uyarilar.push("Ticarette kat yüksekliği zemin katta en fazla 4,50 m, diğer katlarda 4,00 m (Md. 28/1).");
    else if (i.kul === "karma" && i.ky > 4.5 + 1e-9)
      uyarilar.push("Karma yapıda zemin kat en fazla 4,50 m, konut katları 3,60 m (Md. 28/1).");
    else if (i.kul === "karma" && i.ky > 3.6 + 1e-9)
      bilgiler.push("Karma yapıda zemin kat 4,50 m olabilir; üstteki konut katları en fazla 3,60 m (Md. 28/1).");
  }
  if (asim > 0) uyarilar.push(`Seçilen daireler satılabilir alanı ${m2(asim)} aşıyor.`);
  const en = slots.reduce((x, k) => Math.max(x, k.kap), 0);
  TIPLER.forEach((t) => {
    if (sigmadi[t] > 0)
      uyarilar.push(`${sigmadi[t]} adet ${ETIKET[t]} yerleşemedi (${villa ? "bir binanın" : "bir katın"} net alanı en çok ${m2(en)}); daireler ${villa ? "binalar" : "katlar"} arasında bölünemez.`);
  });

  // Bilgiler
  if (cepheKare) bilgiler.push(`Cephe girilmedi; arsa kare kabul edildi (cephe ${fmt(G)} m).`);
  if (taksVarsayilan && !bitisikTaksYok) bilgiler.push("Planda TAKS yoksa ayrık ve blok nizamda en fazla 0,40 (Md. 5/6).");
  if (bitisikTaksYok) bilgiler.push("Bitişik nizamda TAKS girilmedi; taban yalnızca bahçe mesafeleriyle sınırlı.");
  if (i.kaks === null && !eksik) bilgiler.push("KAKS verilmediği için emsal = taban alanı × kat adedi (Md. 21/4).");
  if (hm && limit! > 0)
    bilgiler.push(`Hmax ${fmt(i.hmax!, 2)} m → en fazla ${limit} kat (subasman ${fmt(i.sub, 2)} m + ${limit} × ${fmt(i.ky, 2)} m = ${fmt(i.sub + limit! * i.ky, 2)} m, Md. 9/1-c)`);
  if (sel && sel.art > 0)
    bilgiler.push(`${sel.n} katlı binada yan ve arka mesafe +${fmt(sel.art, 2)} m artar (Md. 23/1-ç): yan ${fmt(sel.yan, 2)} m, arka ${fmt(sel.arka, 2)} m.`);

  return {
    input: i, alan, G, D, cepheKare, derNot: `Derinlik = alan ÷ cephe = ${fmt(D)} m`, eksik, taksEff, taksVarsayilan, taban, zarf,
    emsal, kullanilan, kullanilamayan, katSiniri: limit, katKaynak, hmaxModu: hm, hmaxYetmez, opts, sel, neden, katSayisi, slots, slotAd,
    toplamDaire, adet, sira, karisim, kalan, asim, artan, tekTip, tekTipNot, mixBilgi, daireOzet, satilabilir, satis,
    brutMax: kullanilan * (1 + EMSAL_DISI), yukseklik, villaNet, uyarilar, bilgiler,
  };
}

// ---------- Biçimlendirme ----------
export const fmt = (n: number, max = 1) =>
  new Intl.NumberFormat("tr-TR", { maximumFractionDigits: max, minimumFractionDigits: 0 }).format(n);
export const m2 = (n: number) => `${fmt(n)} m²`;
const para = (n: number) => `${fmt(Math.round(n), 0)} ₺`;

export interface Card { key: string; label: string; value: string; note: string }

/** Adım 1 sonuç kartları: emsal, taban sınırı, kat sınırı. */
export function kartlar(r: ImarResult): Card[] {
  const i = r.input;
  const emsalVar = i.kaks !== null || r.sel !== null;
  const zarfAlan = r.zarf ? r.zarf.alan : 0;
  const tabanDeger = Math.min(r.taban, zarfAlan || r.taban);
  const tabanOk = Number.isFinite(tabanDeger) && (r.zarf !== null || Number.isFinite(r.taban));
  const taksNot = Number.isFinite(r.taban) ? `TAKS ${fmt(r.taksEff, 2)} × arsa = ${m2(r.taban)}` : "TAKS yok (bitişik)";
  return [
    { key: "emsal", label: "Toplam inşaat alanı (emsal)", value: emsalVar ? m2(r.emsal) : "—",
      note: i.kaks === null ? "Emsal yok; seçeneğe göre taban × kat adedi (Md. 21/4)." : `KAKS ${fmt(i.kaks, 2)} × arsa (Md. 5/5).` },
    { key: "taban", label: "Taban sınırı", value: tabanOk ? m2(tabanDeger) : "—",
      note: `${taksNot}${r.zarf ? ` · Çekme zarfı ${fmt(r.zarf.W)} × ${fmt(r.zarf.Dd)} m = ${m2(zarfAlan)}` : " · Çekme zarfı yok"} (Md. 20/3, küçüğü)` },
    { key: "kat", label: "Kat sınırı", value: r.katSiniri !== null ? `${r.katSiniri} kat` : r.eksik ? "—" : `${r.katSiniri ?? 60} kat`,
      note: r.katKaynak || (r.eksik ? "Kat adedi, Hmax ya da yol genişliği girin." : "") },
  ];
}

export function brutNot(r: ImarResult) {
  if (!r.sel) return "";
  return `Emsal harici alanlar (balkon, merdiven vb.) emsale esas alanın en fazla %30'u kadar olabilir (Md. 5/8). Brüt inşaat alanı en fazla ≈ ${m2(r.brutMax)} (kullanılan emsal × 1,30). Bilgi amaçlıdır.`;
}

// ---------- URL hash ----------
const KNOWN = /^(a|c|kul|niz|kaks|taks|mod|kat|hmax|sub|ky|yol|on|yan|arka|min|verim|sec|fill|[nsp](11|21|31|41))$/;

/** Boş TAKS/KAKS/kat sınırı/cephe "taks=" gibi boş değerle yazılır; boş fiyatlar yazılmaz. */
export function toHash(i: ImarInput) {
  const parts: string[] = [];
  Object.entries(flat(i)).forEach(([k, v]) => {
    if (/^p\d\d$/.test(k) && v === null) return;
    if (k === "sec" && !v) return;
    parts.push(`${k}=${v ?? ""}`);
  });
  return parts.join("&");
}

/** Eski bağlantılar çalışır: a yoksa g × d alan (g cephe) olur; cephe yoksa arsa kare; tip=X → fill = X (ozel → 2+1). */
export function fromHash(hash: string): ImarInput {
  const p = new URLSearchParams(hash.replace(/^#/, ""));
  const raw: Raw = {};
  p.forEach((v, k) => { if (KNOWN.test(k)) raw[k] = v; });
  if (!p.has("c")) raw.c = "";
  if (!p.has("fill") && p.has("tip")) {
    const c = p.get("tip")!.replace(/[ +]/g, "");
    raw.fill = c === "ozel" ? "21" : c;
  }
  if (!p.has("a") && p.has("g") && p.has("d")) {
    const g = num(p.get("g"), 20, 1, 1000);
    raw.a = g * num(p.get("d"), 30, 1, 1000);
    raw.c = g;
  }
  return sanitize(raw);
}
