import type { BlogGuide } from "../types";
import { meta } from "./mermer-porselenin-mimaride-kullanimi.meta";

export const guide: BlogGuide = {
  post: meta,
  content: [
    {
      type: "lead",
      text:
        "Mermer ve granit kaplama; iç mekân zemini, duvar, merdiven basamağı, dış cephe, banyo ve ıslak hacim, mutfak tezgahı ve şömine gibi alanlarda kullanılır. Doğru sonuç için her alanda taş türü, yüzey işlemi ve kalınlık ayrı seçilir: iç zeminde cilalı ya da honlu mermer, dış merdivende alevli veya fırçalı granit, ıslak hacimde emprenyeli ve kaymaz yüzey, yüksek cephede ise mekanik ankrajlı sistem kullanılır. Yoğun trafik, dış hava ve bakım imkânı az olan yerlerde mimarlar çoğu zaman granit ya da porseleni tercih eder.",
    },
    {
      type: "image",
      src: "/images/projects/anemon-hotel/anemon-hotel-denizli-lobi-mermer-zemin-kaplama.webp",
      alt: "Otel lobisinde mermer zemin kaplaması",
      caption: "Anemon Hotel Denizli: lobi ve sirkülasyon alanlarında taş zemin.",
      aspect: "3 / 2",
    },
    { type: "h2", text: "Doğal taş kaplama nerelerde kullanılır?" },
    {
      type: "p",
      text:
        "Doğal taş, binanın hem en çok görülen hem de en çok yıpranan yüzeylerinde kullanılır. Aynı mermer, lobide yıllarca parlak kalırken dış merdivende kaygan ve tehlikeli olabilir. Bu yüzden \"mermer kaplama olur mu\" sorusunun cevabı alana göre değişir. Aşağıdaki tablo, en sık sorulan alanlar için genel bir başlangıç noktasıdır; kesin karar proje koşullarına, taşın teknik değerlerine ve bakım planına göre verilir.",
    },
    {
      type: "table",
      headers: ["Alan", "Önerilen taş", "Yüzey işlemi", "Tipik kalınlık", "Dikkat"],
      rows: [
        ["İç zemin (konut)", "Mermer, traverten, porselen", "Cilalı veya honlu", "2 cm", "Asitli temizlik ürünü kullanılmamalı, emprenye"],
        ["İç zemin (otel, AVM, ofis)", "Granit, sert mermer, porselen", "Honlu veya cilalı", "2–3 cm", "Yoğun trafik, aşınma, bakım ve silim planı"],
        ["İç merdiven", "Mermer, granit", "Cilalı + kaymaz bant veya honlu", "Basamak 3 cm, rıht 2 cm", "Basamak burnunda kaymazlık ve köşe kırılması"],
        ["Dış merdiven ve teras", "Granit, porselen", "Alevli, fırçalı veya kumlanmış", "3 cm (porselen 20 mm)", "Islakken kayma, don ve buz"],
        ["Dış cephe", "Granit, traverten, uygun mermer, porselen", "Honlu, fırçalı, alevli", "Genelde 3 cm ve üzeri", "Mekanik ankraj, havalandırma boşluğu"],
        ["Banyo zemini ve duş", "Mermer, granit, porselen", "Honlu veya dokulu", "2 cm", "Emprenye, kaymazlık, kireç çözücü yasağı"],
        ["Banyo duvarı ve tezgah", "Mermer, oniks, porselen", "Cilalı veya honlu", "Duvar 1,5–2 cm, tezgah 2–3 cm", "Derz dolgusu ve silikon detayları"],
        ["Asansör ve iç duvar", "Mermer, porselen", "Cilalı", "Mermer 1,5–2 cm, porselen 6–12 mm", "Ağırlık ve taşıyıcı sistem"],
      ],
    },
    { type: "h2", text: "İç mekân zemininde mermer mi granit mi kullanılmalı?" },
    {
      type: "p",
      text:
        "Konutta salon, giriş ve koridor zemini için mermer çok iyi bir seçimdir: sıcak bir görünüm verir, cilalı ya da honlu uygulanabilir ve aşınırsa yerinde silinip yenilenebilir. Mermerin zayıf yanı asitlere ve sert parçacıklara karşı hassasiyetidir. Ayakkabıyla taşınan kum zamanla cilayı köreltir; bu yüzden girişlerde paspas alanı bırakmak ve zemini düzenli silmek önemlidir.",
    },
    {
      type: "p",
      text:
        "Otel lobisi, AVM koridoru ya da ofis girişi gibi günde binlerce kişinin geçtiği yerlerde granit ya da büyük ebat porselen daha uzun süre ilk günkü gibi kalır. Granit, kuvars ve feldspat ağırlıklı magmatik bir kayaçtır; mermerden belirgin şekilde serttir ve asitten çok daha az etkilenir. [Forum Çamlık AVM](/projeler/forum-camlik-avm) projesinde toplam 12.000 m² zemin ve duvar kaplamasında doğal taş, granit ve porseleni birlikte kullandık: her malzeme trafiğin yoğunluğuna ve alanın karakterine göre yerleştirildi.",
    },
    {
      type: "ul",
      items: [
        { strong: "Cilalı", text: "Işığı yansıtan, ayna parlaklığında yüzey. Lobi, asansör holü ve prestij alanlarında tercih edilir; ıslakken kaygandır." },
        { strong: "Honlu", text: "Saten dokulu, yansımasız yüzey. Çizik ve aşınma izleri daha az görünür; konut ve yoğun trafikli iç alanlar için dengelidir." },
        { strong: "Fırçalı (antik)", text: "Hafif dokulu, eskitilmiş görünüm. Kaymazlığı cilalıdan iyidir; teras ve havuz çevresinde kullanılır." },
        { strong: "Alevli (flamed)", text: "Yüksek ısıyla yüzeyi pürüzlendirilmiş, kaymaz granit yüzey. Dış merdiven ve rampalar için standart çözümdür; taşın rengini bir miktar açabilir." },
        { strong: "Kumlanmış ve çekiçlenmiş", text: "Pürüzlü, mat dokular. Dış zemin, avlu ve kaymazlığın öncelik olduğu alanlarda kullanılır." },
      ],
    },
    { type: "h2", text: "Merdiven ve basamakta hangi taş kaymaz?" },
    {
      type: "p",
      text:
        "Merdiven, kaplamada yanlış seçimin en çabuk fark edildiği yerdir. İç mekânda mermer basamak yaygındır; cilalı yüzeyde basamak burnuna 2–3 sıra kaymaz kanal açmak ya da honlu yüzey seçmek güvenliği belirgin artırır. Dış merdivende ise cilalı taş kullanılmamalıdır: yağmur, don ve buz cilalı yüzeyi tehlikeli hale getirir. Alevli ya da fırçalı granit, dış basamak için en güvenli doğal taş seçeneğidir.",
    },
    {
      type: "p",
      text:
        "Kaymazlık göze göre değil test değeriyle konuşulur. Uluslararası uygulamada sarkaç (pendulum) testi ve Alman kaynaklı değişken açılı rampa testi yaygın yöntemlerdir; ticari projelerde şartnamede bu değerlerin istenmesi doğru olur. [SkyCity Denizli](/projeler/skycity-denizli) projesindeki basamak ve asansör kaplamalarında yoğun sirkülasyon nedeniyle basamaklara kaymaz yüzey detayları uyguladık. Basamak ve rıht çözümlerimizin ayrıntısı [basamak döşeme ve merdiven](/hizmetler/basamak-doseme) sayfasında.",
    },
    {
      type: "image",
      src: "/images/projects/skycity/skycity-denizli-asansor-koridor-mermer-zemin.webp",
      alt: "Asansör koridorunda mermer zemin ve duvar kaplaması",
      caption: "SkyCity Denizli: asansör koridorunda mermer zemin.",
      aspect: "3 / 2",
    },
    { type: "h2", text: "Dış cephede mermer kaplama nasıl uygulanır?" },
    {
      type: "p",
      text:
        "Dış cephede taş, yapıştırıcıyla değil mekanik sistemle tutturulmalıdır. Mekanik (ankrajlı) taş cephede her plaka paslanmaz çelik ankrajlarla binanın taşıyıcısına ya da alüminyum bir alt konstrüksiyona bağlanır; taş ile duvar arasında havalandırma boşluğu kalır. Bu boşluk nemi dışarı atar, ısı yalıtımının taşın arkasına yerleştirilmesine izin verir ve plakaların ısıyla genleşmesini tolere eder. Yapıştırma yöntemi alçak kotlarda ve küçük plakalarda görülse de yüksek cephede zamanla plaka düşmesi riski taşır.",
    },
    {
      type: "p",
      text:
        "Cephede mermer kullanılabilir ama her mermer uygun değildir. Dış mekânda cila zamanla matlaşır, gözenekli taşlar donma-çözülme döngüsünden etkilenebilir. Bu yüzden cephede genellikle granit, yoğun traverten, dayanımı test edilmiş mermer ya da büyük ebat porselen kullanılır; yüzey honlu veya fırçalı seçilir. Sistemin ayrıntılarını [mekanik taş cephe nedir](/blog/mekanik-tas-cephe-nedir) yazısında anlattık; uygulama kapsamımız [mekanik cephe sistemleri](/hizmetler/mekanik-cephe-sistemleri) sayfasında.",
    },
    { type: "h2", text: "Banyo ve ıslak hacimde mermer kullanılır mı?" },
    {
      type: "p",
      text:
        "Kullanılır ve doğru detaylandırıldığında çok güzel yaşlanır. Banyoda mermerin iki riski vardır: kireç çözücü ve asitli temizlik ürünleri yüzeyi matlaştırır, sürekli su ve sabun da gözeneklerde iz bırakabilir. Çözüm; uygulama sonrası emprenye, duş zemininde honlu ya da dokulu yüzey, eğimli ve iyi çalışan bir gider detayı ve pH nötr temizliktir. Otel banyoları gibi bakımın personel tarafından yapıldığı yerlerde mermer duvar ile porselen ya da granit zemin birlikte kullanılabilir.",
    },
    {
      type: "image",
      src: "/images/projects/anemon-hotel/anemon-hotel-denizli-banyo-mermer-duvar-tezgah.webp",
      alt: "Otel banyosunda mermer duvar kaplaması ve tezgah",
      caption: "Anemon Hotel Denizli: oda banyosunda mermer duvar ve tezgah.",
      aspect: "3 / 2",
    },
    {
      type: "p",
      text:
        "[Anemon Hotel Denizli](/projeler/anemon-hotel-denizli) projesinde bar zemin kaplamaları ve oda tezgahlarında doğal taş ve porseleni birlikte kullandık; yüksek sirkülasyonlu alanlarda dayanıklılık önceliği belirleyiciydi. Islak hacim uygulamalarımız için [banyo ve ıslak hacim](/hizmetler/banyo-islak-hacim) sayfasına bakabilirsiniz.",
    },
    { type: "h2", text: "Otel, ofis ve camide malzeme seçimi konuttan nasıl ayrılır?" },
    {
      type: "p",
      text:
        "Ticari ve kamusal projelerde estetik kadar süreklilik ve bakım da belirleyicidir. Konutta küçük bir renk farkı tolere edilir; bir otel lobisinde ise yüzlerce metrekarenin aynı tonda olması beklenir. Bu yüzden ticari projelerde şu konular baştan planlanır:",
    },
    {
      type: "ul",
      items: [
        { strong: "Tedarik sürekliliği", text: "Seçilen taşın aynı ocaktan ve mümkünse aynı bloktan yeterli miktarda temin edilebilmesi. Sonradan eklenecek bölümler için yedek malzeme ayrılması." },
        { strong: "Trafik ve aşınma", text: "Ana giriş ve koridorlarda daha sert taş ya da porselen, prestij alanlarında mermer." },
        { strong: "Bakım planı", text: "Periyodik silim ve cila, emprenye yenileme ve temizlik ürünlerinin taşa uygunluğu işletme ekibine yazılı olarak verilir." },
        { strong: "Güvenlik", text: "Islak giriş, rampa ve dış merdivende kaymazlık değerleri; yüksek cephede mekanik sistem." },
      ],
    },
    {
      type: "p",
      text:
        "Camilerde bu ihtiyaçlar daha da belirgindir: avlu ve dış merdiven yağmura açıktır, şadırvan alanı sürekli ıslaktır, iç mekân ise sessiz ve sıcak bir taş dokusu ister. [Ahmet Hulusi Efendi Külliyesi](/projeler/ahmet-hulusi-efendi-kulliyesi) projesinde 1.500 m² mekanik cephe kaplaması ile CNC işlemli taş duvar kaplamalarını birlikte uyguladık. Cami projelerine özel yaklaşımımızı [cami cephe kaplama](/cami-cephe-kaplama) sayfasında topladık.",
    },
    {
      type: "image",
      src: "/images/projects/ahmet-hulusi/ahmet-hulusi-efendi-kulliyesi-denizli-cnc-islemli-tas-cephe-detay.webp",
      alt: "Cami cephesinde CNC işlemli doğal taş kaplama detayı",
      caption: "Ahmet Hulusi Efendi Külliyesi: CNC işlemli taş cephe detayı.",
      aspect: "3 / 2",
    },
    { type: "h2", text: "Mimarlar neden bazı alanlarda porseleni seçer?" },
    {
      type: "p",
      text:
        "Porselen (sinterlenmiş yüzey) doğal taşın yerine değil, onun zorlandığı yerlerde devreye girer. Mimarların porseleni seçtiği tipik durumlar şunlardır:",
    },
    {
      type: "ol",
      items: [
        { strong: "Ağırlık sınırı", text: "Asansör kabini, asma tavan altı ve hafif duvarlarda 6–12 mm porselen, 2 cm mermerin yarısından az yük getirir." },
        { strong: "Az derz, büyük yüzey", text: "320 × 160 cm'e kadar çıkan levhalarla duvar ve zemin çok az derzle kaplanır." },
        { strong: "Dış mekân ve güneş", text: "Teras, havuz çevresi ve dış basamakta UV'ye ve don çözülmeye dayanıklı porselen, bakım ihtiyacını azaltır." },
        { strong: "Kimyasal ve leke", text: "Restoran mutfağı, bar tezgahı ve laboratuvar gibi asit ve yağın yoğun olduğu yerlerde porselen etkilenmez." },
        { strong: "Renk tutarlılığı", text: "Büyük metrajda aynı seriden gelen levhalar ton farkı riskini azaltır." },
      ],
    },
    {
      type: "p",
      text:
        "Bir örnek: [Karanlık villa](/projeler/karanlik-villa) projesinde dış basamak, teras ve parapet uygulamalarında UV direnci ve doğal taş görünümü nedeniyle Dekton Onix kullandık. Çalıştığımız porselen markalarını [porselen ürünleri](/urunler/porselen) sayfasında, doğal taş seçeneklerini [mermer](/urunler/mermer) ve [granit](/urunler/granit) sayfalarında görebilirsiniz. İki malzemenin teknik farkları için [mermer ve porselen karşılaştırması](/blog/mermer-vs-porselen) yazısına bakabilirsiniz.",
    },
    { type: "h2", text: "Doğal taş kaplama şartnamesi nasıl yazılır?" },
    {
      type: "p",
      text:
        "Şartname, \"beyaz mermer kaplama\" gibi tek satırlık bir tanımdan çok daha fazlasıdır. Teklifleri karşılaştırılabilir kılmak ve sahada sürpriz yaşamamak için her kaplama kalemi için şu bilgiler yazılmalıdır:",
    },
    {
      type: "ol",
      items: [
        { strong: "Taşın adı ve kökeni", text: "Ticari ad, ocak veya marka ve seri adı; numune onayı şartı." },
        { strong: "Ebat ve kalınlık", text: "Plaka ölçüsü, kalınlık ve tolerans; basamak, rıht ve süpürgelik ölçüleri ayrı ayrı." },
        { strong: "Yüzey işlemi", text: "Cilalı, honlu, fırçalı, alevli; ıslak ve dış alanlar için istenen kaymazlık değeri ve test yöntemi." },
        { strong: "Kenar ve detay", text: "Pah, yarım yuvarlak, 45° birleşim, basamak burnu profili, kaymaz kanal sayısı." },
        { strong: "Uygulama yöntemi", text: "Harçlı, yapıştırıcılı ya da mekanik ankrajlı; cephede ankraj tipi ve alt konstrüksiyon." },
        { strong: "Derz", text: "Derz genişliği, derz dolgusu rengi ve dilatasyon yerleri." },
        { strong: "Koruma ve bakım", text: "Emprenye ürünü ve kat sayısı, teslimde verilecek bakım talimatı." },
        { strong: "Yedek malzeme", text: "Aynı partiden ayrılacak yedek plaka miktarı." },
      ],
    },
    {
      type: "callout",
      eyebrow: "Mimar ve müteahhitler için",
      title: "Şartnamenizi birlikte netleştirelim",
      body:
        "Projenizin paftalarını ya da metrajını gönderin; alan bazında taş, yüzey işlemi ve kalınlık önerisiyle [ücretsiz teklif](/teklif) hazırlayalım. Seçtiğiniz taşları [ücretsiz numune](/numune-talep) olarak da gönderebiliriz. Telefon: 0 258 372 22 50.",
    },
    { type: "h2", text: "Mermer ve granit kaplamanın metrekare fiyatını ne belirler?" },
    {
      type: "p",
      text:
        "Kaplama fiyatı; taşın türü ve kökeni, kalınlık, yüzey işlemi, plaka ebadı, kesim ve kenar işçiliği, uygulama yöntemi ve metraj tarafından belirlenir. Sitemizdeki teklif hesaplayıcısı alan bazında aşağıdaki tahmini taban aralıklarını kullanır (granit = 1,0 katsayı). Rakamlar 2026 içindir, KDV hariçtir ve bilgi amaçlıdır; net fiyat ölçü, malzeme ve markaya göre değişir.",
    },
    {
      type: "table",
      headers: ["Alan (2026, KDV hariç, tahmini)", "Taban aralık"],
      rows: [
        ["Zemin kaplama", "₺1.800–₺3.500 / m²"],
        ["Banyo", "₺2.200–₺4.200 / m²"],
        ["Cephe", "₺2.500–₺4.500 / m²"],
        ["Merdiven / basamak", "₺3.800–₺6.000 / m²"],
        ["Malzeme katsayısı", "Mermer ×1,1 · Granit ×1,0 · Porselen ×0,9 · Özel yüzey ×1,4"],
      ],
    },
    {
      type: "p",
      text:
        "Denizli'deki atölyemizde 5 eksen CNC, su jeti ve köprü kesme makineleriyle kesim ve işçiliği kendimiz yapıyoruz; makineleri [makine parkuru](/makine-parkuru) sayfasında görebilirsiniz. Projeniz için alan alan net fiyat almak isterseniz [teklif formunu](/teklif) doldurun ya da [iletişim](/iletisim) sayfasından bize ulaşın; taşları yerinde görmek için [numune talep](/numune-talep) sayfasını kullanabilirsiniz.",
    },
  ],
  faq: [
    {
      question: "Mermer kaplama nerelerde kullanılır?",
      answer:
        "Mermer kaplama en çok iç mekân zemini, duvar, iç merdiven, banyo duvarı ve tezgahı, asansör holü, şömine ve dekoratif panellerde kullanılır. Dış merdiven, yoğun trafikli zemin ve cephe gibi zorlu alanlarda ise granit, dayanımı yüksek taşlar ya da porselen daha uygun olur.",
    },
    {
      question: "Dış merdivende mermer kullanılır mı?",
      answer:
        "Cilalı mermer dış merdivende kullanılmamalıdır; ıslakken ve buzlanmada kaygan olur. Dış basamakta alevli, fırçalı ya da kumlanmış granit veya kaymaz yüzeyli porselen tercih edilir. Mermer kullanılacaksa yüzey pürüzlendirilmeli ve basamak burnuna kaymaz kanal açılmalıdır.",
    },
    {
      question: "Banyoda mermer zemin kayar mı?",
      answer:
        "Cilalı mermer ıslakken kaygandır. Banyo zemininde ve duşta honlu ya da dokulu yüzey seçilmeli, uygulamadan sonra emprenye yapılmalı ve temizlikte kireç çözücü yerine pH nötr ürün kullanılmalıdır.",
    },
    {
      question: "Dış cephede taş kaplama yapıştırılarak yapılır mı?",
      answer:
        "Yüksek ve geniş cephelerde taş yapıştırılmamalı, paslanmaz ankrajlarla mekanik olarak sabitlenmelidir. Mekanik sistem plakanın düşme riskini azaltır, arkada havalandırma boşluğu ve yalıtım için yer bırakır.",
    },
    {
      question: "Mermer kaplama kaç cm olmalı?",
      answer:
        "Genel uygulamada iç zemin için 2 cm, yoğun trafikli zeminde 2–3 cm, basamak için 3 cm, rıht için 2 cm, duvar kaplamasında 1,5–2 cm kullanılır. Dış cephede mekanik ankraj için genellikle 3 cm ve üzeri kalınlık tercih edilir.",
    },
    {
      question: "Granit mi mermer mi daha dayanıklı?",
      answer:
        "Granit mermerden belirgin şekilde daha serttir, asitten çok daha az etkilenir ve dış mekânda daha iyi performans gösterir. Mermer daha sıcak ve damarlı bir görünüm verir; iç mekânda doğru yüzey işlemi ve bakımla uzun yıllar kullanılır.",
    },
  ],
  references: [
    { label: "Dimension stone (yüzey işlemleri) – Wikipedia", url: "https://en.wikipedia.org/wiki/Dimension_stone" },
    { label: "Floor slip resistance testing – Wikipedia", url: "https://en.wikipedia.org/wiki/Floor_slip_resistance_testing" },
    { label: "Rainscreen (havalandırmalı cephe) – Wikipedia", url: "https://en.wikipedia.org/wiki/Rainscreen" },
    { label: "Granit – Vikipedi", url: "https://tr.wikipedia.org/wiki/Granit" },
  ],
};
