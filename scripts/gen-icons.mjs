#!/usr/bin/env node
// Generates all icons tauri.conf.json references, from code, with no deps.
// Writes: icons/32x32.png, 128x128.png, 128x128@2x.png, icon.png (1024), icon.ico, icon.icns
import { deflateSync } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function crc32(buf) {
  let t = crc32.table;
  if (!t) {
    t = crc32.table = new Int32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      t[n] = c;
    }
  }
  let c = -1;
  for (let i = 0; i < buf.length; i++) c = t[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ -1) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}
function png(w, h, rgba) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; ihdr[9] = 6;
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) {
    raw[y * (w * 4 + 1)] = 0;
    rgba.copy(raw, y * (w * 4 + 1) + 1, y * w * 4, (y + 1) * w * 4);
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))
  ]);
}
// shape tests in a unit square, evaluated at (x, y) in [0,1)
const inRRect = (x, y, x0, y0, x1, y1, r) => {
  if (x < x0 || x >= x1 || y < y0 || y >= y1) return false;
  const cx = Math.max(x0 + r, Math.min(x, x1 - r));
  const cy = Math.max(y0 + r, Math.min(y, y1 - r));
  return (x - cx) ** 2 + (y - cy) ** 2 <= r * r || (x >= x0 + r && x < x1 - r) || (y >= y0 + r && y < y1 - r);
};
const inCircle = (x, y, cx, cy, r) => (x - cx) ** 2 + (y - cy) ** 2 <= r * r;
// vault glyph: purple rounded tile, white dial ring, white keyhole slot
function pixel(x, y) {
  if (!inRRect(x, y, 0.04, 0.04, 0.96, 0.96, 0.18)) return [0, 0, 0, 0];
  if (inRRect(x, y, 0.10, 0.10, 0.90, 0.90, 0.14)) {
    const d = Math.hypot(x - 0.5, y - 0.44);
    const ring = d >= 0.235 && d <= 0.335;
    const bar = inRRect(x, y, 0.455, 0.44, 0.545, 0.80, 0.04);
    if (ring || bar) return [255, 255, 255, 255];
  }
  return [0x6d, 0x5b, 0xd0, 255];
}
function render(size) {
  const buf = Buffer.alloc(size * size * 4);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const r = pixel((x + 0.5) / size, (y + 0.5) / size);
    const o = (y * size + x) * 4;
    buf[o] = r[0]; buf[o + 1] = r[1]; buf[o + 2] = r[2]; buf[o + 3] = r[3];
  }
  return buf;
}
mkdirSync('src-tauri/icons', { recursive: true });
const sizes = { 'src-tauri/icons/32x32.png': 32, 'src-tauri/icons/128x128.png': 128, 'src-tauri/icons/128x128@2x.png': 256 };
for (const [p, s] of Object.entries(sizes)) writeFileSync(p, png(s, s, render(s)));
writeFileSync('src-tauri/icons/icon.png', png(1024, 1024, render(1024)));
// .ico with PNG-compressed entries (Windows Vista and later read these)
const icoSizes = [16, 32, 48, 64, 256];
const pngs = icoSizes.map(s => png(s, s, render(s)));
const header = Buffer.alloc(6);
header.writeUInt16LE(0); header.writeUInt16LE(1, 2); header.writeUInt16LE(icoSizes.length, 4);
const dir = Buffer.alloc(16 * icoSizes.length);
let off = 6 + 16 * icoSizes.length;
pngs.forEach((p, i) => {
  const s = icoSizes[i], o = i * 16;
  dir[o] = s === 256 ? 0 : s; dir[o + 1] = s === 256 ? 0 : s;
  dir.writeUInt16LE(1, o + 4); dir.writeUInt16LE(32, o + 6);
  dir.writeUInt32LE(p.length, o + 8); dir.writeUInt32LE(off, o + 12);
  off += p.length;
});
writeFileSync('src-tauri/icons/icon.ico', Buffer.concat([header, dir, ...pngs]));
// .icns with PNG entries
const icnsTypes = [['icp4', 16], ['icp5', 32], ['ic07', 128], ['ic08', 256]];
const parts = [Buffer.from('icns'), Buffer.alloc(4)];
let body = Buffer.alloc(0);
for (const [t, s] of icnsTypes) {
  const p = png(s, s, render(s));
  const ch = Buffer.alloc(8);
  ch.write(t, 0, 'ascii'); ch.writeUInt32BE(8 + p.length, 4);
  body = Buffer.concat([body, ch, p]);
}
parts[1].writeUInt32BE(8 + body.length, 0);
writeFileSync('src-tauri/icons/icon.icns', Buffer.concat([...parts, body]));
console.log('icons written to src-tauri/icons/');
