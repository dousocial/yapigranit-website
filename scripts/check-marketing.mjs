// npm run build && npm start, ardından ayrı terminalde npm run seo:smoke.
// Sadece yerel sunucuya GET isteği gönderir. PORT, npm start ile aynı olmalı.
import assert from "node:assert/strict";

const base = "http://localhost:" + (process.env.PORT || "3000");
const com = "https://yapigranit.com";
const de = "https://yapigranit.de";

async function read(url) {
  const { pathname, hostname } = new URL(url);
  const res = await fetch(base + pathname, {
    headers: { "x-forwarded-host": hostname },
    redirect: "manual",
  });
  assert.equal(res.status, 200, url);
  return res.text();
}

const pages = new Map();
for (const origin of [com, de]) {
  const xml = await read(origin + "/sitemap.xml");
  for (const [, entry] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const url = entry.match(/<loc>([^<]+)<\/loc>/)?.[1];
    assert.equal(new URL(url).origin, origin, url);
    assert(!pages.has(url), "Yinelenen URL " + url);
    pages.set(url, [...entry.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)]
      .map(([, lang, href]) => lang + "=" + href).sort());
  }
}
for (const path of ["/kariyer", "/en/kariyer", "/ogrenci-programi", "/denizli-mermer"]) {
  assert(pages.has(com + path), path);
}
assert(pages.has(de + "/impressum"));
assert(!pages.has(de + "/ogrenci-programi") && !pages.has(com + "/impressum"));

const incoming = new Set();
let services = 0;
let articles = 0;
for (const [url, alternatives] of pages) {
  const raw = await read(url);
  const html = raw.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert.equal(new URL(canonical).href, url, url);
  assert.doesNotMatch(html, /<meta name="robots" content="[^"]*noindex/, url);
  for (const pair of alternatives) {
    assert.deepEqual(pages.get(pair.split("=")[1]), alternatives, url);
  }
  const links = [...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)]
    .map(([, href]) => new URL(href.replaceAll("&#x27;", "'").replaceAll("&amp;", "&"), url));
  const prefix = url.startsWith(com + "/en") ? "/en" : "";
  const path = new URL(url).pathname.slice(prefix.length);
  const has = (dest) => links.some((link) => link.href === new URL(prefix + dest, url).href);
  if (url.startsWith(com) && !prefix) {
    for (const link of links) {
      const dest = link.origin + link.pathname;
      if (dest !== url) incoming.add(dest);
    }
  }
  if (path === "/kariyer" && url === com + path) assert(has("/ogrenci-programi"));
  if (path === "/iletisim") {
    for (const end of ["18:00", "14:00"]) {
      assert(html.includes("09:00 - " + end), url);
      assert(raw.includes('"opens":"09:00","closes":"' + end + '"'), url);
    }
  }
  if (path.startsWith("/hizmetler/")) {
    services++;
    assert(has("/numune-talep") && has("/iletisim"), url);
    if (path === "/hizmetler/mutfak-tezgahi") {
      assert.match(html, /<h1[^>]*>[^<]*granit/i, url);
      if (url === com + path) {
        for (const slug of ["granit-tezgah-rehberi", "mutfak-tezgahi-fiyatlari", "tezgah-malzemeleri-karsilastirma"]) {
          assert(has("/blog/" + slug), slug);
        }
      }
      assert(has("/urunler/granit") && has("/projeler/bullhead-cafe") && has("/projeler/marmaris-villa"), url);
    }
  }
  if (path === "/mutfak-tezgah-porselen") {
    for (const tier of ["standart", "premium", "ozel"]) {
      assert(has("/teklif?paket=" + tier), url + " " + tier);
    }
    assert.doesNotMatch(html, /2000\s*°C|Mohs\s*7[–-]8/i, url);
  }
  if (path.startsWith("/blog/")) {
    articles++;
    for (const host of ["twitter.com", "www.linkedin.com", "wa.me"]) {
      const param = host === "wa.me" ? "text" : "url";
      assert(links.some((l) => l.hostname === host && l.searchParams.get(param)?.endsWith(url)), url + " " + host);
    }
  }
}
for (const url of pages.keys()) {
  if (url.startsWith(com) && !url.startsWith(com + "/en")) {
    assert(incoming.has(url), "İç bağlantı bulunamadı " + url);
  }
}
assert(services >= 24 && articles >= 19);
console.log(pages.size, "URL,", services, "hizmet ve", articles, "yazı doğrulandı.");
