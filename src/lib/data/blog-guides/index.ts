import type { BlogGuide } from "./types";
import { guide as atolyeUrunFikirleriMermerPorselen } from "./posts/atolye-urun-fikirleri-mermer-porselen";
import { guide as bookmatchDoganinSenfonisi } from "./posts/bookmatch-doganin-senfonisi";
import { guide as denizliTravertenVeMermer } from "./posts/denizli-traverten-ve-mermer";
import { guide as granitTezgahRehberi } from "./posts/granit-tezgah-rehberi";
import { guide as mekanikTasCepheNedir } from "./posts/mekanik-tas-cephe-nedir";
import { guide as mermerAtolyesiSurdurulebilirUretim } from "./posts/mermer-atolyesi-surdurulebilir-uretim";
import { guide as mermerPorselenKombinasyonuTasarimFikirleri } from "./posts/mermer-porselen-kombinasyonu-tasarim-fikirleri";
import { guide as mermerPorselenMalzemelerininOzellikleri } from "./posts/mermer-porselen-malzemelerinin-ozellikleri";
import { guide as mermerPorselenPazarlamaStratejileri } from "./posts/mermer-porselen-pazarlama-stratejileri";
import { guide as mermerPorseleninMimarideKullanimi } from "./posts/mermer-porselenin-mimaride-kullanimi";
import { guide as mermerTasarimTeknikleriIslemeYontemleri } from "./posts/mermer-tasarim-teknikleri-isleme-yontemleri";
import { guide as mermerVsPorselen } from "./posts/mermer-vs-porselen";
import { guide as musteriTalepleriOzelTasarimSurecleri } from "./posts/musteri-talepleri-ozel-tasarim-surecleri";
import { guide as mutfakTezgahiFiyatlari } from "./posts/mutfak-tezgahi-fiyatlari";
import { guide as neoDecoMermerGorunumluPorselen2026 } from "./posts/neo-deco-mermer-gorunumlu-porselen-2026";
import { guide as porselenDesenlemeSanatiTeknikleri } from "./posts/porselen-desenleme-sanati-teknikleri";
import { guide as tezgahMalzemeleriKarsilastirma } from "./posts/tezgah-malzemeleri-karsilastirma";
import { guide as waterfallTasarimAkiskanYuzeyler } from "./posts/waterfall-tasarim-akiskan-yuzeyler";
import { guide as yuzeyBakimRehberi } from "./posts/yuzey-bakim-rehberi";

// Her rehber posts/ altında iki dosya (<slug>.meta.ts + <slug>.ts).
// Yeni yazı: iki dosyayı ekle, buraya ve metas.ts'e import et, `npm run seo:check` çalıştır.
export const blogGuides: BlogGuide[] = [
  atolyeUrunFikirleriMermerPorselen,
  bookmatchDoganinSenfonisi,
  denizliTravertenVeMermer,
  granitTezgahRehberi,
  mekanikTasCepheNedir,
  mermerAtolyesiSurdurulebilirUretim,
  mermerPorselenKombinasyonuTasarimFikirleri,
  mermerPorselenMalzemelerininOzellikleri,
  mermerPorselenPazarlamaStratejileri,
  mermerPorseleninMimarideKullanimi,
  mermerTasarimTeknikleriIslemeYontemleri,
  mermerVsPorselen,
  musteriTalepleriOzelTasarimSurecleri,
  mutfakTezgahiFiyatlari,
  neoDecoMermerGorunumluPorselen2026,
  porselenDesenlemeSanatiTeknikleri,
  tezgahMalzemeleriKarsilastirma,
  waterfallTasarimAkiskanYuzeyler,
  yuzeyBakimRehberi,
];
