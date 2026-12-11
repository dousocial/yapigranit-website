import type { BlogGuide } from "../types";
import { meta } from "./bookmatch-doganin-senfonisi.meta";

export const guide: BlogGuide = {
  post: meta,
  content: [
    {
      type: "lead",
      text:
        "Bookmatch (Türkçede kitap açılımı), aynı bloktan art arda kesilen iki taş plakanın bir kitabın sayfaları gibi açılıp yan yana konmasıdır. Plakalardan biri ters çevrildiği için damarlar ortadaki derzde birbirinin aynası olur ve yüzeyde kelebek kanadına benzeyen simetrik bir desen çıkar. Teknik en çok damarlı mermer ve oniksle uygulanır; büyük ebat porselende ise üretici bu eşleşmeyi hazır 'bookmatch serisi' olarak sunar.",
    },
    {
      type: "image",
      src: "/images/blog/bookmatch-doganin-senfonisi/main.webp",
      alt: "Bookmatch uygulanmış damarlı mermer duvar, ortada ayna simetrisi",
      aspect: "4 / 5",
    },
    { type: "h2", text: "Bookmatch ne demek, adı nereden geliyor?" },
    {
      type: "p",
      text:
        "İngilizce 'book' (kitap) ve 'match' (eşleştirme) kelimelerinden gelir. Bir kitabı ortadan açtığınızda sol ve sağ sayfa ortadaki cilt çizgisinden birbirine bakar. Bookmatch'te cilt çizgisinin yerini iki plaka arasındaki derz alır. Aynı yöntem ahşap kaplamada da kullanılır; taşta ise etkisi çok daha güçlüdür, çünkü mermerin damarları rastgele ve iridir. Rastgele bir desen ayna eksenine oturunca göz onu tasarlanmış bir kompozisyon olarak algılar.",
    },
    {
      type: "p",
      text:
        "Sektörde 'kelebek etkisi', 'açık kitap' ya da 'openbook' dendiğini de duyarsınız. Hepsi aynı fikri anlatır: iki komşu plakanın damarı derzde buluşur ve devam eder.",
    },
    { type: "h2", text: "Doğal mermerde bookmatch nasıl yapılır?" },
    {
      type: "p",
      text:
        "İşin sırrı plakaların aynı bloktan ve sırayla kesilmesidir. Blok katrak ya da çok telli kesme makinesinde dilimlenirken her plaka numaralanır. 1 ile 2 numaralı plakalar kesimden önce aynı taşın yan yana duran iki yüzüdür. Bu yüzden birinin alt yüzündeki damar, diğerinin üst yüzündeki damarla neredeyse aynıdır.",
    },
    {
      type: "ol",
      items: [
        {
          strong: "Ardışık kesim ve numaralama",
          text: "Blok dilimlenir, plakalar kesim sırasına göre numaralanır ve bu sırayla istiflenir. Sıra karışırsa eşleşme kaybolur.",
        },
        {
          strong: "Zıt yüzlerin cilalanması",
          text: "A plakasının üst yüzü, B plakasının ise A'ya bakan alt yüzü cilalanır. Cilalı yüzler kesimden önce birbirine değen yüzler olduğu için B ters çevrildiğinde damarlar ayna gibi karşılaşır.",
        },
        {
          strong: "Kuru yerleşim (dry lay)",
          text: "Plakalar yerde ya da sehpada yan yana dizilir, simetri ekseninin nereye geleceği işaretlenir. Müşteri ve iç mimar onayı bu aşamada alınır.",
        },
        {
          strong: "Ebatlama ve oyuklar",
          text: "Kesim çizgileri simetri eksenine göre çizilir. Köprü kesme ile ebatlama, gerekirse 5 eksen CNC ile evye, ocak ya da batarya delikleri açılır.",
        },
        {
          strong: "Derz ve montaj",
          text: "Plakalar taş rengine boyanmış epoksiyle birleştirilir. Derz ne kadar ince ve renk ne kadar tutarlıysa ayna etkisi o kadar net okunur.",
        },
      ],
    },
    {
      type: "p",
      text:
        "Bir noktayı baştan bilmek gerekir: doğal taşta iki plaka arasında kesim payı ve plakanın kendi kalınlığı vardır. Damar bu birkaç santimetre içinde hafifçe yön ve kalınlık değiştirir. Sonuçta simetri çok güçlüdür ama milimetrik olarak birebir değildir. Bu küçük farklar doğal taşın imzasıdır; birebir kopya istiyorsanız porselen seriye bakmanız gerekir.",
    },
    {
      type: "image",
      src: "/images/blog/bookmatch-doganin-senfonisi/overlay.webp",
      alt: "Bookmatch mermerde derz çizgisinde buluşan simetrik damarlar",
      aspect: "1 / 1",
    },
    { type: "h2", text: "Bookmatch çeşitleri nelerdir?" },
    {
      type: "p",
      text:
        "İki plakalı klasik kitap açılımı en bilinenidir ama tek seçenek değildir. Yüzeyin büyüklüğüne ve istenen etkiye göre farklı eşleştirmeler yapılır.",
    },
    {
      type: "ul",
      items: [
        {
          strong: "İkili bookmatch",
          text: "İki plaka, tek dikey derz. TV duvarı, yatak başı ve duş duvarında en sık kullanılan düzen.",
        },
        {
          strong: "Dörtlü (quad) bookmatch",
          text: "Dört ardışık plaka hem yatay hem dikey eksende aynalanır, ortada bir 'göbek' oluşur. Lobi duvarı ve zemin madalyonlarında tercih edilir; dört plakanın da aynı bloktan sırayla gelmesi gerekir.",
        },
        {
          strong: "Akış eşleştirme (slip/sequence match)",
          text: "Plakalar ters çevrilmeden aynı yönde arka arkaya dizilir. Ayna yerine damarın uzun bir yüzey boyunca akıp gitmesi hedeflenir; uzun koridor ve cephelerde iyi çalışır.",
        },
        {
          strong: "Uç uca eşleştirme (end match)",
          text: "Plakalar alt alta dizilir, damar yatay derzden aşağı devam eder. Yüksek duvarlarda plaka boyu yetmediğinde kullanılır.",
        },
      ],
    },
    { type: "h2", text: "Bookmatch en çok nerede yakışır?" },
    {
      type: "p",
      text:
        "Bookmatch büyük ve kesintisiz yüzey ister. Önünde dolap, raf ya da ayna olan bir duvarda desenin yarısı kapanır ve emeğin karşılığı alınmaz. En iyi sonuç, yüzeyin tamamının görüldüğü yerlerde çıkar.",
    },
    {
      type: "ul",
      items: [
        {
          strong: "Salon ve TV duvarı",
          text: "Simetri ekseni televizyonun ya da şöminenin tam ortasına denk getirilir. [Şömine yapımı](/hizmetler/somine-yapimi) ile birlikte planlanırsa ocak ağzı da eksene göre konumlanır.",
        },
        {
          strong: "Mutfak adası",
          text: "Ada üst tablası ile yan panelleri 45 derece gönye birleşimle bağlanınca damar tabladan zemine iner. Bu kurgunun ayrıntıları [waterfall tasarım rehberinde](/blog/waterfall-tasarim-akiskan-yuzeyler) var.",
        },
        {
          strong: "Banyo ve duş duvarı",
          text: "Lavabo arkası ya da duş nişinde tek bir bookmatch çifti bütün banyonun karakterini belirler. Islak hacimde kullanılacak taşın emiciliği ve bakım ihtiyacı [banyo ve ıslak hacim uygulamalarımızda](/hizmetler/banyo-islak-hacim) ayrıca değerlendirilir.",
        },
        {
          strong: "Otel ve ofis lobisi",
          text: "Dörtlü bookmatch karşılama bankosunun arkasında ya da asansör holünde güçlü bir giriş etkisi yaratır.",
        },
      ],
    },
    {
      type: "imagePair",
      left: {
        src: "/images/blog/bookmatch-doganin-senfonisi/gallery-1.webp",
        alt: "Bookmatch mermer TV ünitesi duvarı",
        caption: "TV duvarı",
      },
      right: {
        src: "/images/blog/bookmatch-doganin-senfonisi/gallery-2.webp",
        alt: "Bookmatch damarlı mutfak adası",
        caption: "Mutfak adası",
      },
    },
    { type: "h2", text: "Bookmatch porselen ile doğal mermer arasındaki fark ne?" },
    {
      type: "p",
      text:
        "Büyük ebat porselen (sinterlenmiş yüzey) üreticileri mermer desenini dijital olarak basarken A ve B diye iki ayrı plaka tasarlar. B, A'nın ayna görüntüsüdür; ikisi yan yana konunca birebir simetri oluşur. Bu seriler genelde 160×320 cm civarı plakalarla gelir, yani tek bir duvarı iki plaka ve tek derzle geçmek mümkün olur. Doğal mermerde ise eşleşme bloğun kendisinden gelir ve her uygulama tektir.",
    },
    {
      type: "table",
      headers: ["Kriter", "Doğal mermer bookmatch", "Porselen bookmatch serisi"],
      rows: [
        ["Simetri", "Çok güçlü ama birebir değil; damar plakadan plakaya hafif değişir", "Birebir ayna; A ve B fabrikada eşlenmiş"],
        ["Tekrar edilebilirlik", "Her blok farklı, aynı desen ikinci kez bulunmaz", "Aynı seri ve partiden tekrar sipariş edilebilir"],
        ["Tedarik", "Aynı bloktan ardışık plaka bulmak gerekir", "Stoktaki A/B setlerinden seçilir"],
        ["Leke ve asit", "Limon, sirke gibi asitler cilayı matlaştırabilir; emprenye ister", "Gözeneksiz yüzey, leke ve asit etkisi düşük"],
        ["Isı ve dış mekân", "Uygulamaya göre değerlendirilir", "Isıya ve UV'ye dayanıklı; dış cephede de kullanılabilir"],
        ["Karakter", "Derinlik, ışık geçirgenliği (oniks), doğal doku", "Daha düzgün ve öngörülebilir görünüm"],
      ],
    },
    {
      type: "p",
      text:
        "Mutfak tezgahında bookmatch isteniyorsa porselen pratik bir seçimdir. [Porselen mutfak tezgahı sayfamızdaki](/mutfak-tezgah-porselen) fiyat tablosunda 320×160 cm, 20 mm ve bookmatch içeren premium segment ₺7.500–₺12.000/m² aralığında gösteriliyor (2026, KDV hariç, bilgi amaçlıdır; net fiyat ölçüye ve markaya göre değişir). Salon duvarı ya da şömine gibi dokunulmayan, mutfak kimyasallarıyla karşılaşmayan yüzeylerde ise doğal taşın eşsizliği öne çıkar; seçenekleri [mermer ürünlerimiz](/urunler/mermer) arasında görebilirsiniz.",
    },
    { type: "h2", text: "Bookmatch kesiminde hangi makineler kullanılır?" },
    {
      type: "p",
      text:
        "Bookmatch'te hata payı küçüktür; simetri ekseninden birkaç milimetre kayan bir kesim deseni bozuk gösterir. Bu yüzden ölçü ve kesim aşaması dikkat ister. Önce [dijital röleve](/hizmetler/dijital-roleve) ile duvarın ya da tezgahın gerçek ölçüsü alınır; eski binalarda duvarlar nadiren tam gönyededir. Ardından plakalar köprü kesme ile ebatlanır. Evye, ocak, priz ve batarya delikleri ile özel kenar profilleri [5 eksen CNC işleme](/hizmetler/bes-eksen-cnc) ile açılır. Karmaşık ya da kavisli kesimlerde ısı oluşturmayan [waterjet kesim](/hizmetler/waterjet-kesim) tercih edilir.",
    },
    {
      type: "p",
      text:
        "Denizli'deki atölyemizde bookmatch işlerinde plakalar kesimden önce yan yana açılır, simetri ekseni plaka üzerinde işaretlenir ve kesim planı bu eksene göre çıkarılır. Evye ya da ocak gibi büyük oyuklar mümkünse eksenin iki yanına eşit dağıtılır, böylece desen ortadan bölünmez.",
    },
    { type: "h2", text: "Bookmatch siparişi verirken neleri kontrol etmelisiniz?" },
    {
      type: "ol",
      items: [
        {
          strong: "Plaka numaraları ardışık mı?",
          text: "Doğal taşta plakaların aynı bloktan ve sıralı olduğunu etiket numaralarından teyit edin. 12 ve 13 eşleşir, 12 ve 17 eşleşmez.",
        },
        {
          strong: "Plakaları kendi gözünüzle gördünüz mü?",
          text: "Fotoğraf rengi yanıltabilir. Mümkünse plakaları depoda yan yana açtırın ya da yerleşimin fotoğrafını isteyin.",
        },
        {
          strong: "Simetri ekseni nereye gelecek?",
          text: "TV, şömine, ada ortası ya da lavabo merkezi gibi bir referans belirleyin ve teknik çizimde işaretletin.",
        },
        {
          strong: "Ebat yetiyor mu?",
          text: "Duvarın ya da adanın ölçüsü tek plakadan büyükse ek derz gerekir. Derzin nereye düşeceğini baştan konuşun.",
        },
        {
          strong: "Porselende A/B ve parti aynı mı?",
          text: "Plakaların aynı üretim partisinden geldiğini ve A ile B setinin eksiksiz olduğunu kontrol edin; farklı partiler arasında ton farkı olabilir.",
        },
        {
          strong: "Yüzey ve kalınlık tutarlı mı?",
          text: "İki plakanın cila ya da mat yüzeyi ve kalınlığı aynı olmalı. Biri cilalı diğeri hon olursa ışık altında fark hemen görünür.",
        },
      ],
    },
    {
      type: "image",
      src: "/images/blog/bookmatch-doganin-senfonisi/gallery-3.webp",
      alt: "Bookmatch mermer kaplı duş duvarı ve banyo",
      aspect: "3 / 2",
      bleed: true,
    },
    { type: "h2", text: "Bookmatch yüzeyin bakımı nasıl yapılır?" },
    {
      type: "p",
      text:
        "Bakım, bookmatch olup olmamasından çok malzemeye bağlıdır. Doğal mermerde yüzey emprenye ile korunur, temizlikte pH nötr ürün kullanılır ve asitli dökülmeler hemen silinir. Porselende nemli bez ve sıradan temizleyici yeterlidir. Ayna etkisini en çok bozan şey derzdir: kirlenen ya da renk değiştiren bir derz simetri eksenini öne çıkarır. Ayrıntılar için [yüzey bakım rehberimize](/blog/yuzey-bakim-rehberi) bakabilirsiniz.",
    },
    {
      type: "callout",
      eyebrow: "Bookmatch projeniz mi var?",
      title: "Plaka seçimini birlikte yapalım",
      body: "Duvar, ada ya da banyo ölçünüzü gönderin; ardışık plaka seçimini, simetri eksenini ve kesim planını birlikte çıkaralım. [Ücretsiz teklif alın](/teklif), porselen bookmatch serilerini yakından görmek için [numune isteyin](/numune-talep) ya da 0 258 372 22 50'yi arayın.",
    },
  ],
  faq: [
    {
      question: "Bookmatch ne demek?",
      answer:
        "Bookmatch, aynı bloktan art arda kesilen iki taş plakanın kitap sayfası gibi açılıp yan yana konmasıdır. Plakalardan biri ters çevrildiği için damarlar ortadaki derzde birbirinin aynası olur. Türkçede kitap açılımı ya da kelebek etkisi diye de anılır.",
    },
    {
      question: "Bookmatch mermer ile bookmatch porselen arasındaki fark nedir?",
      answer:
        "Doğal mermerde eşleşme aynı bloktan sırayla kesilen plakalardan gelir; simetri güçlüdür ama damar plakadan plakaya hafifçe değiştiği için birebir değildir ve her uygulama tektir. Porselen bookmatch serilerinde A ve B plakaları fabrikada birbirinin ayna görüntüsü olarak üretilir, simetri birebirdir ve aynı seri tekrar sipariş edilebilir.",
    },
    {
      question: "Bookmatch için kaç plaka gerekir?",
      answer:
        "Klasik bookmatch için en az iki ardışık plaka gerekir. Dörtlü (quad) bookmatch için dört ardışık plaka kullanılır. Yüzey tek plakadan büyükse ek plakalar ve ek derzler gerekir; sayıyı duvar ya da tezgah ölçüsü belirler.",
    },
    {
      question: "Bookmatch mutfak tezgahında kullanılır mı?",
      answer:
        "Kullanılır; özellikle mutfak adasında ve waterfall yan panellerle birlikte çok etkilidir. Mutfakta asit ve leke riski olduğu için birçok kullanıcı porselen bookmatch serilerini tercih eder. Doğal mermer seçilirse emprenye ve düzenli bakım gerekir.",
    },
    {
      question: "Bookmatch'te simetri neden tam birebir değil?",
      answer:
        "Doğal taşta iki ardışık plaka arasında testerenin kesim payı ve plakanın kendi kalınlığı vardır. Damarlar bu birkaç santimetre içinde hafifçe yön ve kalınlık değiştirdiği için ayna etkisi güçlü ama milimetrik olarak birebir değildir. Birebir simetri isteniyorsa porselen bookmatch serileri tercih edilir.",
    },
  ],
  references: [],
};
