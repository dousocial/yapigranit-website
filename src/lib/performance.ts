import { prisma } from "@/lib/prisma";
import { eventTypes, leadEventTypes, type EventType } from "@/lib/site-events";

const DAY = 86400000;
/** Günleri Türkiye saatine göre ayırır (gece 00:00-03:00 arası UTC'de bir önceki güne düşmesin) */
const trDay = (d: Date) => d.toLocaleDateString("sv-SE", { timeZone: "Europe/Istanbul" });

export type Totals = Record<EventType, number>;
const emptyTotals = (): Totals =>
  Object.fromEntries(Object.keys(eventTypes).map((k) => [k, 0])) as Totals;

/** Panel "Performans" sayfası: seçilen dönem, bir önceki eşit dönem, günlük ziyaret, kanal ve sayfa kırılımı */
export async function getPerformance(days: number) {
  const now = Date.now();
  // Dönem, (days-1) gün önceki Türkiye gece yarısında başlar: kutucuklardaki toplam ile grafiğin günleri birebir tutar.
  // Türkiye 2016'dan beri sabit UTC+3 (yaz saati yok).
  const since = new Date(`${trDay(new Date(now - (days - 1) * DAY))}T00:00:00+03:00`);
  const prevSince = new Date(since.getTime() - days * DAY);

  const [byTypeChannel, prevByType, visits, landing] = await Promise.all([
    prisma.siteEvent.groupBy({ by: ["type", "channel"], where: { createdAt: { gte: since } }, _count: { _all: true } }),
    prisma.siteEvent.groupBy({ by: ["type"], where: { createdAt: { gte: prevSince, lt: since } }, _count: { _all: true } }),
    prisma.siteEvent.findMany({ where: { type: "visit", createdAt: { gte: since } }, select: { createdAt: true } }),
    prisma.siteEvent.groupBy({
      by: ["path"],
      where: { type: "visit", createdAt: { gte: since } },
      _count: { _all: true },
      orderBy: { _count: { path: "desc" } },
      take: 10,
    }),
  ]);

  const totals = emptyTotals();
  const channels = new Map<string, Totals>();
  for (const r of byTypeChannel) {
    if (!(r.type in eventTypes)) continue;
    const type = r.type as EventType;
    totals[type] += r._count._all;
    const key = r.channel ?? "Bilinmiyor";
    const row = channels.get(key) ?? emptyTotals();
    row[type] += r._count._all;
    channels.set(key, row);
  }
  const previous = emptyTotals();
  for (const r of prevByType) if (r.type in eventTypes) previous[r.type as EventType] = r._count._all;

  const leads = (t: Totals) => leadEventTypes.reduce((n, k) => n + t[k], 0);

  // Boş günler de grafikte görünsün diye dönemin her günü sıfırla başlar
  const daily = new Map<string, number>();
  for (let i = days - 1; i >= 0; i--) daily.set(trDay(new Date(now - i * DAY)), 0);
  for (const v of visits) {
    const k = trDay(v.createdAt);
    if (daily.has(k)) daily.set(k, (daily.get(k) ?? 0) + 1);
  }

  return {
    totals,
    previous,
    leads: leads(totals),
    previousLeads: leads(previous),
    channels: [...channels.entries()]
      .map(([channel, t]) => ({ channel, ...t, leads: leads(t) }))
      .sort((a, b) => b.visit - a.visit || b.leads - a.leads),
    daily: [...daily.entries()].map(([date, count]) => ({ date, count })),
    landing: landing.map((r) => ({ path: r.path ?? "—", count: r._count._all })),
  };
}
