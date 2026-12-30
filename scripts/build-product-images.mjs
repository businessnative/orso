// Termékfotók előállítása a forrásfotókból.
//
//   node scripts/build-product-images.mjs
//
// Bemenet:  assets/products/{slug}.webp           – festetlen (nyers) termékfotó, átlátszó háttérrel
//           assets/products/{slug}-{szín}.webp    – ugyanaz a darab az adott növényi színre festve
// Kimenet:  public/photos/{slug}-{szín}.webp    – 1200 × 1500 px, átlátszó háttér, a ruha középen
//           lib/product-bounds.json               – a ruha helye a vásznon (a szettek összeállításához)
//           lib/dye-swatches.json                 – a fotókról mért átlagszín festékenként
//
// Ha egy színhez nincs külön fotó, a festetlen forrásból számolunk színváltozatot (tartalék).
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const W = 1200;
const H = 1500;
const PAD = 0.045;

const dyesSrc = fs.readFileSync(path.join(root, "lib/dyes.ts"), "utf8");
const dyes = Object.fromEntries([...dyesSrc.matchAll(/id: "(\w+)",[\s\S]*?hex: "(#[0-9A-Fa-f]{6})"/g)].map((m) => [m[1], m[2]]));

const productsSrc = fs.readFileSync(path.join(root, "lib/products.ts"), "utf8");
const products = [...productsSrc.matchAll(/slug: "([\w-]+)",[\s\S]*?colors: \[([^\]]+)\]/g)].map((m) => ({
  slug: m[1],
  colors: [...m[2].matchAll(/"(\w+)"/g)].map((c) => c[1]),
}));

const revisions = JSON.parse(fs.readFileSync(path.join(root, "lib/photo-revisions.json"), "utf8"));
const rev = (slug) => (revisions[slug] ? `-v${revisions[slug]}` : "");

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const lum = (r, g, b) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
const r4 = (v) => Math.round(v * 10000) / 10000;

/** Körbevágás az átlátszó perem mentén, majd egységes vászonra illesztés. */
async function normalise(file) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let x0 = info.width, y0 = info.height, x1 = 0, y1 = 0;
  for (let y = 0; y < info.height; y++)
    for (let x = 0; x < info.width; x++)
      if (data[(y * info.width + x) * 4 + 3] > 24) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
  const boxW = Math.round(W * (1 - PAD * 2));
  const boxH = Math.round(H * (1 - PAD * 2));
  const cropped = await sharp(file)
    .ensureAlpha()
    .extract({ left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 })
    .resize(boxW, boxH, { fit: "inside", kernel: "lanczos3" })
    .sharpen({ sigma: 0.6, m1: 0.6, m2: 1.2 })
    .toBuffer();
  const meta = await sharp(cropped).metadata();
  const raw = await sharp({ create: { width: W, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: cropped, gravity: "centre" }])
    .raw()
    .toBuffer();
  const bounds = { x: r4((W - meta.width) / 2 / W), y: r4((H - meta.height) / 2 / H), w: r4(meta.width / W), h: r4(meta.height / H) };
  return { raw, bounds };
}

/** A ruha jellemző színe: a középtónusok átlaga (árnyék és csillanás nélkül). */
function meanColor(src) {
  const px = [];
  for (let i = 0; i < src.length; i += 4 * 5) if (src[i + 3] > 230) px.push([src[i], src[i + 1], src[i + 2], lum(src[i], src[i + 1], src[i + 2])]);
  px.sort((a, b) => a[3] - b[3]);
  const mid = px.slice(Math.floor(px.length * 0.35), Math.floor(px.length * 0.8));
  const sum = [0, 0, 0];
  for (const p of mid) for (let k = 0; k < 3; k++) sum[k] += p[k];
  return sum.map((v) => v / Math.max(1, mid.length));
}

/** Tartalék: színváltozat számítása a festetlen fotóból (ha nincs külön festett forrás). */
function tint(src, hex) {
  const [dr, dg, db] = rgb(hex);
  const dyeLum = lum(dr, dg, db);
  const samples = [];
  for (let i = 0; i < src.length; i += 4 * 7) if (src[i + 3] > 220) samples.push(lum(src[i], src[i + 1], src[i + 2]));
  samples.sort((a, b) => a - b);
  const ref = samples[Math.floor(samples.length * 0.8)] || 0.8;
  const gamma = dyeLum < 0.12 ? 1.9 : dyeLum < 0.3 ? 1.6 : 1.3;
  const out = Buffer.from(src);
  for (let i = 0; i < src.length; i += 4) {
    if (src[i + 3] === 0) continue;
    const s = Math.min(1.25, lum(src[i], src[i + 1], src[i + 2]) / ref);
    const shade = 0.06 + 0.94 * Math.pow(Math.min(1, s), gamma);
    const hi = Math.max(0, s - 1) * 150 * (0.4 + dyeLum);
    out[i] = Math.min(255, dr * shade + hi);
    out[i + 1] = Math.min(255, dg * shade + hi);
    out[i + 2] = Math.min(255, db * shade + hi);
  }
  return out;
}

fs.mkdirSync(path.join(root, "public/photos"), { recursive: true });
const manifest = {};
const swatches = {};
let photos = 0;
let computed = 0;
for (const p of products) {
  const baseFile = path.join(root, "assets/products", `${p.slug}.webp`);
  if (!fs.existsSync(baseFile)) {
    console.warn(`– nincs forrásfotó: ${p.slug}`);
    continue;
  }
  const base = await normalise(baseFile);
  manifest[p.slug] = base.bounds;
  for (const c of p.colors) {
    const own = path.join(root, "assets/products", `${p.slug}-${c}.webp`);
    let raw;
    if (c === "nyers") raw = base.raw;
    else if (fs.existsSync(own)) {
      raw = (await normalise(own)).raw;
      photos++;
    } else {
      raw = tint(base.raw, dyes[c]);
      computed++;
      console.warn(`– számított szín (nincs festett fotó): ${p.slug}-${c}`);
    }
    (swatches[c] ??= []).push(meanColor(raw));
    await sharp(raw, { raw: { width: W, height: H, channels: 4 } })
      .webp({ quality: 86, alphaQuality: 94, effort: 5 })
      .toFile(path.join(root, "public/photos", `${p.slug}-${c}${rev(p.slug)}.webp`));
  }
}
// festékenként a fotók átlagszíne: ebből lesz a színpötty, hogy azt mutassa, amit a kép
const hex = (v) => "#" + v.map((n) => Math.round(n).toString(16).padStart(2, "0")).join("").toUpperCase();
const swatchOut = Object.fromEntries(Object.entries(swatches).map(([c, list]) => [c, hex([0, 1, 2].map((k) => list.reduce((s, v) => s + v[k], 0) / list.length))]));
fs.writeFileSync(path.join(root, "lib/dye-swatches.json"), JSON.stringify(swatchOut, null, 2) + "\n");
fs.writeFileSync(path.join(root, "lib/product-bounds.json"), JSON.stringify(manifest, null, 2) + "\n");
console.log(`${photos} festett fotó, ${computed} számított változat, ${Object.keys(manifest).length} festetlen alap.`);
console.log("mért színek:", JSON.stringify(swatchOut));
