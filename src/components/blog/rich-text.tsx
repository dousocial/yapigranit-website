import { Fragment } from "react";
import { Link } from "@/i18n/navigation";

/**
 * Blog metinlerinde iki küçük biçim: [metin](/yol) bağlantı ve **kalın**.
 *
 * Neden: yazı gövdeleri düz metin olduğu için yazılardan ürün, hizmet ve
 * teklif sayfalarına bağlantı verilemiyordu. İç bağlantı, Google'ın hangi
 * sayfanın hangi konuda yetkin olduğunu anlamasının ana yolu.
 * Tam Markdown yerine bilerek bu kadar: HTML enjeksiyonu riski yok
 * (metin React ile kaçışlanıyor) ve ek paket gerekmiyor.
 */
const TOKEN_SOURCE = String.raw`\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*`;

export function RichText({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  const token = new RegExp(TOKEN_SOURCE, "g");
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = token.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    // Yalnızca site içi (/...) ve http(s) bağlantılar; "javascript:" gibi
    // şemalar düz metin kalır (ileride metin panelden gelirse de güvenli).
    if (m[1] && m[2] && /^(\/|https?:\/\/)/.test(m[2])) {
      const [label, href] = [m[1], m[2]];
      parts.push(
        href.startsWith("/") ? (
          <Link
            key={m.index}
            href={href}
            className="text-gold-deep underline underline-offset-2 hover:text-ink"
          >
            {label}
          </Link>
        ) : (
          <a
            key={m.index}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold-deep underline underline-offset-2 hover:text-ink"
          >
            {label}
          </a>
        ),
      );
    } else if (m[1]) {
      parts.push(m[1]);
    } else if (m[3]) {
      parts.push(
        <strong key={m.index} className="text-ink font-medium">
          {m[3]}
        </strong>,
      );
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <Fragment>{parts}</Fragment>;
}

/** Bağlantı ve kalın işaretlerini atıp düz metin döndürür (JSON-LD, meta için). */
export function plainText(text: string): string {
  return text.replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1");
}
