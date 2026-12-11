import { blogPosts } from "@/lib/data/blog";
import { products } from "@/lib/data/products";
import { projects } from "@/lib/data/projects";
import { services } from "@/lib/data/services";
import { siteConfig } from "@/lib/site";

/**
 * /llms.txt — yapay zekâ asistanları (ChatGPT, Claude, Perplexity, Gemini)
 * için sitenin kısa, düz metin özeti (https://llmstxt.org).
 *
 * Neden: bu araçlar "Denizli'de mermer firması" gibi sorulara cevap verirken
 * sayfaları tarar; firma bilgisi, ürünler ve rehberler tek dosyada ve doğru
 * olursa alıntılanma ve kaynak gösterilme şansı artar (GEO).
 * Veriler sitenin kendi veri dosyalarından gelir, elle senkron tutmaya gerek yok.
 * Build sırasında bir kez üretilir (statik).
 */
export const dynamic = "force-static";

const u = (path: string) => `${siteConfig.url}${path}`;

export function GET() {
  const c = siteConfig.contact;
  const lines = [
    `# ${siteConfig.name} (Yapı Granit)`,
    "",
    `> Denizli merkezli doğal taş ve yüzey firması. 1994'ten beri mermer, granit, porselen (sinterlenmiş yüzey) ve kuvars plakaları 5 eksen CNC, waterjet ve köprü kesme makineleriyle işler; mutfak tezgahı, banyo, basamak, şömine ve mekanik cephe uygular. 3.000'i aşkın proje, 12 ülkeye ihracat, Almanya'da Troisdorf ofisi.`,
    "",
    "## Firma",
    `- Unvan: ${siteConfig.legalName}`,
    `- Adres: ${c.address.line1} ${c.address.line2}, ${c.address.city}, Türkiye`,
    `- Telefon: ${c.phones[0]}`,
    `- E-posta: ${c.emails.info}`,
    `- Harita: ${c.map.url}`,
    `- Almanya: ${siteConfig.altUrl}`,
    "",
    "## Ana sayfalar",
    `- [Denizli mermer ve granit firması](${u("/denizli-mermer")}): kim olduğumuz, ne işlediğimiz, Denizli projeleri`,
    `- [Porselen mutfak tezgahı](${u("/mutfak-tezgah-porselen")}): özellikler ve 2026 metrekare fiyat aralıkları`,
    `- [Cami cephe kaplama](${u("/cami-cephe-kaplama")})`,
    `- [Makine parkuru](${u("/makine-parkuru")}): 5 eksen CNC, waterjet, köprü kesme`,
    `- [Ücretsiz teklif](${u("/teklif")})`,
    `- [Ücretsiz numune](${u("/numune-talep")})`,
    `- [İletişim](${u("/iletisim")})`,
    "",
    "## Ürünler",
    ...products.map((p) => `- [${p.name}](${u(`/urunler/${p.slug}`)}): ${p.description}`),
    "",
    "## Hizmetler",
    ...services.map((s) => `- [${s.title}](${u(`/hizmetler/${s.slug}`)}): ${s.description}`),
    "",
    "## Rehberler (blog)",
    ...blogPosts.map(
      (p) => `- [${p.title}](${u(`/blog/${p.slug}`)}): ${p.seoDescription ?? p.excerpt}`,
    ),
    "",
    "## Projeler",
    ...projects.map((p) => `- [${p.title}](${u(`/projeler/${p.slug}`)}): ${p.location}, ${p.year} — ${p.type}`),
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
