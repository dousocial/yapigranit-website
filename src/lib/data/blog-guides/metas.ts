import type { BlogPost } from "@/lib/data/blog";
import { meta as atolyeUrunFikirleriMermerPorselen } from "./posts/atolye-urun-fikirleri-mermer-porselen.meta";
import { meta as bookmatchDoganinSenfonisi } from "./posts/bookmatch-doganin-senfonisi.meta";
import { meta as denizliTravertenVeMermer } from "./posts/denizli-traverten-ve-mermer.meta";
import { meta as granitTezgahRehberi } from "./posts/granit-tezgah-rehberi.meta";
import { meta as mekanikTasCepheNedir } from "./posts/mekanik-tas-cephe-nedir.meta";
import { meta as mermerAtolyesiSurdurulebilirUretim } from "./posts/mermer-atolyesi-surdurulebilir-uretim.meta";
import { meta as mermerPorselenKombinasyonuTasarimFikirleri } from "./posts/mermer-porselen-kombinasyonu-tasarim-fikirleri.meta";
import { meta as mermerPorselenMalzemelerininOzellikleri } from "./posts/mermer-porselen-malzemelerinin-ozellikleri.meta";
import { meta as mermerPorselenPazarlamaStratejileri } from "./posts/mermer-porselen-pazarlama-stratejileri.meta";
import { meta as mermerPorseleninMimarideKullanimi } from "./posts/mermer-porselenin-mimaride-kullanimi.meta";
import { meta as mermerTasarimTeknikleriIslemeYontemleri } from "./posts/mermer-tasarim-teknikleri-isleme-yontemleri.meta";
import { meta as mermerVsPorselen } from "./posts/mermer-vs-porselen.meta";
import { meta as musteriTalepleriOzelTasarimSurecleri } from "./posts/musteri-talepleri-ozel-tasarim-surecleri.meta";
import { meta as mutfakTezgahiFiyatlari } from "./posts/mutfak-tezgahi-fiyatlari.meta";
import { meta as neoDecoMermerGorunumluPorselen2026 } from "./posts/neo-deco-mermer-gorunumlu-porselen-2026.meta";
import { meta as porselenDesenlemeSanatiTeknikleri } from "./posts/porselen-desenleme-sanati-teknikleri.meta";
import { meta as tezgahMalzemeleriKarsilastirma } from "./posts/tezgah-malzemeleri-karsilastirma.meta";
import { meta as waterfallTasarimAkiskanYuzeyler } from "./posts/waterfall-tasarim-akiskan-yuzeyler.meta";
import { meta as yuzeyBakimRehberi } from "./posts/yuzey-bakim-rehberi.meta";

// Rehber künyeleri (başlık, tarih, kapak vb.). Gövdeler index.ts'te; künyeler
// tarayıcıya giden blog listesine/aramaya gider, gövdeler gitmez.
export const guideMetas: BlogPost[] = [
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
