const SOURCE = {
  short: "Melchert 1993; eDiAna",
  title: "Cuneiform Luvian Lexicon; Digital Philological-Etymological Dictionary of the Minor Ancient Anatolian Corpus Languages",
  chronology: "Çivi yazılı Luvice: MÖ 19.–12. yüzyıllar; Hiyeroglif Luvice: MÖ 14./13.–7. yüzyıllar",
  geography: "Orta, Batı ve Güney Anadolu; Hiyeroglif gelenekte Kuzey Suriye",
  note: "Bu ilk paket çivi yazılı Luviceyi esas alır. Soru işaretli yorumlar ihtiyatlı gösterilir; Hititçe metinlerdeki her glossalı biçim kendiliğinden Luvice sayılmaz."
};

const records = [
  ["ĀNNA/I", ["ANNIŠ", "ANNIN"], "anne", "reviewed"],
  ["TĀTA/I", ["TATIŠ", "TATIN"], "baba", "reviewed"],
  ["ĀNTA", ["ANDA"], "içine, içinde", "reviewed"],
  ["ĀŠŠ", ["ASS"], "ağız", "reviewed"],
  ["ĀŠŠA", ["ASSA-2"], "söylemek, konuşmak (?)", "tentative"],
  ["AD/ĀZ", ["AZ", "AZZA"], "yemek", "reviewed"],
  ["AŠRULI", ["ASRULI"], "dişi, kadın cinsiyetli", "reviewed"],
  ["DĀWA/I", ["TAWA", "DAWA"], "göz", "reviewed"],
  ["ĪŠ(Š)ARA/I", ["ISSARA", "ISARA"], "el", "reviewed"],
  ["IPALA/I", ["IPALA"], "sol el; sol", "reviewed"],
  ["IŠARWILA/I", ["ISARWILA"], "sağ el; sağ", "reviewed"],
  ["PĀTA", ["PATA"], "ayak", "reviewed"],
  ["PĀḪŪR", ["PAHUR"], "ateş", "reviewed"],
  ["PAWARIYA", [], "ateş yakmak", "reviewed"],
  ["MĀNĀ", ["MANA"], "bakmak, görmek; deneyimlemek", "reviewed"],
  ["MĀŠŠAN(I)", ["MASSAN", "MASSANI"], "tanrı", "reviewed"],
  ["LĀ", ["LA"], "almak", "reviewed"],
  ["I", [], "gitmek", "reviewed"],
  ["ŠĀ", ["SA"], "serbest bırakmak, salıvermek", "reviewed"],
  ["PĪ(YA)", ["PIYA", "PI"], "vermek", "reviewed"],
  ["ḪUR", ["HUR"], "sıvı vermek; sulamak veya süt vermek (?)", "tentative"],
  ["ḪUTARLĀ", ["HUTARLA"], "köle, hizmetkâr", "reviewed"],
  ["LŪD(A)", ["LUDA", "LUTA"], "pencere", "tentative"],
  ["LŪ(WA)", ["LUWA"], "dökmek, akıtmak", "reviewed"],
  ["ARMA", [], "Ay Tanrısı", "reviewed"],
  ["KURŠAWAR", ["KURSAWAR"], "ada", "reviewed"],
  ["ḪUI(Ya)", ["HUIYA"], "koşmak", "reviewed"],
  ["ŠAḪḪAN", ["SAHHAN"], "feodal hizmet, yükümlülük", "reviewed"]
];

export const normalizeLuwian = (value) => value
  .toLocaleUpperCase("tr")
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .replace(/Ḫ/g, "H")
  .replace(/Š/g, "S")
  .replace(/[^A-ZÇĞİÖŞÜ0-9]/g, "");

export const LUWIAN_LEXICON = Object.fromEntries(records.flatMap(([term, variants, meaning, confidence]) => {
  const entry = {
    term,
    variants,
    meaning,
    confidence,
    evidenceStatus: "Kaynaklı çivi yazılı Luvice çekirdek sözvarlığı",
    ykosStatus: "30 Türk dili/lehçesi karşılaştırması bekliyor",
    source: SOURCE
  };
  return [term, ...variants].map((form) => [normalizeLuwian(form), entry]);
}));

export const LUWIAN_RECORD_COUNT = records.length;

