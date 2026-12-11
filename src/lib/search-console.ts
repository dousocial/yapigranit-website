/**
 * Google Search Console'dan "hangi aramada kaçıncı sıradayız" verisi (HNC ve Erdem OSGB panelindekinin aynısı).
 * Kimlik: Google Cloud servis hesabı. JSON anahtarı GOOGLE_SERVICE_ACCOUNT_JSON ortam değişkeninde
 * (düz JSON ya da base64). Servis hesabının e-postası Search Console'da mülke "Kısıtlı" kullanıcı olarak eklenmiş olmalı:
 * yalnızca okuyabilir, siteyi değiştiremez.
 * Neden googleapis paketi değil: tek bir uç noktaya istek atıyoruz; imzalı JWT'yi yerleşik WebCrypto üretir
 * (Cloudflare Worker'da da Node'da da aynı şekilde çalışır).
 * Search Console verisi 2-3 gün geriden gelir; sonuç 6 saat bellekte tutulur (Google'ın kotasını yormaz).
 */
const SITE_PROPERTY = process.env.SEARCH_CONSOLE_SITE ?? "sc-domain:yapigranit.com";

type ServiceAccount = { client_email: string; private_key: string };

function readServiceAccount(): ServiceAccount | null {
  const raw = process.env.GOOGLE_SERVICE_ACCOUNT_JSON?.trim();
  if (!raw) return null;
  try {
    const json = raw.startsWith("{") ? raw : Buffer.from(raw, "base64").toString("utf8");
    const sa = JSON.parse(json) as Partial<ServiceAccount>;
    return sa.client_email && sa.private_key ? (sa as ServiceAccount) : null;
  } catch {
    return null;
  }
}

export const searchConsoleConfigured = () => readServiceAccount() !== null;

const b64url = (v: string | Buffer) => Buffer.from(v).toString("base64url");

/** Servis hesabının özel anahtarıyla imzalanmış JWT karşılığında 1 saatlik, salt okunur erişim anahtarı alır. */
async function accessToken(sa: ServiceAccount) {
  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = b64url(
    JSON.stringify({
      iss: sa.client_email,
      scope: "https://www.googleapis.com/auth/webmasters.readonly",
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600,
    }),
  );
  // PEM biçimindeki özel anahtarı WebCrypto'ya yükle ve RS256 (RSASSA-PKCS1-v1_5 + SHA-256) ile imzala
  const der = Buffer.from(sa.private_key.replace(/-----[^-]+-----|\s/g, ""), "base64");
  const key = await crypto.subtle.importKey(
    "pkcs8",
    der,
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = Buffer.from(
    await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(`${header}.${claims}`)),
  );
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${header}.${claims}.${b64url(signature)}`,
    }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Google erişim anahtarı alınamadı (${res.status})`);
  return ((await res.json()) as { access_token: string }).access_token;
}

export type QueryRow = { query: string; clicks: number; impressions: number; ctr: number; position: number };
export type PageRow = { page: string; clicks: number; impressions: number; position: number };
export type SearchSummary = {
  range: { start: string; end: string };
  totals: { clicks: number; impressions: number; ctr: number; position: number };
  queries: QueryRow[];
  pages: PageRow[];
};

const day = (d: Date) => d.toISOString().slice(0, 10);

type ApiRow = { keys?: string[]; clicks: number; impressions: number; ctr: number; position: number };

async function query(token: string, body: object): Promise<ApiRow[]> {
  const res = await fetch(
    `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE_PROPERTY)}/searchAnalytics/query`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    },
  );
  if (!res.ok) {
    // 403: servis hesabı mülke kullanıcı olarak eklenmemiş
    const hint = res.status === 403 ? " Servis hesabı Search Console'a kullanıcı olarak eklenmiş mi?" : "";
    throw new Error(`Search Console sorgusu başarısız (${res.status}).${hint}`);
  }
  return ((await res.json()) as { rows?: ApiRow[] }).rows ?? [];
}

const CACHE_MS = 6 * 3600 * 1000;
const memo = new Map<number, { at: number; data: SearchSummary }>();

/** Son `days` günün özeti (Search Console'un işlemediği son 2 gün hariç). Bellekte 6 saat durur. */
export async function getSearchSummary(days: number): Promise<SearchSummary> {
  const hit = memo.get(days);
  if (hit && Date.now() - hit.at < CACHE_MS) return hit.data;
  const sa = readServiceAccount();
  if (!sa) throw new Error("Servis hesabı tanımlı değil");
  const token = await accessToken(sa);
  const end = new Date(Date.now() - 2 * 86400000);
  const start = new Date(end.getTime() - (days - 1) * 86400000);
  const base = { startDate: day(start), endDate: day(end), dataState: "final" };
  const [totals, queries, pages] = await Promise.all([
    query(token, base),
    query(token, { ...base, dimensions: ["query"], rowLimit: 250 }),
    query(token, { ...base, dimensions: ["page"], rowLimit: 15 }),
  ]);
  const t = totals[0];
  const data: SearchSummary = {
    range: { start: base.startDate, end: base.endDate },
    totals: { clicks: t?.clicks ?? 0, impressions: t?.impressions ?? 0, ctr: t?.ctr ?? 0, position: t?.position ?? 0 },
    queries: queries.map((r) => ({
      query: r.keys?.[0] ?? "",
      clicks: r.clicks,
      impressions: r.impressions,
      ctr: r.ctr,
      position: r.position,
    })),
    pages: pages.map((r) => ({ page: r.keys?.[0] ?? "", clicks: r.clicks, impressions: r.impressions, position: r.position })),
  };
  memo.set(days, { at: Date.now(), data });
  return data;
}

/**
 * Takip edilen aramalar: satışa en yakın kelimeler (Search Console'da Aralık 2026'da gösterim alan ticari aramalar
 * + hedeflediğimiz Denizli aramaları). Panelde her zaman görünür; hiç gösterim yoksa "görünmüyor" yazar.
 */
export const trackedQueries = [
  "yapı granit",
  "denizli mutfak tezgahı",
  "denizli mutfak tezgahı fiyatları",
  "mutfak tezgahı fiyatları",
  "mermer mutfak tezgahı fiyatları",
  "porselen tezgah",
  "denizli mermer",
  "denizli mermer firmaları",
  "denizli granit",
  "granit basamak",
  "mekanik cephe",
  "mekanik cephe sistemleri",
];
