// One-off: build numbered contact sheets of gmaps/new photos for review.
// Run: node scripts/contact-sheet.js
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "..", "public", "images", "gmaps", "new");
const outDir = path.join(__dirname, "..", ".review");
const COLS = 6, ROWS = 4, CELL = 220, LABEL = 26;

async function main() {
  fs.mkdirSync(outDir, { recursive: true });
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".jpg")).sort();
  const perSheet = COLS * ROWS;
  for (let s = 0; s * perSheet < files.length; s++) {
    const batch = files.slice(s * perSheet, (s + 1) * perSheet);
    const composites = [];
    for (let i = 0; i < batch.length; i++) {
      const col = i % COLS, row = Math.floor(i / COLS);
      const img = await sharp(path.join(dir, batch[i]))
        .resize(CELL, CELL - LABEL, { fit: "cover" })
        .toBuffer();
      composites.push({ input: img, left: col * CELL, top: row * CELL });
      const label = Buffer.from(
        `<svg width="${CELL}" height="${LABEL}"><rect width="100%" height="100%" fill="black"/><text x="6" y="18" font-size="15" fill="white" font-family="Arial">${batch[i]}</text></svg>`,
      );
      composites.push({ input: label, left: col * CELL, top: row * CELL + CELL - LABEL });
    }
    const sheet = path.join(outDir, `sheet-${s + 1}.png`);
    await sharp({
      create: { width: COLS * CELL, height: ROWS * CELL, channels: 3, background: "#222" },
    })
      .composite(composites)
      .png()
      .toFile(sheet);
    console.log(`${sheet} (${batch.length} images)`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
