import type { BlogPost } from "@/lib/data/blog";
import type { ContentBlock } from "@/lib/data/blog-content";

/**
 * Rehber yazı: bir dosyada yazının künyesi, gövdesi, SSS'si ve kaynakları.
 *
 * Her rehber iki dosya: posts/<slug>.meta.ts (künye, BlogPost) ve
 * posts/<slug>.ts (gövde + SSS + kaynak). Künye blog listesi ve site araması
 * gibi tarayıcıda çalışan bileşenlere gider; uzun gövde metni gitmesin diye
 * ayrı tutuluyor (sayfa hızı).
 *
 * Neden ayrı dosya: eski yazılar blog.ts + blog-content.ts içinde dağınık
 * duruyordu; bir yazıyı güncellemek iki büyük dosyada gezinmek demekti.
 * Rehberler tek dosyada durur ve aynı slug'daki eski yazının Türkçe
 * künyesini ve gövdesini ezer (İngilizce/Almanca çeviriler korunur).
 *
 * Yazım kuralları (`npm run seo:check` denetler, bkz. scripts/check-seo.ts):
 * - İlk blok "lead": soruya 2–4 cümlelik doğrudan cevap. Google ve yapay
 *   zekâ aramaları alıntıyı genelde buradan alır.
 * - H2'ler okuyucunun sorduğu soru biçiminde.
 * - Gövdede en az 3 iç bağlantı ([metin](/yol)) ve sonda teklif çağrısı.
 * - seoTitle ≤ 60, seoDescription ≤ 160 karakter.
 * - Fiyat yalnızca sitede zaten yayınlanan aralıklardan; uydurma rakam,
 *   rakip adı, doğrulanmamış iddia yok.
 */
export interface BlogGuide {
  /** Künye: posts/<slug>.meta.ts dosyasından gelir. */
  post: BlogPost;
  content: ContentBlock[];
  faq: { question: string; answer: string }[];
  references?: { label: string; url: string }[];
}
