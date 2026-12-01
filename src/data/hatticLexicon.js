const SOURCE = {
  short: "Soysal 2004; Forni 2022",
  title: "Hattischer Wortschatz in hethitischer Textüberlieferung; Hattic Basic Lexicon",
  chronology: "Hattice parçalar: çoğunlukla MÖ 16.–13. yüzyıl Hitit arşivleri",
  geography: "Başta Hattuşa/Boğazköy, Orta Anadolu",
  note: "Hattice, Hitit çivi yazılı metinleri içindeki alıntılar ve çift dilli metinlerden dolaylı olarak bilinmektedir. * işareti, biçimin bağımsız kelime olarak belgelenmediğini gösterir."
};

const records = [
  ["ALEP", ["ALIP", "ALIW"], "dil; söz (?) / konuşmak (?)", "tentative"],
  ["*(A)PNU", [], "bakmak, gözlemek, izlemek", "reviewed"],
  ["EŠTAN", ["AŠTAN"], "güneş; Güneş Tanrısı; gün (?)", "reviewed"],
  ["*ḪANA", [], "yiyecek", "reviewed"],
  ["ḪANTIU", [], "büyük", "reviewed"],
  ["ḪARKIMAḪ", [], "geniş olmak / genişlemek", "reviewed"],
  ["ḪEL", ["ḪIL"], "büyümek, gelişmek", "reviewed"],
  ["ḪU", [], "söylemek, konuşmak", "reviewed"],
  ["*ḪUKUR(U)", [], "bakmak, görmek", "reviewed"],
  ["IMALLEN", ["IMALLIN"], "bu; bu şekilde (?)", "tentative"],
  ["I(N)TA", ["I(N)DA"], "böyle, bu şekilde", "reviewed"],
  ["IŠTA(R)RAZIL", [], "yer, toprak", "reviewed"],
  ["KAIŠ", [], "boynuz", "reviewed"],
  ["KAP", [], "ay; Ay Tanrısı", "reviewed"],
  ["KAŠ", ["KIŠ"], "baş", "reviewed"],
  ["KUN", [], "görmek", "reviewed"],
  ["KUNKUḪḪU", ["KUKKUḪU"], "yaşamak", "reviewed"],
  ["KUR", [], "kalmak, durmak", "reviewed"],
  ["MA", ["-MA", "-WA?", "-PA", "-BA", "-PI"], "bağlaç", "tentative"],
  ["MALḪIP", [], "iyi", "reviewed"],
  ["MIŠ", ["MIS"], "almak", "reviewed"],
  ["*NTI", [], "kalmak, var olmak", "reviewed"],
  ["NU", [], "gelmek, gitmek; getirmek (?)", "tentative"],
  ["PEZIL", ["PEZZIL", "PIZEL", "PIZIL"], "rüzgâr", "reviewed"],
  ["PIN", ["PINU", "PEN"], "çocuk, oğul", "reviewed"],
  ["PU", [], "yapmak", "reviewed"],
  ["PUPIŠET", [], "ateş / ocak (?)", "tentative"],
  ["PUT", ["PUD"], "olmak", "reviewed"],
  ["ŠAḪ", [], "kötü", "reviewed"],
  ["Š(A)KIL", [], "yürek, kalp", "reviewed"],
  ["ŠEŠ", ["TEŠ", "TAŠ", "TIŠ"], "değil / olumsuzluk", "reviewed"],
  ["TAUWA", ["TUWI", "TUPI"], "korku", "reviewed"],
  ["*TE", ["*TI"], "büyük, yüksek", "reviewed"],
  ["TE", ["TI", "ZI"], "yatmak", "reviewed"],
  ["TEḪ", ["TIḪ"], "inşa etmek", "reviewed"],
  ["TIUZ", ["ZIUZ", "ZIŠ"], "dağ, kaya", "reviewed"],
  ["TU", [], "yemek", "reviewed"],
  ["TUḪ", ["DUḪ"], "almak", "reviewed"],
  ["TUMIL", ["TUMIN"], "yağmur", "reviewed"],
  ["WE", [], "sen", "reviewed"],
  ["WŪR", ["PUR", "PŪR"], "ülke; ülke halkı", "reviewed"],
  ["WŪTI", [], "uzun / uzamak", "reviewed"],
  ["*YA(Y)", ["*AY?", "*IYA", "*YA"], "vermek", "tentative"],
  ["YAḪ", [], "gök", "reviewed"],
  ["*ZARI", ["ZARIL", "ZAREL"], "kişi, ölümlü insan", "reviewed"],
  ["ZEḪAR", ["ZIḪAR"], "odun, ahşap", "reviewed"],
  ["ZIK", [], "düşmek", "reviewed"],
  ["ZUWATU", [], "eş, kadın", "reviewed"]
];

export const normalizeHattic = (value) => value
  .toLocaleUpperCase("tr")
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .replace(/Ḫ/g, "H")
  .replace(/Š/g, "S")
  .replace(/Ū/g, "U")
  .replace(/[^A-ZÇĞİÖŞÜ*?()]/g, "");

export const HATTIC_LEXICON = Object.fromEntries(records.flatMap(([term, variants, meaning, confidence]) => {
  const entry = {
    term,
    variants,
    meaning,
    confidence,
    evidenceStatus: "Belgeli Hattice sözvarlığı",
    ykosStatus: "30 Türk dili/lehçesi karşılaştırması bekliyor",
    source: SOURCE
  };
  return [term, ...variants].map((form) => [normalizeHattic(form), entry]);
}));

export const HATTIC_RECORD_COUNT = records.length;

