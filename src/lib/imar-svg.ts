/**
 * İmar hesaplayıcı görselleri: alan akışı, kuşbakışı plan, yandan kütle ve seçenek kartları.
 * Saf string üretir; build sırasında ve tarayıcıda aynı kod çalışır.
 */
import { ETIKET, fmt, m2, type ImarResult, type Secenek, type Tip } from "./imar";

const f = (n: number) => (Math.round(n * 10) / 10).toString();
const MAX_IKON = 40;

/** Alan akışı: Arsa → Emsal → Kullanılan → Satılabilir → girilen daireler. Yatay ve dikey (mobil) iki SVG üretir. */
export function akisSvg(r: ImarResult): string {
  const vals = [r.alan, r.emsal, r.kullanilan, r.satilabilir];
  const names = ["ARSA", "EMSAL", "KULLANILAN", "SATILABİLİR", "DAİRE"];
  const texts = [m2(r.alan), r.emsal > 0 ? m2(r.emsal) : "—", r.sel ? m2(r.kullanilan) : "—", r.sel ? m2(r.satilabilir) : "—", r.toplamDaire > 0 ? `${r.toplamDaire} daire` : "henüz yok"];
  const max = Math.max(...vals, 1);
  const n = r.toplamDaire;
  const shown = Math.min(n, MAX_IKON);
  const ikon: Tip[] = r.sira.flatMap((t) => Array<Tip>(r.adet[t]).fill(t)).slice(0, shown);

  // Yatay
  const W = 600, colW = 120, base = 168, maxH = 112, bw = 80, ic = 10, gap = 3, perRow = 6;
  let h = `<svg viewBox="0 0 ${W} 200" role="img" aria-label="Alan akışı: arsa, emsal, kullanılan, satılabilir alan, daire adedi" xmlns="http://www.w3.org/2000/svg">`;
  for (let c = 0; c < 5; c++) {
    const x = c * colW + (colW - bw) / 2;
    let top = base;
    if (c < 4) {
      const bh = vals[c] > 0 ? Math.max(3, (maxH * vals[c]) / max) : 0;
      top = base - bh;
      if (bh > 0) h += `<rect x="${f(x)}" y="${f(top)}" width="${bw}" height="${f(bh)}" class="im-bld"/>`;
    } else if (n > 0) {
      const rows = Math.max(1, Math.ceil((shown + (n > MAX_IKON ? 1 : 0)) / perRow));
      top = base - rows * (ic + gap) + gap;
      for (let k = 0; k < shown; k++) {
        const rr = Math.floor(k / perRow), cc = k % perRow;
        h += `<rect x="${f(x + cc * (ic + gap))}" y="${f(base - (rr + 1) * (ic + gap) + gap)}" width="${ic}" height="${ic}" class="im-ico im-i${ikon[k]}"/>`;
      }
      if (n > MAX_IKON) {
        const rr = Math.floor(shown / perRow), cc = shown % perRow;
        h += `<text x="${f(x + cc * (ic + gap))}" y="${f(base - (rr + 1) * (ic + gap) + gap + 9)}" class="im-t im-sub">+${n - MAX_IKON}</text>`;
      }
    }
    h += `<text x="${f(c * colW + colW / 2)}" y="${f(top - 8)}" class="im-t ${c === 4 && n === 0 ? "im-sub" : "im-dim"}" text-anchor="middle">${texts[c]}</text>`;
    h += `<text x="${f(c * colW + colW / 2)}" y="${base + 20}" class="im-t im-sub" text-anchor="middle">${names[c]}</text>`;
    if (c < 4) h += `<path d="M${f(c * colW + colW - 14)} ${base - 10} l8 0 m-4 -4 l4 4 l-4 4" class="im-arrow"/>`;
  }
  h += `<line x1="8" y1="${base}" x2="592" y2="${base}" class="im-ground"/></svg>`;

  // Dikey (mobil)
  const VW = 360, fullW = 340, rowH = 48, vperRow = 22, vic = 12, vgap = 3;
  const iconRows = n > 0 ? Math.max(1, Math.ceil((shown + (n > MAX_IKON ? 1 : 0)) / vperRow)) : 0;
  const VH = 4 * rowH + 28 + iconRows * (vic + vgap) + 8;
  let v = `<svg viewBox="0 0 ${VW} ${VH}" role="img" aria-label="Alan akışı: arsa, emsal, kullanılan, satılabilir alan, daire adedi" xmlns="http://www.w3.org/2000/svg">`;
  for (let c = 0; c < 4; c++) {
    const y = c * rowH;
    const bwv = vals[c] > 0 ? Math.max(3, (fullW * vals[c]) / max) : 0;
    v += `<text x="10" y="${y + 14}" class="im-t im-sub">${names[c]}</text>`;
    v += `<text x="${VW - 10}" y="${y + 14}" class="im-t im-dim" text-anchor="end">${texts[c]}</text>`;
    if (bwv > 0) v += `<rect x="10" y="${y + 20}" width="${f(bwv)}" height="16" class="im-bld"/>`;
  }
  const y4 = 4 * rowH;
  v += `<text x="10" y="${y4 + 14}" class="im-t im-sub">${names[4]}</text>`;
  v += `<text x="${VW - 10}" y="${y4 + 14}" class="im-t ${n === 0 ? "im-sub" : "im-dim"}" text-anchor="end">${texts[4]}</text>`;
  for (let k = 0; k < shown; k++) {
    v += `<rect x="${10 + (k % vperRow) * (vic + vgap)}" y="${y4 + 24 + Math.floor(k / vperRow) * (vic + vgap)}" width="${vic}" height="${vic}" class="im-ico im-i${ikon[k]}"/>`;
  }
  if (n > MAX_IKON) {
    v += `<text x="${10 + (shown % vperRow) * (vic + vgap)}" y="${y4 + 24 + Math.floor(shown / vperRow) * (vic + vgap) + 10}" class="im-t im-sub">+${n - MAX_IKON}</text>`;
  }
  v += `</svg>`;
  return `<div class="im-akis-h">${h}</div><div class="im-akis-v">${v}</div>`;
}

/** Kuşbakışı plan: parsel, yol bandı, çekme zarfı (kesikli) ve binalar. big = ölçü etiketli büyük görünüm. */
export function planSvg(r: ImarResult, o: Secenek | null, big: boolean): string {
  const G = r.G, D = r.D;
  const VW = big ? 600 : 240, pad = big ? 34 : 8, roadH = big ? 24 : 14, maxH = big ? 440 : 170;
  const sc = Math.min((VW - 2 * pad) / G, (maxH - roadH - 2 * pad) / D);
  const pw = G * sc, ph = D * sc;
  const x0 = (VW - pw) / 2, y0 = pad;
  const VH = y0 + ph + 4 + roadH + (big ? 10 : 4);
  let s = `<svg viewBox="0 0 ${VW} ${f(VH)}" role="img" aria-label="${o ? `Kuşbakışı plan: ${o.baslik}` : "Kuşbakışı plan"}" xmlns="http://www.w3.org/2000/svg">`;
  s += `<rect x="${f(x0)}" y="${f(y0)}" width="${f(pw)}" height="${f(ph)}" class="im-parsel"/>`;
  s += `<rect x="0" y="${f(y0 + ph + 4)}" width="${VW}" height="${roadH}" class="im-yol"/>`;
  s += `<text x="${VW / 2}" y="${f(y0 + ph + 4 + roadH / 2 + 3.5)}" class="im-t im-sub" text-anchor="middle">YOL${big ? ` · cephe ${fmt(G)} m` : ""}</text>`;
  if (big) s += `<text x="12" y="${f(y0 + ph / 2)}" class="im-t im-sub" text-anchor="middle" transform="rotate(-90 12 ${f(y0 + ph / 2)})">derinlik ${fmt(D)} m</text>`;
  if (o) {
    const ex = x0 + o.sol * sc, ey = y0 + o.arka * sc, ew = o.W * sc, eh = o.Dd * sc;
    s += `<rect x="${f(ex)}" y="${f(ey)}" width="${f(ew)}" height="${f(eh)}" class="im-zarf"/>`;
    const frontY = y0 + ph - r.input.on * sc;
    for (let ri = 0; ri < o.r; ri++) for (let ci = 0; ci < o.c; ci++) {
      const bx = ex + ci * (o.bw + o.gap) * sc;
      const bBot = frontY - ri * (o.bd + o.gap) * sc;
      const bTop = bBot - o.bd * sc;
      s += `<rect x="${f(bx)}" y="${f(bTop)}" width="${f(o.bw * sc)}" height="${f(o.bd * sc)}" class="im-bld"/>`;
      if (big && ri === 0 && ci === 0 && o.bw * sc > 70 && o.bd * sc > 16)
        s += `<text x="${f(bx + (o.bw * sc) / 2)}" y="${f((bTop + bBot) / 2 + 3.5)}" class="im-t im-bld-t" text-anchor="middle">${fmt(o.bw)} × ${fmt(o.bd)} m</text>`;
      if (big && ci < o.c - 1 && o.gap * sc >= 30)
        s += `<text x="${f(bx + o.bw * sc + (o.gap * sc) / 2)}" y="${f((bTop + bBot) / 2 + 3.5)}" class="im-t im-gap" text-anchor="middle">${fmt(o.gap)} m</text>`;
      if (big && ri < o.r - 1 && o.gap * sc >= 11 && ci === 0)
        s += `<text x="${f(bx + (o.bw * sc) / 2)}" y="${f(bTop - (o.gap * sc) / 2 + 3.5)}" class="im-t im-gap" text-anchor="middle">${fmt(o.gap)} m</text>`;
    }
    if (big) {
      if (r.input.on * sc >= 11) s += `<text x="${f(x0 + pw / 2)}" y="${f(y0 + ph - (r.input.on * sc) / 2 + 3.5)}" class="im-t im-gap" text-anchor="middle">ön ${fmt(r.input.on)} m</text>`;
      if (o.arka * sc >= 11) s += `<text x="${f(x0 + pw / 2)}" y="${f(y0 + (o.arka * sc) / 2 + 3.5)}" class="im-t im-gap" text-anchor="middle">arka ${fmt(o.arka)} m</text>`;
      if (o.sol * sc >= 22) s += `<text x="${f(x0 + (o.sol * sc) / 2)}" y="${f(y0 + ph / 2)}" class="im-t im-gap" text-anchor="middle">${fmt(o.yan)}</text>`;
    }
  } else {
    s += `<text x="${VW / 2}" y="${f(y0 + ph / 2)}" class="im-t im-sub" text-anchor="middle">Yapılaşma seçeneği yok</text>`;
  }
  return s + `</svg>`;
}

/** Yandan kütle: binalar yan yana, katlar ve daire kutuları (genişlik net m² ile orantılı). */
export function kutleSvg(r: ImarResult): string {
  const W = 600;
  const o = r.sel;
  if (!o) {
    return `<svg viewBox="0 0 ${W} 120" role="img" aria-label="Bina kütlesi" xmlns="http://www.w3.org/2000/svg"><text x="${W / 2}" y="64" class="im-t im-sub" text-anchor="middle">Çizilecek bina yok</text></svg>`;
  }
  const n = o.n, k = o.k;
  const hm = r.hmaxModu;
  const ky = r.input.ky;
  const sub = hm ? r.input.sub : 0;
  const hmax = hm ? r.input.hmax! : 0;
  const Ht = Math.max(sub + n * ky, hmax);
  const sm = Math.min(380 / Ht, 12);
  const fh = ky * sm, so = sub * sm;
  const padT = 26, padB = 62;
  const gy = padT + Ht * sm, H = gy + padB;
  const bx = 24, totW = 440, nx = bx + totW + 14;
  const gb = k > 1 ? Math.max(2, Math.min(10, 40 / k)) : 0;
  const bwp = (totW - (k - 1) * gb) / k;
  const g = fh >= 8 ? 2 : 0.5;
  const S = r.input.s;
  const villa = o.tur === "Villa tipi";
  let s = `<svg viewBox="0 0 ${W} ${f(H)}" role="img" aria-label="Bina kütlesi: katlar ve daireler" xmlns="http://www.w3.org/2000/svg">`;
  const step = fh >= 9 ? 1 : fh >= 5 ? 5 : 10;
  const slotOf = (b: number, fl: number) => r.slots.find((x) => x.b === b && x.f0 <= fl && fl <= x.f1);
  for (let b = 0; b < k; b++) {
    const xb = bx + b * (bwp + gb);
    for (let fl = 0; fl < n; fl++) {
      const y = gy - so - (fl + 1) * fh;
      const w = bwp * (o.katAlan[fl] / o.tabanBina);
      const sl = slotOf(b, fl);
      s += `<rect x="${f(xb + (bwp - w) / 2)}" y="${f(y)}" width="${f(w)}" height="${f(fh)}" class="${sl && sl.daireler.length > 0 ? "im-bld" : "im-bld im-bos"}"/>`;
    }
    // Daire kutuları: hücre başına bir kez (villa tipinde tüm bina yüksekliğince)
    r.slots.filter((x) => x.b === b && x.daireler.length > 0).forEach((sl) => {
      const w = bwp * (o.katAlan[sl.f0] / o.tabanBina);
      const x = xb + (bwp - w) / 2;
      const y = gy - so - (sl.f1 + 1) * fh;
      const hh = (sl.f1 - sl.f0 + 1) * fh;
      const cnt = sl.daireler.length;
      const used = sl.daireler.reduce((q, t) => q + S[t], 0);
      const den = Math.max(sl.kap, used, 1e-9);
      const ge = Math.min(g, (w * 0.3) / (cnt + 1));
      const avail = Math.max(1, w - (cnt + 1) * ge);
      let ux = x + ge;
      sl.daireler.forEach((t) => {
        const uw = (avail * S[t]) / den;
        s += `<rect x="${f(ux)}" y="${f(y + g)}" width="${f(uw)}" height="${f(Math.max(0.5, hh - 2 * g))}" class="im-unit im-u${t}"/>`;
        if (uw >= ETIKET[t].length * 6.2 + 6 && hh >= 13) s += `<text x="${f(ux + uw / 2)}" y="${f(y + hh / 2 + 3.5)}" class="im-t im-bld-t" text-anchor="middle">${ETIKET[t]}</text>`;
        ux += uw + ge;
      });
    });
  }
  for (let fl = 0; fl < n; fl++) {
    if ((fl + 1) % step === 0 || fl === n - 1) {
      const y = gy - so - (fl + 1) * fh;
      const cnt = villa ? 0 : r.slots.filter((x) => x.f0 === fl).reduce((q, x) => q + x.daireler.length, 0);
      const t = fh >= 12 ? `${fl + 1}. kat${villa ? "" : ` · ${cnt} daire`}` : `${fl + 1}`;
      s += `<text x="${nx}" y="${f(y + fh / 2 + 3.5)}" class="im-t im-sub">${t}</text>`;
    }
  }
  if (so > 0) {
    s += `<rect x="${bx}" y="${f(gy - so)}" width="${totW}" height="${f(so)}" class="im-subasman"/>`;
    if (so >= 10) s += `<text x="${bx + totW / 2}" y="${f(gy - so / 2 + 3.5)}" class="im-t im-sub" text-anchor="middle">subasman ${fmt(sub, 2)} m</text>`;
  }
  s += `<line x1="6" y1="${f(gy)}" x2="594" y2="${f(gy)}" class="im-ground"/>`;
  if (hm) {
    const hy = gy - hmax * sm;
    s += `<line x1="6" y1="${f(hy)}" x2="594" y2="${f(hy)}" class="im-hmax"/>`;
    s += `<text x="6" y="${f(hy - 4)}" class="im-t im-hmax-t">Hmax ${fmt(hmax, 2)} m</text>`;
  }
  s += `<text x="${bx + totW / 2}" y="${f(gy + 20)}" class="im-t im-sub" text-anchor="middle">${k > 1 ? `${k} bina · ` : ""}${n} kat · ${fmt(o.yukseklik)} m yükseklik</text>`;
  let lx = bx;
  r.sira.filter((t) => r.adet[t] > 0).forEach((t) => {
    const txt = `${ETIKET[t]} · ${fmt(S[t])} m²`;
    s += `<rect x="${f(lx)}" y="${f(gy + 36)}" width="11" height="11" class="im-unit im-u${t}"/>`;
    s += `<text x="${f(lx + 16)}" y="${f(gy + 45.5)}" class="im-t im-sub">${txt}</text>`;
    lx += 16 + txt.length * 6.2 + 14;
  });
  return s + `</svg>`;
}

/** Seçenek kartları (radio semantiği). selKey boş verilirse hiçbiri işaretli olmaz (istemci programatik işaretler). */
export function secenekHtml(r: ImarResult, selKey: string): string {
  if (!r.opts.length) return `<p class="imar-yok">${r.neden}</p>`;
  return r.opts.map((o) => {
    const pct = `%${fmt(o.kullanim * 100, 1)}`;
    const olcu = `${fmt(o.bw)} × ${fmt(o.bd)} m${o.k > 1 ? ` · ${o.k} adet` : ""}`;
    const taban = o.k > 1 ? `${m2(o.tabanBina)} (toplam ${m2(o.toplamTaban)})` : m2(o.tabanBina);
    return `<label class="imar-opt"><input type="radio" name="sec" value="${o.key}"${o.key === selKey ? " checked" : ""}>`
      + `<span class="imar-opt-in"><span class="imar-opt-eb">${o.etiket}</span><strong>${o.baslik}</strong>${planSvg(r, o, false)}`
      + `<ul class="imar-opt-rows"><li><span>Bina</span>${olcu}</li><li><span>Taban</span>${taban}</li>`
      + `<li><span>Emsal</span>${m2(o.kullanilan)}${o.kullanilamayan > 0.5 ? ` · kullanılamayan ${m2(o.kullanilamayan)}` : ""}</li>`
      + `<li><span>Yükseklik</span>${fmt(o.yukseklik)} m${o.art > 0 ? ` · yan/arka +${fmt(o.art, 2)} m` : ""}</li></ul>`
      + `<span class="imar-bar" aria-hidden="true"><i style="width:${f(Math.min(100, o.kullanim * 100))}%"></i></span>`
      + `<span class="imar-opt-pct">${pct} emsal kullanımı</span></span></label>`;
  }).join("");
}
