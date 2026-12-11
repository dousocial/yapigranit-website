import type { BlogGuide } from "../types";
import { meta } from "./mekanik-tas-cephe-nedir.meta";

export const guide: BlogGuide = {
  post: meta,
  content: [
    {
      type: "lead",
      text:
        "Mekanik taş cephe, doğal taş, granit ya da porselen panellerin binaya harçla yapıştırılmak yerine metal bir taşıyıcı sisteme paslanmaz çelik ankrajlarla asıldığı kaplama yöntemidir. Panel ile duvar arasında bırakılan hava boşluğu sayesinde cephe nefes alır; bu yüzden sisteme havalandırmalı cephe de denir. Her panel tek tek taşındığı için yüksek yapılarda düşme riski azalır, yalıtım kesintisiz uygulanır ve hasarlı bir panel komşularına dokunmadan değiştirilebilir.",
    },
    { type: "h2", text: "Mekanik cephe sistemi nasıl çalışır?" },
    {
      type: "p",
      text:
        "Sistemi dıştan içe dört katman olarak düşünmek en kolayı: en dışta kaplama paneli, arkasında hava boşluğu, onun arkasında ısı yalıtımı ve en içte taşıyıcı duvar ya da betonarme. Panellerin yükü harca değil, duvara sabitlenen konsollara ve bu konsollara bağlanan profillere biner. Yani duvar yalnızca sabitleme noktalarında yük alır; panel ile duvar arasında harç köprüsü yoktur.",
    },
    {
      type: "p",
      text:
        "Havalandırmalı cephenin asıl işi bu boşlukta olur. Alttan giren hava, ısınınca yükselir ve üstten çıkar. Bu baca etkisi, duvardan gelen nemi ve panelin arkasına sızabilecek yağmur suyunu dışarı taşır. Yazın güneşin ısıttığı panel ile duvar arasında hareketli bir hava tabakası kaldığı için ısı doğrudan duvara geçmez; kışın ise kuru kalan yalıtım malzemesi performansını korur.",
    },
    {
      type: "ul",
      items: [
        { strong: "Konsol (braket)", text: "Duvara dübel ya da kimyasal ankrajla bağlanan L parçalar. Altlarına konan termal ayırıcı ped, metal üzerinden ısı kaçışını azaltır." },
        { strong: "Dikey ve yatay profiller", text: "Çoğunlukla alüminyum. Konsollara bağlanır ve panellerin oturacağı düzlemi oluşturur; duvardaki eğrilikler burada telafi edilir." },
        { strong: "Paslanmaz ankraj", text: "Paneli profile bağlayan pim, kanca ya da klips. Dış ortamda korozyona dayanıklı olması için 304 veya 316 kalite paslanmaz çelik kullanılır; deniz kenarı gibi agresif ortamlarda 316 öne çıkar." },
        { strong: "Sabit ve kayar noktalar", text: "Metal ısındıkça uzar. Profillerin bir noktası sabit, diğerleri kayar bağlanır ki ısıl genleşme panelleri zorlamasın." },
      ],
    },
    { type: "h2", text: "Hangi malzemeler mekanik cephede kullanılır?" },
    {
      type: "p",
      text:
        "Mekanik cephe kaplama için üç ana malzeme grubu var: doğal taş (mermer, traverten, kireçtaşı), [granit](/urunler/granit) ve sinterlenmiş yüzey denen büyük ebatlı [porselen ve seramik paneller](/urunler/porselen). Seçim yalnızca görünüşle değil, panel ağırlığı, kalınlık, su emme ve donma direnciyle yapılır. Panel ağırlığı doğrudan taşıyıcı sistemin boyutunu ve ankraj sayısını belirlediği için bu tablo statik hesabın da başlangıç noktasıdır.",
    },
    {
      type: "table",
      headers: ["Özellik", "Doğal taş / mermer", "Granit", "Porselen (sinterlenmiş yüzey)"],
      rows: [
        ["Tipik cephe kalınlığı", "Genellikle 3 cm, büyük ebatta daha kalın", "Genellikle 3 cm", "Yaklaşık 10–20 mm (ince levhalar arka fileli)"],
        ["Yaklaşık ağırlık (3 cm / 12 mm)", "~75–80 kg/m²", "~80 kg/m²", "~28–30 kg/m²"],
        ["Bağlantı şekli", "Kenar kanalı, pim veya alttan oyma ankraj", "Kenar kanalı, pim veya alttan oyma ankraj", "Gizli klips, arka ankraj veya yapıştırma destekli ray"],
        ["Su emme", "Taşa göre değişir; traverten daha gözenekli", "Düşük", "Çok düşük"],
        ["Görünüm", "Doğal damar, her plaka farklı", "Benekli, homojen", "Baskılı desen, plakalar arası tutarlı"],
        ["Dikkat edilecek nokta", "Emprenye ve donma direnci", "Ağırlık ve taşıyıcı kesiti", "Kenar darbelerine karşı detay"],
      ],
    },
    {
      type: "p",
      text:
        "Ağırlık değerleri yoğunluktan hesaplanan yaklaşık rakamlardır; net değer seçilen taşın teknik föyünden alınır. Seramik ya da porselen mekanik cephe hafif olduğu için daha seyrek taşıyıcı ve daha büyük ebatlarla çalışmaya izin verir. Doğal taş ise ağırlığına karşılık her plakada farklı damar, zamanla güzelleşen yüzey ve onarılabilirlik sunar. İki malzemeyi daha ayrıntılı kıyaslamak isterseniz [mermer ve porselen karşılaştırma yazımıza](/blog/mermer-vs-porselen) bakabilirsiniz.",
    },
    { type: "h2", text: "Hava boşluğu ve yalıtım ne kadar olmalı?" },
    {
      type: "p",
      text:
        "Taş ile bina arasında bırakılan hava boşluğu uygulamada çoğunlukla 4–8 cm aralığında tutulur. Boşluk bundan dar olursa hava akışı zayıflar, nem içeride kalır; gereğinden geniş olursa konsollar uzar ve taşıyıcı maliyeti artar. Boşluğun altı ve üstü böcek ve kuş girişine karşı delikli profille kapatılır ama hava girişi engellenmez.",
    },
    {
      type: "p",
      text:
        "Yalıtım levhası duvara mekanik dübelle tutturulur ve konsolların etrafında boşluk kalmadan kesilir. Havalandırmalı cephede yanmaz sınıftaki taş yünü levhalar yaygın tercihtir; hava boşluğu baca gibi çalıştığı için yangın davranışı bu sistemde özellikle önemlidir. Kalınlık, binanın ısı yalıtım projesine göre belirlenir. Kat hizalarında yangın bariyeri gerekip gerekmediği de projede netleştirilmelidir.",
    },
    { type: "h2", text: "Harçlı (yaş) uygulamaya göre avantajları neler?" },
    {
      type: "p",
      text:
        "Harçlı uygulamada taş, duvara çimento esaslı harç veya yapıştırıcıyla doğrudan yapıştırılır. Alçak duvarlarda ve küçük ebatta hâlâ kullanılır, ama yükseldikçe sorunları büyür. Farkı en net gösteren karşılaştırma şu:",
    },
    {
      type: "table",
      headers: ["Konu", "Mekanik (kuru) sistem", "Harçlı (yaş) uygulama"],
      rows: [
        ["Panel güvenliği", "Her panel ayrı ankrajla taşınır", "Tutunma harcın yapışmasına bağlı; zamanla gevşeyebilir"],
        ["Nem ve kireç izi", "Hava boşluğu nemi dışarı atar", "Harçtaki tuzlar yüzeye çıkıp beyaz leke (çiçeklenme) yapabilir"],
        ["Isı yalıtımı", "Yalıtım kesintisiz, kuru kalır", "Yalıtım ile taş arasında ısı köprüsü oluşur"],
        ["Deprem ve genleşme", "Kayar bağlantılar hareketi tolere eder", "Rijit bağ, çatlak ve kopma riski"],
        ["Bakım ve değişim", "Tek panel sökülüp takılabilir", "Kırılan taşı değiştirmek komşu taşlara zarar verebilir"],
        ["Hız", "Duvar ve cephe işleri paralel ilerleyebilir", "Harcın prizini beklemek gerekir"],
        ["İlk yatırım", "Taşıyıcı ve ankraj nedeniyle daha yüksek", "Daha düşük"],
      ],
    },
    {
      type: "p",
      text:
        "Kısacası harçlı uygulama başlangıçta ucuzdur ama yüksek cephede güvenlik ve bakım yükü taşır. Çok katlı konut, ticari yapı, cami ve külliye gibi uzun ömür beklenen binalarda mekanik sistem tercih edilir. Cami ve külliye cephelerinde bu yöntemin nasıl uygulandığını [cami cephe kaplama sayfamızda](/cami-cephe-kaplama) adım adım anlattık.",
    },
    { type: "h2", text: "Uygulama öncesi hangi hazırlıklar yapılır?" },
    {
      type: "p",
      text:
        "Mekanik cephenin kalitesi sahaya çıkmadan önce belirlenir. Panellerin her biri ölçüsüne göre fabrikada kesildiği için yerinde düzeltme payı çok azdır; ölçü hatası sahada boşluk ya da taşma olarak geri döner.",
    },
    {
      type: "ol",
      items: [
        { strong: "Röleve", text: "Mevcut cephe lazerle taranır, pencere, kolon ve kat hizaları milimetrik olarak çıkarılır. Eski binalarda duvar eğrilikleri burada ortaya çıkar. Bu adımı [dijital röleve hizmetimizle](/hizmetler/dijital-roleve) yapıyoruz." },
        { strong: "Statik hesap", text: "Bina yüksekliği, rüzgar yükü ve deprem bölgesi verilerine göre ankraj tipi, sayısı ve aralığı hesaplanır." },
        { strong: "Panel yerleşim planı", text: "Cephe paneller halinde bölünür, derz hizaları kapı ve pencere köşeleriyle eşleştirilir. Her panel numaralanır." },
        { strong: "Numune ve onay", text: "Taş rengi, yüzey işlemi ve derz genişliği numune panel üzerinde onaylanır. Doğal taşta aynı bloktan plaka seçmek renk bütünlüğü için önemlidir." },
        { strong: "Üretim", text: "Plakalar köprü kesme ile ebatlanır; ankraj kanalları, kemer, söve ve rölyef gibi detaylar CNC ile işlenir. Karmaşık profillerde [5 eksen CNC](/hizmetler/bes-eksen-cnc), ince desen kesimlerinde [waterjet](/hizmetler/waterjet-kesim) devreye girer." },
        { strong: "Montaj ve kontrol", text: "Konsollar, yalıtım, profiller ve paneller sırayla takılır; hava boşluğu ve derz hizası her kat bitiminde kontrol edilir." },
      ],
    },
    {
      type: "p",
      text:
        "Atölyemizde bu üretim adımlarını yapan makineleri [makine parkuru sayfamızda](/makine-parkuru) görebilirsiniz. Denizli'deki [Ahmet Hulusi Efendi Külliyesi'nde](/projeler/ahmet-hulusi-efendi-kulliyesi) toplam 1.500 m² mekanik cephe kaplamayı ve CNC işlemli taş duvar kaplamalarını bu akışla uyguladık.",
    },
    { type: "h2", text: "Mekanik cephe nasıl bakılır, ne kadar dayanır?" },
    {
      type: "p",
      text:
        "Doğru detaylandırılmış bir mekanik taş cephe az bakım ister, ama hiç bakım istemez demek yanlış olur. Ömrü uzatan şey düzenli göz kontrolü ve küçük müdahalelerdir:",
    },
    {
      type: "ul",
      items: [
        { text: "Yılda bir, tercihen kış sonrası cepheyi gözle kontrol edin: kırık köşe, yerinden oynamış panel, açılmış derz var mı?" },
        { text: "Hava boşluğunun alt ve üst açıklıklarının yaprak, toz veya kuş yuvasıyla tıkanmadığından emin olun." },
        { text: "Gözenekli taşlarda (traverten, bazı mermerler) su itici emprenyeyi üretici önerisine göre birkaç yılda bir yenileyin." },
        { text: "Temizlikte nötr pH'lı temizleyici ve düşük basınçlı su kullanın. Mermer ve travertende asitli ürünler yüzeyi matlaştırır." },
        { text: "Dolgulu derzli sistemlerde silikonun esnekliğini kaybettiği yerleri yenileyin." },
      ],
    },
    {
      type: "p",
      text:
        "Malzemeye göre temizlik ayrıntıları için [yüzey bakım rehberimize](/blog/yuzey-bakim-rehberi) göz atabilirsiniz. Bir panel darbe alırsa yalnızca o panel sökülür, aynı numaralı yedek plaka takılır; bu yüzden projelerde birkaç yedek plaka ayırmanızı öneriyoruz.",
    },
    { type: "h2", text: "Granit kaplama yapan firmayı seçerken neye bakmalı?" },
    {
      type: "p",
      text:
        "Mekanik cephe, malzeme tedariki, üretim, statik ve montajın aynı zincirde ilerlemesini ister. Bu halkalar farklı firmalara dağıldığında ölçü ve sorumluluk kopuklukları çıkar. Teklif alırken şu soruları sorun:",
    },
    {
      type: "ul",
      items: [
        { text: "Röleveyi kim alıyor, panel yerleşim planını kim çiziyor?" },
        { text: "Statik hesap ve ankraj seçimi yazılı olarak teslim ediliyor mu?" },
        { text: "Plakalar kendi atölyesinde mi kesiliyor ve işleniyor, yoksa dışarıya mı veriliyor?" },
        { text: "Ankraj ve profil malzemesinin kalitesi (304/316 paslanmaz, alüminyum alaşım) teklifte açıkça yazıyor mu?" },
        { text: "Benzer ölçekte bitmiş, gidip görebileceğiniz cephe projeleri var mı?" },
      ],
    },
    {
      type: "p",
      text:
        "YAPIGRANİT olarak 1994'ten beri Denizli'de doğal taş ve yüzey işleme yapıyoruz; röleve, kesim, CNC işleme ve montajı aynı ekip içinde yürütüyoruz. Uygulama kapsamı ve süreç için [mekanik cephe sistemleri hizmet sayfamıza](/hizmetler/mekanik-cephe-sistemleri), bitmiş işler için [projelerimize](/projeler) bakabilirsiniz.",
    },
    {
      type: "callout",
      eyebrow: "Cephe projeniz mi var?",
      title: "Röleveden montaja mekanik cephe teklifi alın",
      body:
        "Proje çizimlerinizi veya cephe fotoğraflarınızı gönderin, malzeme ve sistem önerisiyle birlikte dönelim. [Ücretsiz teklif formunu](/teklif) doldurabilir, taş ve porselen panelleri yerinde görmek için [ücretsiz numune](/numune-talep) isteyebilir ya da 0 258 372 22 50 numaralı telefondan bize ulaşabilirsiniz.",
    },
  ],
  faq: [
    {
      question: "Mekanik cephe ile giydirme cephe aynı şey mi?",
      answer:
        "Tam olarak değil. Giydirme cephe, binanın dış yüzeyini taşıyıcıdan bağımsız bir kabukla kaplayan sistemlerin genel adıdır; cam, kompozit, taş ve porselen bu kabuğu oluşturabilir. Mekanik taş cephe, bu ailenin taş, granit veya porselen panellerin paslanmaz ankrajlarla asıldığı ve arkada hava boşluğu bırakılan havalandırmalı türüdür.",
    },
    {
      question: "Mekanik cephe için taş kalınlığı kaç cm olmalı?",
      answer:
        "Doğal taş ve granit panellerde yaygın kalınlık 3 cm'dir; panel ebadı büyüdükçe ve bina yükseldikçe statik hesap daha kalın plaka isteyebilir. Porselen ve sinterlenmiş yüzeylerde kalınlık genellikle 10–20 mm arasındadır. Net değeri panel ebadı, rüzgar yükü ve ankraj tipi birlikte belirler.",
    },
    {
      question: "Seramik veya porselen mekanik cephe doğal taştan daha mı iyi?",
      answer:
        "Daha iyi değil, farklı. Porselen yaklaşık üçte bir ağırlıktadır, su emmez ve plakalar arasında renk tutarlı olur; bu yüzden hafif taşıyıcı ve büyük ebat isteyen projelerde avantajlıdır. Doğal taş ise her plakada özgün damar, yüzeyi yenilenebilme ve uzun vadede daha doğal bir yaşlanma sunar. Seçim bütçe, mimari dil ve taşıyıcı kapasitesine göre yapılmalı.",
    },
    {
      question: "Mekanik cephe kaplama m² fiyatı neye göre değişir?",
      answer:
        "Fiyatı en çok malzeme cinsi, panel ebadı ve kalınlığı, bina yüksekliği, iskele ihtiyacı, yalıtım kalınlığı ve CNC detay miktarı belirler. Sitemizdeki teklif hesaplayıcısında cephe için tahmini taban aralık granit katsayısıyla ₺2.500–4.500/m² olarak verilir (2026, KDV hariç, bilgi amaçlıdır; mermerde ×1,1, porselende ×0,9 katsayısı uygulanır). Net fiyat ölçü ve markaya göre değişir ve proje bazında hesaplanır.",
    },
    {
      question: "Mevcut bir binaya mekanik cephe uygulanabilir mi?",
      answer:
        "Evet. Önce cephenin rölevesi alınır ve duvarın ankraj taşıyıp taşımayacağı kontrol edilir. Betonarme ve dolu tuğla duvarlarda konsollar doğrudan duvara bağlanabilir; zayıf dolgu duvarlarda kat döşemelerine bağlanan ek taşıyıcı gerekebilir. Eski sıva ve kaplamanın sökülüp sökülmeyeceği de bu incelemede netleşir.",
    },
    {
      question: "Mekanik cephe depreme dayanıklı mı?",
      answer:
        "Doğru hesaplanmış bir mekanik sistem, harçlı uygulamaya göre deprem hareketini çok daha iyi tolere eder; çünkü paneller rijit bir harç tabakasına değil, kayar bağlantılı bir taşıyıcıya asılıdır ve her panel kendi ankrajıyla tutulur. Dayanımı belirleyen şey, ankraj tipi ve aralığının binanın deprem bölgesi ve yüksekliğine göre statik hesapla seçilmesidir.",
    },
  ],
  references: [
    { label: "Rainscreen (havalandırmalı cephe) – Wikipedia", url: "https://en.wikipedia.org/wiki/Rainscreen" },
  ],
};
