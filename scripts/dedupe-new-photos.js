// One-off: compare raw downloads against existing site images using a
// perceptual hash (aHash); keep only genuinely new photos in gmaps/new.
// Run: node scripts/dedupe-new-photos.js
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const existingDir = path.join(__dirname, "..", "public", "images", "gmaps");
const rawDir = path.join(existingDir, "raw");
const outDir = path.join(existingDir, "new");

const HASH_SIZE = 16;
const THRESHOLD = 20; // of 256 bits

async function aHash(file) {
  const raw = await sharp(fs.readFileSync(file))
    .grayscale()
    .resize(HASH_SIZE, HASH_SIZE, { fit: "fill" })
    .raw()
    .toBuffer();
  const avg = raw.reduce((a, b) => a + b, 0) / raw.length;
  return [...raw].map((v) => (v > avg ? 1 : 0));
}

function hamming(a, b) {
  let d = 0;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) d++;
  return d;
}

async function main() {
  fs.mkdirSync(outDir, { recursive: true });
  const existing = [];
  for (const f of fs.readdirSync(existingDir).filter((f) => f.endsWith(".jpg"))) {
    existing.push({ name: f, hash: await aHash(path.join(existingDir, f)) });
  }
  const kept = [];
  let saved = 0, dupes = 0, small = 0;
  for (const f of fs.readdirSync(rawDir).filter((f) => f.endsWith(".jpg")).sort()) {
    const file = path.join(rawDir, f);
    const meta = await sharp(fs.readFileSync(file)).metadata();
    if ((meta.width || 0) < 500 && (meta.height || 0) < 500) {
      small++;
      console.log(`${f}: skip, too small (${meta.width}x${meta.height})`);
      continue;
    }
    const hash = await aHash(file);
    const dupE = existing.find((e) => hamming(e.hash, hash) <= THRESHOLD);
    const dupN = kept.find((e) => hamming(e.hash, hash) <= THRESHOLD);
    if (dupE) {
      dupes++;
      console.log(`${f}: skip, matches existing ${dupE.name}`);
      continue;
    }
    if (dupN) {
      dupes++;
      console.log(`${f}: skip, dup of ${dupN.name}`);
      continue;
    }
    saved++;
    const name = `new-${String(saved).padStart(2, "0")}.jpg`;
    const out = await sharp(fs.readFileSync(file))
      .rotate()
      .resize({ width: 1200, withoutEnlargement: true })
      .jpeg({ quality: 80, mozjpeg: true })
      .toBuffer();
    fs.writeFileSync(path.join(outDir, name), out);
    kept.push({ name, hash });
    console.log(`${f}: kept as ${name} (${(out.length / 1024).toFixed(0)}KB, ${meta.width}x${meta.height})`);
  }
  console.log(`Done. Kept ${saved}, duplicates ${dupes}, too small ${small}.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
