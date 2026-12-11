import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { buildAlternates } from "@/lib/i18n-urls";
import type { Locale } from "@/i18n/routing";
import { HeroHome } from "@/components/sections/hero-home";
import { ProductsGrid } from "@/components/sections/products-grid";
import { B2BSolutions } from "@/components/sections/b2b-solutions";
import { BrandStrip } from "@/components/sections/brand-strip";
import { ProjectsCarousel } from "@/components/sections/projects-carousel";
import { StatsBand } from "@/components/sections/stats-band";
import { CtaBand } from "@/components/sections/cta-band";
import { DigitalScan } from "@/components/sections/digital-scan";
import { Testimonials } from "@/components/sections/testimonials";
import { LeadMagnet } from "@/components/sections/lead-magnet";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Hero" });
  const tSite = await getTranslations({ locale, namespace: "Site" });

  return {
    // Arama sonucu başlığı ve açıklaması: "Denizli mermer" aramalarında
    // görünmek için hedef ifadeyi içeren ayrı metin (TR/EN). Almanca sitede
    // anahtar yoksa eski davranış: slogan başlık, site açıklaması.
    title: t.has("metaTitle")
      ? t("metaTitle")
      : `${t("titlePart1")} ${t("titlePart2")} ${t("titlePart3")} ${t("titlePart4")}`.replace(
          /\.\s*$/,
          "",
        ),
    description: t.has("metaDescription") ? t("metaDescription") : tSite("description"),
    keywords: [
      "yapı granit",
      "yapıgranit",
      "denizli doğal taş",
      "denizli mermer",
      "denizli granit",
      "doğal taş cephe kaplama",
      "mekanik cephe kaplama",
      "mermer cephe kaplama",
      "granit cephe uygulama",
      "taş cephe sistemleri",
      "cnc taş kaplama",
      "cnc işlemli duvar kaplama",
      "külliye cephe kaplama",
      "cami cephe kaplama",
      "avm zemin kaplama",
      "otel mermer uygulama",
      "porselen kaplama",
    ],
    alternates: buildAlternates(locale as Locale, "/"),
  };
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <HeroHome />
      <ProductsGrid />
      <B2BSolutions />
      <DigitalScan />
      <BrandStrip />
      <ProjectsCarousel />
      <Testimonials />
      <LeadMagnet />
      <StatsBand />
      <CtaBand />
    </>
  );
}
