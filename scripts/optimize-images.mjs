// Пережатие фото галереи: полные кадры q75, миниатюры q72 (mozjpeg).
// Запуск вручную после добавления новых оригиналов: npm run images
// Повторный запуск на уже пережатых файлах даёт малую доп. экономию ценой
// качества, поэтому гонять скрипт без новых оригиналов не нужно.
import { readdir, stat, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const targets = [
  { dir: path.join(root, "public/gallery"), quality: 75 },
  { dir: path.join(root, "public/gallery/thumbs"), quality: 72 },
];

let beforeTotal = 0;
let afterTotal = 0;

for (const { dir, quality } of targets) {
  const files = (await readdir(dir)).filter((f) => f.endsWith(".jpg")).sort();
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const before = (await stat(fullPath)).size;
    const buf = await sharp(fullPath).jpeg({ quality, mozjpeg: true }).toBuffer();
    const tmp = `${fullPath}.opt-tmp`;
    await writeFile(tmp, buf);
    await rename(tmp, fullPath);
    beforeTotal += before;
    afterTotal += buf.length;
    console.log(`${path.relative(root, fullPath)}: ${before} -> ${buf.length}`);
  }
}

const pct = (((beforeTotal - afterTotal) / beforeTotal) * 100).toFixed(1);
console.log(`\nИтого: ${beforeTotal} -> ${afterTotal} байт (-${pct}%)`);
