// Sitenin kendi anonim sayacı: panelde "Performans" sayfasını besler.
// (HNC panelindeki sayacın aynısı; Yapı Granit'in formlarına göre genişletildi.)
export const eventTypes = {
  visit: "Ziyaret",
  phone_click: "Telefon tıklaması",
  whatsapp_click: "WhatsApp tıklaması",
  quote: "Teklif talebi",
  sample: "Numune talebi",
  contact_form: "İletişim formu",
} as const;
export type EventType = keyof typeof eventTypes;

/** Tarayıcıdan gönderilebilenler. Form olayları yalnızca sunucuda, kayıt başarılı olunca yazılır. */
export const clientEventTypes = new Set<EventType>(["visit", "phone_click", "whatsapp_click"]);

/** Müşteri adayı sayılan olaylar (dönüşüm oranı) */
export const leadEventTypes: EventType[] = ["phone_click", "whatsapp_click", "quote", "sample", "contact_form"];

export const isBot = (ua: string | null) =>
  !ua || /bot|crawl|spider|slurp|preview|headless|lighthouse|monitor|vercel-screenshot/i.test(ua);

/**
 * Sayaç yalnızca gerçek alan adlarındaki trafiği sayar. Neden: önizleme adresleri ve yerel geliştirme de
 * aynı veritabanını kullanabilir; testler panelde ziyaret / teklif gibi görünmesin.
 */
const productionHosts = new Set(["yapigranit.com", "www.yapigranit.com", "yapigranit.de", "www.yapigranit.de"]);
export const isProductionHost = (host: string | null) =>
  productionHosts.has((host ?? "").toLowerCase().split(":")[0]);
