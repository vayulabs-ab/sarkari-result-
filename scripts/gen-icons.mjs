import sharp from "sharp";
import { readFileSync, writeFileSync, mkdirSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const iconSvg = readFileSync(path.join(root, "public", "logo-icon.svg"));
const publicDir = path.join(root, "public");
mkdirSync(publicDir, { recursive: true });

const sizes = [16, 32, 48, 180, 192, 512];

async function main() {
  const buffers = {};
  for (const size of sizes) {
    const buf = await sharp(iconSvg, { density: 384 }).resize(size, size).png().toBuffer();
    buffers[size] = buf;
    if (size === 180) writeFileSync(path.join(publicDir, "apple-touch-icon.png"), buf);
    if (size === 192) writeFileSync(path.join(publicDir, "icon-192.png"), buf);
    if (size === 512) writeFileSync(path.join(publicDir, "icon-512.png"), buf);
  }

  const icoBuf = await buildIco([buffers[16], buffers[32], buffers[48]], [16, 32, 48]);
  writeFileSync(path.join(root, "app", "favicon.ico"), icoBuf);
  writeFileSync(path.join(publicDir, "favicon-16x16.png"), buffers[16]);
  writeFileSync(path.join(publicDir, "favicon-32x32.png"), buffers[32]);

  console.log("Generated favicon.ico, apple-touch-icon.png, icon-192.png, icon-512.png");
}

// Minimal ICO container: header + directory entries + raw PNG payloads (PNG-in-ICO is valid since Vista).
async function buildIco(pngBuffers, sizes) {
  const count = pngBuffers.length;
  const headerSize = 6;
  const dirEntrySize = 16;
  let offset = headerSize + dirEntrySize * count;
  const header = Buffer.alloc(headerSize);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(count, 4);

  const dirEntries = [];
  const payloads = [];
  for (let i = 0; i < count; i++) {
    const png = pngBuffers[i];
    const size = sizes[i];
    const entry = Buffer.alloc(dirEntrySize);
    entry.writeUInt8(size === 256 ? 0 : size, 0);
    entry.writeUInt8(size === 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2);
    entry.writeUInt8(0, 3);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(png.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += png.length;
    dirEntries.push(entry);
    payloads.push(png);
  }

  return Buffer.concat([header, ...dirEntries, ...payloads]);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
