// Paylaşım görseli (og.png) ve telefon ikonlarını üretir: node scripts/make-icons.mjs
import sharp from "sharp";

const dark = "#1d1c1a";
const copper = "#c8894a";
const cream = "#f4f1eb";

const grid = Array.from({ length: 16 }, (_, i) => `<line x1="${i * 88}" y1="0" x2="${i * 88}" y2="630" />`).join("") +
  Array.from({ length: 8 }, (_, i) => `<line x1="0" y1="${i * 88}" x2="1200" y2="${i * 88}" />`).join("");

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="glow" cx="0.85" cy="0.25" r="0.6">
      <stop offset="0" stop-color="${copper}" stop-opacity="0.28"/>
      <stop offset="1" stop-color="${copper}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="${dark}"/>
  <g stroke="#ffffff" stroke-opacity="0.045" stroke-width="1">${grid}</g>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <rect x="80" y="80" width="84" height="84" rx="18" fill="#26241f" stroke="#ffffff" stroke-opacity="0.08"/>
  <text x="122" y="136" text-anchor="middle" font-family="Georgia" font-weight="700" font-size="38" fill="${copper}">EK</text>
  <text x="80" y="300" font-family="Georgia" font-size="96" fill="${cream}">Efe Koçal</text>
  <text x="82" y="370" font-family="Segoe UI" font-weight="600" font-size="30" letter-spacing="5" fill="${copper}">TAAHHÜT · DEKORASYON · GAYRİMENKUL</text>
  <line x1="80" y1="470" x2="1120" y2="470" stroke="#ffffff" stroke-opacity="0.14"/>
  <text x="80" y="530" font-family="Segoe UI" font-size="28" fill="${cream}" fill-opacity="0.72">2005'ten bu yana · İstanbul · Kocaeli · Sakarya · Erbil</text>
</svg>`;

const icon = (size) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
  <rect width="64" height="64" fill="${dark}"/>
  <text x="32" y="42" text-anchor="middle" font-family="Georgia" font-weight="700" font-size="28" fill="${copper}">EK</text>
</svg>`;

await sharp(Buffer.from(og)).png().toFile("public/og.png");
await sharp(Buffer.from(icon(180))).resize(180, 180).png().toFile("public/apple-touch-icon.png");
await sharp(Buffer.from(icon(512))).resize(512, 512).png().toFile("public/icon-512.png");
console.log("ok");
