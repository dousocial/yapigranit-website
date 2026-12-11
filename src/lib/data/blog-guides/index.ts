import type { BlogGuide } from "./types";
import { guide as bookmatchDoganinSenfonisi } from "./posts/bookmatch-doganin-senfonisi";
import { guide as denizliTravertenVeMermer } from "./posts/denizli-traverten-ve-mermer";
import { guide as granitTezgahRehberi } from "./posts/granit-tezgah-rehberi";
import { guide as mekanikTasCepheNedir } from "./posts/mekanik-tas-cephe-nedir";
import { guide as mermerAtolyesiSurdurulebilirUretim } from "./posts/mermer-atolyesi-surdurulebilir-uretim";
import { guide as mermerPorselenMalzemelerininOzellikleri } from "./posts/mermer-porselen-malzemelerinin-ozellikleri";
import { guide as mermerTasarimTeknikleriIslemeYontemleri } from "./posts/mermer-tasarim-teknikleri-isleme-yontemleri";
import { guide as mermerVsPorselen } from "./posts/mermer-vs-porselen";
import { guide as mutfakTezgahiFiyatlari } from "./posts/mutfak-tezgahi-fiyatlari";
import { guide as tezgahMalzemeleriKarsilastirma } from "./posts/tezgah-malzemeleri-karsilastirma";
import { guide as waterfallTasarimAkiskanYuzeyler } from "./posts/waterfall-tasarim-akiskan-yuzeyler";

// Her rehber posts/ altında iki dosya (<slug>.meta.ts + <slug>.ts).
// Yeni yazı: iki dosyayı ekle, buraya ve metas.ts'e import et, `npm run seo:check` çalıştır.
export const blogGuides: BlogGuide[] = [
  bookmatchDoganinSenfonisi,
  denizliTravertenVeMermer,
  granitTezgahRehberi,
  mekanikTasCepheNedir,
  mermerAtolyesiSurdurulebilirUretim,
  mermerPorselenMalzemelerininOzellikleri,
  mermerTasarimTeknikleriIslemeYontemleri,
  mermerVsPorselen,
  mutfakTezgahiFiyatlari,
  tezgahMalzemeleriKarsilastirma,
  waterfallTasarimAkiskanYuzeyler,
];
