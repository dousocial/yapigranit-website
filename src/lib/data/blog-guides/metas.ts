import type { BlogPost } from "@/lib/data/blog";
import { meta as bookmatchDoganinSenfonisi } from "./posts/bookmatch-doganin-senfonisi.meta";
import { meta as denizliTravertenVeMermer } from "./posts/denizli-traverten-ve-mermer.meta";
import { meta as granitTezgahRehberi } from "./posts/granit-tezgah-rehberi.meta";
import { meta as mekanikTasCepheNedir } from "./posts/mekanik-tas-cephe-nedir.meta";
import { meta as mermerAtolyesiSurdurulebilirUretim } from "./posts/mermer-atolyesi-surdurulebilir-uretim.meta";
import { meta as mermerPorselenMalzemelerininOzellikleri } from "./posts/mermer-porselen-malzemelerinin-ozellikleri.meta";
import { meta as mermerTasarimTeknikleriIslemeYontemleri } from "./posts/mermer-tasarim-teknikleri-isleme-yontemleri.meta";
import { meta as mermerVsPorselen } from "./posts/mermer-vs-porselen.meta";
import { meta as mutfakTezgahiFiyatlari } from "./posts/mutfak-tezgahi-fiyatlari.meta";
import { meta as tezgahMalzemeleriKarsilastirma } from "./posts/tezgah-malzemeleri-karsilastirma.meta";
import { meta as waterfallTasarimAkiskanYuzeyler } from "./posts/waterfall-tasarim-akiskan-yuzeyler.meta";

// Rehber künyeleri (başlık, tarih, kapak vb.). Gövdeler index.ts'te; künyeler
// tarayıcıya giden blog listesine/aramaya gider, gövdeler gitmez.
export const guideMetas: BlogPost[] = [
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
