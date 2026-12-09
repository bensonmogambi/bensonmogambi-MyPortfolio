/**
 * Generates the images in /public from assets-src/benson.jpg:
 *   benson.webp           avatar (144px, shown at 72px)
 *   og-image.png          1200x630 social preview for LinkedIn / WhatsApp
 *   apple-touch-icon.png  180px home-screen icon
 *
 * Run with: npm run images
 */
import sharp from "sharp";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = new URL("..", import.meta.url);
const p = (rel) => fileURLToPath(new URL(rel, root));

const photo = p("assets-src/benson.jpg");

// Avatar
await sharp(photo).resize(144, 144).webp({ quality: 82 }).toFile(p("public/benson.webp"));

// Apple touch icon from the favicon
const favicon = await readFile(p("public/favicon.svg"));
await sharp(favicon, { density: 600 }).resize(180, 180).png().toFile(p("public/apple-touch-icon.png"));

// Open Graph image
const W = 1200;
const H = 630;
const PHOTO = 300;

const circleMask = Buffer.from(
  `<svg width="${PHOTO}" height="${PHOTO}"><circle cx="${PHOTO / 2}" cy="${PHOTO / 2}" r="${PHOTO / 2}" fill="#fff"/></svg>`,
);
const roundPhoto = await sharp(photo)
  .resize(PHOTO, PHOTO)
  .composite([{ input: circleMask, blend: "dest-in" }])
  .png()
  .toBuffer();

const font = "'Space Grotesk', 'Segoe UI', 'Helvetica Neue', Arial, sans-serif";
const mono = "Consolas, 'Courier New', monospace";

const bg = Buffer.from(`
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="glow" cx="78%" cy="42%" r="45%">
      <stop offset="0%" stop-color="#b8f5d0" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#b8f5d0" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M40 0H0V40" fill="none" stroke="#ffffff" stroke-opacity="0.035"/>
    </pattern>
  </defs>
  <rect width="100%" height="100%" fill="#0b0b0b"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>
  <rect width="100%" height="100%" fill="url(#glow)"/>

  <rect x="80" y="112" width="44" height="3" fill="#b8f5d0"/>
  <text x="138" y="120" font-family="${mono}" font-size="20" letter-spacing="4" fill="#b8f5d0">PORTFOLIO</text>

  <text x="80" y="232" font-family="${font}" font-size="84" font-weight="700" fill="#ededea" letter-spacing="-2">Benson</text>
  <text x="80" y="322" font-family="${font}" font-size="84" font-weight="700" fill="#ededea" letter-spacing="-2">Mogambi</text>

  <text x="80" y="390" font-family="${font}" font-size="34" font-weight="500" fill="#ededea">Full-stack Software Engineer</text>
  <text x="80" y="438" font-family="${font}" font-size="24" fill="#a5a5a0">React · Node.js · MongoDB · Offline-first PWAs</text>

  <circle cx="90" cy="528" r="6" fill="#b8f5d0"/>
  <text x="108" y="536" font-family="${mono}" font-size="22" fill="#a5a5a0">Nairobi, Kenya · Open to work</text>

  <circle cx="${930}" cy="${300}" r="${PHOTO / 2 + 10}" fill="none" stroke="#b8f5d0" stroke-opacity="0.55" stroke-width="2"/>
</svg>`);

await sharp(bg)
  .composite([{ input: roundPhoto, left: 930 - PHOTO / 2, top: 300 - PHOTO / 2 }])
  .png({ compressionLevel: 9 })
  .toFile(p("public/og-image.png"));

console.log("Images written to /public");
