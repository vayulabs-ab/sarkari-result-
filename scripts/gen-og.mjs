import sharp from "sharp";
import { readFileSync, writeFileSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const heroSvg = readFileSync(path.join(root, "public", "logo-hero.svg"));

const W = 1200;
const H = 630;
const LOGO = 340;

const heroPng = await sharp(heroSvg, { density: 384 }).resize(LOGO, LOGO).png().toBuffer();
const heroDataUri = `data:image/png;base64,${heroPng.toString("base64")}`;

const svg = `
<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#2A6F77"/>
      <stop offset="100%" stop-color="#1F5257"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <image href="${heroDataUri}" x="70" y="${(H - LOGO) / 2}" width="${LOGO}" height="${LOGO}"/>
  <text x="460" y="290" font-family="Arial, sans-serif" font-size="76" font-weight="800" fill="#FFFFFF">ExamSafar</text>
  <text x="460" y="345" font-family="Arial, sans-serif" font-size="32" font-weight="600" fill="#D9A441">Govt exam updates, verified.</text>
  <text x="460" y="400" font-family="Arial, sans-serif" font-size="22" fill="#FAF9F6" opacity="0.85">SSC · Railway · Banking · UPSC · State PSC</text>
</svg>`;

const outPng = await sharp(Buffer.from(svg)).png().toBuffer();
writeFileSync(path.join(root, "public", "og-default.png"), outPng);
console.log("Generated public/og-default.png");
