import { cache } from "react";
import { PrismaClient } from "@prisma/client";
import { PrismaD1 } from "@prisma/adapter-d1";
import { getCloudflareContext } from "@opennextjs/cloudflare";

/**
 * Veritabanı: Cloudflare D1 (WEBSITE_DB binding'i, wrangler.jsonc).
 *
 * Neden her istekte yeni client: D1'e bağlantı adresiyle değil, Worker'ın o isteğe verdiği
 * `env` nesnesiyle erişilir; bu yüzden client modül yüklenirken değil, istek anında kurulur.
 * React `cache` aynı sayfa render'ı içinde tek client kullanılmasını sağlar. D1'de TCP
 * bağlantısı olmadığı için client oluşturmak ucuzdur.
 *
 * Worker dışında (ör. Vercel'deki .de) binding yoktur: sorgu hata verir, sayfalar ve formlar
 * bunu yakalar (formlar e-postayla iletmeye devam eder).
 */
const getClient = cache(() => {
  const { env } = getCloudflareContext();
  return new PrismaClient({ adapter: new PrismaD1(env.WEBSITE_DB) });
});

// Mevcut `prisma.quote.create(...)` kullanımları değişmesin diye ince bir vekil (proxy):
// her erişimde o isteğin client'ına yönlendirir.
export const prisma = new Proxy({} as PrismaClient, {
  get(_target, prop) {
    const client = getClient();
    const value = Reflect.get(client, prop, client);
    return typeof value === "function" ? value.bind(client) : value;
  },
});
