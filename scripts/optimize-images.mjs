// public/images altındaki her görselin 640, 1080 ve 1920 px genişlikte webp
// kopyasını public/_img/<genişlik>/... altına üretir.
//
// Neden: Cloudflare Worker'da Next'in görsel optimizasyonu yok (images.unoptimized
// açıktı), bu yüzden telefona da 1.400–2.500 px'lik orijinal dosyalar gidiyordu.
// Lighthouse mobilde ~1,3 MB gereksiz görsel indirildiğini ölçtü. Boyutlar build
// sırasında bir kez üretilir; src/lib/image-loader.ts ekrana uyan boyutu seçer.
//
// Orijinalden büyük boyut istenirse büyütülmez, orijinal genişlikte kaydedilir:
// böylece her genişlik için dosya her zaman vardır ve loader 404 üretmez.
// Çıktı girişten yeniyse dosya atlanır (tekrar build'ler hızlı).
import { readdir, stat, mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..", "public");
const SRC = path.join(ROOT, "images");
const OUT = path.join(ROOT, "_img");
export const WIDTHS = [640, 1080, 1920];
const EXT = /\.(webp|jpe?g|png)$/i;

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (EXT.test(e.name)) yield p;
  }
}

async function newer(out, inStat) {
  try {
    return (await stat(out)).mtimeMs >= inStat.mtimeMs;
  } catch {
    return false;
  }
}

let made = 0;
let skipped = 0;
const jobs = [];
for await (const file of walk(SRC)) {
  const rel = path.relative(ROOT, file).replace(EXT, ".webp"); // images/...
  const inStat = await stat(file);
  for (const w of WIDTHS) {
    const out = path.join(OUT, String(w), rel);
    jobs.push(async () => {
      if (await newer(out, inStat)) return void skipped++;
      await mkdir(path.dirname(out), { recursive: true });
      await sharp(file)
        .rotate()
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: 74, effort: 4 })
        .toFile(out);
      made++;
    });
  }
}

// Aynı anda 8 iş: makineyi kilitlemeden hızlı
const queue = [...jobs];
await Promise.all(
  Array.from({ length: 8 }, async () => {
    while (queue.length) await queue.shift()();
  }),
);
console.log(`optimize-images: ${made} üretildi, ${skipped} güncel`);
