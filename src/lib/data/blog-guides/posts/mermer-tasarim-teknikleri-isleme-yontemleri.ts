import type { BlogGuide } from "../types";
import { meta } from "./mermer-tasarim-teknikleri-isleme-yontemleri.meta";

export const guide: BlogGuide = {
  post: meta,
  content: [
    {
      type: "lead",
      text:
        "Mermer işleme, ocaktan çıkan ham bloğun plakaya kesilmesi, kalınlığının eşitlenmesi, yüzeyinin cilalanması ya da dokulandırılması, ölçüye kesilip kenar profili verilmesi ve gerekiyorsa CNC veya waterjet ile oyulup şekillendirilmesi sürecidir. Her adım taşın son görünümünü ve nerede kullanılabileceğini belirler. Aşağıda bu adımları sırasıyla, kullanılan makinelerle birlikte anlatıyoruz.",
    },
    {
      type: "image",
      src: "/images/blog/mermer-tasarim-teknikleri-isleme-yontemleri/gallery-mermer.webp",
      alt: "İşlenmiş damarlı mermer plaka yüzeyi",
      aspect: "3 / 2",
    },
    { type: "h2", text: "Mermer işleme hangi aşamalardan oluşur?" },
    {
      type: "p",
      text:
        "Bir mermer fabrikasında ya da atölyesinde iş akışı kabaca aynıdır. Fark, her aşamada hangi makinenin kullanıldığı ve ne kadar hassas çalışıldığıdır. Genel sıra şöyledir:",
    },
    {
      type: "ol",
      items: [
        { strong: "Ocaktan blok çıkarma", text: "Taş, ocakta elmas tel ve zincirli kesicilerle büyük bloklar halinde ayrılır." },
        { strong: "Blok kesimi (plaka üretimi)", text: "Blok katrak, çok telli elmas tel ya da disk blok kesme makinesiyle plakalara dilimlenir." },
        { strong: "Fileleme ve epoksi", text: "Kırılgan ya da gözenekli taşların arkasına file yapıştırılır, ön yüzdeki boşluklar epoksiyle doldurulur." },
        { strong: "Kalibrasyon", text: "Plakanın kalınlığı her noktada eşitlenir." },
        { strong: "Yüzey işlemi", text: "Cila, hon, eskitme, fırçalama, kumlama gibi işlemlerle son doku verilir." },
        { strong: "Ebatlama", text: "Köprü kesme, yan kesme ve kafa kesme ile plaka proje ölçüsüne getirilir." },
        { strong: "Profil, oyma ve detay", text: "CNC ve waterjet ile evye oyuğu, kavisli kesim, kakma, rölyef ve kenar profilleri işlenir." },
        { strong: "Kalite kontrol ve paketleme", text: "Ton eşleşmesi, ölçü ve yüzey kontrol edilir, parçalar numaralanıp kasalanır." },
      ],
    },
    { type: "h2", text: "Mermer blok nasıl plakaya kesilir?" },
    {
      type: "p",
      text:
        "Blok kesimi, mermer işlemenin en ağır ve en çok su kullanan aşamasıdır. Üç yöntem yaygındır:",
    },
    {
      type: "ul",
      items: [
        {
          strong: "Katrak",
          text: "Yan yana dizilmiş çok sayıda çelik bıçak, aşındırıcı ya da elmas segmentlerle bloğu ileri geri hareket ederek keser. Yavaştır ama tek seferde onlarca plaka çıkarır. Bookmatch için gereken ardışık plakalar da böyle elde edilir.",
        },
        {
          strong: "Çok telli elmas tel",
          text: "Elmas boncuklu teller bloğu aynı anda birçok noktadan keser. Kesim payı düşük, yüzey düzgündür.",
        },
        {
          strong: "Disk blok kesme",
          text: "Büyük çaplı elmas diskler bloğu şeritler halinde keser. Daha çok döşeme ve standart ebatlı ürün üretiminde kullanılır.",
        },
      ],
    },
    {
      type: "p",
      text:
        "Plakalar genelde 2 ve 3 cm kalınlıkta kesilir. Tezgah ve basamak gibi yük alan yerlerde kalın plaka, duvar kaplamasında daha ince ürün tercih edilir. Kesimden çıkan plaka henüz pürüzlüdür ve kalınlığı noktadan noktaya birkaç milimetre oynayabilir.",
    },
    { type: "h2", text: "Fileleme, epoksi ve kalibrasyon ne işe yarar?" },
    {
      type: "p",
      text:
        "Her mermer aynı sağlamlıkta değildir. Damarları yoğun, çatlaklı ya da oniks gibi kırılgan taşların arkasına cam elyaf file epoksiyle yapıştırılır; buna fileleme denir. Plaka taşıma ve montajda kırılmaya karşı güçlenir. Traverten ve gözenekli mermerlerde ön yüzdeki boşluklar taşın tonuna uygun epoksi ya da reçineyle doldurulur. Piyasada 'dolgulu traverten' diye satılan ürünler bu aşamadan geçmiş travertendir.",
    },
    {
      type: "p",
      text:
        "Kalibrasyon ise plakanın kalınlığını elmas kalibre kafalarıyla her noktada eşitlemektir. Kalibre edilmemiş plakalar yan yana döşendiğinde birleşim yerlerinde basamak oluşur. Zemin ve duvar karolarında bu aşama özellikle önemlidir.",
    },
    { type: "h2", text: "Mermer yüzey işlemleri nelerdir, hangisi nerede kullanılır?" },
    {
      type: "p",
      text:
        "Yüzey işlemi taşın rengini, ışığı nasıl yansıttığını, kayganlığını ve lekeyi ne kadar belli ettiğini değiştirir. Aynı mermer cilalı ve hon yüzeyde iki farklı taş gibi görünebilir.",
    },
    {
      type: "table",
      headers: ["Yüzey işlemi", "Nasıl yapılır", "Görünüm", "Uygun alan"],
      rows: [
        ["Cila (polished)", "Kademeli olarak inceltilen aşındırıcılarla ayna parlaklığına kadar silinir", "Parlak, rengi ve damarı en canlı", "Duvar, banyo tezgahı, iç mekân dekoratif yüzey"],
        ["Hon (honed)", "Cila kademesinden önce durdurulur", "Mat ve pürüzsüz, çizik ve izleri daha az belli eder", "Mutfak tezgahı, iç zemin, basamak"],
        ["Eskitme (tumbled)", "Küçük parçalar tamburda taş ve suyla döndürülür, kenarlar yumuşar", "Antik, yuvarlak kenarlı, mat", "Rustik zemin, havuz başı, duvar"],
        ["Fırçalama (brushed)", "Sert fırçalarla yumuşak kısımlar aşındırılır", "Hafif dokulu, saten, deri hissi", "Tezgah, zemin, banyo"],
        ["Kumlama (sandblasted)", "Basınçlı kum püskürtülür", "Pürüzlü, açık tonlu", "Dış mekân, kaymazlık istenen yerler"],
        ["Çekiçleme (bush-hammered)", "Dişli çekiç uçlarıyla yüzey dövülür", "Kaba, taneli doku", "Dış zemin, merdiven, peyzaj"],
      ],
    },
    {
      type: "p",
      text:
        "Alevleme (flamed) adıyla bilinen yüzey işlemi daha çok granitte uygulanır; mermerin yapısı yüksek ısıya granit kadar dayanıklı olmadığı için mermerde kaymaz yüzey genelde kumlama ya da çekiçlemeyle elde edilir. Cilalı mermerin parlaklığını korumak için kullanıcı tarafında da bakım gerekir; [yüzey bakım rehberimiz](/blog/yuzey-bakim-rehberi) bu konuyu ayrıntılı anlatıyor.",
    },
    { type: "h2", text: "Mermer ölçüye nasıl kesilir?" },
    {
      type: "p",
      text:
        "Yüzeyi işlenmiş plaka proje ölçüsüne ebatlama hattında getirilir. Bu hatta her makinenin ayrı bir görevi vardır. Aşağıdaki hassasiyet değerleri [makine parkuru sayfamızda](/makine-parkuru) yayınlanan değerlerdir.",
    },
    {
      type: "table",
      headers: ["Makine", "Görevi", "Hassasiyet"],
      rows: [
        ["Köprü kesme (bridge saw)", "Plakayı istenen ölçü ve açıda gönyesinde keser", "± 0,2 mm (levha kesim)"],
        ["Yan kesme", "Şerit halindeki taşın kenarlarını traşlayıp tam genişliğe getirir", "± 0,1 mm (paralellik)"],
        ["Kafa kesme", "Şeritleri boylayarak standart döşeme ölçüsüne getirir", "± 0,5 mm (boy ebatlama)"],
        ["Pah makinesi", "Keskin kenarları açılı işler, kırılmaya karşı güçlendirir", "45°"],
        ["Su jeti (waterjet)", "Isı oluşturmadan kavisli ve detaylı kesim yapar", "± 0,1 mm"],
        ["5 eksen CNC", "3D yüzey, oyma, profil ve delik işler", "± 0,005 mm"],
      ],
    },
    {
      type: "p",
      text:
        "Ölçü işi aslında makineden önce başlar. Tezgah ve kaplama işlerinde duvarlar nadiren tam gönyededir; [dijital röleve](/hizmetler/dijital-roleve) ile alınan gerçek ölçü, kesim planının sahadaki duruma uymasını sağlar ve montajda kesip düzeltmeyi azaltır.",
    },
    { type: "h2", text: "CNC ve waterjet mermer tasarımında ne sağlar?" },
    {
      type: "p",
      text:
        "Elle yapılması günler süren ya da hiç mümkün olmayan detaylar bugün dijital çizimden doğrudan taşa aktarılabiliyor. Mermer sanatı denince akla gelen kakma, rölyef ve heykelsi formların çoğu bu iki teknolojiyle üretilir.",
    },
    {
      type: "ul",
      items: [
        {
          strong: "5 eksen CNC",
          text: "Kesici kafa beş eksende hareket ettiği için taşı farklı açılardan işleyebilir. Evye ve lavabo oyuğu, batarya delikleri, sütun başlıkları, 3D rölyef ve karmaşık kenar profilleri bu makinede yapılır. Monoblok gövde titreşimi azaltır, bu da ince detaylarda kırılma riskini düşürür. Ayrıntılar: [5 eksen CNC hizmeti](/hizmetler/bes-eksen-cnc).",
        },
        {
          strong: "Waterjet",
          text: "Yüksek basınçlı su ve aşındırıcı karışımı taşı ısıtmadan keser; bu yüzden mikro çatlak ve renk değişimi oluşmaz. Mermer kakma (farklı renk taşların yapboz gibi birleştirildiği madalyonlar, göbekler, logolar), kavisli tezgahlar ve dar iç köşeler için uygundur. Ayrıntılar: [waterjet kesim hizmeti](/hizmetler/waterjet-kesim).",
        },
      ],
    },
    {
      type: "imagePair",
      left: {
        src: "/images/blog/mermer-tasarim-teknikleri-isleme-yontemleri/portrait-mermer.webp",
        alt: "Doğal mermer yüzey dokusu yakın çekim",
        caption: "Doğal mermer",
      },
      right: {
        src: "/images/blog/mermer-tasarim-teknikleri-isleme-yontemleri/portrait-porselen.webp",
        alt: "Mermer görünümlü sinterlenmiş porselen yüzey",
        caption: "Sinterlenmiş porselen",
      },
    },
    { type: "h2", text: "Mermer sanatında kakma, rölyef ve mozaik nasıl yapılır?" },
    {
      type: "p",
      text:
        "Mermer tasarımının dekoratif tarafı, taşın renk ve damar çeşitliliğini kompozisyona çevirmektir. Üç teknik öne çıkar:",
    },
    {
      type: "ul",
      items: [
        { strong: "Kakma (inlay)", text: "Farklı renkteki taşlar aynı çizimden waterjet ile kesilir ve yapboz gibi birbirine geçirilir. Parçalar arka yüzden yapıştırılır, ardından yüzey birlikte kalibre edilip cilalanır; böylece birleşim çizgileri neredeyse kaybolur. Zemin madalyonları, giriş göbekleri ve logolar böyle yapılır." },
        { strong: "Rölyef ve 3D yüzey", text: "Desen ya da figür CNC ile taşın yüzeyinden kazınarak kabartma halinde çıkarılır. Duvar panelleri, şömine ön yüzleri ve sütun başlıkları tipik örneklerdir." },
        { strong: "Mozaik", text: "Küçük taş parçaları file üzerine dizilerek desen oluşturulur. Plaka artıklarının değerlendirilmesi için de iyi bir yoldur." },
      ],
    },
    {
      type: "p",
      text:
        "Mermer tozu ve reçineyle dökülen mermerit ürünler de sektörün bir parçasıdır, ancak doğal blok mermerden farklı bir malzemedir; sipariş verirken bu ayrımı netleştirmek gerekir.",
    },
    { type: "h2", text: "Mermer kenar profilleri nelerdir?" },
    {
      type: "p",
      text:
        "Kenar profili tezgahın, basamağın ya da lavabonun karakterini belirleyen son dokunuştur. Seçim hem estetik hem pratik bir karardır: keskin kenar darbede kolay kırılır, yuvarlatılmış kenar daha güvenlidir.",
    },
    {
      type: "ul",
      items: [
        { strong: "Düz (kare) kenar", text: "Hafifçe kırılmış köşeli kenar. Modern mutfaklarda en sık tercih edilen profil." },
        { strong: "Pahlı kenar", text: "Kenar 45 derece açıyla kırılır. Keskinliği alır, darbeye karşı dayanıklılığı artırır." },
        { strong: "Yarım ve tam bombe", text: "Kenarın üstü ya da tamamı yuvarlatılır. Basamak ve banyo tezgahında güvenli bir seçenek." },
        { strong: "Kordon ve özel profiller", text: "Klasik dekorasyonda kullanılan katmanlı profiller; CNC ile işlenir." },
        { strong: "45° gönye birleşim", text: "İki parça açılı kesilip birleştirilir; ince plakayla kalın görünüm ya da damarın köşeden dönmesi sağlanır. Waterfall adalar bu yöntemle yapılır." },
        { strong: "Damlalık kanalı", text: "Dış mekân denizlik ve harpuştalarda alt yüze açılan kanal; suyun cepheye akmasını önler." },
      ],
    },
    { type: "h2", text: "Mermer işlemede kalite nasıl kontrol edilir?" },
    {
      type: "p",
      text:
        "İyi işlenmiş bir mermer ürünü tek tek parçalara değil, bir bütün olarak bakıldığında belli olur. Kontrol edilmesi gereken başlıca noktalar şunlardır:",
    },
    {
      type: "ul",
      items: [
        { text: "Plakalar arasında ton ve damar yönü uyumlu mu, aynı bloktan mı geliyor?" },
        { text: "Kalınlık her noktada eşit mi, yan yana konunca birleşimde basamak var mı?" },
        { text: "Cila ya da hon yüzeyde dalga, çizik veya mat leke var mı?" },
        { text: "Epoksi dolgular taşın tonuna uyuyor mu, kabarma ya da çökme var mı?" },
        { text: "Oyuk ve delik ölçüleri evye, ocak ve batarya ölçüsüyle birebir mi?" },
        { text: "Parçalar montaj sırasına göre numaralanmış mı?" },
      ],
    },
    { type: "h2", text: "Denizli'de mermer işletirken nelere dikkat etmeli?" },
    {
      type: "p",
      text:
        "Denizli, traverten ve mermer üretiminin güçlü olduğu bir bölge; şehirde blok kesen büyük fabrikalardan ölçüye iş yapan atölyelere kadar farklı ölçekte işletme bulunuyor. Proje sahibi için asıl soru, firmanın sadece plaka satıp satmadığı, yoksa ölçü, kesim, yüzey işlemi ve montajı tek elden yapıp yapmadığıdır. Bölgedeki taş çeşitleri için [Denizli traverten ve mermer yazımıza](/blog/denizli-traverten-ve-mermer), firmamızı ve hizmet verdiğimiz alanları tanımak için [Denizli mermer ve granit sayfamıza](/denizli-mermer) göz atabilirsiniz. Mermerle porseleni karşılaştırıyorsanız [mermer mi porselen mi yazısı](/blog/mermer-vs-porselen) da işinize yarar.",
    },
    {
      type: "p",
      text:
        "YAPIGRANİT 1994'ten beri Denizli Merkezefendi'deki tesisinde doğal taş, porselen, kuvars ve granit işliyor. Makine parkurunda köprü kesme, 5 eksen CNC, waterjet ve dijital röleve bulunuyor; tezgahtan cepheye kadar işler aynı çatı altında ölçülüp kesiliyor.",
    },
    {
      type: "callout",
      eyebrow: "Mermer projeniz için",
      title: "Çiziminizi gönderin, işleme planını birlikte çıkaralım",
      body: "Tezgah, basamak, kaplama ya da özel tasarım bir parça için ölçü veya çizimini paylaşın; uygun taşı, yüzey işlemini ve kesim yöntemini önerelim. [Ücretsiz teklif alın](/teklif), taşı elinizde görmek için [numune isteyin](/numune-talep) ya da 0 258 372 22 50'yi arayın.",
    },
  ],
  faq: [
    {
      question: "Mermer işleme nedir?",
      answer:
        "Mermer işleme, ocaktan çıkarılan ham bloğun plakaya kesilmesi, kalınlığının eşitlenmesi (kalibrasyon), yüzeyinin cilalanması ya da dokulandırılması, ölçüye kesilmesi ve kenar profili, oyma gibi detaylarla kullanıma hazır hale getirilmesidir.",
    },
    {
      question: "Mermer işleme yöntemleri nelerdir?",
      answer:
        "Başlıca yöntemler blok kesimi (katrak, elmas tel, disk), fileleme ve epoksi dolgu, kalibrasyon, yüzey işlemleri (cila, hon, eskitme, fırçalama, kumlama, çekiçleme), köprü kesme ile ebatlama, CNC ile oyma ve profil, waterjet ile kavisli kesim ve kakmadır.",
    },
    {
      question: "Mermer kesimi hangi makinelerle yapılır?",
      answer:
        "Bloktan plaka elde etmek için katrak, çok telli elmas tel ve disk blok kesme kullanılır. Plakaların ölçüye kesilmesinde köprü kesme, yan kesme ve kafa kesme; kavisli ve detaylı kesimlerde waterjet; oyma, delik ve 3D işlerde 5 eksen CNC kullanılır.",
    },
    {
      question: "Cilalı mermer mi hon mermer mi daha iyi?",
      answer:
        "Cilalı mermer rengi ve damarı en canlı gösterir, duvar ve banyo gibi alanlarda öne çıkar. Hon (mat) mermer çizik, su izi ve asit lekesini daha az belli ettiği için mutfak tezgahı ve zeminde daha pratiktir. Seçim kullanım alanına göre yapılmalıdır.",
    },
    {
      question: "Waterjet ile mermer kesimi neden tercih edilir?",
      answer:
        "Waterjet, yüksek basınçlı su ve aşındırıcıyla kestiği için taşı ısıtmaz; mikro çatlak ve renk değişimi oluşmaz. Kavisli formlar, dar iç köşeler, mermer kakma ve logo gibi detaylı kesimlerde disk testerenin yapamadığı işleri yapar.",
    },
    {
      question: "Mermer tasarımında CNC ne işe yarar?",
      answer:
        "CNC, dijital çizimi doğrudan taşa aktarır. Evye oyukları, batarya delikleri, kenar profilleri, sütun başlıkları ve 3D rölyefler bu sayede tekrarlanabilir ve ölçüye uygun üretilir. 5 eksen CNC, taşı farklı açılardan işleyebildiği için karmaşık formlarda kullanılır.",
    },
  ],
  references: [{ label: "Vikipedi: Mermer", url: "https://tr.wikipedia.org/wiki/Mermer" }],
};
