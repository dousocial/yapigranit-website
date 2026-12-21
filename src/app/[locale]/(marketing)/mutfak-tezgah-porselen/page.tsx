import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { setRequestLocale } from "next-intl/server";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Flame,
  Droplets,
  Sparkles,
  Award,
} from "lucide-react";

import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { Testimonials } from "@/components/sections/testimonials";
import { CtaBand } from "@/components/sections/cta-band";
import { ProductJsonLd, FaqJsonLd } from "@/components/seo/structured-data";
import { porcelainPackages } from "@/lib/porcelain-packages";
import { buildAlternates, canonicalFor } from "@/lib/i18n-urls";
import type { Locale } from "@/i18n/routing";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { locale } = await params;
  const meta = {
    tr: {
      title: "Porselen Mutfak Tezgahı Fiyatları ve Özellikleri",
      description:
        "Porselen mutfak tezgahı fiyatları, plaka ölçüleri ve uygulama seçenekleri. Yüzey seçimi, kesim ve bakım hakkında bilgi alın.",
    },
    en: {
      title: "Porcelain Kitchen Countertops",
      description:
        "Compare porcelain kitchen countertop prices, slab sizes and finishes. Learn about cutting, installation and everyday care.",
    },
    de: {
      title: "Küchenarbeitsplatten aus Porzellan",
      description:
        "Preise, Plattenmaße und Oberflächen für Küchenarbeitsplatten aus Porzellan. Hinweise zu Zuschnitt, Montage und Pflege.",
    },
  };
  const m = meta[locale as "tr" | "en" | "de"] ?? meta.tr;
  return {
    title: m.title,
    description: m.description,
    keywords: [
      "porselen mutfak tezgahı",
      "porselen tezgah bakımı",
      "porselen tezgah fiyatları",
      "sinterlenmiş tezgah",
      "Lamar tezgah",
      "Dekton tezgah",
      "Neolith tezgah",
      "leke tutmaz tezgah",
      "premium mutfak tezgahı",
      "yapı granit",
    ],
    alternates: buildAlternates(locale as Locale, "/mutfak-tezgah-porselen"),
  };
}

export default async function MutfakTezgahPorselenPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <PageContent locale={locale} />;
}

const i18n = {
  tr: {
    eyebrow: "Mutfak Tezgahları",
    h1: "Porselen Mutfak Tezgahı.",
    sub: "Mutfağınıza uygun yüzeyi, plaka boyutunu ve kenar profilini birlikte seçelim.",
    breadcrumbHome: "Anasayfa",
    breadcrumbProducts: "Ürünler",
    crumb: "Porselen Mutfak Tezgahı",
    primaryCta: "Mutfağımı Fiyatlandır",
    secondaryCta: "Ücretsiz Numune İste",
    benefitsEyebrow: "Neden Porselen?",
    benefitsTitle: "Günlük kullanımda porselen.",
    benefits: [
      {
        title: "Çizilme direnci",
        body: "Çizilme direnci seriye ve yüzey işlemine göre değişir. Kesim tahtası kullanın.",
      },
      {
        title: "Leke Tutmaz",
        body: "Şarap, kahve ve yağ döküldüğünde yüzeyi bekletmeden silin.",
      },
      {
        title: "Isı Direnci",
        body: "Sıcak tencere ve tavalar için nihale kullanın. Seçtiğiniz serinin bakım kılavuzunu izleyin.",
      },
      {
        title: "Asit Direnci",
        body: "Limon ve sirke kalıntılarını suyla durulayın. Temizleyici seçerken üreticinin önerilerini izleyin.",
      },
      {
        title: "Hijyen",
        body: "Günlük temizlik için yumuşak bir bez ve nötr temizleyici kullanın.",
      },
      {
        title: "Tasarım",
        body: "Calacatta, Carrara, Bookmatch — mermer estetiği, porselen dayanıklılığıyla.",
      },
    ],
    pricingEyebrow: "Fiyatlandırma",
    pricingTitle: "Şeffaf metrekare fiyatlandırması",
    pricingSub: "2026 fiyatları, KDV hariç. Özel ölçüler ve özel uygulamalar için iletişime geçin.",
    pricingDisclaimer: "*Fiyatlar bilgi amaçlıdır. Net fiyat ölçü ve markaya göre değişir.",
    tiers: [
      {
        id: "standart" as const,
        slabSize: "120×60 cm",
        priceRange: "₺4.000 – ₺6.000",
        per: "/m²",
        features: [
          "12 mm kalınlık",
          "Mat veya parlak yüzey",
          "Yerli markalar",
          "Standart kenar profilleri",
        ],
      },
      {
        id: "premium" as const,
        slabSize: "320×160 cm",
        priceRange: "₺7.500 – ₺12.000",
        per: "/m²",
        highlighted: true,
        features: [
          "20 mm kalınlık + bookmatch",
          "Lamar / Dekton / Neolith",
          "Yekpare ada — minimum derz",
          "Waterfall ve pahlı kenar",
          "Kendinden evyeli tasarım",
        ],
      },
      {
        id: "ozel" as const,
        slabSize: "Proje özel",
        priceRange: "Fiyat teklifi",
        per: "",
        features: [
          "Özel ölçü ve form",
          "CNC işlenmiş 3D yüzey",
          "Backlight uygulamalar",
          "Su Jeti kesim göbekler",
        ],
      },
    ],
    chooseTier: "Bu Pakette Teklif Al",
    techEyebrow: "Teknik Veriler",
    techTitle: "Üretim ve uygulama hassasiyeti",
    techData: [
      { label: "Sertlik", value: "Seriye bağlı" },
      { label: "Su Emilimi", value: "Teknik föye göre" },
      { label: "Standart Kalınlık", value: "6 / 12 / 20 mm" },
      { label: "Maks. Plaka", value: "320 × 160 cm" },
      { label: "Isı Direnci", value: "Nihale önerilir" },
      { label: "Garanti", value: "10 yıl" },
    ],
    faqEyebrow: "Sıkça Sorulan",
    faqTitle: "Porselen tezgah hakkında",
  },
  en: {
    eyebrow: "Kitchen Countertops",
    h1: "Porcelain Kitchen Countertops.",
    sub: "Choose a finish, slab size and edge profile for your kitchen.",
    breadcrumbHome: "Home",
    breadcrumbProducts: "Products",
    crumb: "Porcelain Kitchen Countertop",
    primaryCta: "Get My Kitchen Priced",
    secondaryCta: "Request Free Sample",
    benefitsEyebrow: "Why Porcelain?",
    benefitsTitle: "Porcelain in everyday use.",
    benefits: [
      {
        title: "Scratch resistance",
        body: "Scratch resistance varies by collection and finish. Use a cutting board.",
      },
      {
        title: "Stain-Free",
        body: "Wipe up wine, coffee and oil spills promptly.",
      },
      {
        title: "Heat Resistant",
        body: "Use a trivet for hot pans and follow the care guide for your chosen collection.",
      },
      {
        title: "Acid Resistant",
        body: "Rinse off lemon juice and vinegar with water. Use cleaners recommended by the manufacturer.",
      },
      {
        title: "Hygienic",
        body: "Use a soft cloth and neutral detergent for daily cleaning.",
      },
      {
        title: "Design",
        body: "Calacatta, Carrara, Bookmatch — marble aesthetics with porcelain durability.",
      },
    ],
    pricingEyebrow: "Pricing",
    pricingTitle: "Transparent per-square-meter pricing",
    pricingSub: "2026 prices, VAT excluded. Contact us for custom dimensions.",
    pricingDisclaimer: "*Prices are indicative. Final price varies by size and brand.",
    tiers: [
      {
        id: "standart" as const,
        slabSize: "120×60 cm",
        priceRange: "$130 – $200",
        per: "/m²",
        features: [
          "12 mm thickness",
          "Matte or polished",
          "Local brands",
          "Standard edge profiles",
        ],
      },
      {
        id: "premium" as const,
        slabSize: "320×160 cm",
        priceRange: "$240 – $390",
        per: "/m²",
        highlighted: true,
        features: [
          "20 mm thickness + bookmatch",
          "Lamar / Dekton / Neolith",
          "Single-piece island — minimum joints",
          "Waterfall and chamfered edges",
          "Integrated sink design",
        ],
      },
      {
        id: "ozel" as const,
        slabSize: "Project-specific",
        priceRange: "Quote",
        per: "",
        features: [
          "Custom dimensions and forms",
          "CNC-processed 3D surfaces",
          "Backlit applications",
          "Waterjet-cut centerpieces",
        ],
      },
    ],
    chooseTier: "Get Quote for This Tier",
    techEyebrow: "Technical Specs",
    techTitle: "Production and application precision",
    techData: [
      { label: "Hardness", value: "Varies by series" },
      { label: "Water Absorption", value: "See data sheet" },
      { label: "Standard Thickness", value: "6 / 12 / 20 mm" },
      { label: "Max. Slab", value: "320 × 160 cm" },
      { label: "Heat Resistance", value: "Use a trivet" },
      { label: "Warranty", value: "10 years" },
    ],
    faqEyebrow: "FAQ",
    faqTitle: "About porcelain countertops",
  },
  de: {
    eyebrow: "Küchenarbeitsplatten",
    h1: "Küchenarbeitsplatten aus Porzellan.",
    sub: "Wählen Sie Oberfläche, Plattengröße und Kantenprofil für Ihre Küche.",
    breadcrumbHome: "Startseite",
    breadcrumbProducts: "Produkte",
    crumb: "Porzellan-Küchenarbeitsplatte",
    primaryCta: "Meine Küche kalkulieren",
    secondaryCta: "Kostenloses Muster anfordern",
    benefitsEyebrow: "Warum Porzellan?",
    benefitsTitle: "Porzellan im Alltag.",
    benefits: [
      { title: "Kratzfest", body: "Die Kratzfestigkeit hängt von Serie und Oberfläche ab. Verwenden Sie ein Schneidebrett." },
      { title: "Fleckenresistent", body: "Entfernen Sie Wein, Kaffee und Öl möglichst sofort." },
      { title: "Hitzebeständig", body: "Verwenden Sie für heiße Töpfe einen Untersetzer und beachten Sie die Pflegehinweise zur Serie." },
      { title: "Säurebeständig", body: "Spülen Sie Zitronensaft und Essig mit Wasser ab. Beachten Sie die Reinigungsempfehlungen des Herstellers." },
      { title: "Hygienisch", body: "Für die tägliche Reinigung eignen sich ein weiches Tuch und ein neutraler Reiniger." },
      { title: "Design", body: "Calacatta, Carrara, Bookmatch — Marmor-Ästhetik mit Porzellan-Härte." },
    ],
    pricingEyebrow: "Preise",
    pricingTitle: "Transparente Quadratmeterpreise",
    pricingSub: "Preise 2026, ohne MwSt. Sondermaße auf Anfrage.",
    pricingDisclaimer: "*Preise als Richtwert. Endpreis je nach Maß und Marke.",
    tiers: [
      {
        id: "standart" as const,
        slabSize: "120×60 cm",
        priceRange: "120 € – 180 €",
        per: "/m²",
        features: ["12 mm Stärke", "Matt oder poliert", "Lokale Marken", "Standardkanten"],
      },
      {
        id: "premium" as const,
        slabSize: "320×160 cm",
        priceRange: "220 € – 360 €",
        per: "/m²",
        highlighted: true,
        features: [
          "20 mm + Bookmatch",
          "Lamar / Dekton / Neolith",
          "Einteilige Insel",
          "Waterfall und Fasenkante",
          "Integrierte Spüle",
        ],
      },
      {
        id: "ozel" as const,
        slabSize: "Projektspezifisch",
        priceRange: "Angebot",
        per: "",
        features: [
          "Sondermaße und -formen",
          "CNC-bearbeitete 3D-Oberflächen",
          "Hinterleuchtete Anwendungen",
          "Wasserstrahl-Mittelstücke",
        ],
      },
    ],
    chooseTier: "Angebot für diese Stufe",
    techEyebrow: "Technische Daten",
    techTitle: "Produktions- und Anwendungspräzision",
    techData: [
      { label: "Härte", value: "Je nach Serie" },
      { label: "Wasseraufnahme", value: "Siehe Datenblatt" },
      { label: "Standardstärke", value: "6 / 12 / 20 mm" },
      { label: "Max. Platte", value: "320 × 160 cm" },
      { label: "Hitzebeständigkeit", value: "Untersetzer nutzen" },
      { label: "Garantie", value: "10 Jahre" },
    ],
    faqEyebrow: "FAQ",
    faqTitle: "Über Porzellan-Arbeitsplatten",
  },
};

const benefitIcons = [Award, Droplets, Flame, ShieldCheck, Sparkles, CheckCircle2];

function PageContent({ locale }: { locale: string }) {
  const tx = i18n[locale as "tr" | "en" | "de"] ?? i18n.tr;

  const faq = [
    {
      question:
        locale === "en"
          ? "Can I cut directly on the porcelain countertop?"
          : locale === "de"
          ? "Kann ich direkt auf der Porzellan-Arbeitsplatte schneiden?"
          : "Porselen tezgah üzerinde doğrudan kesim yapabilir miyim?",
      answer:
        locale === "en"
          ? "We recommend a cutting board. Metal tools can mark polished finishes."
          : locale === "de"
          ? "Wir empfehlen ein Schneidebrett. Metallwerkzeuge können auf polierten Flächen Spuren hinterlassen."
          : "Kesim tahtası öneriyoruz. Özellikle parlak yüzeylerde metal aletler iz bırakabilir.",
    },
    {
      question:
        locale === "en"
          ? "How thick should a porcelain kitchen countertop be?"
          : locale === "de"
          ? "Wie dick sollte eine Porzellan-Arbeitsplatte sein?"
          : "Porselen mutfak tezgahı kaç mm olmalı?",
      answer:
        locale === "en"
          ? "12 mm is standard for kitchen islands. For waterfall designs and high-traffic edges, 20 mm is recommended."
          : locale === "de"
          ? "12 mm ist Standard für Kücheninseln. Für Waterfall-Designs werden 20 mm empfohlen."
          : "Mutfak adası için 12 mm standarttır. Waterfall ve yüksek darbe alanlarında 20 mm önerilir.",
    },
    {
      question:
        locale === "en"
          ? "Can porcelain edges chip?"
          : locale === "de"
          ? "Können Porzellankanten absplittern?"
          : "Porselen tezgah kenarları kırılabilir mi?",
      answer:
        locale === "en"
          ? "Yes, on hard impacts. We mitigate this with chamfered or bullnose edge profiles instead of 90° angles."
          : locale === "de"
          ? "Bei starken Stößen ja. Wir minimieren dies durch Fasen- oder Rundkanten statt 90°-Winkeln."
          : "Sert darbede evet. 90° yerine pahlı veya yuvarlatılmış kenar profilleriyle bu risk minimize edilir.",
    },
    {
      question:
        locale === "en"
          ? "How long does a porcelain countertop last?"
          : locale === "de"
          ? "Wie lange hält eine Porzellan-Arbeitsplatte?"
          : "Porselen tezgah ömrü ne kadardır?",
      answer:
        locale === "en"
          ? "Service life depends on the collection, installation and care. We provide a 10-year warranty."
          : locale === "de"
          ? "Die Lebensdauer hängt von der Serie, der Montage und der Pflege ab. Wir bieten 10 Jahre Garantie."
          : "Kullanım ömrü seriye, montaja ve bakıma göre değişir. 10 yıl garanti veriyoruz.",
    },
  ];

  const productUrl = canonicalFor(locale as Locale, "/mutfak-tezgah-porselen");

  return (
    <>
      <ProductJsonLd
        name={tx.h1}
        description={tx.sub}
        image="/images/services/mutfak-tezgahi.webp"
        category="Mutfak Tezgahı"
        url={productUrl}
        sku="PORSELEN-MUTFAK-TEZGAH"
        material="Sinterlenmiş Porselen"
      />
      <FaqJsonLd questions={faq} />

      <PageHero
        title={tx.h1}
        description={tx.sub}
        breadcrumb={[
          { label: tx.breadcrumbHome, href: "/" },
          { label: tx.breadcrumbProducts, href: "/urunler" },
          { label: tx.crumb },
        ]}
        image="/images/services/mutfak-tezgahi.webp"
        imageAlt={tx.h1}
      />

      {/* Hero altı CTA bandı */}
      <section className="bg-background py-10 lg:py-12 border-b border-line">
        <Container size="wide">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/teklif">
                {tx.primaryCta}
                <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/numune-talep">
                {tx.secondaryCta}
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </Container>
      </section>

      {/* Benefits */}
      <section className="bg-background py-20 lg:py-24">
        <Container size="wide">
          <Reveal className="text-center max-w-[640px] mx-auto mb-14">
            <Eyebrow>{tx.benefitsEyebrow}</Eyebrow>
            <h2 className="display-lg text-ink mt-4 text-balance">
              {tx.benefitsTitle}
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {tx.benefits.map((b, idx) => {
              const Icon = benefitIcons[idx] ?? CheckCircle2;
              return (
                <Reveal key={b.title} delay={idx * 0.06}>
                  <div className="bg-surface-muted p-7 lg:p-8 h-full">
                    <Icon
                      className="size-7 text-gold-deep mb-5"
                      strokeWidth={1.4}
                    />
                    <h3 className="font-display text-[1.3rem] text-ink mb-3">
                      {b.title}
                    </h3>
                    <p className="text-[0.92rem] text-ink-muted leading-relaxed">
                      {b.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Pricing — 3 tier decoy */}
      <section className="bg-surface-muted py-20 lg:py-24">
        <Container size="wide">
          <Reveal className="text-center max-w-[640px] mx-auto mb-12">
            <Eyebrow>{tx.pricingEyebrow}</Eyebrow>
            <h2 className="display-lg text-ink mt-4 text-balance">
              {tx.pricingTitle}
            </h2>
            <p className="mt-5 text-[0.95rem] text-ink-muted leading-relaxed">
              {tx.pricingSub}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {tx.tiers.map((tier, idx) => (
              <Reveal key={tier.id} delay={idx * 0.08}>
                <div
                  className={
                    "highlighted" in tier && (tier as { highlighted?: boolean }).highlighted
                      ? "bg-surface-darker text-on-dark p-8 lg:p-10 h-full flex flex-col relative shadow-xl"
                      : "bg-surface text-ink p-8 lg:p-10 h-full flex flex-col border border-line"
                  }
                >
                  {"highlighted" in tier && (tier as { highlighted?: boolean }).highlighted && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gold text-ink text-[0.66rem] uppercase tracking-[0.18em] font-medium">
                      {locale === "en" ? "Recommended" : locale === "de" ? "Empfohlen" : "En Popüler"}
                    </span>
                  )}
                  <h3
                    className={`font-display text-[1.6rem] mb-1 ${
                      "highlighted" in tier && (tier as { highlighted?: boolean }).highlighted
                        ? "text-on-dark"
                        : "text-ink"
                    }`}
                  >
                    {porcelainPackages[tier.id][locale as Locale]}
                  </h3>
                  <p
                    className={`text-[0.78rem] uppercase tracking-[0.18em] mb-5 ${
                      "highlighted" in tier && (tier as { highlighted?: boolean }).highlighted
                        ? "text-gold"
                        : "text-ink-soft"
                    }`}
                  >
                    {tier.slabSize}
                  </p>
                  <div className="mb-6">
                    <span
                      className={`font-display text-[2rem] ${
                        "highlighted" in tier && (tier as { highlighted?: boolean }).highlighted
                          ? "text-on-dark"
                          : "text-ink"
                      }`}
                    >
                      {tier.priceRange}
                    </span>
                    <span
                      className={`text-[0.85rem] ml-1 ${
                        "highlighted" in tier && (tier as { highlighted?: boolean }).highlighted
                          ? "text-on-dark-muted"
                          : "text-ink-soft"
                      }`}
                    >
                      {tier.per}
                    </span>
                  </div>
                  <ul className="space-y-2.5 flex-1 mb-7">
                    {tier.features.map((f) => (
                      <li
                        key={f}
                        className={`flex items-start gap-2 text-[0.9rem] ${
                          "highlighted" in tier && (tier as { highlighted?: boolean }).highlighted
                            ? "text-on-dark-muted"
                            : "text-ink-muted"
                        }`}
                      >
                        <CheckCircle2
                          className="size-4 text-gold mt-0.5 flex-shrink-0"
                          strokeWidth={1.6}
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button
                    asChild
                    size="md"
                    variant={
                      "highlighted" in tier && (tier as { highlighted?: boolean }).highlighted
                        ? "primary"
                        : "outline"
                    }
                  >
                    <Link href={{ pathname: "/teklif", query: { paket: tier.id } }}>
                      {tx.chooseTier}
                      <ArrowRight />
                    </Link>
                  </Button>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-center text-[0.78rem] text-ink-soft italic">
            {tx.pricingDisclaimer}
          </p>
        </Container>
      </section>

      {/* Tech specs */}
      <section className="bg-background py-16 lg:py-20">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-5">
              <Eyebrow>{tx.techEyebrow}</Eyebrow>
              <h2 className="display-md text-ink mt-3 text-balance">
                {tx.techTitle}
              </h2>
              <a href="https://www.laminam.com/usa/en/cleaning-and-maintenance/"
                className="mt-5 inline-block text-sm text-gold-deep underline underline-offset-4">
                {locale === "tr" ? "Laminam bakım önerileri (İngilizce)" :
                  locale === "de" ? "Laminam Pflegehinweise (Englisch)" : "Laminam care instructions"}
              </a>
            </Reveal>
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-4">
              {tx.techData.map((d) => (
                <div
                  key={d.label}
                  className="bg-surface-muted p-5 border-l-2 border-gold"
                >
                  <p className="text-[0.7rem] uppercase tracking-[0.18em] text-ink-soft mb-1">
                    {d.label}
                  </p>
                  <p className="font-display text-[1.2rem] text-ink">
                    {d.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="bg-surface-muted py-16 lg:py-20">
        <Container size="narrow">
          <Reveal className="mb-10">
            <Eyebrow>{tx.faqEyebrow}</Eyebrow>
            <h2 className="display-md text-ink mt-3 text-balance">
              {tx.faqTitle}
            </h2>
          </Reveal>
          <div className="space-y-3">
            {faq.map((q, idx) => (
              <Reveal key={q.question} delay={idx * 0.05}>
                <details className="group bg-surface border border-line p-5 cursor-pointer">
                  <summary className="font-display text-[1.05rem] text-ink list-none flex items-center justify-between gap-3">
                    {q.question}
                    <ArrowRight className="size-4 text-ink-soft transition-transform group-open:rotate-90 flex-shrink-0" />
                  </summary>
                  <p className="mt-4 text-[0.92rem] text-ink-muted leading-relaxed">
                    {q.answer}
                  </p>
                </details>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <Testimonials />
      <CtaBand />
    </>
  );
}
