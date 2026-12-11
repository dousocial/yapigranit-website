import type { BlogGuide } from "../types";
import { meta } from "./denizli-traverten-ve-mermer.meta";

export const guide: BlogGuide = {
  post: meta,
  content: [
    {
      type: "lead",
      text:
        "Denizli, Türkiye'nin traverten denince ilk akla gelen bölgesidir ve şehir aynı zamanda mermer, granit ve porselen işleyen fabrikalarla önemli bir doğal taş işleme merkezidir. Traverten, sıcak su kaynaklarından çöken kireçle oluşan gözenekli bir taştır; mermer ise yer altında ısı ve basınçla yeniden kristalleşmiş, daha sıkı bir kayaçtır. Doğru seçim; taşın nereye döşeneceğine, yüzey işlemine ve onu işleyecek firmanın üretim ve montaj kabiliyetine bağlıdır.",
    },
    { type: "h2", text: "Denizli neden traverten ve mermerle anılır?" },
    {
      type: "p",
      text:
        "Bunun en görünür cevabı Pamukkale. Kalsiyum bikarbonatça zengin termal sular yamaçtan akarken karbondioksitini kaybeder ve kireci beyaz basamaklar halinde çökeltir. Bugün gördüğümüz traverten terasları bu sürecin canlı örneğidir. Denizli çevresindeki traverten yatakları da milyonlarca yıl önce benzer bir süreçle, eski sıcak su kaynaklarının etrafında oluşmuştur. Kaklık, Kocabaş ve Honaz çevresi bölgede traverten ocaklarıyla bilinen yerler arasında sayılır.",
    },
    {
      type: "p",
      text:
        "Ocakların yakınlığı zamanla şehirde blok kesen, plaka işleyen, cilalayan ve ihracata hazırlayan geniş bir sanayi oluşturdu. Bu yüzden 'Denizli mermer firmaları' ya da 'Denizli mermer fabrikaları' diye arama yapan biri, ocaktan blok çıkaran işletmelerden yalnızca plaka satan depolara, ölçüye özel üretim ve montaj yapan atölyelere kadar çok farklı türde firmayla karşılaşır. Hangisine ihtiyacınız olduğunu bilmek, doğru firmayı bulmanın ilk adımıdır.",
    },
    { type: "h2", text: "Traverten ile mermer arasındaki fark nedir?" },
    {
      type: "p",
      text:
        "Piyasada 'mermer' kelimesi cilalanabilen kireç esaslı taşların hepsi için kullanıldığından traverten de çoğu zaman mermer başlığı altında satılır. Jeolojik olarak ise ikisi farklıdır ve bu fark kullanımda doğrudan hissedilir:",
    },
    {
      type: "table",
      headers: ["Özellik", "Traverten", "Mermer"],
      rows: [
        ["Oluşum", "Sıcak su kaynaklarından kirecin çökelmesi (tortul)", "Kireçtaşının ısı ve basınçla yeniden kristalleşmesi (metamorfik)"],
        ["Ana bileşen", "Kalsiyum karbonat", "Kalsiyum karbonat (bazılarında dolomit)"],
        ["Doku", "Gözenekli, katmanlı, doğal boşluklu", "Sıkı, kristalli, belirgin damarlı"],
        ["Su emme", "Daha yüksek; emprenye şart", "Daha düşük; yine de emprenye önerilir"],
        ["Tipik renkler", "Bej, krem, ceviz (noce), gri (silver), sarı tonları", "Beyazdan siyaha geniş yelpaze"],
        ["Tipik yüzey", "Honlu, dolgulu, eskitme, fırçalı", "Cilalı, honlu, fırçalı"],
        ["Aside karşı", "Hassas, matlaşır", "Hassas, matlaşır"],
      ],
    },
    {
      type: "p",
      text:
        "İkisinin ortak zayıf noktası asittir: limon, sirke, kireç sökücü gibi maddeler yüzeyi matlaştırır. Bu yüzden ne traverten ne de mermer, yoğun kullanılan bir mutfak tezgahı için ilk tercih değildir. Mutfakta malzemeler arasındaki farkı [tezgah malzemeleri karşılaştırma yazımızda](/blog/tezgah-malzemeleri-karsilastirma) ayrıntılı ele aldık.",
    },
    { type: "h2", text: "Denizli traverteni hangi renk ve çeşitlerde bulunur?" },
    {
      type: "p",
      text:
        "Traverten rengini, çökeldiği suyun taşıdığı minerallerden alır. Demir oksit arttıkça taş sarıya ve kahveye döner; saf kireç ise açık bej ve krem tonları verir. Aynı ocaktan çıkan bloklar arasında bile ton farkı olabilir, bu yüzden piyasada renk adları kesin bir standart değil, yaygın bir sınıflandırmadır:",
    },
    {
      type: "ul",
      items: [
        { strong: "Açık bej ve klasik", text: "En çok bilinen, sıcak ve sakin tonlar. İç mekân zeminlerde ve cephede geniş yüzeylerde kullanılır." },
        { strong: "Ceviz (noce)", text: "Kahve ve bal tonlarında, daha belirgin katmanlı taş. Rustik ve sıcak mekânlarda tercih edilir." },
        { strong: "Gri (silver)", text: "Soğuk tonlu, modern mimariyle kolay uyum sağlayan çeşit." },
        { strong: "Sarı ve altın tonları", text: "Demir oksidin belirgin olduğu, güneşli dış mekânlarda canlı görünen çeşitler." },
      ],
    },
    {
      type: "p",
      text:
        "Renk kadar kalite sınıfı da önemlidir. Plakalar boşluk yoğunluğu, ton bütünlüğü ve çatlak durumuna göre ayrılır; seçme sınıf daha homojendir, ticari sınıfta ton farkı ve dolgu oranı daha fazladır. Kalınlık ise kullanım yerine göre değişir: iç mekân modüler karolarda genellikle 1,2–2 cm, dış zemin, havuz kenarı ve cephede çoğunlukla 3 cm kullanılır. Teklif alırken renk adının yanında sınıfı ve kalınlığı da yazılı olarak sorun.",
    },
    { type: "h2", text: "Travertende dolgu ve yüzey işlemi ne anlama gelir?" },
    {
      type: "p",
      text:
        "Traverteni mermerden ayıran gözenekler, aynı zamanda onun en çok sorulan konusudur. Plaka kesildiğinde yüzeyde irili ufaklı boşluklar açılır. Bu boşluklar fabrikada çimento esaslı dolgu ya da renkli epoksi ile kapatılır, ardından yüzey honlanır veya cilalanır. Dolgusuz traverten de satılır; doğal görünümü öne çıkarmak isteyen dış mekân projelerinde tercih edilir.",
    },
    {
      type: "ul",
      items: [
        { strong: "Dolgulu, honlu", text: "Boşluklar kapatılmış, mat ve pürüzsüz yüzey. İç mekân zemin ve duvarlarında en yaygın seçenek." },
        { strong: "Dolgulu, cilalı", text: "Parlak yüzey; damar ve renk daha belirgin görünür, ama zeminde çizik ve aşınma daha çabuk fark edilir." },
        { strong: "Eskitme (tumbled)", text: "Kenarları yuvarlatılmış, antik görünümlü taş. Bahçe, teras ve havuz çevresinde kaymazlık için kullanılır." },
        { strong: "Fırçalı", text: "Yüzeyi tel fırçayla hafif dokulandırılmış, doğal ve kaymaz bir his verir." },
        { strong: "Damar kesim ve kontra kesim", text: "Blok, katmanlara paralel kesilirse çizgili (damar) desen; dik kesilirse bulutlu, benekli (kontra) desen çıkar. Aynı taş, kesim yönüne göre bambaşka görünür." },
      ],
    },
    {
      type: "p",
      text:
        "Epoksi dolgu çimento dolguya göre daha esnek ve su geçirmezdir, ama güneşte zamanla renk değiştirebileceği için dış mekânda dolgu tipi mutlaka sorulmalıdır. Hangi işlemi seçerseniz seçin, kullanıma girmeden önce su itici emprenye yapılmalıdır. Bakım ayrıntıları için [yüzey bakım rehberimize](/blog/yuzey-bakim-rehberi) bakabilirsiniz.",
    },
    { type: "h2", text: "Denizli taşları hangi alanlarda kullanılır?" },
    {
      type: "p",
      text:
        "Traverten ve mermerin iç ve dış mekânda pek çok kullanımı var. Her alan için doğru kalınlık, yüzey ve uygulama yöntemi farklıdır:",
    },
    {
      type: "table",
      headers: ["Alan", "Önerilen yüzey", "Dikkat edilecek nokta"],
      rows: [
        ["Dış cephe", "Honlu veya fırçalı, emprenyeli", "Çok katlı yapılarda harç yerine mekanik ankrajlı sistem"],
        ["İç mekân zemin", "Dolgulu honlu veya cilalı", "Trafik yoğunsa honlu yüzey aşınmayı daha az gösterir"],
        ["Banyo ve ıslak hacim", "Dolgulu honlu, emprenyeli", "Duş zemininde kaymazlık, derzlerde su yalıtımı"],
        ["Teras, bahçe, havuz kenarı", "Eskitme, fırçalı veya dolgusuz", "Kaymazlık ve donma direnci; cilalı yüzey kullanılmamalı"],
        ["Merdiven ve basamak", "Honlu, kenarda kaymaz kanal", "Basamak burnu detayı ve kalınlık"],
        ["Mutfak tezgahı", "Önerilmez (asit hassasiyeti)", "Porselen, kuvars veya granit daha uygun"],
      ],
    },
    {
      type: "p",
      text:
        "Cephede taş kullanılacaksa uygulama yöntemi malzeme kadar önemlidir; havalandırmalı sistemin mantığını [mekanik taş cephe rehberimizde](/blog/mekanik-tas-cephe-nedir) anlattık. Banyo ve basamak uygulamaları için [banyo ve ıslak hacim](/hizmetler/banyo-islak-hacim) ile [basamak döşeme](/hizmetler/basamak-doseme) sayfalarımızı inceleyebilirsiniz. Mermer çeşitlerinin tamamını [mermer ürün sayfamızda](/urunler/mermer) bulabilirsiniz.",
    },
    { type: "h2", text: "Denizli'de mermer firması seçerken neye bakmalı?" },
    {
      type: "p",
      text:
        "Aynı taş, iki farklı atölyede iki farklı sonuç verebilir. Kesim hassasiyeti, plaka seçimi, kenar işçiliği ve montaj, taşın kendisi kadar belirleyicidir. 'Denizli mermerci' ararken teklifleri yalnızca m² fiyatına göre kıyaslamak yerine şu kontrol listesini kullanın:",
    },
    {
      type: "ol",
      items: [
        { strong: "Fabrika ziyareti", text: "Mümkünse atölyeyi yerinde görün. Üretimin gerçekten orada yapılıp yapılmadığını, plakaların nasıl stoklandığını ve iş güvenliği düzenini görmek çok şey anlatır." },
        { strong: "Makine parkuru", text: "Köprü kesme, CNC ve waterjet gibi makineler; özel ölçü, kemer, söve, evye ve desen kesimlerinin atölyede yapılabileceğini gösterir. İşin bir kısmı dışarıya veriliyorsa süre ve sorumluluk dağılır." },
        { strong: "Numune ve lot", text: "Kararı katalog fotoğrafına göre vermeyin. Gerçek numune isteyin; büyük metrajlarda plakaların aynı bloktan ya da aynı lottan gelmesini yazılı olarak talep edin." },
        { strong: "Ölçü ve röleve", text: "Ölçüyü kimin alacağını netleştirin. Dijital röleve, özellikle cephe, merdiven ve eğri duvarlarda sahadaki düzeltme ihtiyacını azaltır." },
        { strong: "Montaj", text: "Firma kendi ekibiyle mi monte ediyor, taşeronla mı? Montaj teklifin içinde mi, ayrı mı?" },
        { strong: "Referans projeler", text: "Benzer ölçekte bitmiş ve gidip görebileceğiniz işler isteyin. Fotoğraftan çok yerinde görülen iş güven verir." },
        { strong: "Teklifin kapsamı", text: "Malzeme cinsi, kalınlık, yüzey işlemi, dolgu tipi, emprenye, nakliye ve montajın ayrı ayrı yazıldığı bir teklif, sonradan çıkacak sürprizleri önler." },
      ],
    },
    { type: "h2", text: "YAPIGRANİT bu süreçte ne yapıyor?" },
    {
      type: "p",
      text:
        "YAPIGRANİT, 1994'ten beri Denizli Merkezefendi'de faaliyet gösteren bir doğal taş ve yüzey işleme firmasıdır. Mermer, granit, kuvars ve porselen yüzeyleri projeye özel ölçüde kesip işliyor ve monte ediyoruz. Bugüne kadar 3000'i aşkın projeyi tamamladık; 14 ülkeden hammadde tedarik ediyor, 12 ülkeye ihracat yapıyoruz.",
    },
    {
      type: "p",
      text:
        "Atölyemizde 5 eksen CNC, su jeti ve köprü kesme makineleriyle çalışıyor, ölçüyü dijital röleve ile alıyoruz; ekipmanların tamamını [makine parkuru sayfamızda](/makine-parkuru) görebilirsiniz. Firmamızı ve Denizli'deki hizmetlerimizi [Denizli mermer ve granit firması sayfamızda](/denizli-mermer) anlattık. Denizli'de tamamladığımız Forum Çamlık AVM, SkyCity Denizli ve Ahmet Hulusi Efendi Külliyesi gibi işler için [projeler sayfamıza](/projeler) göz atabilirsiniz.",
    },
    {
      type: "callout",
      eyebrow: "Taşı görmeden karar vermeyin",
      title: "Ücretsiz numune isteyin, projeniz için teklif alın",
      body:
        "Mermer, granit ve porselen numunelerini [ücretsiz numune talebiyle](/numune-talep) adresinize gönderelim ya da atölyemizde birlikte seçelim. Ölçü ve kapsamı paylaşmak için [teklif formunu](/teklif) doldurabilir veya 0 258 372 22 50 numaralı telefondan bize ulaşabilirsiniz.",
    },
  ],
  faq: [
    {
      question: "Traverten mermer midir?",
      answer:
        "Ticari dilde evet, jeolojik olarak hayır. Traverten sıcak su kaynaklarından kirecin çökelmesiyle oluşan tortul bir taştır; mermer ise kireçtaşının ısı ve basınçla yeniden kristalleşmesiyle oluşan metamorfik bir kayaçtır. İkisi de kalsiyum karbonattan oluştuğu ve cilalanabildiği için piyasada traverten çoğu zaman mermer başlığı altında satılır.",
    },
    {
      question: "Denizli traverteni dış mekânda kullanılır mı?",
      answer:
        "Evet, cephe, teras, bahçe ve havuz çevresinde yaygın olarak kullanılır. Dış mekânda kaymazlık için eskitme, fırçalı veya honlu yüzey seçilmeli, cilalı yüzeyden kaçınılmalıdır. Taş mutlaka su itici emprenye ile korunmalı; soğuk bölgelerde taşın donma direnci teknik föyden kontrol edilmelidir. Çok katlı yapı cephelerinde harç yerine mekanik ankrajlı sistem tercih edilir.",
    },
    {
      question: "Dolgulu ve dolgusuz traverten arasındaki fark nedir?",
      answer:
        "Dolgulu travertende yüzeydeki doğal boşluklar fabrikada çimento veya epoksi dolguyla kapatılır, ardından yüzey honlanır ya da cilalanır; temizlenmesi kolay, pürüzsüz bir yüzey elde edilir. Dolgusuz traverten ise gözeneklerini korur, daha doğal ve rustik görünür; genellikle dış mekânda, kaymazlığın ön planda olduğu yerlerde kullanılır.",
    },
    {
      question: "Traverten banyoda kullanılır mı?",
      answer:
        "Kullanılır, ama doğru hazırlıkla. Banyoda dolgulu ve honlu traverten tercih edilmeli, döşemeden önce ve belirli aralıklarla emprenye yapılmalıdır. Duş zemininde kaymazlık için honlu veya fırçalı yüzey seçilmeli; asitli kireç sökücüler yerine nötr pH'lı temizleyiciler kullanılmalıdır.",
    },
    {
      question: "Denizli mermer firmaları arasında nasıl seçim yapılır?",
      answer:
        "Önce ihtiyacınızı netleştirin: yalnızca plaka mı alacaksınız, yoksa ölçüye özel üretim ve montaj mı istiyorsunuz? Ardından atölyeyi yerinde görün, makine parkurunu, gerçek numuneleri ve gidip görebileceğiniz referans projeleri sorun. Teklifte malzeme, kalınlık, yüzey işlemi, dolgu, emprenye, nakliye ve montajın ayrı ayrı yazmasını isteyin.",
    },
  ],
  references: [
    { label: "Pamukkale – Vikipedi", url: "https://tr.wikipedia.org/wiki/Pamukkale" },
    { label: "Traverten – Vikipedi", url: "https://tr.wikipedia.org/wiki/Traverten" },
    { label: "Mermer – Vikipedi", url: "https://tr.wikipedia.org/wiki/Mermer" },
    { label: "Hierapolis-Pamukkale – UNESCO Dünya Mirası", url: "https://whc.unesco.org/en/list/485" },
  ],
};
