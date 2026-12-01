const glossary = "https://oracc.museum.upenn.edu/ecut/cbd/xur/";
const records = [
  ["euri", "efendi, bey", glossary + "E.html"],
  ["šuri", "silah", glossary + "SH.html"],
  ["ʾari", "tahıl deposu, silo", "https://oracc.museum.upenn.edu/ecut/xur"],
  ["ai", "veya, yahut", "https://oracc.museum.upenn.edu/ecut/xur"],
];

export const normalizeUrartian = (value) => value.trim().toUpperCase().normalize("NFD")
  .replace(/\p{M}/gu, "").replace(/[ʾ’']/g, "");

export const URARTIAN_LEXICON = Object.fromEntries(records.map(([term, meaning, url]) => [
  normalizeUrartian(term),
  {
    term,
    meaning,
    variants: [],
    confidence: "reviewed",
    source: {
      short: "Oracc · eCUT",
      title: "Electronic Corpus of Urartian Texts",
      url,
      geography: "Urartu yazıt korpusu",
    },
  },
]));

export const URARTIAN_RECORD_COUNT = records.length;
