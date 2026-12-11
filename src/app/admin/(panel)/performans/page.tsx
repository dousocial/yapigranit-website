import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";

import { getPerformance } from "@/lib/performance";
import { getSearchSummary, searchConsoleConfigured, trackedQueries, type SearchSummary } from "@/lib/search-console";
import { eventTypes, type EventType } from "@/lib/site-events";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

// Sitenin kendi anonim sayacı (çerezsiz) + Google Search Console. Panelden tek bakışta:
// kaç kişi geldi, kaçı aradı / yazdı / teklif istedi, hangi kanaldan, Google'da kaçıncı sıradayız.
const PERIODS = [7, 30, 90] as const;
const fmt = (n: number) => n.toLocaleString("tr-TR");
const pct = (a: number, b: number) => (b ? Math.round((a / b) * 1000) / 10 : 0);
const pctOf = (v: number) => `%${(v * 100).toLocaleString("tr-TR", { maximumFractionDigits: 1 })}`;
const posFmt = (v: number) => v.toLocaleString("tr-TR", { maximumFractionDigits: 1 });

function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("bg-surface p-5", className)}>{children}</div>;
}

function Change({ now, prev }: { now: number; prev: number }) {
  if (!prev && !now) return <span className="text-xs text-ink-soft">—</span>;
  if (!prev) return <span className="text-xs font-semibold text-emerald-700">yeni</span>;
  const d = Math.round(((now - prev) / prev) * 100);
  const Icon = d > 0 ? ArrowUpRight : d < 0 ? ArrowDownRight : Minus;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 text-xs font-semibold",
        d > 0 ? "text-emerald-700" : d < 0 ? "text-rose-700" : "text-ink-soft",
      )}
    >
      <Icon className="size-3.5" aria-hidden /> %{Math.abs(d)}
    </span>
  );
}

/** Sıra rozeti: ilk 3 yeşil, ilk sayfa (1-10) altın, daha aşağısı turuncu. Renk tek başına anlam taşımaz, metin de yazar. */
function PositionPill({ value }: { value: number | null }) {
  const base = "inline-block px-2 py-0.5 text-[0.72rem] font-medium";
  if (value === null) return <span className={cn(base, "bg-ink/5 text-ink-soft")}>görünmüyor</span>;
  const tone = value <= 3 ? "bg-emerald-50 text-emerald-800" : value <= 10 ? "bg-gold/10 text-gold-deep" : "bg-orange-50 text-orange-800";
  return <span className={cn(base, tone)}>{posFmt(value)}. sıra</span>;
}

function SearchTable({
  rows,
}: {
  rows: { label: string; impressions: number | null; clicks: number | null; position: number | null }[];
}) {
  return (
    <table className="mt-3 w-full text-sm">
      <thead className="text-left text-xs text-ink-soft">
        <tr className="border-b border-line">
          <th className="px-5 py-2 font-semibold">Arama</th>
          <th className="px-2 py-2 text-right font-semibold">Gösterim</th>
          <th className="px-2 py-2 text-right font-semibold">Tıklama</th>
          <th className="px-5 py-2 text-right font-semibold">Sıra</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-line">
        {rows.map((r) => (
          <tr key={r.label}>
            <td className="px-5 py-2.5 text-ink">{r.label}</td>
            <td className="px-2 py-2.5 text-right tabular-nums">{r.impressions === null ? "—" : fmt(r.impressions)}</td>
            <td className="px-2 py-2.5 text-right tabular-nums">{r.clicks === null ? "—" : fmt(r.clicks)}</td>
            <td className="px-5 py-2.5 text-right">
              <PositionPill value={r.position} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Google aramalarında kaçıncı sıradayız? Kaynak: Search Console (son 28 gün, 2-3 gün gecikmeli) */
async function SearchSection() {
  const title = <h2 className="font-display text-[1.6rem] text-ink">Google aramalarında kaçıncı sıradayız?</h2>;
  if (!searchConsoleConfigured()) {
    return (
      <Card className="mt-10 p-6">
        {title}
        <p className="mt-2 max-w-3xl text-sm text-ink-muted">
          Search Console bağlantısı henüz kurulmadı. Google Cloud&apos;da bir servis hesabı açılıp Search Console&apos;a
          &quot;Kısıtlı&quot; kullanıcı olarak eklendiğinde ve anahtarı sunucuya <code>GOOGLE_SERVICE_ACCOUNT_JSON</code>{" "}
          olarak girildiğinde bu bölüm kendiliğinden dolar.
        </p>
      </Card>
    );
  }
  let data: SearchSummary;
  try {
    data = await getSearchSummary(28);
  } catch (e) {
    return (
      <Card className="mt-10 p-6">
        {title}
        <p className="mt-2 text-sm text-rose-700">Search Console verisi alınamadı: {(e as Error).message}</p>
      </Card>
    );
  }
  const byQuery = new Map(data.queries.map((q) => [q.query.toLocaleLowerCase("tr-TR"), q]));
  const dateTR = (d: string) =>
    new Date(`${d}T12:00:00`).toLocaleDateString("tr-TR", { day: "numeric", month: "long" });
  const tiles = [
    { label: "Google'dan tıklama", value: fmt(data.totals.clicks) },
    { label: "Aramada görünme (gösterim)", value: fmt(data.totals.impressions) },
    { label: "Tıklama oranı", value: pctOf(data.totals.ctr) },
    { label: "Ortalama sıra", value: data.totals.position ? posFmt(data.totals.position) : "—" },
  ];
  return (
    <section className="mt-12">
      {title}
      <p className="mt-1 text-sm text-ink-muted">
        Son 28 gün · {dateTR(data.range.start)} – {dateTR(data.range.end)} · Kaynak: Google Search Console. Yalnızca
        organik sonuçlar; Google veriyi 2-3 gün geriden verir.
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tiles.map((t) => (
          <Card key={t.label}>
            <p className="text-[0.78rem] uppercase tracking-[0.14em] text-ink-soft">{t.label}</p>
            <p className="mt-1 font-display text-[2rem] text-ink tabular-nums">{t.value}</p>
          </Card>
        ))}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card className="overflow-x-auto p-0">
          <h3 className="px-5 pt-5 font-semibold text-ink">Takip ettiğimiz aramalar</h3>
          <p className="px-5 text-xs text-ink-soft">
            Satışa en yakın kelimeler. &quot;Görünmüyor&quot;: son 28 günde bu aramada hiç gösterilmedik.
          </p>
          <SearchTable
            rows={trackedQueries.map((q) => {
              const r = byQuery.get(q);
              return { label: q, impressions: r?.impressions ?? null, clicks: r?.clicks ?? null, position: r?.position ?? null };
            })}
          />
        </Card>
        <Card className="overflow-x-auto p-0">
          <h3 className="px-5 pt-5 font-semibold text-ink">En çok göründüğümüz aramalar</h3>
          <p className="px-5 text-xs text-ink-soft">İnsanların Google&apos;a yazıp sitemizi gördüğü kelimeler, gösterime göre.</p>
          {data.queries.length === 0 ? (
            <p className="px-5 py-6 text-sm text-ink-soft">Henüz veri yok.</p>
          ) : (
            <SearchTable
              rows={[...data.queries]
                .sort((a, b) => b.impressions - a.impressions)
                .slice(0, 25)
                .map((q) => ({ label: q.query, impressions: q.impressions, clicks: q.clicks, position: q.position }))}
            />
          )}
        </Card>
      </div>
      {data.pages.length > 0 && (
        <Card className="mt-6 overflow-x-auto p-0">
          <h3 className="px-5 pt-5 font-semibold text-ink">Google&apos;da en çok gösterilen sayfalar</h3>
          <table className="mt-3 w-full min-w-[520px] text-sm">
            <thead className="text-left text-xs text-ink-soft">
              <tr className="border-b border-line">
                <th className="px-5 py-2 font-semibold">Sayfa</th>
                <th className="px-2 py-2 text-right font-semibold">Gösterim</th>
                <th className="px-2 py-2 text-right font-semibold">Tıklama</th>
                <th className="px-5 py-2 text-right font-semibold">Ort. sıra</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {data.pages.map((p) => (
                <tr key={p.page}>
                  <td className="max-w-[28rem] truncate px-5 py-2.5 text-ink">
                    {p.page.replace(/^https?:\/\/[^/]+/, "") || "/"}
                  </td>
                  <td className="px-2 py-2.5 text-right tabular-nums">{fmt(p.impressions)}</td>
                  <td className="px-2 py-2.5 text-right tabular-nums">{fmt(p.clicks)}</td>
                  <td className="px-5 py-2.5 text-right tabular-nums">{posFmt(p.position)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </section>
  );
}

type Perf = Awaited<ReturnType<typeof getPerformance>>;

async function loadPerformance(days: number): Promise<Perf | null> {
  try {
    return await getPerformance(days);
  } catch (err) {
    console.error("[panel/performans] veritabanı okunamadı", err);
    return null;
  }
}

const channelCols = ["visit", "phone_click", "whatsapp_click", "quote", "sample", "contact_form"] as const;
const shortLabel: Record<(typeof channelCols)[number], string> = {
  visit: "Ziyaret",
  phone_click: "Telefon",
  whatsapp_click: "WhatsApp",
  quote: "Teklif",
  sample: "Numune",
  contact_form: "Form",
};

export default async function PerformancePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const days = PERIODS.find((p) => String(p) === sp.gun) ?? 30;
  const d = await loadPerformance(days);

  const header = (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="eyebrow text-gold-deep">Ölçüm</p>
        <h1 className="display-md mt-3 text-ink">Performans</h1>
        <p className="mt-3 max-w-[720px] text-[0.92rem] text-ink-muted">
          Sitenin kendi sayacı: çerez kullanmaz, kişisel veri tutmaz. Oturum başına bir ziyaret; botlar, önizleme
          adresleri ve panele giriş yapmış yöneticiler sayılmaz. Oklar bir önceki eşit dönemle karşılaştırır.
        </p>
      </div>
      <nav className="flex gap-1 bg-surface p-1">
        {PERIODS.map((p) => (
          <Link
            key={p}
            href={`/admin/performans?gun=${p}`}
            className={cn("px-3.5 py-1.5 text-sm font-medium", p === days ? "bg-ink text-white" : "text-ink")}
          >
            {p} gün
          </Link>
        ))}
      </nav>
    </div>
  );

  if (!d) {
    return (
      <div>
        {header}
        <Card className="mt-8 p-6">
          <p className="text-sm text-rose-700">
            Veritabanına bağlanılamadı. Sunucuda <code>DATABASE_URL</code> tanımlı mı?
          </p>
        </Card>
        <SearchSection />
      </div>
    );
  }

  const maxDay = Math.max(1, ...d.daily.map((x) => x.count));
  const tiles: { key: EventType; now: number; prev: number }[] = channelCols.map((k) => ({
    key: k,
    now: d.totals[k],
    prev: d.previous[k],
  }));

  return (
    <div>
      {header}

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
        {tiles.map((t) => (
          <Card key={t.key}>
            <p className="text-[0.74rem] uppercase tracking-[0.12em] text-ink-soft">{eventTypes[t.key]}</p>
            <p className="mt-1 font-display text-[2rem] text-ink tabular-nums">{fmt(t.now)}</p>
            <Change now={t.now} prev={t.prev} />
          </Card>
        ))}
        <Card className="bg-surface-darker text-on-dark">
          <p className="text-[0.74rem] uppercase tracking-[0.12em] text-on-dark-muted">Dönüşüm</p>
          <p className="mt-1 font-display text-[2rem] tabular-nums">%{pct(d.leads, d.totals.visit)}</p>
          <p className="text-xs text-on-dark-soft">ziyaretlerin arayan / yazan / talep bırakan oranı</p>
        </Card>
      </div>

      <Card className="mt-6 p-6">
        <h2 className="font-semibold text-ink">Günlük ziyaret</h2>
        <div className="mt-5 flex h-40 items-end gap-[2px]" role="img" aria-label={`Son ${days} günün günlük ziyaret grafiği`}>
          {d.daily.map((x) => (
            <div key={x.date} className="group relative flex h-full flex-1 items-end">
              <div
                className="w-full bg-gold/70 transition-colors group-hover:bg-gold-deep"
                style={{ height: `${Math.max(2, (x.count / maxDay) * 100)}%` }}
              />
              <span className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-1 hidden -translate-x-1/2 bg-ink px-2 py-1 text-xs whitespace-nowrap text-white group-hover:block">
                {new Date(x.date).toLocaleDateString("tr-TR", { day: "numeric", month: "short" })}: {x.count}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-2 flex justify-between text-xs text-ink-soft">
          <span>
            {d.daily[0] ? new Date(d.daily[0].date).toLocaleDateString("tr-TR", { day: "numeric", month: "short" }) : ""}
          </span>
          <span>bugün</span>
        </div>
      </Card>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.7fr_1fr]">
        <Card className="overflow-x-auto p-0">
          <h2 className="px-5 pt-5 font-semibold text-ink">Kanallar</h2>
          <p className="px-5 text-xs text-ink-soft">
            Ziyaretçinin siteye ilk geldiği yer. Reklam açınca “Google Ads” satırı reklamın getirdiğini gösterir.
          </p>
          <table className="mt-3 w-full min-w-[640px] text-sm">
            <thead className="text-left text-xs text-ink-soft">
              <tr className="border-b border-line">
                <th className="px-5 py-2 font-semibold">Kanal</th>
                {channelCols.map((k) => (
                  <th key={k} className="px-3 py-2 text-right font-semibold">
                    {shortLabel[k]}
                  </th>
                ))}
                <th className="px-5 py-2 text-right font-semibold">Dönüşüm</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {d.channels.map((c) => (
                <tr key={c.channel}>
                  <td className="px-5 py-2.5 font-medium text-ink">{c.channel}</td>
                  {channelCols.map((k) => (
                    <td key={k} className="px-3 py-2.5 text-right tabular-nums">
                      {fmt(c[k])}
                    </td>
                  ))}
                  <td className="px-5 py-2.5 text-right font-semibold tabular-nums">%{pct(c.leads, c.visit)}</td>
                </tr>
              ))}
              {d.channels.length === 0 && (
                <tr>
                  <td colSpan={channelCols.length + 2} className="px-5 py-6 text-center text-ink-soft">
                    Bu dönemde kayıt yok.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </Card>

        <Card className="p-0">
          <h2 className="px-5 pt-5 font-semibold text-ink">Giriş sayfaları</h2>
          <p className="px-5 text-xs text-ink-soft">Ziyaretçilerin siteye ilk girdiği sayfa</p>
          <ul className="mt-3 divide-y divide-line text-sm">
            {d.landing.map((l) => (
              <li key={l.path} className="flex items-center justify-between gap-3 px-5 py-2.5">
                <span className="truncate text-ink">{l.path}</span>
                <span className="font-semibold tabular-nums">{fmt(l.count)}</span>
              </li>
            ))}
            {d.landing.length === 0 && <li className="px-5 py-6 text-center text-ink-soft">Henüz veri yok.</li>}
          </ul>
        </Card>
      </div>

      <SearchSection />
    </div>
  );
}
