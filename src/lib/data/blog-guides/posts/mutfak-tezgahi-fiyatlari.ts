import type { BlogGuide } from "../types";
import { meta } from "./mutfak-tezgahi-fiyatlari.meta";

export const guide: BlogGuide = {
  post: meta,
  content: [
    {
      type: "lead",
      text:
        "2026'da mutfak tezgahı fiyatları, sitemizdeki teklif hesaplayıcısına göre granitte m² başına yaklaşık ₺3.500–5.500, mermerde ₺3.850–6.050 aralığından başlıyor (KDV hariç, tahmini). Porselen tezgahta yerli markalı standart seri ₺4.000–6.000/m², Dekton veya Neolith gibi büyük ebatlı premium seri ₺7.500–12.000/m² bandında. Net fiyatı malzeme kadar kalınlık, plaka ebadı, kenar profili, evye kesimleri ve montaj kapsamı belirler; kesin rakam ancak ölçü alındıktan sonra çıkar.",
    },
    {
      type: "p",
      text:
        "Bu rehberde fiyatın nereden geldiğini adım adım açıyoruz: hangi kalem ne kadar etkiler, hangi detay faturayı büyütür, nerede tasarruf etmek mantıklıdır. Rakamlar YAPIGRANİT'in sitede yayınladığı aralıklardır; bilgi amaçlıdır ve marka, renk ve ölçüye göre değişir. Denizli'de ya da başka bir şehirde tezgah yaptıracaksanız, aşağıdaki listeyi teklif karşılaştırırken kontrol listesi olarak da kullanabilirsiniz.",
    },
    { type: "h2", text: "2026 mutfak tezgahı fiyatları ne kadar?" },
    {
      type: "p",
      text:
        "Aşağıdaki tablo iki kaynaktan geliyor: teklif hesaplayıcısının mutfak tezgahı için kullandığı taban aralık (granit = 1,0 katsayı; mermer ×1,1, porselen ×0,9, özel yüzey ×1,4) ve [porselen mutfak tezgahı fiyat tablosu](/mutfak-tezgah-porselen). Hesaplayıcı ilk bütçeyi görmek için kaba bir tahmin verir; porselen tablosu ise somut seri ve ebatlara göre hazırlanmıştır.",
    },
    {
      type: "table",
      headers: ["Malzeme / seri", "Tahmini m² fiyatı (2026, KDV hariç)", "Not"],
      rows: [
        ["Granit (hesaplayıcı tabanı)", "₺3.500 – ₺5.500", "Katsayı 1,0; renk ve ocağa göre değişir"],
        ["Mermer (hesaplayıcı)", "₺3.850 – ₺6.050", "Granit tabanı ×1,1"],
        ["Porselen (hesaplayıcı)", "₺3.150 – ₺4.950", "Granit tabanı ×0,9; kaba tahmin"],
        ["Özel yüzey (hesaplayıcı)", "₺4.900 – ₺7.700", "Granit tabanı ×1,4"],
        ["Porselen standart seri", "₺4.000 – ₺6.000", "120×60 cm, 12 mm, yerli markalar"],
        ["Porselen premium seri", "₺7.500 – ₺12.000", "320×160 cm, 20 mm, bookmatch, Dekton/Neolith vb."],
        ["Kuvars (Çimstone, Belenco vb.)", "Teklifle", "Marka ve renge göre fiyatlanır"],
      ],
    },
    {
      type: "p",
      text:
        "Kuvars için sitede yayınlanmış ayrı bir aralık yok; çünkü aynı markanın içinde bile düz renk ile damarlı premium desen arasında belirgin fark var. [Kuvars tezgah seçeneklerine](/urunler/kuvars) göz atıp beğendiğiniz rengi teklif formunda belirtmeniz en hızlı yol.",
    },
    { type: "h2", text: "Mermer, granit ve porselen tezgah fiyatları neden farklı?" },
    {
      type: "p",
      text:
        "Her malzemenin fiyatı farklı bir nedenden şekillenir. Bunu bilmek, aynı malzemede neden iki teklif arasında ciddi fark olabildiğini anlamanızı kolaylaştırır.",
    },
    { type: "h3", text: "Mermer tezgah fiyatları" },
    {
      type: "p",
      text:
        "Mermerde fiyatı en çok blok kalitesi ve desen belirler. Damarı düzgün, çatlaksız, homojen renkli plakalar daha değerlidir. Mermer granite göre yumuşak ve kırılgan olduğu için kesim ve cilalama sırasında daha dikkatli işçilik ister; hesaplayıcıdaki ×1,1 katsayısı bu farkı yansıtır. Bookmatch eşleştirme yapılacaksa ardışık iki plaka gerektiği için malzeme ihtiyacı artar.",
    },
    { type: "h3", text: "Granit tezgah fiyatları" },
    {
      type: "p",
      text:
        "Granitte belirleyici olan renk ve ocaktır. Yaygın gri ve siyah tonlar bütçe dostudur; nadir bulunan renkler, iri kristalli egzotik desenler ve ithal ocaklar fiyatı yukarı çeker. Granit sert olduğu için kesimi daha uzun sürer, ama işlendikten sonra montajda sorun çıkarmaz.",
    },
    { type: "h3", text: "Porselen tezgah fiyatları" },
    {
      type: "p",
      text:
        "Porselende marka, plaka ebadı ve kalınlık fiyatı belirler. 120×60 cm ve 12 mm standart seride derz sayısı artar ama maliyet düşer. 320×160 cm, 20 mm premium seride tek parça tezgah mümkündür. Porselen sert ama kırılgan olduğundan kesimde hassas ekipman ister; bu da işçilik payını etkiler.",
    },
    { type: "h2", text: "Mutfak tezgahı fiyatını ne belirler?" },
    {
      type: "p",
      text:
        "İki mutfak aynı m²'de olsa bile fiyatları birbirini tutmayabilir. Teklifi şekillendiren başlıca sekiz etken şunlar:",
    },
    {
      type: "ol",
      items: [
        {
          strong: "Malzeme ve renk",
          text:
            "Granit, mermer, porselen ve kuvars farklı fiyat bantlarında. Aynı malzemede de nadir renkler ve belirgin damarlı desenler daha pahalıdır. Malzemeler arasındaki teknik farkları [tezgah malzemeleri karşılaştırması](/blog/tezgah-malzemeleri-karsilastirma) yazısında ayrıntılı anlattık.",
        },
        {
          strong: "Kalınlık",
          text:
            "Porselende 12 mm ile 20 mm arasında hem malzeme hem işçilik farkı var. Granit ve mermerde 20 mm ve 30 mm yaygındır; önden kalın görünüm için alına ek parça yapıştırmak da işçilik kalemi demektir.",
        },
        {
          strong: "Plaka ebadı ve derz sayısı",
          text:
            "Uzun bir tezgahı tek parçadan çıkarmak için büyük plaka gerekir. 320×160 cm gibi büyük ebatlar derzsiz yüzey sağlar ama m² fiyatı yüksektir. Küçük plakada ek yerleri artar, fire oranı değişir.",
        },
        {
          strong: "Kenar profili",
          text:
            "Düz kesim en ekonomik seçenektir. Pahlı, yuvarlatılmış ya da 45 derece birleştirilmiş (gönye) kenarlar ek işçilik ister.",
        },
        {
          strong: "Evye, ocak ve batarya kesimleri",
          text:
            "Tezgah altı evye montajı, ocak boşluğu, batarya ve sabunluk delikleri ayrı ayrı işlenir. Tezgah altı evyede kesim kenarının cilalanması gerekir.",
        },
        {
          strong: "Waterfall ve ada detayları",
          text:
            "Tezgahın yan yüzeyden yere kadar indiği [waterfall tasarımlar](/blog/waterfall-tasarim-akiskan-yuzeyler), hem ekstra malzeme hem hassas gönye birleşimi ister. Desenin köşede devam etmesi isteniyorsa plaka planlaması daha da önem kazanır.",
        },
        {
          strong: "Ölçü ve montaj",
          text:
            "Doğru ölçü fireyi ve sahada tadilatı azaltır. [Dijital röleve](/hizmetler/dijital-roleve) ile alınan ölçü, kesim planının baştan doğru yapılmasını sağlar. Montaj kapsamı (söküm var mı, kat ve asansör durumu) fiyata yansır.",
        },
        {
          strong: "Lojistik",
          text:
            "Büyük plakalar özel taşıma ve sehpa ister. Atölyeye uzaklık, şehir dışı sevkiyat ve parçanın binaya nasıl gireceği teklifte ayrı satır olabilir.",
        },
      ],
    },
    { type: "h2", text: "Örnek hesap: 6 m² granit tezgah ne tutar?" },
    {
      type: "p",
      text:
        "Tipik bir senaryo düşünelim: 6,5 metre uzunluğunda, 62 cm derinliğinde L tipi tezgah (yaklaşık 4 m²) ve 220×90 cm'lik bir ada (yaklaşık 2 m²). Toplam yaklaşık **6 m²**. Tezgah m²'si, uzunluk ile derinliğin çarpılmasıyla bulunur; tezgah arası duvar kaplaması yapılacaksa o alan da eklenir.",
    },
    {
      type: "table",
      headers: ["Malzeme", "Hesap", "Tahmini toplam (KDV hariç)"],
      rows: [
        ["Granit", "6 m² × ₺3.500–5.500", "₺21.000 – ₺33.000"],
        ["Mermer", "6 m² × ₺3.850–6.050", "₺23.100 – ₺36.300"],
        ["Porselen standart seri", "6 m² × ₺4.000–6.000", "₺24.000 – ₺36.000"],
        ["Porselen premium seri", "6 m² × ₺7.500–12.000", "₺45.000 – ₺72.000"],
      ],
    },
    {
      type: "p",
      text:
        "Bu rakamlar yalnızca ilk bütçe fikri içindir. Ada tezgahını waterfall yapmak, desenleri bookmatch ile eşlemek ya da 30 mm kalınlık seçmek sonucu yukarı taşır. Tersine, düz kenar ve standart kalınlıkla kalmak bandın alt ucuna yaklaşmanızı sağlar.",
    },
    { type: "h2", text: "En uygun mutfak tezgahı hangisi?" },
    {
      type: "p",
      text:
        "Ucuz tezgah arayan herkes aslında şunu soruyor: aynı bütçeyle en uzun ömrü hangi malzeme verir? Sadece m² fiyatına bakmak yanıltıcı olabilir. Asitlerden etkilenen bir mermeri yoğun kullanılan bir mutfakta seçmek, ilk gün tasarruf gibi görünse de birkaç yıl içinde yenileme cilası gerektirebilir.",
    },
    {
      type: "ul",
      items: [
        {
          strong: "Bütçe öncelikliyse",
          text:
            "Standart renkli [granit tezgah](/urunler/granit) ve düz kenar profili. Granit sert, ısıya dayanıklı ve uzun ömürlüdür.",
        },
        {
          strong: "Bakım kolaylığı öncelikliyse",
          text:
            "12 mm standart seri porselen. Su emme oranı çok düşük olduğu için leke tutmaz, sıcak tencereden etkilenmez.",
        },
        {
          strong: "Görsel etki öncelikliyse",
          text:
            "Büyük ebat premium porselen ya da [doğal mermer](/urunler/mermer). Mermerde damar güzelliği eşsizdir ama düzenli bakım ister.",
        },
        {
          strong: "Tasarruf için akıllı adımlar",
          text:
            "Ada ve ana tezgahı aynı plakadan planlamak, gereksiz derz ve fireyi önlemek, kenar profilini sade tutmak ve ölçüyü tek seferde doğru aldırmak.",
        },
      ],
    },
    {
      type: "p",
      text:
        "Piyasa ortalamasının belirgin şekilde altında kalan bir teklif gördüğünüzde birkaç şeyi kontrol edin: malzemenin marka ve seri adı yazıyor mu, kalınlık belirtilmiş mi, ölçü sahada mı alınacak, montaj ve evye kesimi fiyata dahil mi? Ucuz görünen tezgahın sonradan eklenen kalemlerle pahalıya gelmesi sık rastlanan bir durumdur. Kalem kalem yazılmış bir teklif, iki firmayı gerçekten karşılaştırmanın tek yoludur.",
    },
    { type: "h2", text: "Denizli'de mutfak tezgahı fiyatları neden farklılık gösterir?" },
    {
      type: "p",
      text:
        "Denizli, mermer ve traverten üretiminin yoğun olduğu bir bölge; bu yüzden doğal taşa ulaşmak görece kolay. Fiyat farkını ise çoğu zaman malzemeden çok işçilik ve ekipman belirler. CNC, su jeti ve köprü kesme makinesiyle çalışan bir atölyede kesimler daha hassas, fire daha düşük olur. Örneğin evye ve ocak boşluklarının [su jeti ile soğuk kesimi](/hizmetler/waterjet-kesim), porselen gibi kırılgan yüzeylerde çatlama riskini azaltır. Bölgedeki seçenekler hakkında daha fazla bilgi için [Denizli mermer ve granit](/denizli-mermer) sayfamıza bakabilirsiniz.",
    },
    {
      type: "p",
      text:
        "Teklifleri karşılaştırırken yalnızca m² fiyatına değil, neyin dahil olduğuna bakın: ölçü, nakliye, montaj, evye kesimleri, kenar profili ve eski tezgah sökümü. Bir teklifte bu kalemler ayrı yazılmışsa, diğerinde dahil olup olmadığını mutlaka sorun.",
    },
    { type: "h2", text: "Kesin mutfak tezgahı fiyatı nasıl alınır?" },
    {
      type: "ol",
      items: [
        {
          strong: "Ölçü ve plan",
          text:
            "Mutfak dolaplarınızın planını ya da kabaca ölçülerini hazırlayın; uzunluk, derinlik, ada ve tezgah arası alanları not edin.",
        },
        {
          strong: "Malzeme seçimi",
          text:
            "Kararsızsanız 2–3 aday renk için [ücretsiz numune](/numune-talep) isteyin. Numuneyi kendi mutfak ışığınızda görmek renk seçimindeki sürprizleri önler.",
        },
        {
          strong: "Detayları belirleyin",
          text:
            "Kalınlık, kenar profili, evye tipi (tezgah üstü veya tezgah altı), ocak modeli ve varsa waterfall isteğinizi yazın.",
        },
        {
          strong: "Teklif isteyin",
          text:
            "Bilgileri [ücretsiz teklif formuna](/teklif) girin. Netleşen ölçüyle kalem kalem fiyat çıkar; dolaplar kurulduktan sonra yapılan saha ölçüsüyle kesim planı kesinleşir.",
        },
      ],
    },
    {
      type: "p",
      text:
        "Sürecin tamamını ve örnek uygulamaları [mutfak tezgahı hizmeti](/hizmetler/mutfak-tezgahi) sayfasında, tamamlanmış işleri ise [projeler](/projeler) bölümünde görebilirsiniz. Granitte karar aşamasındaysanız [granit tezgah rehberi](/blog/granit-tezgah-rehberi) doğal granit ile kuvars arasındaki farkları anlatıyor.",
    },
    {
      type: "callout",
      eyebrow: "Ücretsiz teklif",
      title: "Mutfağınızın net fiyatını öğrenin",
      body:
        "Ölçülerinizi ve beğendiğiniz malzemeyi [teklif formuna](/teklif) yazın, size kalem kalem fiyat çıkaralım. Renkleri yerinde görmek için [ücretsiz numune](/numune-talep) isteyebilir ya da 0 258 372 22 50 numarasından bize ulaşabilirsiniz.",
    },
  ],
  faq: [
    {
      question: "Mutfak tezgahı m² fiyatı 2026'da ne kadar?",
      answer:
        "Teklif hesaplayıcımızın taban aralığına göre granit tezgah m² başına yaklaşık ₺3.500–5.500, mermer ₺3.850–6.050 (KDV hariç, tahmini). Porselen tezgahta standart seri ₺4.000–6.000, premium büyük ebat seri ₺7.500–12.000 aralığında. Net fiyat ölçü, marka ve detaylara göre değişir.",
    },
    {
      question: "En ucuz mutfak tezgahı hangisi?",
      answer:
        "Yayınladığımız aralıklarda standart renkli granit ve yerli markalı 12 mm porselen bütçe dostu seçeneklerdir. Ama ucuzluğu yalnızca m² fiyatıyla değil, bakım ve ömürle birlikte düşünmek gerekir. Düz kenar profili ve az derzli bir plaka planı toplam maliyeti en çok düşüren adımlardır.",
    },
    {
      question: "Granit mi porselen mi daha pahalı?",
      answer:
        "Standart seride ikisi birbirine yakın bantlardadır. Fark, porselende büyük ebat (320×160 cm), 20 mm kalınlık ve Dekton, Neolith gibi premium markalar seçildiğinde açılır; bu seri ₺7.500–12.000/m² aralığındadır. Granitte ise renk ve ocak fiyatı belirler.",
    },
    {
      question: "Tezgah fiyatına montaj dahil mi?",
      answer:
        "Bu, teklifin kapsamına bağlıdır. Ölçü, nakliye, montaj, evye ve ocak kesimleri, kenar profili ve eski tezgah sökümü ayrı kalemler olabilir. Teklif karşılaştırırken bu kalemlerin dahil olup olmadığını mutlaka sorun.",
    },
    {
      question: "Mutfak tezgahı kaç m² gelir, nasıl hesaplanır?",
      answer:
        "Tezgah uzunluğunu derinliğiyle çarparak bulursunuz; standart tezgah derinliği yaklaşık 60–62 cm'dir. Örneğin 6,5 metrelik L tezgah yaklaşık 4 m², 220×90 cm'lik bir ada yaklaşık 2 m² eder. Tezgah arası duvar kaplaması varsa o alan da eklenir.",
    },
  ],
  references: [],
};
