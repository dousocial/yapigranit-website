import Link from "next/link";
import { FileText, Package, MessageSquare, LineChart, ArrowRight } from "lucide-react";

import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const DAY = 86400000;

async function getMetrics() {
  const since = new Date(Date.now() - 30 * DAY);
  try {
    const [quotes, newQuotes, samples, contacts, visits] = await Promise.all([
      prisma.quote.count(),
      prisma.quote.count({ where: { createdAt: { gte: since } } }),
      prisma.sampleRequest.count({ where: { createdAt: { gte: since } } }),
      prisma.contactMessage.count({ where: { createdAt: { gte: since } } }),
      prisma.siteEvent.count({ where: { type: "visit", createdAt: { gte: since } } }),
    ]);
    return { ok: true as const, quotes, newQuotes, samples, contacts, visits };
  } catch (err) {
    console.error("[panel] veritabanı okunamadı", err);
    return { ok: false as const, quotes: 0, newQuotes: 0, samples: 0, contacts: 0, visits: 0 };
  }
}

async function getLatestQuotes() {
  try {
    return await prisma.quote.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      select: { id: true, name: true, companyName: true, applicationArea: true, material: true, city: true, createdAt: true },
    });
  } catch {
    return [];
  }
}

export default async function AdminDashboard() {
  const [m, latest] = await Promise.all([getMetrics(), getLatestQuotes()]);

  const cards = [
    { label: "Teklif talebi (30 gün)", value: m.newQuotes, sub: `toplam ${m.quotes}`, href: "/admin/teklifler", icon: FileText },
    { label: "Numune talebi (30 gün)", value: m.samples, href: "/admin/numune", icon: Package },
    { label: "İletişim mesajı (30 gün)", value: m.contacts, href: "/admin/iletisim", icon: MessageSquare },
    { label: "Site ziyareti (30 gün)", value: m.visits, href: "/admin/performans", icon: LineChart },
  ];

  return (
    <div>
      <p className="eyebrow text-gold-deep">Takip Paneli</p>
      <h1 className="display-md mt-3 text-ink">Hoş geldiniz</h1>
      <p className="mt-3 text-[0.95rem] text-ink-muted max-w-[640px]">
        Siteden gelen teklif, numune ve iletişim taleplerini ve sitenin performansını buradan takip edebilirsiniz.
      </p>

      {!m.ok && (
        <p className="mt-6 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          Veritabanına bağlanılamadı; talepler şu an yalnızca e-postaya düşüyor. Sunucuda <code>DATABASE_URL</code>{" "}
          tanımlı olmalı.
        </p>
      )}

      <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c) => (
          <Link key={c.label} href={c.href} className="group bg-surface p-6 hover:shadow-md transition-shadow">
            <c.icon className="size-6 text-gold-deep mb-4" strokeWidth={1.4} />
            <p className="text-[0.78rem] uppercase tracking-[0.18em] text-ink-soft">{c.label}</p>
            <p className="font-display text-[2rem] text-ink mt-1 tabular-nums">{c.value}</p>
            {c.sub && <p className="text-[0.78rem] text-ink-soft">{c.sub}</p>}
            <span className="mt-4 inline-flex items-center gap-1.5 text-[0.78rem] font-medium text-gold-deep">
              Görüntüle
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-10 bg-surface">
        <div className="flex items-center justify-between px-6 pt-6">
          <h2 className="font-semibold text-ink">Son teklif talepleri</h2>
          <Link href="/admin/teklifler" className="text-[0.82rem] font-medium text-gold-deep">
            Tümü →
          </Link>
        </div>
        <ul className="mt-3 divide-y divide-line">
          {latest.map((q) => (
            <li key={q.id} className="flex flex-wrap items-center justify-between gap-2 px-6 py-3 text-sm">
              <span className="text-ink">
                <span className="font-medium">{q.name}</span>
                {q.companyName && <span className="text-ink-soft"> · {q.companyName}</span>}
              </span>
              <span className="text-ink-soft">
                {q.applicationArea} · {q.material} · {q.city} ·{" "}
                {q.createdAt.toLocaleDateString("tr-TR", { day: "numeric", month: "short", timeZone: "Europe/Istanbul" })}
              </span>
            </li>
          ))}
          {latest.length === 0 && <li className="px-6 py-6 text-sm text-ink-soft">Henüz teklif talebi yok.</li>}
        </ul>
      </div>
    </div>
  );
}
