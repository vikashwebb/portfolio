// Generates public/og-image.png (1200x630) with a minimal PNG encoder.
// No dependencies — uses zlib (built into Node) for the IDAT stream.
const zlib = require('zlib');
const fs = require('fs');
const path = require('path');

const W = 1200;
const H = 630;

// ---------- tiny helpers ----------
const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = (v) => Math.min(1, Math.max(0, v));

// hex '#rrggbb' -> [r,g,b]
function hex(c) {
  return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
}

// blend a over b, both [r,g,b] with optional alpha a[3]
function blend(bg, fg) {
  const a = fg.length > 3 ? fg[3] : 1;
  return [
    Math.round(lerp(bg[0], fg[0], a)),
    Math.round(lerp(bg[1], fg[1], a)),
    Math.round(lerp(bg[2], fg[2], a)),
  ];
}

// ---------- palette ----------
const BG_TOP = hex('#0d0d10');
const BG_BOTTOM = hex('#141418');
const TEXT = hex('#f4f2ec');
const ACCENT = hex('#e8b84b');
const ACCENT_GLOW = [...ACCENT, 0.20];
const DIM = hex('#a6a29a');
const GRID = [...hex('#f4f2ec'), 0.05];
const MONO = hex('#6f6c66');
const OK = hex('#a3e635');

// ---------- raster ----------
const px = Buffer.alloc(W * H * 3);

function set(x, y, c) {
  x = Math.round(x);
  y = Math.round(y);
  if (x < 0 || x >= W || y < 0 || y >= H) return;
  const i = (y * W + x) * 3;
  const bg = [px[i], px[i + 1], px[i + 2]];
  const b = blend(bg, c);
  px[i] = b[0];
  px[i + 1] = b[1];
  px[i + 2] = b[2];
}

function fillRect(x, y, w, h, c) {
  for (let yy = Math.round(y); yy < Math.round(y + h); yy++) {
    for (let xx = Math.round(x); xx < Math.round(x + w); xx++) {
      set(xx, yy, c);
    }
  }
}

// ---- background gradient ----
for (let y = 0; y < H; y++) {
  const t = y / H;
  const c = [
    Math.round(lerp(BG_TOP[0], BG_BOTTOM[0], t)),
    Math.round(lerp(BG_TOP[1], BG_BOTTOM[1], t)),
    Math.round(lerp(BG_TOP[2], BG_BOTTOM[2], t)),
  ];
  for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 3;
    px[i] = c[0];
    px[i + 1] = c[1];
    px[i + 2] = c[2];
  }
}

// ---- ambient glow (top-right, amber) ----
const glowCx = 0.8 * W;
const glowCy = 0.15 * H;
const glowR = 0.62 * W;
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const d = Math.hypot(x - glowCx, y - glowCy) / glowR;
    const a = clamp01(1 - d) ** 2 * ACCENT_GLOW[3];
    if (a <= 0) continue;
    const i = (y * W + x) * 3;
    const bg = [px[i], px[i + 1], px[i + 2]];
    const b = blend(bg, [ACCENT_GLOW[0], ACCENT_GLOW[1], ACCENT_GLOW[2], a]);
    px[i] = b[0];
    px[i + 1] = b[1];
    px[i + 2] = b[2];
  }
}

// ---- subtle grid ----
const GRID_STEP = 200;
for (let x = 0; x < W; x += GRID_STEP) {
  for (let y = 0; y < H; y++) {
    set(x, y, GRID);
  }
}
for (let y = 0; y < H; y += GRID_STEP) {
  for (let x = 0; x < W; x++) {
    set(x, y, GRID);
  }
}

// ---- terminal frame ----
fillRect(72, 56, 1056, 72, hex('#141418'));
// dots
fillRect(96, 86, 12, 12, hex('#f87171'));
fillRect(120, 86, 12, 12, hex('#fbbf24'));
fillRect(144, 86, 12, 12, hex('#a3e635'));

// ---- simple bitmap font renderer for mono text ----
// 5x7 font map for the chars we need (uppercase + digits + a few symbols)
const FONT = {
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  B: ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
  C: ['01111', '10000', '10000', '10000', '10000', '10000', '01111'],
  D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
  G: ['01111', '10000', '10000', '10111', '10001', '10001', '01111'],
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  I: ['01110', '00100', '00100', '00100', '00100', '00100', '01110'],
  J: ['00111', '00010', '00010', '00010', '00010', '10010', '01100'],
  K: ['10001', '10010', '10100', '11000', '10100', '10010', '10001'],
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
  Q: ['01110', '10001', '10001', '10001', '10101', '10010', '01101'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
  V: ['10001', '10001', '10001', '10001', '10001', '01010', '00100'],
  W: ['10001', '10001', '10001', '10101', '10101', '11011', '10001'],
  X: ['10001', '10001', '01010', '00100', '01010', '10001', '10001'],
  Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
  Z: ['11111', '00001', '00010', '00100', '01000', '10000', '11111'],
  '0': ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
  '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  '2': ['01110', '10001', '00001', '00110', '01000', '10000', '11111'],
  '3': ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
  '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
  '5': ['11111', '10000', '10000', '11110', '00001', '00001', '11110'],
  '6': ['01110', '10000', '10000', '11110', '10001', '10001', '01110'],
  '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
  '9': ['01110', '10001', '10001', '01111', '00001', '00001', '01110'],
  ' ': ['00000', '00000', '00000', '00000', '00000', '00000', '00000'],
  '.': ['00000', '00000', '00000', '00000', '00000', '00110', '00110'],
  ':': ['00000', '00110', '00110', '00000', '00110', '00110', '00000'],
  '/': ['00001', '00001', '00010', '00100', '01000', '10000', '10000'],
  '&': ['01100', '10010', '10100', '01000', '10100', '10010', '01101'],
  '!': ['00100', '00100', '00100', '00100', '00100', '00000', '00100'],
  '-': ['00000', '00000', '00000', '11111', '00000', '00000', '00000'],
  '✓': ['00001', '00011', '00110', '01100', '11000', '10000', '00000'],
};

function drawText(str, x, y, color, scale) {
  let cx = x;
  for (const ch of str.toUpperCase()) {
    const glyph = FONT[ch] || FONT[' '];
    for (let row = 0; row < 7; row++) {
      for (let col = 0; col < 5; col++) {
        if (glyph[row][col] === '1') {
          for (let sy = 0; sy < scale; sy++) {
            for (let sx = 0; sx < scale; sx++) {
              set(cx + col * scale + sx, y + row * scale + sy, color);
            }
          }
        }
      }
    }
    cx += 6 * scale;
  }
  return cx;
}

// ---- layout ----
// Terminal bar (72 high) drawn above; now the content:
// name at y≈300 (big), role at y≈380 (accent), log lines below.
drawText('$ npm run dev', 72, 470, MONO, 4);
drawText('✓ ready in 284ms — vikashk.netlify.app', 72, 470 + 8 * 4, OK, 4);
drawText('VIKASH KUMAR', 72, 250, TEXT, 14);
drawText('FRONTEND & APP DEVELOPER', 72, 250 + 7 * 14 + 40, ACCENT, 8);

// ---- write PNG ----
function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

// CRC32 (PNG uses CRC-32 / IEEE)
const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

// IHDR
const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(W, 0);
ihdr.writeUInt32BE(H, 4);
ihdr[8] = 8; // bit depth
ihdr[9] = 2; // color type RGB
ihdr[10] = 0;
ihdr[11] = 0;
ihdr[12] = 0;

// Raw scanlines with filter byte 0
const raw = Buffer.alloc(H * (1 + W * 3));
for (let y = 0; y < H; y++) {
  raw[y * (1 + W * 3)] = 0;
  px.copy(raw, y * (1 + W * 3) + 1, y * W * 3, (y + 1) * W * 3);
}

const png = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  chunk('IHDR', ihdr),
  chunk('IDAT', zlib.deflateSync(raw)),
  chunk('IEND', Buffer.alloc(0)),
]);

const out = path.join(__dirname, '..', 'public', 'og-image.png');
fs.writeFileSync(out, png);
console.log('Wrote', out, png.length, 'bytes');
