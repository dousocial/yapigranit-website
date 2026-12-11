import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Sayfalar build sırasında statik üretiliyor (ISR/revalidate yok). Önceden
// varsayılan önbellek boş olduğu için Worker her istekte sayfayı yeniden
// render ediyordu (x-nextjs-cache: MISS, ilk bayt ~1,3 sn). Bu ayarla hazır
// HTML, Worker'ın statik dosyalarından okunur; ek servis (R2/KV) gerekmez.
// Not: ileride bir sayfaya `revalidate` eklenirse bu önbellek yetmez, R2'ye geçilmeli.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  // Önbellekteki sayfayı Next'i hiç ayağa kaldırmadan döndürür (soğuk başlangıç yok)
  enableCacheInterception: true,
});
