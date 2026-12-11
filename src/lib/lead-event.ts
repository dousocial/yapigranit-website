import { prisma } from "@/lib/prisma";
import { isProductionHost } from "@/lib/site-events";

/**
 * Form talebini Performans sayacına yazar (anonim: kişi bilgisi olaya yazılmaz, sadece tür + kanal + sayfa).
 * Önizleme / yerel testlerden gelen talepler panel listesine düşer ama sayacı şişirmez.
 */
export async function recordLeadEvent(
  req: Request,
  type: "quote" | "sample" | "contact_form",
  meta: { channel?: unknown; page?: unknown },
) {
  if (!isProductionHost(req.headers.get("host"))) return;
  const channel = typeof meta.channel === "string" && meta.channel ? meta.channel.slice(0, 80) : null;
  const path =
    typeof meta.page === "string" && meta.page.startsWith("/") ? meta.page.slice(0, 200) : null;
  await prisma.siteEvent.create({ data: { type, channel, path } }).catch(() => {});
}
