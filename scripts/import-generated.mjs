// Generált PNG-k átvétele a repóba:
//   node scripts/import-generated.mjs <termékek> <hangulatképek> [festett-változatok]
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const [, , prodDir, edDir, varDir] = process.argv;
for (const f of varDir && fs.existsSync(varDir) ? fs.readdirSync(varDir) : []) {
  if (!f.endsWith(".png")) continue;
  await sharp(path.join(varDir, f)).webp({ quality: 92, alphaQuality: 100, effort: 5 }).toFile(path.join(root, "assets/products", f.replace(".png", ".webp")));
}
for (const f of fs.existsSync(prodDir) ? fs.readdirSync(prodDir) : []) {
  if (!f.endsWith(".png")) continue;
  await sharp(path.join(prodDir, f)).webp({ quality: 92, alphaQuality: 100, effort: 5 }).toFile(path.join(root, "assets/products", f.replace(".png", ".webp")));
}
for (const f of fs.existsSync(edDir) ? fs.readdirSync(edDir) : []) {
  if (!f.endsWith(".png")) continue;
  const img = sharp(path.join(edDir, f));
  const m = await img.metadata();
  await img.resize({ width: Math.min(m.width, m.width > m.height ? 1600 : 1100) }).webp({ quality: 80, effort: 5 }).toFile(path.join(root, "public/editorial", f.replace(".png", ".webp")));
}
console.log("források:", fs.readdirSync(path.join(root, "assets/products")).length, "| hangulatképek:", fs.readdirSync(path.join(root, "public/editorial")).length);
