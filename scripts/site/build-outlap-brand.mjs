/**
 * Writes Outlap branding files (public/branding and public/favicon.ico).
 * Independent of the upstream LibreCorsa LC emblem.
 */
import { writeFileSync, unlinkSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const PUBLIC = join(process.cwd(), "public");
const BRANDING = join(PUBLIC, "branding");
mkdirSync(BRANDING, { recursive: true });

const INK = "#10161F";
const EDGE = "#3A4554";
const AMBER = "#E8A317";
const CREAM = "#F3EDE3";
const COPPER = "#C46B2D";

const TRACK =
  "M36 40 C24 40 16 50 16 64 C16 78 24 88 36 88 L92 88 C104 88 112 78 112 64 C112 50 104 40 92 40 Z M36 54 C32 54 28 58 28 64 C28 70 32 74 36 74 L92 74 C96 74 100 70 100 64 C100 58 96 54 92 54 Z";
const FINISH = "M96 44 L96 84";

function markSvg({ mono = false, onLight = false, px = 128 } = {}) {
  if (mono) {
    return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="6 6 116 116" width="${px}" height="${px}" role="img" aria-label="Outlap">
  <title>Outlap</title>
  <rect x="8" y="8" width="112" height="112" rx="30" fill="currentColor"/>
  <path d="${TRACK}" fill="#000" fill-rule="evenodd"/>
  <path d="${FINISH}" stroke="#000" stroke-width="4" stroke-linecap="round"/>
</svg>
`;
  }
  const badge = onLight ? CREAM : INK;
  const edge = onLight ? "#C9C1B4" : EDGE;
  const ring = onLight ? COPPER : AMBER;
  const finish = onLight ? INK : CREAM;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="6 6 116 116" width="${px}" height="${px}" role="img" aria-label="Outlap">
  <title>Outlap</title>
  <rect x="8" y="8" width="112" height="112" rx="30" fill="${badge}" stroke="${edge}" stroke-width="3"/>
  <path d="${TRACK}" fill="${ring}" fill-rule="evenodd"/>
  <path d="${FINISH}" stroke="${finish}" stroke-width="4" stroke-linecap="round"/>
</svg>
`;
}

function lockupSvg({ tone = "on-dark" } = {}) {
  const onLight = tone === "on-light";
  const mono = tone === "mono";
  const word = mono ? "currentColor" : onLight ? INK : CREAM;
  const accent = mono ? "currentColor" : onLight ? COPPER : AMBER;
  const tag = mono ? "currentColor" : "#8B93A3";
  const bg = mono ? "none" : "none";
  const mark = markSvg({ mono, onLight, px: 128 }).replace(/<\?xml[^>]*>/, "").trim();
  // Embed the mark into a wide lock-up
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 160" width="760" height="160" role="img" aria-label="Outlap">
  <title>Outlap</title>
  <g transform="translate(8,16) scale(1)">${mark.replace("<svg ", "<svg x=\"0\" y=\"0\" width=\"128\" height=\"128\" ")}</g>
  <text x="160" y="88" font-family="ui-sans-serif, system-ui, sans-serif" font-size="72" font-style="italic" font-weight="800" letter-spacing="4" fill="${word}">OUT<tspan fill="${accent}">LAP</tspan></text>
  <text x="164" y="124" font-family="ui-monospace, monospace" font-size="16" font-weight="700" letter-spacing="4" fill="${tag}">UNOFFICIAL FORK OF LIBRECORSA</text>
</svg>
`;
}

function ico(images) {
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach((img, i) => {
    const e = 6 + 16 * i;
    header.writeUInt8(img.size >= 256 ? 0 : img.size, e);
    header.writeUInt8(img.size >= 256 ? 0 : img.size, e + 1);
    header.writeUInt8(0, e + 2);
    header.writeUInt8(0, e + 3);
    header.writeUInt16LE(1, e + 4);
    header.writeUInt16LE(32, e + 6);
    header.writeUInt32LE(img.data.length, e + 8);
    header.writeUInt32LE(offset, e + 12);
    offset += img.data.length;
  });
  return Buffer.concat([header, ...images.map((i) => i.data)]);
}

async function pngFromSvg(svg, size) {
  return sharp(Buffer.from(svg)).resize(size, size).png({ compressionLevel: 9 }).toBuffer();
}

async function maskable(size) {
  const inner = Math.round(size * 0.64);
  const emblem = await pngFromSvg(markSvg({ px: inner }), inner);
  const offset = Math.round((size - inner) / 2);
  return sharp({
    create: { width: size, height: size, channels: 4, background: INK },
  })
    .composite([{ input: emblem, left: offset, top: offset }])
    .png({ compressionLevel: 9 })
    .toBuffer();
}

async function banner() {
  const width = 2560;
  const height = 720;
  const mark = await pngFromSvg(markSvg({ px: 280 }), 280);
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="100%" height="100%" fill="${INK}"/>
  <text x="640" y="360" font-family="ui-sans-serif, system-ui, sans-serif" font-size="180" font-style="italic" font-weight="800" letter-spacing="10" fill="${CREAM}">OUT<tspan fill="${AMBER}">LAP</tspan></text>
  <text x="648" y="440" font-family="ui-monospace, monospace" font-size="32" font-weight="700" letter-spacing="8" fill="#8B93A3">UNOFFICIAL FORK OF LIBRECORSA · NON-COMMERCIAL</text>
  <text x="648" y="500" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" fill="#8B93A3">Free open-source racing sim in your browser</text>
</svg>`;
  return sharp(Buffer.from(svg))
    .composite([{ input: mark, left: 300, top: 220 }])
    .png({ compressionLevel: 9 })
    .toBuffer();
}

async function ogCard() {
  const width = 1200;
  const height = 630;
  const mark = await pngFromSvg(markSvg({ px: 220 }), 220);
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="100%" height="100%" fill="${INK}"/>
  <text x="360" y="300" font-family="ui-sans-serif, system-ui, sans-serif" font-size="96" font-style="italic" font-weight="800" letter-spacing="6" fill="${CREAM}">OUT<tspan fill="${AMBER}">LAP</tspan></text>
  <text x="364" y="360" font-family="ui-monospace, monospace" font-size="22" font-weight="700" letter-spacing="4" fill="#8B93A3">UNOFFICIAL FORK OF LIBRECORSA</text>
  <text x="364" y="430" font-family="ui-sans-serif, system-ui, sans-serif" font-size="28" fill="${CREAM}">Free open-source racing sim in your browser</text>
</svg>`;
  return sharp(Buffer.from(svg))
    .composite([{ input: mark, left: 100, top: 200 }])
    .jpeg({ quality: 88, progressive: true })
    .toBuffer();
}

async function main() {
  const written = [];
  const put = (path, data) => {
    writeFileSync(path, data);
    written.push(`${path} (${(Buffer.byteLength(data) / 1024).toFixed(1)} KB)`);
  };

  // Remove official LibreCorsa marks so they are not served
  for (const name of [
    "librecorsa-logo.svg",
    "librecorsa-logo-on-light.svg",
    "librecorsa-logo-mono.svg",
    "librecorsa-mark.svg",
    "librecorsa-mark-mono.svg",
  ]) {
    const p = join(BRANDING, name);
    if (existsSync(p)) unlinkSync(p);
  }

  put(join(BRANDING, "outlap-mark.svg"), markSvg());
  put(join(BRANDING, "outlap-mark-mono.svg"), markSvg({ mono: true }));
  put(join(BRANDING, "outlap-logo.svg"), lockupSvg({ tone: "on-dark" }));
  put(join(BRANDING, "outlap-logo-on-light.svg"), lockupSvg({ tone: "on-light" }));
  put(join(BRANDING, "outlap-logo-mono.svg"), lockupSvg({ tone: "mono" }));

  const icon512 = await pngFromSvg(markSvg({ px: 512 }), 512);
  const icon192 = await pngFromSvg(markSvg({ px: 192 }), 192);
  put(join(BRANDING, "icon-512.png"), icon512);
  put(join(BRANDING, "icon-192.png"), icon192);
  put(join(BRANDING, "icon-maskable-512.png"), await maskable(512));
  put(join(BRANDING, "icon-maskable-192.png"), await maskable(192));
  // monochrome: amber ring as black/white on transparency via the mono svg rasterized to black
  const monoSvg = markSvg({ mono: true, px: 512 }).replaceAll("currentColor", "#000000");
  put(join(BRANDING, "icon-monochrome-512.png"), await pngFromSvg(monoSvg, 512));
  put(join(BRANDING, "apple-touch-icon.png"), await maskable(180));
  const fav16 = await pngFromSvg(markSvg({ px: 16 }), 16);
  const fav32 = await pngFromSvg(markSvg({ px: 32 }), 32);
  put(join(BRANDING, "favicon-16.png"), fav16);
  put(join(BRANDING, "favicon-32.png"), fav32);
  const fav48 = await pngFromSvg(markSvg({ px: 48 }), 48);
  put(join(PUBLIC, "favicon.ico"), ico([
    { size: 16, data: fav16 },
    { size: 32, data: fav32 },
    { size: 48, data: fav48 },
  ]));

  put(join(PUBLIC, "press/banner.png"), await banner());
  put(join(process.cwd(), "src/app/opengraph-image.jpg"), await ogCard());
  put(join(process.cwd(), "src/app/twitter-image.jpg"), await ogCard());

  console.log("Wrote Outlap branding:\n" + written.map((l) => "  " + l).join("\n"));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
