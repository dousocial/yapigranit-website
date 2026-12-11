import type { BlogGuide } from "../types";
import { meta } from "./yuzey-bakim-rehberi.meta";

export const guide: BlogGuide = {
  post: meta,
  content: [
    {
      type: "lead",
      text:
        "Mermer tezgah ılık su, pH nötr bir temizleyici (ya da birkaç damla sıvı bulaşık deterjanı) ve yumuşak bir bezle temizlenir; ardından durulanıp kurulanır. Limon, sirke, kireç çözücü ve tuz ruhu gibi asitli ürünler mermerin kalsitini çözer ve yüzeyde mat izler bırakır, bu yüzden hiç kullanılmamalıdır. Yağ, kahve ya da pas gibi içeri işlemiş lekeler, leke türüne uygun bir kimyasalla hazırlanan lapa (poultice) yöntemiyle çekilir. Porselen (sinterlenmiş) tezgah ise neredeyse hiç su emmediği için su ve deterjanla temizlenir; emprenye istemez.",
    },
    {
      type: "image",
      src: "/images/blog/yuzey-bakim-rehberi/main.webp",
      alt: "Mermer ve porselen tezgah yüzeyinin temizliği",
      aspect: "4 / 5",
    },
    { type: "h2", text: "Mermer tezgah her gün nasıl temizlenir?" },
    {
      type: "p",
      text:
        "Mermerin bakımında asıl kural basittir: taşı yumuşak ve nötr ürünlerle temizleyin, dökülen şeyi bekletmeyin. Mermer kalsit kökenli bir taştır; kalsit Mohs ölçeğinde yaklaşık 3 sertliktedir ve seyreltik asitlerde bile çözünür. Yani mermeri bozan şey çoğu zaman kirin kendisi değil, yanlış seçilmiş temizlik ürünüdür. Günlük temizlik için şu düzen yeterlidir:",
    },
    {
      type: "ol",
      items: [
        { strong: "Kuru kırıntıları alın", text: "Ekmek kırıntısı, tuz ve kum taneleri bezle sürtülünce cilalı yüzeyi çizebilir; önce kuru bir bezle ya da fırçayla toplayın." },
        { strong: "Nötr temizleyiciyle silin", text: "Ilık suya birkaç damla sıvı bulaşık deterjanı ya da taş için üretilmiş pH nötr bir temizleyici ekleyin, mikrofiber bezle silin." },
        { strong: "Bol suyla durulayın", text: "Fazla deterjan yüzeyde film ve iz bırakır; temiz suyla nemlendirilmiş bezle bir kez daha geçin." },
        { strong: "Kurulayın", text: "Özellikle kireçli suyun olduğu bölgelerde kurulamak, kuruyan damlaların beyaz halka bırakmasını önler." },
      ],
    },
    {
      type: "p",
      text:
        "Dökülen sıvıyı silmek yerine kâğıt havluyla üstüne bastırarak emdirin; silmek sıvıyı yayar. Sonra alanı su ve hafif sabunla durulayın. Bardak altlığı kullanmak, özellikle alkollü içecek ve narenciye suyu konan bardaklarda, mermerde halka iz oluşmasını büyük ölçüde engeller.",
    },
    { type: "h2", text: "Mermer tezgahta hangi temizlik ürünleri kullanılmaz?" },
    {
      type: "p",
      text:
        "Marketlerde ‘her yüzeye uygun’ diye satılan pek çok ürün mermer için uygun değildir. Etiketi okurken asit, aşındırıcı tanecik ve flor bileşiklerine dikkat edin. Mermer tezgahta kaçınmanız gerekenler:",
    },
    {
      type: "ul",
      items: [
        { strong: "Limon, sirke ve narenciye bazlı temizleyiciler", text: "Doğal oldukları için zararsız sanılır, ama asit oldukları için cilalı mermeri dakikalar içinde matlaştırabilir." },
        { strong: "Kireç çözücüler ve tuz ruhu", text: "Banyo ve mutfakta en sık yapılan hata. Kireci çözen asit, mermerin kendisini de çözer." },
        { strong: "Krem ve toz aşındırıcılar", text: "Tanecikli temizleyiciler ve sert ovma süngerleri cilayı çizer, yüzeyi donuklaştırır." },
        { strong: "Pas sökücü ve klozet temizleyiciler", text: "Bazıları hidroflorik asit içerir; bu asit mermerle birlikte granit ve kuvarsit dahil tüm doğal taşlara saldırır." },
        { strong: "Çamaşır suyunun sürekli kullanımı", text: "Ara sıra ve seyreltilmiş kullanım bazı lekelerde işe yarar, ancak günlük temizlik ürünü olarak kullanılmamalıdır." },
      ],
    },
    {
      type: "callout",
      eyebrow: "Güvenlik uyarısı",
      title: "Çamaşır suyu ile amonyağı asla karıştırmayın",
      body:
        "Leke çıkarırken farklı ürünleri art arda denemek cazip gelir, ama çamaşır suyu ile amonyağın karışımı zehirli bir gaz oluşturur. Bir ürünü denedikten sonra alanı bol suyla durulayın, kapalı alanda çalışıyorsanız havalandırın ve kimyasalları birbirine karıştırmayın.",
    },
    { type: "h2", text: "Mermerdeki iz leke mi, asit izi (aşınma) mı?" },
    {
      type: "p",
      text:
        "Leke çıkarmaya başlamadan önce sorunun ne olduğunu doğru teşhis etmek gerekir; çünkü ikisinin çözümü tamamen farklıdır. **Leke**, bir maddenin taşın gözeneklerine işlemesidir: yüzey parlak kalır ama altında koyu ya da renkli bir gölge görünür. **Asit izi (aşınma)** ise limon, sirke, şarap, domates ya da kireç çözücünün taşın yüzeyini kimyasal olarak yemesidir: iz genelde açık renkli, mat ve donuktur; parmağınızla dokunduğunuzda çevresinden biraz pürüzlü hissedilir.",
    },
    {
      type: "ul",
      items: [
        { strong: "Koyu, renkli, yüzey parlak", text: "Büyük olasılıkla leke. Lapa (poultice) yöntemiyle çekilir." },
        { strong: "Açık renkli, mat, parlaklık kaybolmuş", text: "Asit izi. Deterjanla çıkmaz; parlatma tozu ya da usta işi silim ve cila gerekir." },
        { strong: "Hem renkli hem mat", text: "Şarap ve meyve suyu gibi bazı maddeler hem leke hem aşınma bırakır. Önce lekeyi çekin, sonra matlığı parlatın." },
      ],
    },
    { type: "h2", text: "Mermer tezgahtaki leke nasıl çıkar?" },
    {
      type: "p",
      text:
        "Lekenin türü, hangi kimyasalın kullanılacağını belirler. Aşağıdaki tablo, ev ve mutfakta en sık karşılaşılan leke türleri için Natural Stone Institute'un önerdiği yöntemleri özetliyor. Her uygulamayı önce tezgahın görünmeyen bir köşesinde deneyin; özellikle hidrojen peroksit koyu renkli taşlarda rengi açabilir.",
    },
    {
      type: "table",
      headers: ["Leke türü", "Nasıl anlaşılır", "İlk müdahale", "Lapa (poultice) karışımı"],
      rows: [
        ["Yağ (sıvı yağ, tereyağı, kozmetik)", "Taşı koyulaştırır, kenarları dağınıktır", "Kâğıt havluyla emdirin, nötr deterjanla temizleyin", "Karbonat + su ya da emici toz + mineral terebentin (white spirit) veya aseton"],
        ["Kahve, çay, meyve, şarap (organik)", "Pembemsi kahverengi gölge", "Bekletmeden emdirin, su ve sabunla durulayın", "Emici toz + %12 hidrojen peroksit ve birkaç damla amonyak (ya da aseton)"],
        ["Pas (metal kutu, tencere dibi)", "Turuncu kahverengi, metal nesnenin şeklinde", "Metal nesneyi kaldırın, ovmayın", "Diyatome toprağı + taşa uygun pas sökücü; derin pas çoğu zaman uzman işidir"],
        ["Bakır ve bronz", "Yeşil ya da çamurlu kahverengi", "Kaynağı kaldırın", "Emici toz + amonyak"],
        ["Kireç ve su halkası", "Yüzeyde beyaz, kuru tortu", "Kuru, çok ince (0000) çelik yünle hafifçe parlatın", "Lapa gerekmez; asitli kireç çözücü kullanmayın"],
        ["Asit izi (limon, sirke)", "Mat, açık renkli, parlaklık yok", "Leke değildir, lapayla çıkmaz", "Mermer parlatma tozu; derin izde usta işi silim ve cila"],
      ],
    },
    { type: "h3", text: "Lapa (poultice) yöntemi adım adım nasıl uygulanır?" },
    {
      type: "p",
      text:
        "Lapa, lekeyi taşın içinden çözen bir sıvı ile bu sıvıyı geri emen beyaz bir tozun karışımıdır. Toz olarak kaolin, diyatome toprağı, talk ya da tebeşir tozu kullanılabilir; tozun yerine kimyasala batırılmış beyaz pamuk veya kâğıt havlu da iş görür. Önemli bir ayrıntı: asitli bir kimyasalla tebeşir tozu gibi kalsiyum karbonatlı tozlar birlikte kullanılmaz, birbirini nötrler.",
    },
    {
      type: "ol",
      items: [
        { strong: "Alanı temizleyin", text: "Lekeli bölgeyi su ve nötr deterjanla temizleyip kurulayın." },
        { strong: "Macunu hazırlayın", text: "Tozu leke türüne uygun kimyasalla karıştırıp fıstık ezmesi kıvamında bir macun yapın." },
        { strong: "Lekenin üzerine sürün", text: "Yaklaşık 0,5–1 cm kalınlıkta, lekenin birkaç santim dışına taşacak şekilde ahşap ya da plastik spatulayla yayın." },
        { strong: "Üzerini kapatın", text: "Streç filmle örtüp kenarlarını bantlayın; birkaç küçük delik açmak kurumayı yavaşça sağlar." },
        { strong: "Kurumasını bekleyin", text: "Genellikle 24–48 saat. Lapa kurudukça lekeyi taşın içinden kendine çeker." },
        { strong: "Kaldırın ve durulayın", text: "Kuruyan lapayı plastik spatulayla kaldırın, alanı saf suyla durulayıp kurulayın. Leke açıldıysa ama tamamen gitmediyse işlemi tekrarlayın." },
      ],
    },
    {
      type: "p",
      text:
        "İnatçı lekeler için işlem birkaç kez tekrarlanabilir. Derin pas lekeleri ve uzun süre beklemiş yağ lekeleri ise kalıcı olabilir; bu durumda bir taş restorasyon uzmanına danışmak, evde farklı kimyasallar denemekten daha güvenlidir.",
    },
    { type: "h2", text: "Mermer tezgaha emprenye ne sıklıkla yapılır?" },
    {
      type: "p",
      text:
        "Emprenye (sealer), taşın gözeneklerine nüfuz edip sıvıların içeri işlemesini yavaşlatan şeffaf bir koruyucudur. Emprenye taşı leke tutmaz hale getirmez, lekeye karşı daha dirençli yapar; asit izine karşı ise koruma sağlamaz, çünkü asit yüzeyin kendisiyle tepkimeye girer. Ne sıklıkla yapılacağı taşın gözenekliliğine, kullanılan ürüne ve tezgahın ne kadar kullanıldığına bağlıdır. Yoğun kullanılan mutfak tezgahlarında yaygın uygulama 6–12 ayda bir yenilemektir; en doğru aralığı ürünün üreticisi ve uygulayıcınız söyler. Mutfakta gıda ile temas eden yüzeyde zehirsiz, gıdaya uygun bir ürün seçin.",
    },
    {
      type: "p",
      text:
        "Emprenyenin zamanı geldi mi anlamak için **su damlası testi** yapın:",
    },
    {
      type: "ol",
      items: [
        { text: "Tezgahın en çok kullanılan yerine (evye çevresi, ocak yanı) bir yemek kaşığı kadar su dökün." },
        { text: "Yaklaşık 10–15 dakika bekleyin." },
        { text: "Su yüzeyde boncuk gibi duruyor ve altı koyulaşmıyorsa koruma yerinde demektir." },
        { text: "Su yayılıyor ya da altındaki taş koyulaşıyorsa emprenye zamanı gelmiştir. Koyulaşan alan kuruyunca eski rengine döner." },
      ],
    },
    {
      type: "p",
      text:
        "Emprenyeyi temiz ve tamamen kuru bir yüzeye, ürün talimatına göre ince bir kat halinde sürün; fazlasını süresi içinde silin. Fazla ürün yüzeyde yapışkan, puslu bir tabaka bırakır. Uygulamadan sonra ürünün önerdiği süre boyunca tezgahı ıslatmayın.",
    },
    { type: "h2", text: "Matlaşan mermer tezgah nasıl parlatılır?" },
    {
      type: "p",
      text:
        "Cilalı mermerdeki hafif asit izleri evde giderilebilir: alanı temiz suyla ıslatın, üzerine mermer parlatma tozu serpin ve nemli bir bezle ya da düşük devirli bir parlatma pediyle parlaklık geri gelene kadar ovun. Bu yöntem yalnızca yüzeysel izler içindir. İz derinse, tezgahın genelinde parlaklık kaybı varsa ya da yüzeyde çizikler biriktiyse iş artık bir ustanın işidir.",
    },
    {
      type: "p",
      text:
        "Profesyonel yenilemede yüzey kademeli olarak inceltilmiş elmas pedlerle silinir (honlama), ardından cilalanır. Mermerin büyük avantajı budur: doğru silim ile yıllar sonra bile neredeyse ilk günkü yüzeye dönebilir. Mat (honlu) mermer tercih etmek de bir seçenektir; honlu yüzeyde asit izleri cilalı yüzeydeki kadar göze batmaz. Yüzey işlemlerinin farkını [mermer işleme yöntemleri](/blog/mermer-tasarim-teknikleri-isleme-yontemleri) yazımızda anlattık.",
    },
    {
      type: "image",
      src: "/images/blog/yuzey-bakim-rehberi/overlay.webp",
      alt: "Cilalı mermer yüzey detayı",
      aspect: "1 / 1",
    },
    { type: "h2", text: "Porselen (sinterlenmiş) tezgah nasıl temizlenir?" },
    {
      type: "p",
      text:
        "Porselen tezgahlar (Dekton, Neolith, Laminam gibi sinterlenmiş yüzeyler) yüksek sıcaklıkta pişirildiği için camsılaşmış, gözeneği neredeyse kalmamış bir yapıya sahiptir. Bu yüzden leke içeri işlemez ve emprenye gerekmez. Günlük temizlik için su, sıradan bulaşık deterjanı ve yumuşak bir bez yeterlidir. Mermerin aksine porselen limon ve sirkeden etkilenmez; kireç tortusu için de üreticinin uygun bulduğu kireç çözücüler kullanılabilir.",
    },
    {
      type: "ul",
      items: [
        { strong: "Günlük", text: "Su ve deterjanla silin, durulayın. Parlak yüzeylerde kurulamak su izini önler." },
        { strong: "İnatçı kir ve yağ", text: "Krem temizleyici ya da yağ çözücü bir deterjan kullanılabilir; sonra bol suyla durulayın." },
        { strong: "Kireç", text: "Seyreltilmiş kireç çözücü kullanılabilir. Yine de her ürün için üreticinin temizlik kılavuzuna bakın." },
        { strong: "Kaçınılması gerekenler", text: "Hidroflorik asit içeren ürünler porselene de zarar verir. Kenara sert darbeden kaçının, kesme tahtası kullanın." },
        { strong: "Parlak ve mat yüzey farkı", text: "Cilalı (parlak) porselen parmak izi ve su lekesini daha çok gösterir; mat yüzey bu açıdan daha az dikkat ister." },
      ],
    },
    {
      type: "p",
      text:
        "Porselenin tek zayıf noktası kenar ve köşelerin sert darbeye karşı hassasiyetidir. Ağır bir tencerenin keskin kenara düşmesi küçük bir kopma yaratabilir; bu tür kopmalar renkli dolguyla onarılır, ama yüzey mermer gibi silinip yenilenemez. Porselen tezgahın diğer özellikleri ve fiyatları için [porselen mutfak tezgahı](/mutfak-tezgah-porselen) sayfamıza bakabilirsiniz.",
    },
    { type: "h2", text: "Kuvars ve granit tezgah bakımında fark var mı?" },
    {
      type: "p",
      text:
        "**Kuvars tezgah** (Çimstone, Belenco gibi), kuvars kırığının reçineyle bağlanmasıyla üretilir. Gözeneksizdir, emprenye istemez ve günlük temizliği porselen gibi su ve deterjanla yapılır. Fark reçinededir: doğrudan konan çok sıcak bir tencere reçineyi etkileyip iz bırakabilir, bu yüzden kuvars tezgahta nihale kullanmak şarttır. Fırın temizleyici gibi güçlü alkali ürünler ve sert çözücüler de reçineye zarar verebilir.",
    },
    {
      type: "p",
      text:
        "**Granit**, mermere göre çok daha sert ve aside dayanıklı bir doğal taştır; limon ya da sirke çoğu granitte mermerdeki gibi mat iz bırakmaz. Yine de doğal bir taş olduğu için bazı açık renkli granitler yağ lekesi tutabilir; su damlası testi granitte de emprenye ihtiyacını gösterir. Hidroflorik asitli pas sökücüler granite de zarar verir. Ayrıntılar için [granit tezgah rehberimize](/blog/granit-tezgah-rehberi) bakabilirsiniz.",
    },
    { type: "h2", text: "Tezgah malzemelerine göre bakım nasıl değişir?" },
    {
      type: "p",
      text:
        "Aşağıdaki tablo, dört yaygın tezgah malzemesinin bakım ihtiyacını yan yana gösteriyor. Değerler genel eğilimdir; seçtiğiniz taşın türü ve yüzey işlemi (cilalı, honlu) sonucu değiştirebilir.",
    },
    {
      type: "table",
      headers: ["Konu", "Mermer", "Granit", "Kuvars", "Porselen (sinterlenmiş)"],
      rows: [
        ["Günlük temizlik", "pH nötr temizleyici, su", "pH nötr temizleyici, su", "Su ve deterjan", "Su ve deterjan"],
        ["Limon, sirke", "Mat iz bırakır", "Genelde etkilenmez", "Kısa temasta etkilenmez", "Etkilenmez"],
        ["Kireç çözücü", "Kullanılmaz", "Önerilmez", "Üreticiye bakın", "Seyreltilmiş kullanılabilir"],
        ["Emprenye", "Gerekir, yaygın uygulama 6–12 ayda bir", "Taşa göre, su testine bakın", "Gerekmez", "Gerekmez"],
        ["Sıcak tencere", "Dayanır, nihale önerilir", "Dayanır, nihale önerilir", "Nihale şart", "Çok dayanıklı, nihale önerilir"],
        ["Yüzey yenileme", "Silim ve cila ile mümkün", "Silim ve cila ile mümkün", "Sınırlı", "Yüzey silinemez, kopma dolguyla onarılır"],
      ],
    },
    {
      type: "p",
      text:
        "Dört malzemeyi bakımın ötesinde sertlik, ısı ve fiyat açısından da karşılaştırmak isterseniz [tezgah malzemeleri karşılaştırması](/blog/tezgah-malzemeleri-karsilastirma) yazımız tam bunun için.",
    },
    { type: "h2", text: "Tezgahı uzun yıllar korumak için hangi alışkanlıklar işe yarar?" },
    {
      type: "ul",
      items: [
        { strong: "Kesme tahtası", text: "Hem mermeri çizilmeden hem de bıçağınızı porselende körelmekten korur." },
        { strong: "Bardak altlığı ve tepsi", text: "Yağ şişesi, sirke, şarap ve parfüm şişelerini doğrudan taşın üstünde bekletmeyin." },
        { strong: "Nihale", text: "Isıya dayanıklı yüzeylerde bile ani ısı farkı ve reçineli yüzeyler için en ucuz sigortadır." },
        { strong: "Hemen emdirme", text: "Dökülen şeyi silmek yerine bastırarak emdirin; mermerde ilk birkaç dakika belirleyicidir." },
        { strong: "Tek temizleyici", text: "Mutfakta mermer için ayrı, etiketli bir pH nötr temizleyici bulundurun; ev halkı yanlış şişeye uzanmasın." },
        { strong: "Yılda bir kontrol", text: "Su damlası testini takvime yazın; evye çevresi ve ocak yanı ilk yıpranan yerlerdir." },
      ],
    },
    { type: "h2", text: "Bakım derdi istemiyorsanız hangi tezgahı seçmelisiniz?" },
    {
      type: "p",
      text:
        "Bakım alışkanlığı, malzeme seçiminin en dürüst ölçüsüdür. Her gün limonla, salçayla çalışıyor ve emprenyeyi takip etmek istemiyorsanız porselen ya da kuvars size daha az dert çıkarır. Mermerin damarını ve zamanla oluşan patinasını seviyorsanız, biraz özenle mermer de mutfakta yıllarca kullanılır; üstelik yüzeyi yenilenebilir. İki malzemenin farkını ayrıntılı olarak [mermer ve porselen karşılaştırmamızda](/blog/mermer-vs-porselen) anlattık. Koleksiyonları görmek için [porselen yüzeyler](/urunler/porselen) ve [doğal mermer](/urunler/mermer) sayfalarına göz atabilirsiniz.",
    },
    {
      type: "callout",
      eyebrow: "Ücretsiz numune ve teklif",
      title: "Malzemeyi evinizde, kendi kullanımınızda deneyin",
      body:
        "Denizli'de 1994'ten beri tezgah üretiyoruz. Bir mermer ve bir porselen [numunesi isteyin](/numune-talep), üzerine limon damlatıp kahve dökerek farkı kendiniz görün. Ölçülerinizi gönderirseniz [ücretsiz teklif](/teklif) hazırlayalım. Sorularınız için: 0 258 372 22 50.",
    },
  ],
  faq: [
    {
      question: "Mermer tezgah neyle temizlenir?",
      answer:
        "Ilık su, pH nötr bir taş temizleyicisi ya da birkaç damla sıvı bulaşık deterjanı ve yumuşak bir bezle temizlenir. Ardından temiz suyla durulayıp kurulayın. Limon, sirke, kireç çözücü ve aşındırıcı krem kullanmayın.",
    },
    {
      question: "Mermere sirke ya da limon dökülürse ne olur?",
      answer:
        "Asit mermerin kalsitiyle tepkimeye girer ve cilalı yüzeyde mat, açık renkli bir iz bırakır. Bu iz leke değil yüzey aşınmasıdır; deterjanla çıkmaz. Hafif izler mermer parlatma tozuyla, derin izler usta işi silim ve cila ile giderilir.",
    },
    {
      question: "Mermerdeki yağ lekesi nasıl çıkar?",
      answer:
        "Karbonat ve su ya da emici bir toz ile white spirit (mineral terebentin) veya asetonla hazırlanan lapa lekenin üzerine 0,5–1 cm kalınlıkta sürülür, streç filmle kapatılır ve 24–48 saat kurumaya bırakılır. Kuruyan lapa lekeyi çeker; gerekirse işlem tekrarlanır.",
    },
    {
      question: "Mermer tezgaha ne sıklıkla emprenye yapılmalı?",
      answer:
        "Taşa, ürüne ve kullanıma göre değişir; yoğun kullanılan mutfak tezgahlarında yaygın uygulama 6–12 ayda birdir. Su damlası testinde su 10–15 dakika içinde taşı koyulaştırıyorsa emprenye zamanı gelmiştir.",
    },
    {
      question: "Porselen tezgaha kireç çözücü kullanılır mı?",
      answer:
        "Porselen (sinterlenmiş yüzey) asitten etkilenmediği için seyreltilmiş kireç çözücüler genelde kullanılabilir. Hidroflorik asit içeren ürünlerden kaçının ve her zaman yüzey üreticisinin temizlik kılavuzuna bakın. Porselen emprenye gerektirmez.",
    },
    {
      question: "Matlaşan mermer tezgah tekrar parlatılabilir mi?",
      answer:
        "Evet. Mermerin avantajlarından biri yüzeyinin yenilenebilmesidir. Hafif matlıklar parlatma tozuyla giderilir; genel matlaşma ve çiziklerde usta, yüzeyi elmas pedlerle silip yeniden cilalar.",
    },
  ],
  references: [
    { label: "Natural Stone Institute – Care & Cleaning", url: "https://www.naturalstoneinstitute.org/consumers/care/" },
    { label: "Natural Stone Institute – Stain Removal", url: "https://www.naturalstoneinstitute.org/consumers/stains/" },
    { label: "Kalsit – Vikipedi", url: "https://tr.wikipedia.org/wiki/Kalsit" },
  ],
};
