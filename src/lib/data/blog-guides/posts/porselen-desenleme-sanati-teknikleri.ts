import type { BlogGuide } from "../types";
import { meta } from "./porselen-desenleme-sanati-teknikleri.meta";

export const guide: BlogGuide = {
  post: meta,
  content: [
    {
      type: "lead",
      text:
        "Porselen tezgah işçiliği, sert ama kırılgan bir levhayı çatlatmadan kesip birleştirme işidir; bu yüzden doğal taştan daha hassas bir üretim ister. İyi bir porselen tezgahı üç detaydan tanırsınız: kenarda doğru profil (çoğunlukla hafif pah ya da 45° gönye birleşim), evye ve ocak boşluklarında yuvarlatılmış iç köşe ve plakalar arasında kopmadan devam eden damar. Bu detayların hepsi kesimden önce, çizim aşamasında planlanır; montajdan sonra düzeltilemez.",
    },
    { type: "h2", text: "Porselen sanatından porselen tezgaha: ne değişti?" },
    {
      type: "p",
      text:
        "Porselen denince akla önce Çin'den Avrupa'ya uzanan, elle boyanmış vazolar ve tabaklar gelir. Geleneksel porselen kaolin, feldspat ve kuvarsın yüksek sıcaklıkta pişirilmesiyle sertleşir; desen ise ustanın fırçası ve sırla verilir. Bugünün porselen tezgahı (sinterlenmiş yüzey) aynı mineral mantığını endüstriyel ölçeğe taşır: toz karışım çok yüksek basınçla preslenir, 1200 °C üzerinde fırınlanır ve 320 × 160 cm'e varan levhalar elde edilir. Desen artık fırçayla değil dijital baskıyla ya da gövdeye karışan pigmentlerle verilir. Sanat da yer değiştirmiştir: bugün ustalık, bu deseni kesim, kenar ve birleşim detaylarında bozmadan mutfağa taşımakta yatar.",
    },
    {
      type: "image",
      src: "/images/blog/porselen-desenleme-sanati-teknikleri/gallery-3.webp",
      alt: "Aynalı damar eşleştirmesiyle uygulanmış mermer görünümlü büyük ebat yüzeyler",
      caption: "Büyük ebat levhalarda damarın ortadan aynalanması (bookmatch) yerleşim planıyla sağlanır.",
      aspect: "4 / 3",
    },
    { type: "h2", text: "Porselen tezgah neden doğal taştan zor kesilir?" },
    {
      type: "p",
      text:
        "Porselen levha Mohs ölçeğinde yaklaşık 6–7 sertliktedir ve neredeyse hiç gözenek içermez; bu, tezgahı çizilmeye ve lekeye karşı çok dayanıklı yapar. Aynı camsı yapı kesimde dezavantaja döner. Malzeme esnemez, darbeyi sönümlemez ve üretimden kalan iç gerilimi taşır. Hızlı ya da kuru kesim, keskin iç köşe veya düzgün desteklenmeyen bir levha, gerilimin bir noktada toplanmasına ve çatlağa yol açabilir.",
    },
    {
      type: "ul",
      items: [
        { strong: "Kesim hızı", text: "Porselen, granite göre daha yavaş ve kontrollü kesilir; disk ve ilerleme hızı malzemeye göre ayarlanır." },
        { strong: "Soğutma", text: "Kesim boyunca bol su kullanılır. Isı, camsı yapıda mikro çatlakların başlıca sebebidir." },
        { strong: "Önce köşe", text: "Boşluk kesilirken iç köşeler önce matkapla delinir, düz kesimler sonra bu deliklere bağlanır. Böylece köşe kendiliğinden radyüslü olur." },
        { strong: "Düz destek", text: "Levha kesim tablasında ve dolap üstünde tam yüzeyle desteklenmelidir; boşlukta kalan levha kendi ağırlığıyla kırılabilir." },
      ],
    },
    { type: "h2", text: "Porselen tezgahta hangi kenar profilleri yapılır?" },
    {
      type: "p",
      text:
        "Porselen 12 ya da 20 mm gibi ince kalınlıklarda geldiği için doğal taştaki derin ve oymalı profiller (ogee, tam yuvarlak bullnose gibi) çoğu zaman uygulanmaz. Porselende kenar seçimi aslında iki soruya cevap verir: kenar ne kadar kalın görünecek ve darbeye ne kadar dayanacak? Aşağıdaki tablo en sık kullanılan profilleri karşılaştırıyor.",
    },
    {
      type: "table",
      headers: ["Kenar profili", "Görünüm", "Artısı", "Eksisi", "Nerede uygun?"],
      rows: [
        ["Düz (keskin kenar)", "İnce, minimal çizgi", "En sade görünüm, ek işçilik yok", "Keskin 90° kenar darbede kolay kopar", "Pek önerilmez; en azından hafifçe kırılmalı"],
        ["Hafif pah (kırık kenar)", "İnce ve modern, köşe yumuşamış", "Darbe ve kopma riskini azaltır, temizliği kolay", "Yüzey baskılı serilerde pah yüzeyinde gövde rengi görünebilir", "Günlük kullanılan tezgahların çoğu"],
        ["45° gönye birleşim (mitre)", "Kalın, monolitik blok; damar kenardan aşağı döner", "12 veya 20 mm plakayı çok daha kalın gösterir, gövde rengini gizler", "En hassas işçilik; köşe hafif kırılmazsa kopmaya açık", "Ada, waterfall, premium mutfaklar"],
        ["Yuvarlatılmış (radyüslü)", "Yumuşak, klasik çizgi", "Darbeye en toleranslı kenar, çocuklu evlerde güvenli", "Kenarda gövde rengini gösterir; ince plakada radyüs sınırlıdır", "Gövdesi renkli serilerde, yoğun kullanılan mutfaklarda"],
      ],
    },
    {
      type: "p",
      text:
        "Pratik önerimiz şu: gövdesi renkli bir seri seçtiyseniz hafif pah ya da yuvarlatılmış kenar hem güvenli hem tutarlı görünür. Yüzey baskılı, mermer görünümlü bir seri seçtiyseniz ve kalın bir tezgah görüntüsü istiyorsanız 45° gönye birleşim en temiz sonucu verir.",
    },
    { type: "h2", text: "45° pah (gönye) birleşim nasıl yapılır, neden tercih edilir?" },
    {
      type: "p",
      text:
        "Gönye birleşimde tezgahın üst levhası ve ön alın parçası, birleşecek kenarlarından tam 45° açıyla kesilir ve yapıştırılarak 90° köşe oluşturulur. Alın parçası genellikle aynı plakadan, tezgahın hemen yanından kesilir; böylece damar köşeden kırılmadan aşağı döner ve tezgah tek bir kalın bloktan oyulmuş gibi görünür. 12 mm'lik bir porselenle, alın yüksekliğine göre çok daha kalın bir tezgah görünümü elde edilebilir. Aynı teknik ada yan kapanışlarında da kullanılır; ayrıntısını [waterfall tasarım rehberinde](/blog/waterfall-tasarim-akiskan-yuzeyler) anlattık.",
    },
    {
      type: "p",
      text:
        "Bu birleşimin kalitesi açının hassasiyetine bağlıdır. Açı birkaç derece saparsa köşede açıklık kalır ya da iki yüz aynı hizaya gelmez. Bu yüzden gönye kesimleri elde değil, [makine parkurumuzdaki](/makine-parkuru) köprü kesme ve CNC makinelerinde yapılır; birleşimde kullanılan yapıştırıcı da levhanın rengine göre renklendirilir. Birleşen köşenin en üst noktası mutlaka hafifçe kırılmalıdır; bıçak gibi keskin bırakılan gönye köşesi porselenin en kolay kopan yeridir.",
    },
    { type: "h2", text: "Gövdesi renkli mi, yüzey baskılı mı: kenarda ne görünür?" },
    {
      type: "p",
      text:
        "Porselen levhalar desen açısından iki ana gruba ayrılır. **Yüzey baskılı** serilerde desen dijital baskıyla üst yüzeye verilir; gövde ise genellikle bej, gri ya da beyaz tek renktir. **Gövdesi renkli** (through-body ya da full-body) serilerde renk, bazen damarın bir kısmı da, kesitin içine kadar devam eder. Bu fark masada değil, kenarda ortaya çıkar.",
    },
    {
      type: "table",
      headers: ["Özellik", "Yüzey baskılı porselen", "Gövdesi renkli porselen"],
      rows: [
        ["Desen", "Üst yüzeyde, çok gerçekçi damar", "Gövdeye kadar renk, damar çoğunlukla yüzeyde daha belirgin"],
        ["Kesilen kenarda", "Gövde rengi çizgi olarak görünür", "Yüzeyle uyumlu renk görünür"],
        ["Uygun kenar", "45° gönye birleşim", "Pah, yuvarlatılmış ya da gönye"],
        ["Evye boşluğu iç kenarı", "Tezgah altı evyede gövde rengi görünebilir", "Renk bütünlüğü korunur"],
        ["Kenar kopması olursa", "Renk farkı belirgin olur", "Onarım daha az fark edilir"],
      ],
    },
    {
      type: "p",
      text:
        "Seri seçerken satıcıdan yalnızca yüzey numunesi değil, **kesit gösteren bir numune** isteyin. Çalıştığımız Dekton, Neolith, Laminam ve diğer markaların serilerini [porselen ürün sayfasında](/urunler/porselen) görebilir, kesitli numune için [ücretsiz numune](/numune-talep) talep edebilirsiniz. Porselen ile mermer arasındaki diğer farklar için [mermer ve porselen karşılaştırması](/blog/mermer-vs-porselen) yazımıza bakabilirsiniz.",
    },
    { type: "h2", text: "Damar devamlılığı ve bookmatch nasıl planlanır?" },
    {
      type: "p",
      text:
        "Damarlı bir porselende en çok fark yaratan şey, damarın parçadan parçaya kopmadan akmasıdır. Bunun için kesimden önce bir **plaka yerleşim planı** hazırlanır: her tezgah parçası, alın, tezgah arası ve ada yan kapanışı, levhanın fotoğrafı üzerinde konumlandırılır. Böylece L ve U planlı mutfaklarda köşe derzinde damar devam eder, tezgah arası tezgahın damarını yukarı taşır, ada yan kapanışında damar üst yüzeyden aşağı döner.",
    },
    {
      type: "ul",
      items: [
        { strong: "Damar yönü", text: "Damarın tezgah boyunca mı yoksa çapraz mı akacağı çizimde belirlenir; yön sonradan değiştirilemez." },
        { strong: "Derz konumu", text: "Derz, damarın en sakin olduğu yere ve göz hizasından uzağa yerleştirilir; damarın en karakteristik kısmı derzle bölünmez." },
        { strong: "Bookmatch (aynalı) seriler", text: "Ardışık iki levhanın aynalanmasıyla ortada simetrik bir desen oluşur. Bunun için üreticinin bookmatch olarak sunduğu seri seçilmelidir; her porselen serisi aynalanamaz." },
        { strong: "Aynı üretim partisi", text: "Birden çok plaka gereken işlerde levhaların aynı partiden gelmesi ton farkı riskini azaltır." },
      ],
    },
    {
      type: "p",
      text:
        "Aynalı desenin mantığını ve doğal taştaki karşılığını [bookmatch rehberimizde](/blog/bookmatch-doganin-senfonisi) anlattık. Uygulamada nasıl göründüğünü görmek isterseniz 3 plakayla damar devamlılığı korunarak yapılan [Dekton Kairos mutfak projesine](/projeler/dekton-kairos-mutfak) bakabilirsiniz.",
    },
    {
      type: "image",
      src: "/images/projects/dekton-kairos-mutfak/dekton-kairos-mutfak-tezgah-01.webp",
      alt: "Dekton Kairos porselen mutfak tezgahında damar devamlılığı",
      caption: "Dekton Kairos mutfak: tezgah ve tezgah arasında damar devamlılığıyla 3 plaka.",
      aspect: "3 / 2",
      bleed: true,
    },
    { type: "h2", text: "Evye ve ocak boşluğu nasıl açılmalı ki çatlamasın?" },
    {
      type: "p",
      text:
        "Porselen tezgahta çatlakların büyük kısmı evye ve ocak boşluklarının iç köşelerinden başlar. Keskin 90° iç köşe gerilimi tek bir noktaya toplar; ısı değişimi, titreşim ya da dolabın hafif oturması bu noktada çatlağa dönüşebilir. Bu yüzden boşluk köşeleri mutlaka yuvarlatılmış (radyüslü) kesilir.",
    },
    {
      type: "callout",
      eyebrow: "Üretici kılavuzlarından",
      title: "Köşe radyüsü ve mesafe kuralları",
      body:
        "Sinterlenmiş yüzey üreticilerinin kılavuzlarında, örneğin Cosentino'nun Dekton LITE kılavuzunda, boşlukların tüm iç köşelerinde en az 5 mm radyüs zorunlu tutulur; ocak için 10 mm, evye için 20 mm radyüs örnek olarak verilir ve radyüs büyüdükçe dayanımın arttığı belirtilir. Aynı kılavuz boşlukların tezgah dış kenarından en az 5 cm, derzlerden en az 15 cm uzakta olmasını ister. Kesin değerler seriye ve kalınlığa göre değişir; her zaman kullanılan markanın kılavuzu esas alınır.",
    },
    {
      type: "ul",
      items: [
        { strong: "Tezgah altı evye", text: "Evye tezgahın altına sabitlendiği için boşluğun iç kenarı görünür; bu kenar CNC ile işlenip parlatılır. Yüzey baskılı serilerde iç kenarda gövde rengi görüneceğini baştan bilin." },
        { strong: "Gömme (sıfır) ocak", text: "Ocağın tezgahla aynı hizaya oturması için boşluk çevresinde kademe açılır; bu, levhanın inceldiği bölgedir ve hassas işçilik ister." },
        { strong: "Derzden uzak boşluk", text: "Derzin boşluğun içinden ya da hemen yanından geçmesi hem görüntüyü hem dayanımı bozar." },
        { strong: "Isı", text: "Porselen ısıya dayanıklıdır, ama ocak çevresinde ve sıcak tencere için nihale kullanımı yine de önerilir." },
      ],
    },
    { type: "h2", text: "Waterjet ve CNC porselen tezgahta hangi işi yapar?" },
    {
      type: "p",
      text:
        "Porselen tezgah tek bir makinede bitmez; her makine işin farklı bir bölümünü üstlenir. Atölyemizdeki makinelerin porselen tezgahtaki rolü kabaca şöyledir:",
    },
    {
      type: "table",
      headers: ["Makine", "Porselen tezgahta yaptığı iş", "Neden önemli?"],
      rows: [
        ["Köprü kesme", "Plakanın düz kesimleri ve gönye kesimleri", "Uzun, düz ve açılı kesimlerde hız ve doğruluk"],
        ["Su jeti (waterjet)", "Evye ve ocak boşlukları, eğri hatlar, radyüslü iç köşeler", "Isı üretmeden keser; ısıya hassas porselende çatlak riskini azaltır"],
        ["5 eksen CNC", "Kenar profili, tezgah altı evye iç kenarı, süzgeç kanalı, kademe açma", "Profilin tüm tezgah boyunca aynı ölçüde tekrarlanmasını sağlar"],
        ["Dijital röleve", "Mutfağın milimetrik ölçüsü ve yerleşim planı", "Ölçü verisinin elle aktarılmadan kesim programına geçmesi"],
      ],
    },
    {
      type: "p",
      text:
        "[Su jeti (waterjet) kesim](/hizmetler/waterjet-kesim), aşındırıcı katkılı yüksek basınçlı suyla keser ve malzemede ısıdan etkilenen bölge oluşturmaz; porselende boşluk kesimi için en güvenli yöntemlerden biri budur. [5 eksen CNC](/hizmetler/bes-eksen-cnc) ise profil ve oyma işlerinde aynı hassasiyeti her parçada tekrarlar. Makinelerimizin tamamını [makine parkuru](/makine-parkuru) sayfasında görebilirsiniz.",
    },
    { type: "h2", text: "Teslimde porselen tezgahı nasıl kontrol etmelisiniz?" },
    {
      type: "ol",
      items: [
        { strong: "Kenarlar", text: "Elinizi kenar boyunca gezdirin; keskin nokta, mikro kopma ya da pütür olmamalı. Pah ve radyüs tüm tezgah boyunca aynı olmalı." },
        { strong: "Gönye köşeler", text: "Birleşim çizgisi ince ve düz olmalı, köşede açıklık ya da kademe kalmamalı, yapıştırıcı rengi levhayla uyumlu olmalı." },
        { strong: "Derzler", text: "İki parça aynı hizada olmalı; tırnağınız derzde takılmamalı. Damar derzden sonra beklenen yönde devam etmeli." },
        { strong: "Boşluk köşeleri", text: "Evye ve ocak boşluklarının iç köşeleri yuvarlatılmış olmalı; köşelerde kılcal çizgi olup olmadığına ışık tutarak bakın." },
        { strong: "Düzlük", text: "Tezgah terazide olmalı ve dolaba tam oturmalı; bastırdığınızda esneme ya da tıkırtı olmamalı." },
        { strong: "Silikon ve genleşme boşluğu", text: "Duvar dibindeki boşluk düzgün ve temiz silikonla kapatılmış olmalı." },
        { strong: "Yüzey", text: "Koruyucu film ve yapıştırıcı artıkları temizlenmiş, yüzeyde çizik ya da leke olmamalı." },
      ],
    },
    {
      type: "p",
      text:
        "Ölçüden montaja tüm adımları merak ediyorsanız [mutfak tezgahı nasıl yaptırılır](/blog/musteri-talepleri-ozel-tasarim-surecleri) rehberine, montaj sonrası temizlik için [yüzey bakım rehberine](/blog/yuzey-bakim-rehberi) bakabilirsiniz.",
    },
    { type: "h2", text: "Porselen tezgah işçiliği fiyatı nasıl etkiler?" },
    {
      type: "p",
      text:
        "Kenar profili, gönye birleşim, tezgah altı evye işleme, gömme ocak kademesi ve damar eşleştirmesi, porselen tezgah fiyatında malzeme kadar belirleyicidir. Sitemizde 2026 için yayınladığımız tahmini aralıklar (KDV hariç, bilgi amaçlı) şöyle: 120 × 60 cm, 12 mm yerli markalarla standart porselen tezgah ₺4.000–₺6.000/m²; 320 × 160 cm, 20 mm, bookmatch, waterfall ve pahlı kenar içeren Dekton, Neolith gibi premium uygulamalar ₺7.500–₺12.000/m². Net fiyat ölçüye, markaya ve işçilik detaylarına göre değişir; ayrıntılı tablo [porselen mutfak tezgahı](/mutfak-tezgah-porselen) sayfasında.",
    },
    {
      type: "callout",
      eyebrow: "Ücretsiz teklif ve numune",
      title: "Kenar profilini ve damar yerleşimini birlikte planlayalım",
      body:
        "Denizli'deki atölyemizde porselen tezgahı CNC ve su jetiyle kesip kendi ekibimizle monte ediyoruz. Mutfak planınızı gönderin, kenar profili ve plaka yerleşimiyle birlikte [ücretsiz teklif](/teklif) hazırlayalım; seriyi kesitiyle görmek için [ücretsiz numune](/numune-talep) isteyin. Sorularınız için: 0 258 372 22 50.",
    },
  ],
  faq: [
    {
      question: "Porselen tezgahta hangi kenar profili daha iyi?",
      answer:
        "Günlük kullanımda hafif pah ya da yuvarlatılmış kenar darbe ve kopma riskini en çok azaltan seçenektir. Yüzey baskılı bir seri kullanılıyor ve kalın bir tezgah görünümü isteniyorsa 45° gönye birleşim en temiz sonucu verir. Keskin 90° kenar porselende önerilmez.",
    },
    {
      question: "45° pah birleşim (gönye) nedir?",
      answer:
        "Tezgahın üst levhası ile ön alın parçasının 45° açıyla kesilip birleştirilmesidir. Alın parçası aynı plakadan kesildiğinde damar köşeden aşağı döner ve 12 ya da 20 mm'lik porselen çok daha kalın, tek parça bir blok gibi görünür. Birleşen köşe hafifçe kırılmalıdır.",
    },
    {
      question: "Porselen tezgahın kenarında farklı renk neden görünür?",
      answer:
        "Yüzey baskılı serilerde desen yalnızca üst yüzeydedir; levha kesilince alttaki gövde rengi kenarda çizgi olarak görünür. Bunu önlemek için 45° gönye birleşim yapılır ya da gövdesi renkli (full-body) bir seri seçilir.",
    },
    {
      question: "Porselen tezgah evye kenarından çatlar mı?",
      answer:
        "Doğru kesilmezse çatlayabilir. Çatlakların çoğu keskin iç köşelerden başlar; bu yüzden evye ve ocak boşluklarının köşeleri radyüslü kesilir, boşluklar tezgah kenarından ve derzlerden yeterince uzak tutulur ve levha dolap üstünde tam desteklenir.",
    },
    {
      question: "Porselen tezgahta damar devamlılığı nasıl sağlanır?",
      answer:
        "Kesimden önce levhanın fotoğrafı üzerinde bir yerleşim planı hazırlanır; tezgah, alın, tezgah arası ve ada parçaları damar yönüne göre konumlandırılır. Simetrik aynalı desen için üreticinin bookmatch olarak sunduğu seriler kullanılır.",
    },
    {
      question: "Porselen tezgah waterjet ile mi kesilir?",
      answer:
        "Düz kesimler genellikle köprü kesme makinesinde, evye ve ocak boşlukları, eğri hatlar ve radyüslü köşeler su jetiyle (waterjet) kesilir. Waterjet malzemeyi ısıtmadığı için porselende çatlak riskini azaltır. Kenar profili ve iç kenar işleme CNC ile yapılır.",
    },
  ],
  references: [
    {
      label: "Cosentino – Dekton LITE tezgah üretim ve montaj kılavuzu (PDF, İngilizce)",
      url: "https://osh.cosentino.com/wp-content/uploads/2020/12/DK-Dekton-Lite-worktops-manufacturing-and-fitting-01_04_2020-EN.pdf",
    },
    { label: "Porselen – Vikipedi", url: "https://tr.wikipedia.org/wiki/Porselen" },
    { label: "Bookmatching – Wikipedia", url: "https://en.wikipedia.org/wiki/Bookmatching" },
    { label: "Water jet cutter – Wikipedia", url: "https://en.wikipedia.org/wiki/Water_jet_cutter" },
  ],
};
