const SOURCE = {
  short: "CHD; Hoffner–Melchert 2008",
  title: "Chicago Hittite Dictionary; A Grammar of the Hittite Language, Part 2: Comprehensive Vocabulary",
  chronology: "Hititçe metinler: ağırlıkla MÖ 17.–12. yüzyıllar",
  geography: "Başta Hattuşa/Boğazköy olmak üzere Orta Anadolu tablet arşivleri",
  note: "Bu paket, anlamı yerleşik ve öğretim sözlüklerinde kullanılan çekirdek maddeleri içerir. Sözlük biçimleri kök/gövde olarak verilir; çekimli metin biçimleri ayrıca değerlendirilmelidir."
};

const records = [
  ["AIŠ", ["EŠ"], "ağız"],
  ["AKK", ["AK"], "ölmek"],
  ["ALPA", [], "bulut"],
  ["ANNA", [], "anne"],
  ["ANIYA", [], "yapmak, yerine getirmek; yazmak"],
  ["ANDA", [], "içine, içinde, arasında"],
  ["ANTUḪŠA", ["ANTUHŠA", "ANTUHSA"], "insan"],
  ["APPA", [], "geri, yeniden; arkada"],
  ["APPEZZI", [], "sonraki, son"],
  ["ĀŠŠU", ["AŠŠU", "ASSU"], "iyi; iyilik"],
  ["ATTA", [], "baba"],
  ["AU", [], "görmek"],
  ["DĀ", ["DAI"], "koymak, yerleştirmek"],
  ["DANKUI", [], "karanlık"],
  ["DĀPI", ["DAPI"], "bütün, tüm"],
  ["ED", ["AD"], "yemek"],
  ["EKU", ["AKU"], "içmek"],
  ["EŠ", ["AŠ"], "olmak"],
  ["EŠḪAR", ["IŠḪAR", "ESHAR"], "kan"],
  ["GĒNU", ["GENU"], "diz"],
  ["ḪALZAI", ["HALZAI"], "seslenmek, çağırmak"],
  ["ḪANTEZZI", ["HANTEZZI"], "ilk, öndeki"],
  ["ḪAŠŠU", ["HASSU"], "kral"],
  ["ḪAŠŠUŠŠARA", ["HASSUSSARA"], "kraliçe"],
  ["ḪAŠTER", ["HASTER"], "yıldız"],
  ["ḪUIŠ", ["HUIS"], "yaşamak"],
  ["ḪUIŠWATAR", ["HUISWATAR"], "hayat, yaşam"],
  ["IDĀLU", ["IDALU"], "kötü; kötülük"],
  ["IŠḪĀ", ["ISHA", "IŠHA"], "efendi, sahip"],
  ["IŠḪAŠŠARA", ["ISHASSARA"], "hanım, kadın efendi"],
  ["IŠTARNA", ["ISTARNA"], "arasında, ortasında"],
  ["IYA", [], "yapmak; gitmek"],
  ["KARD", ["KART"], "yürek, kalp"],
  ["KEŠŠAR", ["KESSAR"], "el"],
  ["KUEN", [], "öldürmek, vurmak"],
  ["MEKKI", [], "çok, pek"],
  ["MEMAI", ["MEMA"], "söylemek, konuşmak"],
  ["NEPIŠ", ["NEPIS"], "gök"],
  ["NEWĀ", ["NEWA"], "yeni"],
  ["PAI", ["PĀI"], "vermek; gitmek (bağlama göre ayrılan eşsesli fiiller)"],
  ["PANKU", [], "bütün, genel; topluluk"],
  ["PARKUI", [], "temiz, saf"],
  ["PEDA", [], "yer, konum"],
  ["PER", [], "ev, hane"],
  ["ŠAK", ["SAK"], "bilmek"],
  ["ŠALLI", ["SALLI"], "büyük, yüce"],
  ["ŠIWAT", ["SIWAT"], "gün"],
  ["TEKAN", [], "yer, yeryüzü"],
  ["TEPU", [], "az, küçük"],
  ["TITTANU", [], "dikmek, ayağa kaldırmak, yerleştirmek"],
  ["TARḪ", ["TARH"], "yenmek, üstün gelmek"],
  ["UWĀ", ["UWA"], "gelmek"],
  ["WĀTAR", ["WATAR"], "su"],
  ["WEK", [], "istemek, arzulamak"],
  ["ZAḪḪ", ["ZAHH"], "savaşmak, çarpışmak"]
];

export const normalizeHittite = (value) => value
  .toLocaleUpperCase("tr")
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .replace(/Ḫ/g, "H")
  .replace(/Š/g, "S")
  .replace(/[^A-ZÇĞİÖŞÜ0-9]/g, "");

export const HITTITE_LEXICON = Object.fromEntries(records.flatMap(([term, variants, meaning]) => {
  const entry = {
    term,
    variants,
    meaning,
    confidence: "reviewed",
    evidenceStatus: "Kaynaklı Hititçe çekirdek sözvarlığı",
    ykosStatus: "30 Türk dili/lehçesi karşılaştırması bekliyor",
    source: SOURCE
  };
  return [term, ...variants].map((form) => [normalizeHittite(form), entry]);
}));

export const HITTITE_RECORD_COUNT = records.length;

