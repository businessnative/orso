// Fehér hátterű fotó körbevágása: a szélekről induló elárasztással keressük a hátteret.
import sharp from "sharp";
const [, , input, output] = process.argv;
const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: w, height: h } = info;
const bg = new Uint8Array(w * h);
const isWhite = (i) => { const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2]; return Math.min(r, g, b) > 240 && Math.max(r, g, b) - Math.min(r, g, b) < 10; };
const stack = [];
for (let x = 0; x < w; x++) stack.push(x, (h - 1) * w + x);
for (let y = 0; y < h; y++) stack.push(y * w, y * w + w - 1);
while (stack.length) {
  const i = stack.pop();
  if (bg[i] || !isWhite(i)) continue;
  bg[i] = 1;
  const x = i % w;
  if (x > 0) stack.push(i - 1);
  if (x < w - 1) stack.push(i + 1);
  if (i >= w) stack.push(i - w);
  if (i < w * (h - 1)) stack.push(i + w);
}
// maszk: egy képponttal beljebb húzva és lágyítva, hogy ne maradjon fehér perem
const mask = Buffer.alloc(w * h);
for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
  const i = y * w + x;
  let near = bg[i];
  for (let dy = -1; dy <= 1 && !near; dy++) for (let dx = -1; dx <= 1; dx++) {
    const xx = x + dx, yy = y + dy;
    if (xx < 0 || yy < 0 || xx >= w || yy >= h || bg[yy * w + xx]) { near = 1; break; }
  }
  mask[i] = near ? 0 : 255;
}
const soft = await sharp(mask, { raw: { width: w, height: h, channels: 1 } }).blur(0.7).raw().toBuffer();
for (let i = 0; i < w * h; i++) data[i * 4 + 3] = soft[i];
await sharp(data, { raw: { width: w, height: h, channels: 4 } }).png().toFile(output);
console.log("ok", output);
