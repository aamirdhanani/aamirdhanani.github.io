// Turns the originals in media/ into web-sized WebP files in public/media/ and writes
// src/data/media.json (width, height, placeholder colour for every image).
//
//   npm run media          (also runs before every build; only new or changed files are processed)
//
// Drop new photos into media/photography/<Series>/ or media/images/<folder>/ and rebuild.
// When the same photo exists as both NAME.jpg and NAME.jpeg, only the .jpg is used.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const SRC = path.join(ROOT, 'media');
const OUT = path.join(ROOT, 'public', 'media');
const MANIFEST = path.join(ROOT, 'src', 'data', 'media.json');
const WIDTHS = [480, 800, 1600];
const QUALITY = [68, 68, 64];
const BUDGET = [90_000, 220_000, 420_000];
const IMG = /\.(jpe?g|png)$/i;

const slug = (s) => s.toLowerCase().replace(/\.[^.]+$/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const old = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, 'utf8')) : {};
const manifest = {};

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    return d.isDirectory() ? walk(p) : IMG.test(d.name) ? [p] : [];
  });
}

const files = walk(SRC).sort();
const stems = new Set(files.map((f) => f.replace(/\.[^.]+$/, '').toLowerCase() + (/\.jpe?g$/i.test(f) ? '|jpg' : '|' + path.extname(f).toLowerCase())));
let made = 0;

for (const file of files) {
  const rel = path.relative(SRC, file);                       // photography/Automotive/1.JPG
  const ext = path.extname(file).toLowerCase();
  const base = file.slice(0, -ext.length);
  // Skip NAME.jpeg when NAME.jpg exists, and NAME.png when NAME.jpg exists (same photo, two exports).
  if (ext === '.jpeg' && files.some((f) => f === base + '.jpg' || f === base + '.JPG')) continue;
  if (ext === '.png' && files.some((f) => f.toLowerCase() === (base + '.jpg').toLowerCase())) continue;
  if (/screenshot/i.test(rel)) continue;                       // screen captures are not photographs

  const dirParts = path.dirname(rel).split(path.sep).map(slug);
  const key = [...dirParts, slug(path.basename(rel))].join('/'); // photography/automotive/1
  const stat = fs.statSync(file);
  const outBase = path.join(OUT, key);
  const outs = WIDTHS.map((w) => `${outBase}-${w}.webp`);
  const prev = old[key];

  // Keyed on file size, not mtime: a fresh git checkout resets every mtime.
  if (prev && prev.bytes === stat.size && outs.every((o) => fs.existsSync(o))) {
    manifest[key] = prev;
    continue;
  }

  fs.mkdirSync(path.dirname(outBase), { recursive: true });
  const img = sharp(file, { failOn: 'none' }).rotate();       // apply EXIF orientation
  const meta = await img.metadata();
  const swap = (meta.orientation || 1) >= 5;
  const w0 = swap ? meta.height : meta.width;
  const h0 = swap ? meta.width : meta.height;
  for (const [i, w] of WIDTHS.entries()) {
    await sharp(file, { failOn: 'none' }).rotate()
      .resize({ width: Math.min(w, w0), withoutEnlargement: true })
      .webp({ quality: QUALITY[i], effort: 5 })
      .toFile(outs[i]);
    // Busy frames (foliage, gravel) can still be heavy: step quality down until under budget.
    for (let q = QUALITY[i] - 8; fs.statSync(outs[i]).size > BUDGET[i] && q >= 40; q -= 8) {
      await sharp(file, { failOn: 'none' }).rotate().resize({ width: Math.min(w, w0), withoutEnlargement: true }).webp({ quality: q, effort: 5 }).toFile(outs[i]);
    }
  }
  const { dominant } = await sharp(file, { failOn: 'none' }).rotate().resize(48).stats();
  const hex = '#' + [dominant.r, dominant.g, dominant.b].map((v) => v.toString(16).padStart(2, '0')).join('');
  manifest[key] = {
    src: rel.split(path.sep).join('/'),
    w: w0, h: h0,
    color: hex,
    bytes: stat.size,
  };
  made++;
  process.stdout.write(`\r${made} processed`);
}

fs.mkdirSync(path.dirname(MANIFEST), { recursive: true });
fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 1) + '\n');
console.log(`\nmedia: ${Object.keys(manifest).length} images in manifest, ${made} (re)built`);
