import type { BlogGuide } from "../types";
import { meta } from "./mermer-atolyesi-surdurulebilir-uretim.meta";

export const guide: BlogGuide = {
  post: meta,
  content: [
    {
      type: "lead",
      text:
        "Bir mermer atölyesinde sürdürülebilir üretim üç konuya dayanır: kesimde çıkan tozun ve çamurun yönetimi, kesim suyunun tekrar kullanılması ve plakadan çıkan firenin azaltılması. Bunların çoğu pahalı sistemlerden önce iyi planlamayla başlar; doğru ölçü ve akıllı kesim planı hem atığı hem maliyeti düşürür. Aşağıda sektörde yaygın uygulamaları ve müşteri olarak neye bakabileceğinizi anlatıyoruz.",
    },
    {
      type: "image",
      src: "/images/blog/mermer-atolyesi-surdurulebilir-uretim/main.webp",
      alt: "Mermer atölyesinde ıslak kesim yapılan çalışma alanı",
      aspect: "4 / 5",
    },
    { type: "h2", text: "Mermer atölyesi ile mermer fabrikası arasındaki fark ne?" },
    {
      type: "p",
      text:
        "Mermer fabrikası genelde bloğu plakaya çeviren, katrak ve blok kesme makineleriyle seri üretim yapan tesistir. Mermer atölyesi ise bu plakaları alıp ölçüye göre işler: mutfak tezgahı, banyo tezgahı, basamak, şömine, duvar kaplaması gibi projeye özel parçalar üretir. Atık türleri iki yerde de benzer olsa da ölçek farklıdır. Fabrikada en büyük konu blok kesimindeki su ve çamur iken, atölyede ölçüye kesimde çıkan fire ve toz öne çıkar. Mermerin bloktan bitmiş ürüne nasıl geldiğini [mermer işleme yöntemleri rehberimizde](/blog/mermer-tasarim-teknikleri-isleme-yontemleri) adım adım anlattık.",
    },
    { type: "h2", text: "Mermer atölyesinde hangi atıklar oluşur?" },
    {
      type: "table",
      headers: ["Atık", "Nerede oluşur", "Nasıl azaltılır ya da değerlendirilir"],
      rows: [
        ["Mermer tozu ve çamuru", "Kesim, kalibrasyon, cila ve CNC işlemede suyla karışarak", "Çöktürme ve filtreleme ile sudan ayrılır; susuzlaştırılmış çamur dolgu ve katkı malzemesi olarak değerlendirilebilir"],
        ["Kesim suyu", "Islak kesim yapan tüm makinelerde", "Kapalı devre sistemde arıtılıp tekrar kesime gönderilir"],
        ["Plaka artıkları (fire)", "Tezgah ve kaplama parçaları kesildikten sonra kalan bölümler", "Kesim planıyla azaltılır; uygun boydaki parçalar küçük işlerde kullanılır"],
        ["Kırık ve kusurlu parçalar", "Taşıma, kesim ya da montaj sırasında", "Doğru taşıma ve sehpa düzeni, fileleme; küçük parçalar mozaik veya kırma taş olarak"],
        ["Waterjet aşındırıcısı", "Su jeti kesiminde suya karışan aşındırıcı kum", "Çöktürme tankında toplanır; sistemine göre bir kısmı yeniden kullanılabilir"],
        ["Ambalaj", "Kasa, köpük, streç", "Ahşap kasaların tekrar kullanımı, ayrı toplama"],
      ],
    },
    { type: "h2", text: "Mermer tozu ne işe yarar, nasıl değerlendirilir?" },
    {
      type: "p",
      text:
        "Mermer büyük oranda kalsiyum karbonattan oluşur. Kesim sırasında çıkan ince toz suyla karışıp çamur haline gelir. Bu çamur kontrolsüz biçimde araziye ya da dereye bırakıldığında toprağın geçirgenliğini bozar, suyu bulandırır. Oysa susuzlaştırılmış mermer tozu, kalsiyum karbonat içeren bir hammadde olarak birçok alanda kullanılabilir.",
    },
    {
      type: "ul",
      items: [
        { strong: "Yapı malzemeleri", text: "Çimento, beton ve harç üretiminde katkı ya da dolgu malzemesi olarak kullanımı üzerine çok sayıda araştırma ve uygulama var." },
        { strong: "Dolgu sanayii", text: "Boya, plastik ve benzeri ürünlerde kalsiyum karbonat dolgu olarak değerlendirilebilir; bunun için tozun saflığı ve tane boyu önemlidir." },
        { strong: "Kompozit ürünler", text: "Mermer tozu reçineyle karıştırılarak dökme lavabo ve tezgah gibi ürünlerde (mermerit) kullanılır." },
        { strong: "Zemin ve dolgu", text: "Uygun şartlarda ve yerel mevzuata uygun olarak dolgu malzemesi olarak kullanılabilir." },
      ],
    },
    {
      type: "p",
      text:
        "Burada ayrım önemli: mermer tozu ile granit ya da kuvars tozu aynı şey değildir. Granit ve özellikle kuvars kompozit, kristal silika içerir; bu tozlar hem farklı değerlendirilir hem de çalışan sağlığı açısından daha sıkı önlem gerektirir.",
    },
    { type: "h2", text: "Kesim suyu nasıl geri kazanılır?" },
    {
      type: "p",
      text:
        "Taş kesimi ıslak yapılır; su hem elmas diski soğutur hem de tozu bağlar. Bu suyu her seferinde şebekeden alıp atmak hem pahalıdır hem de çamurun dışarı taşınması anlamına gelir. Yaygın çözüm kapalı devre su sistemidir.",
    },
    {
      type: "ol",
      items: [
        { strong: "Toplama", text: "Makinelerden gelen çamurlu su kanallarla bir toplama havuzuna ya da tankına gider." },
        { strong: "Çöktürme", text: "Su dinlendirilir; gerekirse çökelmeyi hızlandıran kimyasallar eklenir ve katı parçalar dibe çöker." },
        { strong: "Filtreleme", text: "Filtre pres gibi sistemler çamuru sıkıştırıp kek haline getirir ve suyu ayırır." },
        { strong: "Tekrar kullanım", text: "Berraklaşan su yeniden kesim makinelerine pompalanır; dışarıdan yalnızca buharlaşan ve çamurla giden kadar su eklenir." },
        { strong: "Kekin yönetimi", text: "Susuzlaştırılmış kek, mevzuata uygun şekilde depolanır, değerlendirilir ya da bertaraf edilir." },
      ],
    },
    {
      type: "p",
      text:
        "Temiz kesim suyu sadece çevre için değil, işin kalitesi için de önemlidir. İçinde ince taneler dolaşan su elmas diski ve waterjet nozulunu daha çabuk aşındırır, cilalı yüzeyde çizik riskini artırır.",
    },
    {
      type: "imageQuote",
      src: "/images/blog/mermer-atolyesi-surdurulebilir-uretim/dark-bg.webp",
      alt: "Taş kesiminde kullanılan suyun geri kazanımı",
      quote: "En ucuz atık, hiç oluşmayan atıktır: iyi bir kesim planı arıtma tesisinden önce gelir.",
    },
    { type: "h2", text: "Waterjet kesim daha az atık mı çıkarır?" },
    {
      type: "p",
      text:
        "Waterjet, yüksek basınçlı su ve aşındırıcıyla keser. Kesim payı (kerf) disk testereye göre çok daha dardır, bu yüzden aynı plakadan daha fazla parça çıkabilir. Kavisli ve iç içe geçen parçalar plaka üzerinde birbirine çok yakın yerleştirilebilir; disk testereyle bu mümkün değildir. Isı oluşturmadığı için taşta mikro çatlak oluşmaz, bu da kesim sonrası kırılan parça sayısını azaltır.",
    },
    {
      type: "p",
      text:
        "Öte yandan waterjet'in de kendi atığı vardır: kullanılan aşındırıcı kum ve onunla karışan taş tozu. Bu karışım tankta toplanır ve diğer çamurlar gibi yönetilmelidir. Yani waterjet atığı sıfırlamaz, ama doğru işlerde kullanıldığında fireyi belirgin şekilde azaltır. Hangi işlerde öne çıktığını [waterjet kesim sayfamızda](/hizmetler/waterjet-kesim) bulabilirsiniz.",
    },
    { type: "h2", text: "Mermer atölyesinde fire nasıl azaltılır?" },
    {
      type: "p",
      text:
        "Bir plaka mermer, granit ya da porselen yüzey uzun bir yolculuktan geçer: ocak, blok kesimi, taşıma, yüzey işlemi. Bu plakanın büyük bir bölümünün kesimden sonra artık olarak kalması, bütün bu emeğin ve enerjinin boşa gitmesi demektir. Fireyi azaltmanın yolları çoğu zaman basittir:",
    },
    {
      type: "ul",
      items: [
        { strong: "Doğru ölçü", text: "[Dijital röleve](/hizmetler/dijital-roleve) ile alınan gerçek ölçü, sahada uymayan parçanın yeniden kesilmesini önler. Yanlış ölçü, atölyedeki en pahalı firedir." },
        { strong: "Kesim planı (yerleşim)", text: "Parçaların plaka üzerine çizim programında yerleştirilmesi, artık alanı küçültür. Damar yönü ve plakadaki kusurlu bölgeler de bu planda dikkate alınır." },
        { strong: "Doğru makine", text: "Düz kesimler köprü kesmede, kavisli ve iç köşeli parçalar waterjet'te, oyuk ve profiller CNC'de yapılınca her parça en az kayıpla çıkar. Makinelerin listesi [makine parkuru sayfamızda](/makine-parkuru)." },
        { strong: "Artık parçaların kullanımı", text: "Uygun boydaki artıklar süpürgelik, eşik, denizlik, niş rafı, lavabo arkası ya da küçük sehpa gibi işlerde değerlendirilebilir." },
        { strong: "Güvenli taşıma", text: "Plakaların dik sehpalarda taşınması ve kırılgan taşlarda arka file kullanımı, kırılan parça sayısını azaltır." },
      ],
    },
    {
      type: "image",
      src: "/images/blog/mermer-atolyesi-surdurulebilir-uretim/main-2.webp",
      alt: "CNC ile plaka üzerinde planlanmış kesim",
      aspect: "4 / 5",
    },
    { type: "h2", text: "Atölyede enerji tüketimi nasıl düşürülür?" },
    {
      type: "p",
      text:
        "Taş işleme elektrik yoğun bir iştir: kesim motorları, waterjet pompası, su sirkülasyon pompaları ve kompresörler gün boyu çalışır. Enerji tasarrufu da büyük yatırımlardan önce işletme alışkanlıklarıyla başlar.",
    },
    {
      type: "ul",
      items: [
        { strong: "Doğru takım ve parametre", text: "Taşın sertliğine uygun elmas disk ya da uç seçmek ve kesme hızını buna göre ayarlamak, hem enerjiyi hem takım aşınmasını azaltır. Körelmiş bir disk daha çok güç çeker ve kenarda kırık bırakır." },
        { strong: "Boşta çalışmayı azaltmak", text: "İşler gruplanarak makinelerin gereksiz yere açık beklemesi önlenir." },
        { strong: "Düzenli bakım", text: "Kaçak yapan hava hatları, aşınmış nozullar ve tıkalı filtreler fark edilmeden enerji tüketir." },
        { strong: "Tek seferde doğru kesim", text: "Yeniden kesilen her parça, aynı enerjinin ikinci kez harcanması demektir. Doğru ölçü burada da en büyük tasarruftur." },
      ],
    },
    { type: "h2", text: "Taş tozu çalışan sağlığını nasıl etkiler?" },
    {
      type: "p",
      text:
        "Sürdürülebilirlik sadece çevre değil, atölyede çalışan insanlar demektir. Taş kesiminde çıkan ince toz solunduğunda akciğere zarar verebilir. Risk malzemeye göre değişir: mermer ağırlıklı olarak kalsiyum karbonattır, granit kristal silika içerir, kuvars kompozit ise çok yüksek oranda kristal silika içerir. Kristal silika tozu uzun süre solunduğunda silikoza yol açabilir.",
    },
    {
      type: "p",
      text:
        "Temel önlemler bellidir: kesim ve taşlamayı ıslak yapmak, toz emiş sistemleri kullanmak, kuru kesimden kaçınmak, uygun solunum koruyucu kullanmak ve çalışma alanını kuru süpürme yerine ıslak yöntemle temizlemek. Islak kesim ve kapalı devre su sistemi bu yüzden hem çevre hem sağlık açısından aynı hedefe hizmet eder.",
    },
    { type: "h2", text: "Malzeme seçimi sürdürülebilirliği etkiler mi?" },
    {
      type: "p",
      text:
        "Etkiler, ama tek bir 'en yeşil' malzeme yoktur. Bir yüzeyin çevresel yükünü belirleyen en büyük etkenlerden biri ömrüdür. Doğru seçilmiş, doğru uygulanmış ve düzenli bakılan bir tezgah ya da kaplama onlarca yıl kullanılır; yanlış yere konduğu için birkaç yılda değiştirilen bir yüzey ise ne kadar 'doğal' olursa olsun israftır. Mutfakta asit ve leke riski yüksekse porselen, salon duvarında ya da şöminede doğal mermer daha uzun ömürlü bir seçim olabilir. Taşın üretildiği yere yakın çalışmak, örneğin Denizli gibi taş bölgelerinde yerel taş kullanmak da taşıma mesafesini kısaltır.",
    },
    { type: "h2", text: "Müşteri olarak atölyeye neler sorabilirsiniz?" },
    {
      type: "ol",
      items: [
        { text: "Ölçü nasıl alınıyor, dijital röleve yapılıyor mu?" },
        { text: "Kesim planını ve plakadaki yerleşimi görebilir miyim?" },
        { text: "Benim işimden kalan artık parçalar başka bir yerde (süpürgelik, raf, denizlik) kullanılabilir mi?" },
        { text: "Kesim ıslak mı yapılıyor, toz kontrolü nasıl sağlanıyor?" },
        { text: "Seçtiğim malzeme kullanacağım alana uygun mu, bakımı ne gerektiriyor?" },
      ],
    },
    {
      type: "p",
      text:
        "YAPIGRANİT olarak Denizli'deki tesisimizde köprü kesme, 5 eksen CNC ve waterjet ile çalışıyoruz. Kesim planını işin ölçüsüne ve plakaya göre bu makinelere dağıtmak, aynı plakadan daha fazla parça çıkarmanın ve fireyi azaltmanın en somut yolu.",
    },
    {
      type: "image",
      src: "/images/blog/mermer-atolyesi-surdurulebilir-uretim/gallery-1.webp",
      alt: "Düzenli ve temiz bir doğal taş atölyesi",
      aspect: "3 / 2",
      bleed: true,
    },
    {
      type: "callout",
      eyebrow: "Projenizi planlayalım",
      title: "Doğru ölçü, akıllı kesim planı, daha az fire",
      body: "Tezgah, kaplama ya da basamak projenizin ölçüsünü paylaşın; uygun malzemeyi ve kesim planını birlikte çıkaralım. [Ücretsiz teklif alın](/teklif), malzemeyi elinizde görmek için [numune isteyin](/numune-talep) ya da 0 258 372 22 50'yi arayın.",
    },
  ],
  faq: [
    {
      question: "Mermer atölyesi ne iş yapar?",
      answer:
        "Mermer atölyesi, fabrikadan gelen plakaları projeye göre işler: ölçü alır, keser, yüzey ve kenar işlemlerini yapar, evye ve ocak oyuklarını açar ve montaja hazırlar. Mutfak ve banyo tezgahı, basamak, şömine ve duvar kaplaması tipik işleridir.",
    },
    {
      question: "Mermer tozu nerelerde kullanılır?",
      answer:
        "Mermer tozu büyük oranda kalsiyum karbonattır. Susuzlaştırıldıktan sonra çimento, beton ve harçta katkı ya da dolgu olarak, boya ve plastik gibi sanayilerde dolgu malzemesi olarak ve reçineyle karıştırılarak dökme lavabo ve tezgah üretiminde kullanılabilir.",
    },
    {
      question: "Mermer kesiminde kullanılan su geri kazanılabilir mi?",
      answer:
        "Evet. Kapalı devre sistemlerde çamurlu su toplanır, çöktürülür ve filtre pres gibi sistemlerle çamurdan ayrılır. Berraklaşan su tekrar kesim makinelerine gönderilir; dışarıdan yalnızca kaybolan kadar su eklenir.",
    },
    {
      question: "Waterjet kesim daha az fire mi verir?",
      answer:
        "Genellikle evet. Waterjet'in kesim payı disk testereden çok daha dardır ve kavisli parçalar plaka üzerinde birbirine yakın yerleştirilebilir. Isı oluşturmadığı için mikro çatlak riski de düşer. Ancak kullanılan aşındırıcı kum ve taş tozu karışımı ayrıca yönetilmesi gereken bir atıktır.",
    },
    {
      question: "Taş kesimi sağlığa zararlı mı?",
      answer:
        "Kuru kesimde çıkan ince toz solunduğunda akciğere zarar verebilir. Granit ve özellikle kuvars kompozit kristal silika içerdiği için risk daha yüksektir; uzun süreli maruziyet silikoza yol açabilir. Islak kesim, toz emişi ve uygun solunum koruyucu temel önlemlerdir.",
    },
  ],
  references: [
    { label: "OSHA: Crystalline Silica", url: "https://www.osha.gov/silica-crystalline" },
  ],
};
