import type { BlogGuide } from "../types";
import { meta } from "./waterfall-tasarim-akiskan-yuzeyler.meta";

export const guide: BlogGuide = {
  post: meta,
  content: [
    {
      type: "lead",
      text:
        "Waterfall tezgah (şelale tezgah), tezgah tablasının kenarda bitmek yerine 90 derecelik bir dönüşle yere kadar inmesi ve dolabın yanını aynı taşla kaplamasıdır. Üst tabla ile dikey yan parça, kenarları 45 derece açıyla kesilip birleştirilir (mitre birleşim); böylece köşede derz çizgisi neredeyse görünmez ve damar üstten aşağıya kesintisiz akıyormuş gibi durur. En çok mutfak adalarında, porselen, kuvars ve mermer gibi damarlı yüzeylerle uygulanır.",
    },
    {
      type: "image",
      src: "/images/blog/waterfall-tasarim-akiskan-yuzeyler/main.webp",
      alt: "Waterfall (şelale) mutfak adası tezgahı",
      aspect: "4 / 5",
    },
    { type: "h2", text: "Waterfall ne demek, şelale tezgah nasıl görünür?" },
    {
      type: "p",
      text:
        "İngilizce \"waterfall\" şelale demektir. Tezgahın yüzeyi bir su gibi kenardan aşağı döküldüğü için bu adı alır. Klasik bir mutfak adasında tezgah tablası dolabın üstüne oturur, dolap yanları ahşap ya da lake kalır. Waterfall tasarımda ise taş, adanın bir ya da iki yanından yere kadar iner. Ada artık bir mobilya değil, tek parça bir taş kütlesi gibi algılanır.",
    },
    {
      type: "p",
      text:
        "Uygulama tek yanlı (adanın bir ucu), çift yanlı (iki uç) ya da üç yüzlü (iki yan ve ön yüz) olabilir. Tezgah arası (backsplash) da aynı malzemeyle kaplanırsa mutfakta güçlü bir bütünlük oluşur. YAPIGRANİT'in [mutfak tezgahı hizmetleri](/hizmetler/mutfak-tezgahi) arasında waterfall ada tasarımı da yer alıyor.",
    },
    { type: "h3", text: "Waterfall tezgahın parçaları" },
    {
      type: "ul",
      items: [
        { strong: "Üst tabla", text: "Yatay çalışma yüzeyi; evye ve ocak oyması burada yapılır." },
        { strong: "Yan ayak (dikey panel)", text: "Tabladan yere inen parça; dolabın yanını kapatır, tezgahı taşımaz, dolaba ve zemine sabitlenir." },
        { strong: "45° birleşim (mitre)", text: "Tabla ve yan ayağın birleştiği köşe; iki parça da 45 derece kesilir." },
        { strong: "Ön panel (isteğe bağlı)", text: "Adanın önünü kaplayan dikey parça; üç yüzlü waterfall'da kullanılır." },
      ],
    },
    { type: "h2", text: "45 derece birleşim (mitre) nedir, neden önemlidir?" },
    {
      type: "p",
      text:
        "İki taş parçayı dik açıyla birleştirmenin iki yolu vardır. Birincisi düz birleşimdir: dikey parça tablanın altına ya da yanına yaslanır ve köşede bir parçanın kesik kenarı açıkta kalır. İkincisi **mitre birleşimdir**: iki parçanın kenarı da 45 derece açıyla kesilir, birleşince 90 derecelik keskin bir köşe oluşur ve kesik kenar hiç görünmez. Waterfall tezgahı sıradan bir ada kaplamasından ayıran şey bu detaydır.",
    },
    {
      type: "p",
      text:
        "Mitre birleşimin asıl zorluğu hassasiyettir. Açıda birkaç derecelik ya da kesimde milimetrik bir sapma, köşede açıklık veya kademe olarak hemen gözükür. Bu nedenle kesim, eğik kesim yapabilen köprü kesme makinesi ya da [5 eksen CNC](/hizmetler/bes-eksen-cnc) ile yapılır. Parçalar renk uyumlu epoksi yapıştırıcıyla birleştirilir, gönyesi kontrol edilerek sıkıştırılır ve yapıştırıcı kürlendikten sonra köşe hafifçe pahlanıp silinir. Bitmiş birleşimde ince bir saç çizgisinden fazlası görünmemelidir.",
    },
    {
      type: "p",
      text:
        "Mitre birleşim kalınlık illüzyonu için de kullanılır: 12 mm porselen tablanın ön kenarına 45 derece birleşimle bir şerit eklenerek tezgah 4–6 cm kalınlığında, masif bir blok gibi gösterilebilir. Yüzeyi baskılı porselende kenar kesildiğinde gövde rengi görünür; mitre birleşim bu kenarı da saklar.",
    },
    { type: "h2", text: "Waterfall tezgahta damar devamlılığı nasıl sağlanır?" },
    {
      type: "p",
      text:
        "Waterfall tasarımın etkisi, tabladaki damarın köşeden dönüp yan ayakta devam etmesine bağlıdır. Bunun için tabla ve yan ayak aynı plakadan, yan yana duran bölgelerden kesilir. Kesim planı (nesting), plaka üzerinde damarın nereden döneceği hesaplanarak hazırlanır; plakayı tam ölçekli görmeden kesime başlanmaz.",
    },
    {
      type: "ol",
      items: [
        { strong: "Ölçü ve röleve", text: "Ada dolabı monte edildikten sonra kesin ölçü alınır. Zemin terazisi ve dolap gönyesi kontrol edilir." },
        { strong: "Plaka seçimi", text: "Damarın yönü ve yoğunluğu, adanın uzunluğuna göre seçilir." },
        { strong: "Kesim planı", text: "Tabla ve yan ayaklar, damar köşede birleşecek şekilde plaka üzerine yerleştirilir." },
        { strong: "Bookmatch (gerekirse)", text: "Ada tek plakadan uzunsa, ardışık iki plaka aynalanarak simetrik desen elde edilir." },
        { strong: "Kesim ve birleşim", text: "45 derece kesim, epoksiyle birleşim, kürlenme ve köşe silimi." },
        { strong: "Montaj", text: "Yan ayak zemine sabitlenir, tabla dolaba oturtulur, derzler renk uyumlu dolguyla kapatılır." },
      ],
    },
    {
      type: "p",
      text:
        "Aynalı desen tekniğinin ayrıntıları için [bookmatch nedir](/blog/bookmatch-doganin-senfonisi) yazısına bakabilirsiniz. Denizli'de uyguladığımız [Dekton Kairos mutfak projesinde](/projeler/dekton-kairos-mutfak) tezgah ve tezgah arasında 3 plaka boyunca damar devamlılığı gözetildi; waterfall adalarda da aynı planlama yapılır.",
    },
    {
      type: "imageQuote",
      src: "/images/blog/waterfall-tasarim-akiskan-yuzeyler/dark-bg.webp",
      alt: "Waterfall tezgahta kesintisiz damar akışı",
      quote: "Waterfall tezgahta kaliteyi köşedeki o ince çizgi belirler.",
    },
    { type: "h2", text: "Waterfall tezgah için hangi malzeme seçilmeli?" },
    {
      type: "p",
      text:
        "Waterfall her malzemeyle yapılabilir, ama malzemenin ağırlığı, plaka ebadı ve damar karakteri sonucu doğrudan etkiler.",
    },
    {
      type: "table",
      headers: ["Malzeme", "Damar devamlılığı", "Ağırlık ve ebat", "Dikkat edilecekler"],
      rows: [
        ["Porselen (sinterlenmiş yüzey)", "Çok iyi; bookmatch seriler var", "Hafif (12 mm ≈ 30 kg/m²), 320 × 160 cm'e kadar", "Kenar darbeye hassas; baskılı serilerde mitre şart"],
        ["Kuvars", "İyi; desen daha homojen", "Orta; plaka ebadı markaya göre", "Doğrudan güneşte renk değişimi olabilir, iç mekan için"],
        ["Doğal mermer", "Eşsiz ama plakaya bağlı", "Ağır (2 cm ≈ 54 kg/m²)", "Aside hassas; tabla ve yan ayak aynı bloktan seçilmeli"],
        ["Granit", "Desen tanecikli, damar takibi daha kolay", "Ağır; çok sert ve dayanıklı", "Renk seçeneği daha sınırlı"],
      ],
    },
    {
      type: "p",
      text:
        "Büyük ebatlı porselen, hafifliği ve az derzle uzun adaları tek parça geçebilmesi nedeniyle waterfall'da en sık tercih edilen yüzeydir. Dekton, Neolith, Laminam gibi markaların bookmatch serileri damar devamlılığını kolaylaştırır. Biricik bir görünüm isteyenler ise [doğal mermer](/urunler/mermer) plakalarını yerinde görüp seçer. Malzemeleri genel olarak kıyaslamak isterseniz [mermer ve porselen farkı](/blog/mermer-vs-porselen) yazısı işinize yarar.",
    },
    { type: "h2", text: "Waterfall ada tasarlarken hangi ölçü ve detaylara dikkat etmeli?" },
    {
      type: "ul",
      items: [
        { strong: "Ada boyu", text: "Plaka ebadını aşan adalarda tabla ek gerektirir; ek yeri ocak ya da evye hizasına denk getirilirse göze batmaz." },
        { strong: "Zemin teması", text: "Yan ayak zemine 2–3 mm boşlukla oturtulup silikonla kapatılır; paspas suyu ve zemin hareketi taşa zarar vermez." },
        { strong: "Zemin terazisi", text: "Eğik zeminde yan ayağın alt kenarı zemine göre kesilir; aksi halde köşede açıklık oluşur." },
        { strong: "Bar çıkması", text: "Oturma alanı için tabla dolaptan taşırılıyorsa, waterfall yan ayak bu çıkmayı taşıyan doğal bir destek olur." },
        { strong: "Priz ve elektrik", text: "Yan ayakta priz isteniyorsa yeri kesimden önce belirlenmelidir; sonradan delmek riskli ve görünür olur." },
        { strong: "Kenar profili", text: "Keskin köşe dramatik durur ama darbeye açıktır; 1–2 mm pah hem güvenlik hem dayanıklılık sağlar." },
      ],
    },
    {
      type: "image",
      src: "/images/blog/waterfall-tasarim-akiskan-yuzeyler/overlay.webp",
      alt: "Waterfall tezgahta 45 derece birleşim ve malzeme detayı",
      aspect: "1 / 1",
    },
    { type: "h2", text: "Waterfall tezgah nasıl üretilir ve monte edilir?" },
    {
      type: "p",
      text:
        "Waterfall, standart tezgaha göre daha fazla kesim, daha uzun atölye süresi ve daha hassas montaj ister. Biz süreci dijital röleveyle başlatıyoruz; ölçüler doğrudan kesim makinesine aktarıldığı için elle ölçüm hataları ortadan kalkar. Kesimlerde su jeti ısı oluşturmadan çalıştığı için porselen ve mermerde mikro çatlak riski azalır; 45 derece kenarlar ise 5 eksen CNC ve köprü kesme makinesinde açılır. Makine altyapımızı [makine parkuru](/makine-parkuru) sayfasında görebilirsiniz.",
    },
    {
      type: "p",
      text:
        "Montajda önce ada dolabının terazisi ve gönyesi kontrol edilir, yan ayaklar yerleştirilir, sonra tabla oturtulup birleşim noktaları yapıştırılır. Ağır mermer ve granit adalarda tablanın dolap tarafından desteklenmesi, yan ayağın yalnızca taşıyıcı değil dengeleyici bir parça olarak çalışması önemlidir.",
    },
    { type: "h2", text: "Waterfall tasarım yalnızca mutfak adasında mı kullanılır?" },
    {
      type: "p",
      text:
        "Hayır. Aynı 45 derece birleşim mantığı banyo lavabo tezgahlarında, TV ünitelerinde, yemek ve sehpa masalarında, resepsiyon bankolarında ve bar tezgahlarında da kullanılır. Banyoda tezgahın yere kadar inmesi, asma dolapla birlikte havada duran hafif bir görünüm yaratır; ıslak hacimde porselen ya da emprenyeli honlu mermer doğru seçimdir. Masa ve sehpada ise yan ayaklar taşıyıcı olduğu için kalınlık ve yapıştırma detayı daha da önem kazanır; ince porselen levhalar çoğu zaman alttan bir çelik ya da kompozit karkasla desteklenir. Ticari mekanlarda, örneğin otel lobisi ya da kafe bankosunda, waterfall yan yüzler darbeye ve tekmeye en çok maruz kalan yerler olduğundan kenarlarda hafif pah ve dayanıklı bir yüzey tercih edilmelidir.",
    },
    { type: "h2", text: "Waterfall tezgah fiyatı neye göre değişir?" },
    {
      type: "p",
      text:
        "Waterfall, aynı malzemeden düz bir tezgaha göre daha fazla metrekare taş (yan ayaklar da hesaba girer), daha fazla kesim ve 45 derece birleşim işçiliği gerektirir. Sitemizdeki porselen tezgah fiyat tablosunda waterfall uygulaması premium segmentte yer alır: 320 × 160 cm, 20 mm ve bookmatch seçenekli büyük ebat porselende 2026 tahmini aralık ₺7.500–₺12.000/m² (KDV hariç, bilgi amaçlı; net fiyat ölçü ve markaya göre değişir). Ayrıntı için [porselen mutfak tezgahı](/mutfak-tezgah-porselen) sayfasına bakabilirsiniz.",
    },
    {
      type: "callout",
      eyebrow: "Waterfall ada planlıyor musunuz?",
      title: "Ölçünüzü gönderin, damar planını birlikte yapalım",
      body:
        "Denizli'deki atölyemizde waterfall adaları 45 derece birleşim ve damar devamlılığıyla üretiyoruz. Ada ölçülerinizle [ücretsiz teklif](/teklif) isteyin ya da malzemeyi görmek için [ücretsiz numune](/numune-talep) talep edin. Telefon: 0 258 372 22 50.",
    },
  ],
  faq: [
    {
      question: "Waterfall tezgah nedir?",
      answer:
        "Waterfall (şelale) tezgah, tezgah tablasının kenarda bitmeyip aynı malzemeyle yere kadar inmesi ve dolabın yanını kaplamasıdır. Tabla ve yan parça 45 derece açıyla kesilip birleştirilir, böylece köşede derz neredeyse görünmez. Genellikle mutfak adalarında uygulanır.",
    },
    {
      question: "Waterfall nedir, ne anlama gelir?",
      answer:
        "Waterfall İngilizcede şelale demektir. Mutfak ve mobilya tasarımında, yüzeyin bir şelale gibi kenardan aşağıya kesintisiz devam ettiği uygulamaları anlatır. Türkçede şelale tezgah ya da şelale ada olarak da geçer.",
    },
    {
      question: "45 derece birleşim (mitre) nasıl yapılır?",
      answer:
        "Birleşecek iki parçanın kenarı da 45 derece açıyla kesilir, renk uyumlu epoksiyle yapıştırılıp gönyesinde sıkıştırılır. Yapıştırıcı kürlendikten sonra köşe hafif pahlanıp silinir. Hassas açı için köprü kesme makinesi ya da 5 eksen CNC kullanılır.",
    },
    {
      question: "Waterfall tezgah için en iyi malzeme hangisi?",
      answer:
        "Büyük ebatlı porselen hafif, aside ve lekeye dayanıklı olduğu ve bookmatch serileri bulunduğu için en çok tercih edilen malzemedir. Kuvars homojen bir görünüm verir. Doğal mermer en etkileyici damar akışını sunar ama ağırdır ve asitlere karşı bakım ister.",
    },
    {
      question: "Waterfall tezgahta damarlar birbirini takip eder mi?",
      answer:
        "Tabla ve yan ayak aynı plakadan, yan yana bölgelerden kesilirse damar köşeden dönüp aşağıda devam eder. Bunun için kesimden önce plaka üzerinde bir kesim planı hazırlanır. Ada tek plakadan uzunsa ardışık plakalarla bookmatch yapılır.",
    },
    {
      question: "Waterfall tezgah daha mı pahalı?",
      answer:
        "Evet, aynı malzemeden düz tezgaha göre daha fazla taş ve 45 derece birleşim işçiliği gerektirdiği için maliyeti yüksektir. Sitemizdeki 2026 tahmini aralığa göre waterfall içeren premium porselen tezgah ₺7.500–₺12.000/m² (KDV hariç) seviyesindedir; net fiyat ölçüye ve markaya göre belirlenir.",
    },
  ],
  references: [],
};
