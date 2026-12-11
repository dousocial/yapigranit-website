// Ziyaretçinin hangi kanaldan geldiğini kaba bir etiketle bulur (Google Ads, Google organik, yapay zekâ...).
// Kişisel veri değil: tıklama kimliği (gclid) saklanmaz, yalnızca "Google Ads" etiketi tutulur.
// Etiket sekme kapanınca silinen sessionStorage'da durur; çerez kullanılmaz.
const KEY = "yg-kanal";

const searchEngines: [RegExp, string][] = [
  [/(^|\.)google\./, "Google organik"],
  [/(^|\.)bing\.com$/, "Bing organik"],
  [/(^|\.)yandex\./, "Yandex organik"],
  [/(^|\.)duckduckgo\.com$/, "DuckDuckGo organik"],
];
const aiAssistants =
  /(^|\.)(chatgpt\.com|openai\.com|perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com)$/;
const social =
  /(^|\.)(facebook\.com|instagram\.com|l\.instagram\.com|linkedin\.com|t\.co|x\.com|twitter\.com|youtube\.com)$/;

export function detectChannel(url: URL, referrer: string): string {
  const p = url.searchParams;
  if (p.has("gclid") || p.has("gbraid") || p.has("wbraid")) return "Google Ads";
  if (p.has("fbclid")) return "Meta (Facebook / Instagram)";
  if (p.get("utm_campaign") === "isletme-profili") return "Google İşletme Profili";
  const utmSource = p.get("utm_source");
  if (utmSource) return `${utmSource} / ${p.get("utm_medium") ?? "-"}`.slice(0, 80);

  let host = "";
  try {
    host = referrer ? new URL(referrer).hostname.replace(/^www\./, "") : "";
  } catch {}
  if (!host || host === url.hostname.replace(/^www\./, "")) return "Doğrudan";
  // Gemini google alan adında; arama motoru kuralından önce bakılmalı
  if (aiAssistants.test(host)) return `Yapay zekâ (${host})`;
  for (const [re, label] of searchEngines) if (re.test(host)) return label;
  if (social.test(host)) return `Sosyal medya (${host})`;
  return host.slice(0, 80);
}

/** Oturumun ilk sayfasında çağrılır; sonraki sayfalar ilk kanalı ezmez. Yeni oturumsa true döner. */
export function rememberChannel(): boolean {
  try {
    if (sessionStorage.getItem(KEY)) return false;
    sessionStorage.setItem(KEY, detectChannel(new URL(location.href), document.referrer));
    return true;
  } catch {
    return false;
  }
}

export function readChannel(): string | undefined {
  try {
    return sessionStorage.getItem(KEY) ?? undefined;
  } catch {
    return undefined;
  }
}

/** Form gönderimine kanal ve sayfa bilgisini ekler (panelde "bu teklif hangi kanaldan geldi" için). */
export function appendAttribution(fd: FormData) {
  const channel = readChannel();
  if (channel && !fd.has("channel")) fd.append("channel", channel);
  if (!fd.has("page")) fd.append("page", location.pathname);
  return fd;
}

/** JSON gönderen formlar için aynı bilgi */
export function attributionFields() {
  return { channel: readChannel(), page: location.pathname };
}

/** Anonim olay gönderir; sayfa değişse ya da tel: bağlantısı açılsa bile kaybolmaz (sendBeacon). */
export function sendSiteEvent(type: "visit" | "phone_click" | "whatsapp_click") {
  try {
    const body = JSON.stringify({ type, channel: readChannel(), path: location.pathname });
    if (!navigator.sendBeacon?.("/api/olay", body))
      void fetch("/api/olay", { method: "POST", body, keepalive: true }).catch(() => {});
  } catch {}
}

/** Telefon / WhatsApp bağlantısını tanır; sitedeki her yerde aynı kural */
export function contactLinkEvent(href: string): "phone_click" | "whatsapp_click" | null {
  if (href.startsWith("tel:")) return "phone_click";
  if (/^https:\/\/(api\.whatsapp\.com|wa\.me)\//.test(href)) return "whatsapp_click";
  return null;
}
