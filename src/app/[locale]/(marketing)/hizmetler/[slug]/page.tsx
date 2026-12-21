import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";

import { PageHero } from "@/components/sections/page-hero";
import { DigitalScan } from "@/components/sections/digital-scan";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { services, localizedService } from "@/lib/data/services";
import { routing, type Locale } from "@/i18n/routing";
import { buildAlternates } from "@/lib/i18n-urls";

interface Props {
  params: Promise<{ slug: string; locale: string }>;
}

export async function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    services.map((s) => ({ locale, slug: s.slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, locale } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  const l = localizedService(service, locale as Locale);
  const tr = locale === "tr";
  return {
    title: (tr && service.seoTitle) || l.title,
    description: (tr && service.seoDescription) || l.description,
    alternates: buildAlternates(locale as Locale, `/hizmetler/${service.slug}`),
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug, locale } = await params;
  setRequestLocale(locale);
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();
  return <ServiceContent slug={slug} />;
}

function ServiceContent({ slug }: { slug: string }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("Pages.services");
  const tNav = useTranslations("Nav");

  const service = services.find((s) => s.slug === slug);
  if (!service) return null;
  const l = localizedService(service, locale);
  const otherServices = services
    .filter((s) => s.slug !== service.slug)
    .slice(0, 3);
  const Icon = service.icon;

  return (
    <>
      <PageHero
        title={l.title}
        description={l.description}
        breadcrumb={[
          { label: tNav("home"), href: "/" },
          { label: tNav("services"), href: "/hizmetler" },
          { label: l.title },
        ]}
        image={service.image}
        imageAlt={l.title}
      />

      {service.slug === "dijital-roleve" && <DigitalScan />}

      <section className="bg-background py-20 lg:py-28">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <div className="size-14 grid place-items-center bg-surface-darker text-gold rounded-full mb-6">
                <Icon className="size-6" strokeWidth={1.5} />
              </div>
              <Eyebrow>
                {t("detailNumberLabel")} {service.number}
              </Eyebrow>
              <h2 className="display-md text-ink mt-3 text-balance">
                {l.title}
              </h2>
              <div className="w-12 h-px bg-gold mt-6" />
              <p className="mt-7 text-[0.96rem] text-ink-muted leading-relaxed">
                {l.description}
              </p>

              <h3 className="font-display text-[1.4rem] text-ink mt-10 mb-5">
                {t("detailProcessTitle")}
              </h3>
              <ul className="space-y-3">
                {l.details.map((d) => (
                  <li
                    key={d}
                    className="flex items-start gap-3 text-[0.92rem] text-ink"
                  >
                    <CheckCircle2 className="size-5 text-gold-deep shrink-0 mt-0.5" />
                    {d}
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <Link href="/teklif">
                    {t("detailCtaPrimary")}
                    <ArrowRight />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/numune-talep">{t("detailCtaSecondary")}</Link>
                </Button>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                {t("sampleRegion")}{" "}
                <Link href="/iletisim" className="underline underline-offset-4">
                  {t("sampleContact")}
                </Link>
              </p>
              {slug === "mutfak-tezgahi" && (
                <KitchenLinks locale={locale} />
              )}
            </Reveal>

            <Reveal delay={0.15} className="lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={service.image}
                  alt={l.title}
                  fill
                  preload
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-surface-muted py-16 lg:py-20">
        <Container size="wide">
          <div className="flex items-end justify-between mb-10">
            <h3 className="display-md text-ink">{t("detailOtherTitle")}</h3>
            <Link
              href="/hizmetler"
              className="hidden md:inline-flex items-center gap-2 text-[0.78rem] font-medium uppercase tracking-[0.18em] text-gold-deep hover:text-gold"
            >
              {t("detailOtherCta")}
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
            {otherServices.map((s) => {
              const ol = localizedService(s, locale);
              return (
                <Link
                  key={s.slug}
                  href={`/hizmetler/${s.slug}`}
                  className="group block bg-surface p-6 hover:shadow-md transition-shadow"
                >
                  <s.icon
                    className="size-7 text-gold-deep mb-4"
                    strokeWidth={1.4}
                  />
                  <span className="text-[0.78rem] uppercase tracking-[0.18em] text-gold-deep">
                    {s.number}
                  </span>
                  <h4 className="font-display text-[1.2rem] text-ink mt-2 group-hover:text-gold-deep transition-colors">
                    {ol.title}
                  </h4>
                  <p className="mt-3 text-[0.85rem] text-ink-muted leading-relaxed line-clamp-2">
                    {ol.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}

function KitchenLinks({ locale }: { locale: Locale }) {
  const labels = {
    tr: ["Granit ve uygulama örnekleri", "Granit yüzeyler", "Marmaris Villa mutfağı", "Bullhead Cafe bankosu"],
    en: ["Granite and project examples", "Granite surfaces", "Marmaris Villa kitchen", "Bullhead Cafe counter"],
    de: ["Granit und Projektbeispiele", "Granitoberflächen", "Küche der Villa Marmaris", "Theke im Bullhead Café"],
  }[locale];
  const links = [
    ["/urunler/granit", labels[1]],
    ["/projeler/marmaris-villa", labels[2]],
    ["/projeler/bullhead-cafe", labels[3]],
  ];
  if (locale === "tr") {
    links.push(
      ["/blog/granit-tezgah-rehberi", "Granit tezgah rehberi"],
      ["/blog/mutfak-tezgahi-fiyatlari", "Tezgah fiyatları"],
      ["/blog/tezgah-malzemeleri-karsilastirma", "Malzeme karşılaştırması"],
    );
  }
  return (
    <nav aria-label={labels[0]} className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm">
      {links.map(([href, label]) => (
        <Link key={href} href={href} className="text-gold-deep underline underline-offset-4">
          {label}
        </Link>
      ))}
    </nav>
  );
}
