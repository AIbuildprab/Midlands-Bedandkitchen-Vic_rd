// One-off: download gallery photos listed in new-photo-urls.json, skip any
// that perceptually match images already in public/images/gmaps (aHash),
// and save the rest to public/images/gmaps/new for manual review.
// Run: node scripts/download-new-photos.js
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const existingDir = path.join(__dirname, "..", "public", "images", "gmaps");
const outDir = path.join(existingDir, "new");
const urls = [...new Set(JSON.parse(fs.readFileSync(path.join(__dirname, "new-photo-urls.json"), "utf8")))];

const HASH_SIZE = 16;

async function aHash(buf) {
  const raw = await sharp(buf)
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
  const existingHashes = [];
  for (const f of fs.readdirSync(existingDir).filter((f) => f.endsWith(".jpg"))) {
    existingHashes.push({ name: f, hash: await aHash(fs.readFileSync(path.join(existingDir, f))) });
  }
  console.log(`Existing images: ${existingHashes.length}; URLs to fetch: ${urls.length}`);

  let saved = 0, skipped = 0, failed = 0, index = 0;
  const newHashes = [];
  for (const base of urls) {
    index++;
    const url = `${base}=w1200-k-no`;
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      const hash = await aHash(buf);
      const dupExisting = existingHashes.find((e) => hamming(e.hash, hash) <= 16);
      const dupNew = newHashes.find((e) => hamming(e.hash, hash) <= 16);
      if (dupExisting) {
        skipped++;
        console.log(`#${index} skip (matches ${dupExisting.name})`);
        continue;
      }
      if (dupNew) {
        skipped++;
        console.log(`#${index} skip (dup of ${dupNew.name})`);
        continue;
      }
      const meta = await sharp(buf).metadata();
      if ((meta.width || 0) < 500 && (meta.height || 0) < 500) {
        skipped++;
        console.log(`#${index} skip (too small ${meta.width}x${meta.height})`);
        continue;
      }
      const name = `new-${String(saved + 1).padStart(2, "0")}.jpg`;
      const out = await sharp(buf)
        .rotate()
        .resize({ width: 1200, withoutEnlargement: true })
        .jpeg({ quality: 80, mozjpeg: true })
        .toBuffer();
      fs.writeFileSync(path.join(outDir, name), out);
      newHashes.push({ name, hash });
      saved++;
      console.log(`#${index} saved ${name} (${(out.length / 1024).toFixed(0)}KB)`);
    } catch (err) {
      failed++;
      console.log(`#${index} FAILED: ${err.message}`);
    }
  }
  console.log(`Done. Saved ${saved}, skipped ${skipped}, failed ${failed}.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
