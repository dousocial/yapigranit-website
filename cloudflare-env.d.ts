// wrangler.jsonc'deki binding'lerin tipleri: getCloudflareContext().env ve seed.ts bunları kullanır.
// Not: `wrangler types` çıktısı tarayıcı tiplerini (Response.json vb.) ezdiği için elle tutuluyor;
// wrangler.jsonc'ye yeni binding eklenirse buraya da ekleyin.
interface CloudflareEnv {
  WEBSITE_DB: import("@cloudflare/workers-types").D1Database;
  ASSETS: import("@cloudflare/workers-types").Fetcher;
}
