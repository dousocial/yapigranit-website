import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { ArrowRight, MapPin, Phone } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { RichText } from "@/components/blog/rich-text";
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/seo/structured-data";
import { projects } from "@/lib/data/projects";
import { siteConfig } from "@/lib/site";
import { canonicalFor } from "@/lib/i18n-urls";

/**
 * "Denizli mermer" sayfası — yalnızca Türkçe.
 *
 * Neden: Search Console'da "denizli mermer", "denizli mermer firmaları",
 * "denizli mermer fabrikaları", "denizli mermerci" sorguları gösterim alıyor
 * ama site 10–24. sırada; bu niyete cevap veren bir sayfa yoktu (ana sayfa
 * slogandan, hizmet sayfaları tek tek işlerden bahsediyor). Bu sayfa yerel
 * ticari niyetin karşılığı: kim, nerede, ne üretiyor, hangi işleri yaptı.
 * Bilgi amaçlı Denizli traverteni/mermeri yazısı blogda ayrı durur ve buraya
 * bağlanır; ikisi aynı sorguda yarışmasın diye bu sayfa firma odaklı.
 */
const PATH = "/denizli-mermer";

export const metadata: Metadata = {
  title: "Denizli Mermer ve Granit Firması",
  description:
    "Denizli Merkezefendi'de 1994'ten beri mermer, granit, porselen ve kuvars işleme: mutfak tezgahı, mekanik cephe, basamak, CNC ve waterjet. Ücretsiz numune ve teklif.",
  alternates: { canonical: canonicalFor("tr", PATH) },
};

interface Props {
  params: Promise<{ locale: string }>;
}

// Yalnızca Türkçe üretilir; /en/denizli-mermer gibi adresler 404 döner.
export function generateStaticParams() {
  return [{ locale: "tr" }];
}
export const dynamicParams = false;

export default async function DenizliMermerPage({ params }: Props) {
  const { locale } = await params;
  if (locale !== "tr") notFound();
  setRequestLocale(locale);

  const denizliProjects = projects
    .filter((p) => p.location.toLowerCase().includes("denizli"))
    .slice(0, 6);

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { label: "Anasayfa", href: "/" },
          { label: "Denizli Mermer", href: PATH },
        ]}
      />
      <FaqJsonLd
        questions={faq.map((f) => ({ question: f.q, answer: f.a.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") }))}
      />

      <PageHero
        title="Denizli Mermer ve Granit Firması"
        description="Mermer, granit, porselen ve kuvars yüzeyleri Denizli'deki atölyemizde ölçüye göre kesip işliyor, yerinde uyguluyoruz."
        breadcrumb={[{ label: "Anasayfa", href: "/" }, { label: "Denizli Mermer" }]}
        image="/images/sections/kurumsal-fabrika.webp"
        imageAlt="YAPIGRANİT Denizli atölyesi"
      />

      {/* Doğrudan cevap: arama motorları ve yapay zekâ özetleri bu paragrafı alıntılar */}
      <section className="bg-background py-14 lg:py-20">
        <Container size="narrow">
          <p className="font-display text-[1.2rem] lg:text-[1.35rem] text-ink leading-relaxed">
            YAPIGRANİT, 1994&apos;ten beri Denizli Merkezefendi&apos;de doğal taş ve yüzey işleyen bir
            firma. Mermer, granit, porselen (sinterlenmiş yüzey) ve kuvars plakaları 5 eksen CNC,
            su jeti (waterjet) ve köprü kesme makineleriyle ölçüye göre işliyor; mutfak tezgahı,
            banyo, basamak, şömine ve mekanik cephe uygulamalarını kendi ekibimizle yapıyoruz.
            32 yılda 3.000&apos;i aşkın proje tamamladık, 12 ülkeye ihracat yapıyoruz.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/teklif">
                Ücretsiz teklif al <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/numune-talep">Ücretsiz numune iste</Link>
            </Button>
          </div>
        </Container>
      </section>

      {/* Ne işliyoruz */}
      <section className="bg-surface-muted py-16 lg:py-20">
        <Container size="wide">
          <Eyebrow>Malzemeler</Eyebrow>
          <h2 className="display-md text-ink mt-3 mb-10">Denizli&apos;de hangi taşları işliyoruz?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {materials.map((m) => (
              <Link
                key={m.href}
                href={m.href}
                className="group block bg-surface overflow-hidden"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={m.image}
                    alt={m.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-[1.2rem] text-ink group-hover:text-gold-deep transition-colors">
                    {m.title}
                  </h3>
                  <p className="mt-2 text-[0.92rem] text-ink-muted leading-relaxed">{m.text}</p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Hizmetler */}
      <section className="bg-background py-16 lg:py-20">
        <Container size="wide">
          <Eyebrow>Uygulamalar</Eyebrow>
          <h2 className="display-md text-ink mt-3 mb-8">Hangi işleri yapıyoruz?</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5">
            {services.map((s) => (
              <li key={s.href} className="border-t border-line pt-5">
                <Link href={s.href} className="font-display text-[1.15rem] text-ink hover:text-gold-deep">
                  {s.title}
                </Link>
                <p className="mt-1.5 text-[0.95rem] text-ink-muted leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Denizli projeleri */}
      {denizliProjects.length > 0 && (
        <section className="bg-surface-muted py-16 lg:py-20">
          <Container size="wide">
            <Eyebrow>Referanslar</Eyebrow>
            <h2 className="display-md text-ink mt-3 mb-10">Denizli&apos;de yaptığımız projeler</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
              {denizliProjects.map((p) => (
                <Link key={p.slug} href={`/projeler/${p.slug}`} className="group block bg-surface overflow-hidden">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={p.cover}
                      alt={p.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-[0.7rem] uppercase tracking-[0.15em] text-gold-deep">
                      {p.type}
                    </span>
                    <h3 className="font-display text-[1.15rem] text-ink mt-2 group-hover:text-gold-deep transition-colors">
                      {p.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Süreç */}
      <section className="bg-background py-16 lg:py-20">
        <Container size="narrow">
          <Eyebrow>Süreç</Eyebrow>
          <h2 className="display-md text-ink mt-3 mb-8">Teklif aşamasından montaja nasıl çalışıyoruz?</h2>
          <ol className="space-y-5">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="font-display text-gold-deep w-8 flex-shrink-0 text-[1.1rem]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-[1.1rem] text-ink">{s.title}</h3>
                  <p className="mt-1 text-[0.95rem] text-ink-muted leading-relaxed">
                    <RichText text={s.text} />
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Adres */}
      <section className="bg-surface-muted py-14">
        <Container size="narrow">
          <h2 className="display-md text-ink mb-6">Denizli&apos;de neredeyiz?</h2>
          <div className="space-y-3 text-[1rem] text-ink-muted">
            <p className="flex gap-3">
              <MapPin className="size-5 text-gold-deep flex-shrink-0 mt-0.5" />
              {siteConfig.contact.address.line1} {siteConfig.contact.address.line2},{" "}
              {siteConfig.contact.address.city}
            </p>
            <p className="flex gap-3">
              <Phone className="size-5 text-gold-deep flex-shrink-0 mt-0.5" />
              <a href={`tel:${siteConfig.contact.whatsapp}`} className="hover:text-ink">
                {siteConfig.contact.phones[0]}
              </a>
            </p>
          </div>
          <Button asChild variant="outline" className="mt-6">
            <a href={siteConfig.contact.map.url} target="_blank" rel="noopener noreferrer">
              Yol tarifi al
            </a>
          </Button>
        </Container>
      </section>

      {/* SSS */}
      <section className="bg-background py-16 lg:py-20">
        <Container size="narrow">
          <h2 className="display-md text-ink mb-6">Sık sorulan sorular</h2>
          <div className="divide-y divide-line border-y border-line">
            {faq.map((f) => (
              <div key={f.q} className="py-5">
                <h3 className="font-display text-[1.15rem] text-ink">{f.q}</h3>
                <p className="mt-2 text-[0.96rem] text-ink-muted leading-relaxed">
                  <RichText text={f.a} />
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}

const materials = [
  {
    title: "Mermer",
    text: "Calacatta, Carrara, Nero Marquina gibi doğal mermerler; tezgah, banyo, şömine ve zemin.",
    href: "/urunler/mermer",
    image: "/images/products/urun-mermer.webp",
  },
  {
    title: "Granit",
    text: "Sert ve dayanıklı doğal taş; mutfak tezgahı, basamak ve dış mekân.",
    href: "/urunler/granit",
    image: "/images/products/urun-granit.webp",
  },
  {
    title: "Porselen",
    text: "Dekton, Neolith, Laminam gibi sinterlenmiş yüzeyler; çizilmez, leke tutmaz tezgah ve cephe.",
    href: "/urunler/porselen",
    image: "/images/products/urun-porselen.webp",
  },
  {
    title: "Kuvars",
    text: "Çimstone ve Belenco kuvars yüzeyler; bakımı kolay mutfak ve banyo tezgahları.",
    href: "/urunler/kuvars",
    image: "/images/products/urun-kuvars.webp",
  },
];

const services = [
  { title: "Mutfak tezgahı", text: "Porselen, kuvars, mermer ve granit tezgah; ada, waterfall ve entegre evye.", href: "/hizmetler/mutfak-tezgahi" },
  { title: "Mekanik cephe sistemleri", text: "Doğal taş ve porselen panellerle havalandırmalı cephe kaplama.", href: "/hizmetler/mekanik-cephe-sistemleri" },
  { title: "Banyo ve ıslak hacim", text: "Lavabo tezgahı, duvar ve zemin kaplama.", href: "/hizmetler/banyo-islak-hacim" },
  { title: "Basamak ve döşeme", text: "Merdiven basamakları ve zemin; kaymaz yüzey seçenekleri.", href: "/hizmetler/basamak-doseme" },
  { title: "Şömine yapımı", text: "Ölçüye göre mermer ve porselen şömine.", href: "/hizmetler/somine-yapimi" },
  { title: "5 eksen CNC ve waterjet kesim", text: "Oyma, profil ve karmaşık kesimler; mimarlar ve atölyeler için fason işleme.", href: "/hizmetler/bes-eksen-cnc" },
];

const steps = [
  { title: "Keşif ve ölçü", text: "Projenizi dinliyor, ölçüyü alıyoruz. Büyük işlerde [dijital röleve](/hizmetler/dijital-roleve) ile milimetrik ölçü çıkarıyoruz." },
  { title: "Malzeme ve numune", text: "Uygun taşı birlikte seçiyoruz; [ücretsiz numune](/numune-talep) ile rengi ve yüzeyi yerinde görebilirsiniz." },
  { title: "Teklif", text: "Ölçü, malzeme ve detaylara göre net fiyat veriyoruz. Ön fikir için [mutfak tezgahı fiyatları](/blog/mutfak-tezgahi-fiyatlari) rehberine bakabilirsiniz." },
  { title: "Üretim", text: "Plakalar Denizli'deki [makine parkurumuzda](/makine-parkuru) CNC ve waterjet ile kesilip işlenir." },
  { title: "Montaj", text: "Uygulamayı kendi ekibimiz yapar; Denizli içinde ve dışında çalışıyoruz." },
];

const faq = [
  {
    q: "Denizli'de mermer ve granit firması seçerken nelere bakmalıyım?",
    a: "Kendi makine parkuru olup olmadığına, numune verip vermediğine, ölçüyü ve montajı kendi ekibiyle yapıp yapmadığına ve bitmiş işlerine bakın. Bizim [projelerimizi](/projeler) ve [makine parkurumuzu](/makine-parkuru) inceleyebilirsiniz.",
  },
  {
    q: "Mutfak tezgahı için hangi taş daha iyi: mermer, granit, porselen mi?",
    a: "Mermer en doğal görünümü verir ama asit ve lekeye hassastır. Granit serttir ve ısıya dayanıklıdır. Porselen çizilmez, leke tutmaz ve bakım istemez. Ayrıntılı karşılaştırma için [tezgah malzemeleri rehberine](/blog/tezgah-malzemeleri-karsilastirma) bakın.",
  },
  {
    q: "Denizli dışına ve yurt dışına çalışıyor musunuz?",
    a: "Evet. Türkiye'nin farklı şehirlerinde uygulama yapıyoruz ve 12 ülkeye ihracat yapıyoruz; Almanya'da Troisdorf'ta ofisimiz var.",
  },
  {
    q: "Numune ve teklif ücretli mi?",
    a: "Hayır. [Ücretsiz numune](/numune-talep) isteyebilir, [teklif formunu](/teklif) doldurabilir ya da 0 258 372 22 50'yi arayabilirsiniz.",
  },
  {
    q: "Denizli traverteni ile mermer arasındaki fark nedir?",
    a: "Traverten, Denizli çevresinde yaygın, gözenekli bir kireçtaşıdır; mermer ise başkalaşım geçirmiş, daha sıkı bir taştır. Farkları [Denizli traverteni ve mermeri](/blog/denizli-traverten-ve-mermer) yazısında anlattık.",
  },
];
