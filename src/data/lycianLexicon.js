const SOURCE = {
  short: "Melchert 2004; eDiAna Lycian Corpus",
  title: "A Dictionary of the Lycian Language; eDiAna Lycian A corpus and dictionary",
  chronology: "Likçe A yazıtları: ağırlıkla MÖ 5.–4. yüzyıllar",
  geography: "Likya, Güneybatı Anadolu; özellikle mezar ve kamusal yazıtlar",
  note: "Bu paket Likçe A verisini içerir. Milyanca/Likçe B ayrı katman olarak tutulur. Çekimli yazıt biçimleri sözlük gövdelerine varyant olarak bağlanmıştır."
};

const records = [
  ["EBE", [], "bu", "reviewed"],
  ["EBEÑNE/I", ["EBẼÑNẼ", "EBENNE"], "bu, buradaki", "reviewed"],
  ["AMU", [], "ben", "reviewed"],
  ["EHBI(JE)", ["EHBI", "EBBI"], "onun; kendi", "reviewed"],
  ["TI", [], "kim, hangi", "reviewed"],
  ["TIKE", [], "herhangi biri, kimse", "reviewed"],
  ["SE", [], "ve", "reviewed"],
  ["ME", ["M"], "bağlaç; cümle bağlayıcısı", "reviewed"],
  ["NE", [], "değil; olumsuzluk", "reviewed"],
  ["NI", [], "yasaklayıcı olumsuzluk", "reviewed"],
  ["HRPPI", [], "üzerinde; için", "reviewed"],
  ["LADA", ["LADI", "LADÃ"], "eş, karı", "reviewed"],
  ["TIDEIME/I", ["TIDEIMI", "TIDEIME"], "çocuk, oğul", "reviewed"],
  ["TUBES", [], "yeğen", "reviewed"],
  ["MAHANI", ["MABANI"], "tanrı", "reviewed"],
  ["UBA", [], "yıl", "reviewed"],
  ["XÑTAWATA", [], "hükümdar, kral", "reviewed"],
  ["ARAWA", [], "özgür", "reviewed"],
  ["KUMA", [], "kutsallık, kutsal alan kavramı", "reviewed"],
  ["KUMAZA", [], "rahip", "reviewed"],
  ["KUMEZI", [], "kurban sunmak", "reviewed"],
  ["PRÑNAWA", ["PRÑNAWÃ", "PRNNAWA", "PRÑNAWATẼ"], "(mezar-)ev; inşa etmek (bağlama göre)", "reviewed"],
  ["XUPA", ["XUPÃ", "ΧUPA", "ΧUPÃ"], "mezar; özellikle kaya mezarı", "reviewed"],
  ["PIJE", ["PIJETẼ", "PIJETI"], "vermek", "reviewed"],
  ["ESI", [], "olmak: ‘-dır / vardır’", "reviewed"],
  ["BATI", [], "olmak: ‘-dırlar / vardırlar’", "reviewed"],
  ["TRMMILI", [], "Likyalı; Termil", "reviewed"],
  ["TRMMIS", [], "Likya'nın yerel adı", "reviewed"],
  ["EPÑ", ["EPN"], "sonra", "reviewed"],
  ["EPÑTE", ["EPNTE"], "bundan sonra", "reviewed"],
  ["MIÑTE/I", ["MIÑTI", "MINTE"], "yerel makam / topluluk yetkilisi", "reviewed"],
  ["TEZI", [], "lahit", "reviewed"],
  ["ÑTATA", ["NTATA"], "mezar odası; gömü bölmesi", "reviewed"]
];

export const normalizeLycian = (value) => value
  .toLocaleUpperCase("tr")
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .replace(/Ñ/g, "N")
  .replace(/Ẽ/g, "E")
  .replace(/[ΧX]/g, "X")
  .replace(/[^A-ZÇĞİÖŞÜ]/g, "");

export const LYCIAN_LEXICON = Object.fromEntries(records.flatMap(([term, variants, meaning, confidence]) => {
  const entry = {
    term,
    variants,
    meaning,
    confidence,
    evidenceStatus: "Kaynaklı Likçe A sözvarlığı",
    ykosStatus: "30 Türk dili/lehçesi karşılaştırması bekliyor",
    source: SOURCE
  };
  return [term, ...variants].map((form) => [normalizeLycian(form), entry]);
}));

export const LYCIAN_RECORD_COUNT = records.length;

