import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { COM_DOMAIN, DE_DOMAIN } from "@/i18n/routing";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const h = await headers();
  const rawHost = (
    h.get("x-forwarded-host") ??
    h.get("host") ??
    COM_DOMAIN
  ).toLowerCase();
  const bareHost = rawHost.replace(/^www\./, "");
  const base = `https://${rawHost}`;
  const isDe = bareHost === DE_DOMAIN;

  // Dil önekleri "$" (tam eşleşme) ve "/" ile yazılıyor: robots.txt önek
  // eşleştirir, düz "/de" yazınca "/denizli-mermer" de engelleniyordu.
  const blockLocale = (l: string) => [`/${l}$`, `/${l}/`];
  const disallow = [
    "/admin",
    "/api",
    ...(isDe ? [...blockLocale("tr"), ...blockLocale("en")] : blockLocale("de")),
  ];

  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      // Yapay zekâ arama botlarına açıkça izin: ChatGPT, Claude, Perplexity,
      // Gemini ve Apple Intelligence "Denizli mermer firması" gibi sorulara
      // cevap verirken siteyi okuyup kaynak gösterebilsin (GEO).
      {
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "Claude-SearchBot",
          "Claude-User",
          "PerplexityBot",
          "Perplexity-User",
          "Google-Extended",
          "Applebot-Extended",
          "Bingbot",
        ],
        allow: "/",
        disallow,
      },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
