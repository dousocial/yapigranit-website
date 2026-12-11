"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import {
  ArrowRight,
  ArrowDown,
  Award,
  ShieldCheck,
  Clock4,
  Sparkles,
  Instagram,
  Linkedin,
  Youtube,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site";

const trustPills = [
  { icon: Award, key: "trustExperience" as const },
  { icon: ShieldCheck, key: "trustTechnology" as const },
  { icon: Clock4, key: "trustExport" as const },
  { icon: Sparkles, key: "trustSatisfaction" as const },
];

export function HeroHome() {
  const t = useTranslations("Hero");

  return (
    <section className="relative bg-surface-darker text-on-dark overflow-hidden">
      {/* Full-bleed background image */}
      <div className="absolute inset-0 z-0 hero-bg-fade" aria-hidden>
        <Image
          src="/images/sections/hero-home.webp"
          alt=""
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover"
        />
        {/* Soft directional vignette — readability without hiding image */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(8,7,10,0.62) 0%, rgba(8,7,10,0.32) 38%, rgba(8,7,10,0.06) 65%, rgba(8,7,10,0) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(8,7,10,0.4) 0%, rgba(8,7,10,0) 30%, rgba(8,7,10,0) 80%, rgba(8,7,10,0.18) 100%)",
          }}
        />
      </div>

      <Container size="wide" className="relative z-10">
        <div className="flex flex-col justify-center pt-12 pb-16 lg:pt-24 lg:pb-28 min-h-[760px] lg:min-h-[820px]">
          <div className="max-w-[640px]">
            {/* Üstteki küçük etiket H1'in parçası: Google ana konuyu H1'den
                okuyor ("Denizli mermer, granit ve porselen tezgah"). Görünüm aynı. */}
            <h1>
              <span className="block eyebrow text-gold mb-4 hero-fade-1 drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)]">
                {t("eyebrow")}
              </span>
              <span className="block display-xl text-on-dark text-balance hero-title hero-fade-2">
              {t("titlePart1")}{" "}
              <br />
              <span className="italic font-light text-gold whitespace-nowrap">
                {t("titlePart2")}
              </span>{" "}
              {t("titlePart3")}{" "}
              <br />
              {t("titlePart4")}
              </span>
            </h1>

            <p className="mt-8 max-w-[480px] text-[1.02rem] text-on-dark-muted leading-relaxed hero-desc hero-fade-3">
              {t("description")}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4 hero-fade-4">
              <Button asChild size="lg">
                <Link href="/teklif">
                  {t("primaryCta")}
                  <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline-light">
                <Link href="/numune-talep">
                  {t("secondaryCta")}
                  <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Trust pills */}
        <div className="relative pb-10 -mt-4 lg:-mt-12 hero-fade-5">
          <div className="border-t border-on-dark/15 pt-6 backdrop-blur-sm">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-4">
              {trustPills.map((pill) => (
                <div
                  key={pill.key}
                  className="flex items-center gap-3 text-on-dark-muted"
                >
                  <pill.icon className="size-4 text-gold shrink-0" />
                  <span className="text-[0.85rem] font-medium drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]">
                    {t(pill.key)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>

      {/* Right edge social column */}
      <div className="hidden lg:flex absolute right-6 top-1/2 -translate-y-1/2 flex-col items-center gap-5 z-20">
        <a
          href={siteConfig.social.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="text-on-dark/70 hover:text-gold transition-colors drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]"
        >
          <Instagram className="size-4" />
        </a>
        <a
          href={siteConfig.social.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="text-on-dark/70 hover:text-gold transition-colors drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]"
        >
          <Linkedin className="size-4" />
        </a>
        <a
          href={siteConfig.social.youtube}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="YouTube"
          className="text-on-dark/70 hover:text-gold transition-colors drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]"
        >
          <Youtube className="size-4" />
        </a>
      </div>

      {/* Scroll cue */}
      <button
        onClick={() => {
          document
            .getElementById("urun-gruplarimiz")
            ?.scrollIntoView({ behavior: "smooth" });
        }}
        className="hidden lg:flex absolute right-6 bottom-10 flex-col items-center gap-2 text-on-dark/70 hover:text-gold transition-colors group z-20"
        aria-label={t("scrollDown")}
      >
        <span className="text-[0.65rem] tracking-[0.2em] uppercase rotate-90 origin-bottom-right translate-y-12 -translate-x-2 drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]">
          {t("scrollDown")}
        </span>
        <div className="scroll-cue-bounce">
          <ArrowDown className="size-4 mt-12 drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]" />
        </div>
      </button>
    </section>
  );
}
