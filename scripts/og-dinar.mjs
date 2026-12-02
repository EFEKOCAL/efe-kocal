// Dinar arsası için WhatsApp/sosyal medya paylaşım görseli (1200x630) üretir: public/og-dinar.png
// Çalıştırma: node scripts/og-dinar.mjs
import sharp from "sharp";

const s = 630 / 532, ox = 108; // uydu görselini 600x630 alana sığdırma ölçeği ve kaydırma
const pt = ([x, y]) => `${(x * s - ox).toFixed(1)},${(y * s).toFixed(1)}`;
const parcel = [[263, 222], [436, 271], [355, 355], [260, 249]].map(pt).join(" ");

const sat = await sharp("src/assets/arsa/dinar-uydu.webp")
  .resize({ height: 630 })
  .extract({ left: ox, top: 0, width: 600, height: 630 })
  .modulate({ saturation: 0.6, brightness: 0.75 })
  .toBuffer();

const serif = "Georgia, 'DejaVu Serif', serif";
const sans = "Arial, 'DejaVu Sans', sans-serif";
const svg = `
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <polygon points="${parcel}" fill="rgba(200,137,74,0.6)" stroke="#f2c08f" stroke-width="4"/>
  <text x="${(345 * s - ox).toFixed(0)}" y="${(300 * s).toFixed(0)}" text-anchor="middle" font-family="${serif}" font-size="30" font-weight="700" fill="#fff">10.554 m²</text>
  <rect x="600" y="0" width="600" height="630" fill="#1d1c1a"/>
  <rect x="600" y="0" width="8" height="630" fill="#a85f28"/>
  <rect x="656" y="62" width="290" height="40" rx="20" fill="#a85f28"/>
  <circle cx="680" cy="82" r="6" fill="#6ee7a0"/>
  <text x="696" y="89" font-family="${sans}" font-size="18" font-weight="700" fill="#fff" letter-spacing="1">MÜTEAHHİT ARANIYOR</text>
  <text x="656" y="190" font-family="${serif}" font-size="58" font-weight="700" fill="#fff">Dinar'da</text>
  <text x="656" y="256" font-family="${serif}" font-size="58" font-weight="700" fill="#c8894a">10.554 m² arsa</text>
  <text x="656" y="312" font-family="${sans}" font-size="25" fill="rgba(244,241,235,0.8)">Otogarın karşısında, D320'ye 170 m cephe</text>
  <line x1="656" y1="352" x2="1144" y2="352" stroke="rgba(255,255,255,0.15)"/>
  <text x="656" y="404" font-family="${serif}" font-size="38" font-weight="700" fill="#c8894a">E 3,00</text>
  <text x="656" y="436" font-family="${sans}" font-size="19" fill="rgba(244,241,235,0.7)">Hmax 18,50 m</text>
  <text x="900" y="404" font-family="${serif}" font-size="38" font-weight="700" fill="#c8894a">~31.660 m²</text>
  <text x="900" y="436" font-family="${sans}" font-size="19" fill="rgba(244,241,235,0.7)">emsal inşaat alanı</text>
  <text x="656" y="514" font-family="${sans}" font-size="22" fill="rgba(244,241,235,0.85)">Kat karşılığı · altta AVM, üstte konut</text>
  <text x="656" y="572" font-family="${sans}" font-size="24" font-weight="700" fill="#fff">efekocal.com</text>
</svg>`;

await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#1d1c1a" } })
  .composite([{ input: sat, left: 0, top: 0 }, { input: Buffer.from(svg), left: 0, top: 0 }])
  .png({ compressionLevel: 9 })
  .toFile("public/og-dinar.png");
console.log("public/og-dinar.png hazır");
