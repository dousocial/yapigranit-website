import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { clientEventTypes, isBot, isProductionHost, type EventType } from "@/lib/site-events";

const schema = z.object({
  type: z.string().refine((t): t is EventType => clientEventTypes.has(t as EventType)),
  channel: z.string().trim().max(80).optional(),
  path: z.string().trim().max(200).regex(/^\/[\w\-/.%]*$/).optional(),
});

/** İstek, sayfanın kendi alan adından mı geliyor? (Origin ile Host aynı olmalı; başka siteden sahte sayım engellenir) */
const sameSite = (origin: string | null, host: string | null) => {
  try {
    return !!origin && !!host && new URL(origin).host.toLowerCase() === host.toLowerCase();
  } catch {
    return false;
  }
};

/**
 * Anonim olay kaydı (navigator.sendBeacon ile gelir).
 * Yalnızca gerçek alan adından gelen isteği ve tanıdığımız olay türlerini kabul eder; botları, panel sayfalarını
 * ve panele giriş yapmış yöneticinin gezintisini saymaz.
 * Cevap her zaman 204: sayaç hatası ziyaretçiye asla yansımaz.
 */
export async function POST(req: Request) {
  if (!sameSite(req.headers.get("origin"), req.headers.get("host")) || isBot(req.headers.get("user-agent")))
    return new Response(null, { status: 204 });
  if (!isProductionHost(req.headers.get("host"))) return new Response(null, { status: 204 });
  // Panele giriş yapmış firma çalışanının kendi gezintisi müşteri ziyareti sayılmaz
  if (await auth().catch(() => null)) return new Response(null, { status: 204 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (parsed.success && !parsed.data.path?.startsWith("/admin")) {
    const { type, channel, path } = parsed.data;
    await prisma.siteEvent.create({ data: { type, channel: channel || null, path: path || null } }).catch(() => {});
  }
  return new Response(null, { status: 204 });
}
