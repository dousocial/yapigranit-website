import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { DE_DOMAIN, type Locale } from "@/i18n/routing";
import { products } from "@/lib/data/products";
import { projects } from "@/lib/data/projects";
import { services } from "@/lib/data/services";
import { blogPosts } from "@/lib/data/blog";
import { buildAlternates, canonicalFor } from "@/lib/i18n-urls";

const weekly = [
  "", "/kurumsal", "/urunler", "/hizmetler", "/makine-parkuru",
  "/projeler", "/blog", "/iletisim", "/kariyer", "/teklif", "/numune-talep",
  "/mutfak-tezgah-porselen", "/cami-cephe-kaplama",
  "/kvkk", "/gizlilik", "/kullanim-sartlari",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const h = await headers();
  const host = (h.get("x-forwarded-host") || h.get("host") || "")
    .split(",")[0].trim().toLowerCase().replace(/^www\./, "").split(":")[0];
  const german = host === DE_DOMAIN;
  const locales: Locale[] = german ? ["de"] : ["tr", "en"];
  const pages: MetadataRoute.Sitemap = [];

  function add(path: string, priority: number, options: {
    only?: Locale;
    updated?: string;
    weekly?: boolean;
  } = {}) {
    for (const locale of locales) {
      if (options.only && options.only !== locale) continue;
      pages.push({
        url: canonicalFor(locale, path),
        changeFrequency: options.weekly ? "weekly" : "monthly",
        priority,
        // Dinamik harita her isteği bir içerik güncellemesi gibi göstermemeli.
        ...(options.updated && { lastModified: new Date(options.updated) }),
        ...(!options.only && {
          alternates: { languages: buildAlternates(locale, path).languages },
        }),
      });
    }
  }

  for (const path of weekly) add(path, path ? 0.8 : 1, { weekly: true });
  add("/ogrenci-programi", 0.6, { only: "tr" });
  add("/denizli-mermer", 0.6, { only: "tr" });
  add("/impressum", 0.6, { only: "de" });
  for (const p of products) add(`/urunler/${p.slug}`, 0.7);
  for (const s of services) add(`/hizmetler/${s.slug}`, 0.7);
  for (const p of projects) add(`/projeler/${p.slug}`, 0.7);
  for (const post of blogPosts) {
    add(`/blog/${post.slug}`, 0.6, {
      only: post.trOnly ? "tr" : undefined,
      updated: post.updated ?? post.date,
    });
  }
  return pages;
}
