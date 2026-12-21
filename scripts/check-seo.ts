// Blog rehberlerinin SEO kurallarını denetler: `npm run seo:check`
// Kurallar src/lib/data/blog-guides/types.ts'teki yorumla aynı.
// Bir kural bozulursa hata listesini yazar ve 1 ile çıkar (CI'da da çalışır).
import { existsSync } from "node:fs";
import path from "node:path";
import { blogGuides } from "../src/lib/data/blog-guides";
import { blogPosts } from "../src/lib/data/blog";
import { products } from "../src/lib/data/products";
import { projects } from "../src/lib/data/projects";
import { services } from "../src/lib/data/services";
import type { ContentBlock } from "../src/lib/data/blog-content";

const STATIC = [
  "/", "/kurumsal", "/urunler", "/hizmetler", "/makine-parkuru", "/projeler", "/blog",
  "/iletisim", "/kariyer", "/teklif", "/numune-talep", "/mutfak-tezgah-porselen", "/cami-cephe-kaplama",
  "/denizli-mermer", "/kvkk", "/gizlilik", "/kullanim-sartlari", "/ogrenci-programi",
];
const routes = new Set([
  ...STATIC,
  ...products.map((p) => `/urunler/${p.slug}`),
  ...services.map((s) => `/hizmetler/${s.slug}`),
  ...projects.map((p) => `/projeler/${p.slug}`),
  ...blogPosts.map((p) => `/blog/${p.slug}`),
]);

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;
const SUFFIX = " | YAPIGRANİT";

function texts(b: ContentBlock): string[] {
  switch (b.type) {
    case "lead": case "h2": case "h3": case "p": case "quote": return [b.text];
    case "ul": case "ol": return b.items.map((i) => `${i.strong ?? ""} ${i.text}`);
    case "table": return [...b.headers, ...b.rows.flat()];
    case "callout": return [b.title, b.body];
    default: return [];
  }
}

const errors: string[] = [];
const report: string[] = [];
for (const g of blogGuides) {
  const p = g.post;
  const err = (m: string) => errors.push(`${p.slug}: ${m}`);
  const all = g.content.flatMap(texts);
  const body = all.join(" ");
  const words = body.replace(LINK, "$1").split(/\s+/).filter(Boolean).length;
  const links = [...body.matchAll(LINK)].map((m) => m[2]);
  const internal = links.filter((h) => h.startsWith("/"));

  if (g.content[0]?.type !== "lead") err("ilk blok 'lead' (doğrudan cevap) olmalı");
  if (words < 1000) err(`gövde ${words} kelime (en az 1000)`);
  const title = (p.seoTitle ?? p.title) + SUFFIX;
  if (title.length > 75) err(`arama başlığı ${title.length} karakter: "${title}"`);
  const desc = p.seoDescription ?? p.excerpt;
  if (desc.length > 160 || desc.length < 100) err(`açıklama ${desc.length} karakter (100–160)`);
  if (new Set(internal).size < 3) err(`${new Set(internal).size} farklı iç bağlantı (en az 3)`);
  for (const h of internal) {
    const clean = h.split("#")[0];
    if (!routes.has(clean)) err(`kırık iç bağlantı: ${h}`);
  }
  if (!g.content.some((b) => b.type === "callout")) err("teklif/numune çağrısı (callout) yok");
  if (g.faq.length < 3) err(`SSS ${g.faq.length} soru (en az 3)`);
  if (!existsSync(path.join("public", p.cover))) err(`kapak yok: ${p.cover}`);
  for (const b of g.content)
    if (b.type === "image" && !existsSync(path.join("public", b.src))) err(`görsel yok: ${b.src}`);
  report.push(`${p.slug.padEnd(48)} ${String(words).padStart(5)} kelime  ${new Set(internal).size} iç link  ${g.faq.length} SSS`);
}

console.log(report.join("\n"));
if (errors.length) {
  console.error(`\n${errors.length} sorun:\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log(`\n${blogGuides.length} rehber kurallara uygun.`);
