/* Pre-makes WebP copies of every photo and screenshot in public/media and public/images at the widths screens
   actually ask for, so the site serves plain static files instead of resizing on Vercel at first request.
   Each file name carries a fingerprint of its original, so it can be cached for a year and a changed image
   gets a new name. Run with: npm run images (only re-encodes what changed). */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const PUB = path.join(ROOT, "public");
const OUT = path.join(PUB, "opt");
const MANIFEST = path.join(ROOT, "src/lib/img-manifest.json");
const WIDTHS = [384, 640, 828, 1080, 1600, 2048, 2560, 3200, 3840];
const MAX = 3840; /* 4K: big, sharp screens still get the full detail */
const QUALITY = 90;

const walk = (d) =>
  fs.existsSync(d)
    ? fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]))
    : [];

const files = [...walk(path.join(PUB, "media")), ...walk(path.join(PUB, "images"))].filter((f) => /\.(png|jpe?g|webp)$/i.test(f));
fs.mkdirSync(OUT, { recursive: true });
const manifest = {};
const keep = new Set();
let made = 0;

for (const f of files) {
  const rel = "/" + path.relative(PUB, f).split(path.sep).join("/");
  const buf = fs.readFileSync(f);
  const hash = crypto.createHash("sha1").update(buf).update(`q${QUALITY}`).digest("hex").slice(0, 8);
  const meta = await sharp(buf).metadata();
  const full = meta.width || 0;
  if (!full) continue;
  let widths = WIDTHS.filter((w) => w < full);
  if (full <= MAX && !widths.includes(full)) widths.push(full);
  if (!widths.length) widths = [full];
  const base = rel.replace(/^\//, "").replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9/_-]/g, "_");
  const out = [];
  for (const w of widths) {
    const name = `${base}-${hash}-${w}.webp`;
    const dest = path.join(OUT, name);
    keep.add(dest);
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      await sharp(buf).resize({ width: w, withoutEnlargement: true }).webp({ quality: QUALITY, effort: 5, smartSubsample: true }).toFile(dest);
      made++;
    }
    out.push([w, `/opt/${name}`]);
  }
  manifest[rel] = { w: full, h: meta.height || 0, files: out };
}

/* drop copies of images that changed or were removed */
for (const f of walk(OUT)) if (!keep.has(f)) fs.rmSync(f);
fs.writeFileSync(MANIFEST, JSON.stringify(manifest));
console.log(`images: ${files.length} originals, ${made} new copies, manifest ${Object.keys(manifest).length} entries`);
