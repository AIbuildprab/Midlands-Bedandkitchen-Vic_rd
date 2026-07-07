// One-off: resize photos in public/images/gmaps to max 1200px wide and
// recompress as ~80% quality JPEG (mozjpeg). Run: node scripts/compress-images.js
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "..", "public", "images", "gmaps");

async function main() {
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".jpg"));
  for (const file of files) {
    const full = path.join(dir, file);
    const before = fs.statSync(full).size;
    // Read into memory first so sharp doesn't hold a lock on the file (Windows)
    const input = fs.readFileSync(full);
    const buf = await sharp(input)
      .rotate()
      .resize({ width: 1200, withoutEnlargement: true })
      .jpeg({ quality: 80, mozjpeg: true })
      .toBuffer();
    fs.writeFileSync(full, buf);
    const after = fs.statSync(full).size;
    console.log(
      `${file}: ${(before / 1024).toFixed(0)}KB -> ${(after / 1024).toFixed(0)}KB`,
    );
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
