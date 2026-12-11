"use client";

import { useEffect } from "react";
import { contactLinkEvent, rememberChannel, sendSiteEvent } from "@/lib/attribution";

/**
 * Oturum başında kanalı not eder ve panelin anonim sayacını besler: oturum başına bir "ziyaret",
 * ayrıca her telefon ve WhatsApp tıklaması. Çerez kullanmaz, kişisel veri göndermez.
 * (GA4 tarafındaki "contact" olayı zaten lib/tracking.ts üzerinden gidiyor.)
 */
export function ChannelCapture() {
  useEffect(() => {
    if (rememberChannel()) sendSiteEvent("visit");
    const onClick = (e: MouseEvent) => {
      const href = (e.target as Element | null)?.closest?.("a[href]")?.getAttribute("href") ?? "";
      const event = contactLinkEvent(href);
      if (event) sendSiteEvent(event);
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
