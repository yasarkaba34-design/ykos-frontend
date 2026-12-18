import React, { useEffect, useMemo, useState } from "react";
import YKOSGorselCozumleyici from "./YKOSGorselCozumleyici";
import { buildMotorPayloadFromVision } from "./bindVisionToMotor";
import glyphCatalog from "../data/damgalar";

function darUnlu(govde) {
  const sonSesli = [...govde].reverse().find((harf) => "aeıioöuü".includes(harf));
  return { a: "ı", ı: "ı", e: "i", i: "i", o: "u", u: "u", ö: "ü", ü: "ü" }[sonSesli];
}

const EK_ENVANTERI = [
  {
    id: "E1",
    ek: "-lık",
    katman: "YAPIM",
    girisTur: "İSİM",
    cikisTur: "İSİM",
    anlam: "Nitelik / Yer / Görev Alanı",
    uyumlu: (kok) => kok.length >= 2,
    uygula: (govde) => `${govde}l${darUnlu(govde)}k`,
  },
  {
    id: "E2",
    ek: "-cı",
    katman: "YAPIM",
    girisTur: "İSİM",
    cikisTur: "İSİM",
    anlam: "Meslek / Kılıcı / İlgili Kişi",
    uyumlu: (kok) => kok.length >= 2,
    uygula: (govde) => {
      const sonHarf = govde.slice(-1);
      const sert = "fstkçşhp".includes(sonHarf);
      const ekKok = sert ? "ç" : "c";
      return `${govde}${ekKok}${darUnlu(govde)}`;
    },
  },
  {
    id: "E3",
    ek: "-la",
    katman: "YAPIM",
    girisTur: "İSİM",
    cikisTur: "FİİL",
    anlam: "İsimden Fiil Türetme",
    uyumlu: (kok) => kok.length >= 2,
    uygula: (govde) => {
      const sonSesli = [...govde].reverse().find((c) => "aeıioöuü".includes(c));
      return `${govde}${"eiöü".includes(sonSesli) ? "le" : "la"}`;
    },
  },
  {
    id: "E4",
    ek: "-ma",
    katman: "YAPIM",
    girisTur: "FİİL",
    cikisTur: "İSİM",
    anlam: "Eylem Adı / Süreç / Sonuç",
    uyumlu: (kok) => kok.length >= 2,
    uygula: (govde) => {
      const sonSesli = [...govde].reverse().find((c) => "aeıioöuü".includes(c));
      return `${govde}${"eiöü".includes(sonSesli) ? "me" : "ma"}`;
    },
  },
  {
    id: "E5",
    ek: "-lar",
    katman: "ÇEKİM",
    girisTur: "İSİM",
    cikisTur: "İSİM",
    anlam: "Çokluk / Topluluk Katmanı",
    uyumlu: () => true,
    uygula: (govde) => {
      const sonSesli = [...govde].reverse().find((c) => "aeıioöuü".includes(c));
      return `${govde}${"eiöü".includes(sonSesli) ? "ler" : "lar"}`;
    },
  },
  {
    id: "E6",
    ek: "-dan",
    katman: "ÇEKİM",
    girisTur: "İSİM",
    cikisTur: "İSİM",
    anlam: "Çıkış / Köken / Ayrılma Durumu",
    uyumlu: () => true,
    uygula: (govde) => {
      const sonHarf = govde.slice(-1);
      const sert = "fstkçşhp".includes(sonHarf);
      const unsuz = sert ? "t" : "d";
      const sonSesli = [...govde].reverse().find((c) => "aeıioöuü".includes(c));
      return `${govde}${unsuz}${"eiöü".includes(sonSesli) ? "en" : "an"}`;
    },
  },
];

function hecelereAyir(kelime) {
  const temiz = (kelime || "").trim().toLocaleLowerCase("tr").normalize("NFC");
  if (!/^[a-zçğıöşüâîû]+$/.test(temiz)) return [];

  const unluKonumlari = [...temiz.matchAll(/[aeıioöuüâîû]/g)].map((eslesme) => eslesme.index);
  if (!unluKonumlari.length) return [];

  const heceler = [];
  let baslangic = 0;
  for (let i = 1; i < unluKonumlari.length; i++) {
    const sonrakiUnlu = unluKonumlari[i];
    // İki ünlü arasında ünsüz varsa son ünsüz sonraki heceye geçer.
    const sinir = Math.max(unluKonumlari[i - 1] + 1, sonrakiUnlu - 1);
    heceler.push(temiz.slice(baslangic, sinir));
    baslangic = sinir;
  }
  heceler.push(temiz.slice(baslangic));
  return heceler;
}

function uretKokAilesi(kokGirdi, baslangicTur = "İSİM", maxKusak = 2) {
  const kok = (kokGirdi || "").trim().toLocaleLowerCase("tr").normalize("NFC");
  if (!/^[a-zçğıöşüâîû]+$/.test(kok) || !/[aeıioöuü]/.test(kok)) return { dugumler: [], kenarlar: [], elenenler: [] };

  const dugumler = [
    {
      id: "n0",
      sozcuk: kok,
      tur: baslangicTur,
      kusak: 0,
      zincir: [kok],
      anlam: "Kök Düğümü (0. Kuşak)",
    },
  ];
  const kenarlar = [];
  const elenenler = [];
  const kuyruk = [...dugumler];
  let sayac = 1;

  while (kuyruk.length > 0) {
    const aktif = kuyruk.shift();
    if (aktif.kusak >= maxKusak) continue;

    // Çekim eki aldıktan sonra yeni yapım eki bağlamayı erken buda
    const sonEk = aktif.sonEk;
    const cekimAldiMi = sonEk?.katman === "ÇEKİM";

    for (const ekKaydi of EK_ENVANTERI) {
      if (aktif.tur !== ekKaydi.girisTur) {
        elenenler.push({
          kaynak: aktif.sozcuk,
          ek: ekKaydi.ek,
          neden: `Tür uyuşmazlığı (girdi: ${aktif.tur}, ekin beklediği: ${ekKaydi.girisTur})`,
        });
        continue;
      }

      if (ekKaydi.katman === "YAPIM" && sonEk?.id === ekKaydi.id) {
        elenenler.push({
          kaynak: aktif.sozcuk,
          ek: ekKaydi.ek,
          neden: "Aynı yapım eki art arda uygulanamaz",
        });
        continue;
      }

      if (cekimAldiMi && ekKaydi.katman === "YAPIM") {
        elenenler.push({
          kaynak: aktif.sozcuk,
          ek: ekKaydi.ek,
          neden: "Çekim sonrası yapım erken budama kuralı",
        });
        continue;
      }

      if (cekimAldiMi && (sonEk.id === "E6" || ekKaydi.id === "E5")) {
        elenenler.push({
          kaynak: aktif.sozcuk,
          ek: ekKaydi.ek,
          neden: "Çekim eki sırası geçersiz",
        });
        continue;
      }

      if (!ekKaydi.uyumlu(kok)) {
        elenenler.push({
          kaynak: aktif.sozcuk,
          ek: ekKaydi.ek,
          neden: "Kök koşulu sağlanamadı",
        });
        continue;
      }

      const yeniSozcuk = ekKaydi.uygula(aktif.sozcuk);
      const yeniKusak = aktif.kusak + 1;
      const yeniId = `n${sayac++}`;

      const yeniDugum = {
        id: yeniId,
        sonEk: ekKaydi,
        sozcuk: yeniSozcuk,
        tur: ekKaydi.cikisTur,
        kusak: yeniKusak,
        zincir: [...aktif.zincir, `${ekKaydi.ek} (${ekKaydi.katman})`],
        anlam: ekKaydi.anlam,
      };

      dugumler.push(yeniDugum);
      kenarlar.push({
        from: aktif.id,
        to: yeniId,
        label: ekKaydi.ek,
      });
      kuyruk.push(yeniDugum);
    }
  }

  return { dugumler, kenarlar, elenenler };
}

function dosyaIndir(icerik, ad, tip) {
  const url = URL.createObjectURL(new Blob([icerik], { type: tip }));
  const baglanti = document.createElement("a");
  baglanti.href = url;
  baglanti.download = ad;
  baglanti.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function YKOSKokHeceMotoru() {
  const fromAtlas = new URLSearchParams(window.location.search).get("atlas") === "gor";
  const [girdi, setGirdi] = useState(fromAtlas ? "gör" : "taş");
  const [kokTur, setKokTur] = useState(fromAtlas ? "FİİL" : "İSİM");
  const [maxKusak, setMaxKusak] = useState(2);
  const [batchText, setBatchText] = useState("");
  const [visionRecords, setVisionRecords] = useState(() => {
    try {
      return JSON.parse(window.localStorage.getItem("ykos-vision-records") || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem("ykos-vision-records", JSON.stringify(visionRecords));
    } catch {
      // Tarayıcı depolaması kapalıysa kayıtlar mevcut oturumda tutulmaya devam eder.
    }
  }, [visionRecords]);

  const handleImportVisionAnalysis = (analysisRecord) => {
    const payload = buildMotorPayloadFromVision(analysisRecord, glyphCatalog);

    if (payload.sequenceText) {
      setBatchText((prev) => (prev ? `${prev}\n${payload.sequenceText}` : payload.sequenceText));
    }

    setVisionRecords((prev) => [payload, ...prev]);
  };

  const heceler = useMemo(() => hecelereAyir(girdi), [girdi]);
  const cekirdekKok = girdi.trim().toLocaleLowerCase("tr").normalize("NFC");
  const analiz = useMemo(
    () => uretKokAilesi(cekirdekKok, kokTur, maxKusak),
    [cekirdekKok, kokTur, maxKusak]
  );

  const jsonAktar = () => {
    const dugumler = analiz.dugumler.map(({ sonEk, ...dugum }) => ({ ...dugum, sonEk: sonEk?.id }));
    const paket = { girdi, kokTur, maxKusak, heceler, analiz: { ...analiz, dugumler } };
    dosyaIndir(JSON.stringify(paket, null, 2), `ykos_${cekirdekKok}_uretim.json`, "application/json;charset=utf-8");
  };

  const csvAktar = () => {
    const satirlar = [
      ["Düğüm", "Sözcük", "Tür", "Kuşak", "Anlam işlevi", "Ek zinciri"],
      ...analiz.dugumler.slice(1).map((d) => [d.id, d.sozcuk, d.tur, d.kusak, d.anlam, d.zincir.join(" → ")]),
    ];
    const csv = satirlar.map((satir) => satir.map((deger) => `"${String(deger).replaceAll('"', '""')}"`).join(";")).join("\r\n");
    dosyaIndir("\uFEFF" + csv, `ykos_${cekirdekKok}_turevler.csv`, "text/csv;charset=utf-8");
  };

  return (
    <div
      style={{
        backgroundColor: "#060a13",
        color: "#f1f5f9",
        padding: "24px",
        borderRadius: "16px",
        border: "1px solid rgba(212, 175, 55, 0.35)",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "12px",
          borderBottom: "1px solid rgba(212, 175, 55, 0.25)",
          paddingBottom: "14px",
          marginBottom: "20px",
        }}
      >
        <div>
          <h2 style={{ margin: 0, color: "#f5d061", fontSize: "1.35rem" }}>
            YKOS Kök Hece ve Türev Üretim Motoru
          </h2>
          <p style={{ margin: "4px 0 0", color: "#94a3b8", fontSize: "0.9rem" }}>
            Kök-hece çözümleme, kural denetimi, erken budama ve kuşaklı türev ağı
          </p>
        </div>
        <span
          style={{
            background: "rgba(212, 175, 55, 0.14)",
            color: "#f5d061",
            border: "1px solid rgba(212, 175, 55, 0.4)",
            padding: "6px 12px",
            borderRadius: "999px",
            fontSize: "0.8rem",
            fontWeight: 600,
          }}
        >
          IPC: G06F40/00
        </span>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "20px" }}>
        <button type="button" disabled={!analiz.dugumler.length} onClick={jsonAktar}>JSON indir</button>
        <button type="button" disabled={analiz.dugumler.length < 2} onClick={csvAktar}>CSV indir</button>
      </div>

      <YKOSGorselCozumleyici
        apiBase={import.meta.env.VITE_YKOS_VISION_API || "http://127.0.0.1:8000"}
        glyphCatalog={glyphCatalog}
        onExportToMotor={handleImportVisionAnalysis}
      />

      <section style={{ backgroundColor: "#0f172a", border: "1px solid #1e293b", borderRadius: 10, padding: 14, marginBottom: 20 }}>
        <label htmlFor="ykos-vision-batch" style={{ display: "block", color: "#f5d061", marginBottom: 8 }}>
          Vision → Modül 1 toplu kök-hece girdisi
        </label>
        <textarea
          id="ykos-vision-batch"
          value={batchText}
          onChange={(event) => setBatchText(event.target.value)}
          rows={5}
          placeholder="Geçerli Vision dizileri burada satır satır birikir."
          style={{ width: "100%", boxSizing: "border-box", padding: 10, background: "#060a13", color: "#f8fafc", border: "1px solid #334155", borderRadius: 8 }}
        />
        <p style={{ color: "#94a3b8", fontSize: "0.78rem", marginBottom: 0 }}>
          {visionRecords.length} görsel arşiv kaydı tutuluyor. PENDING_MODEL ve sıfır puanlı adaylar bu alana eklenmez.
        </p>
      </section>

      {/* Kontroller */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "12px",
          marginBottom: "20px",
        }}
      >
        <div>
          <label htmlFor="ykos-kok" style={{ display: "block", fontSize: "0.8rem", color: "#cbd5e1", marginBottom: "6px" }}>
            Kök veya gövde
          </label>
          {fromAtlas && <p><a style={{color:"#ffd700"}} href="/kuresel-dil-atlasi">← Küresel Dil Atlası</a></p>}
          <input id="ykos-kok"
            type="text"
            value={girdi}
            onChange={(e) => setGirdi(e.target.value)}
            placeholder="Örn: taş, bilgi, yaz"
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: "8px",
              border: "1px solid #334155",
              backgroundColor: "#0f172a",
              color: "#f8fafc",
              boxSizing: "border-box",
            }}
          />
        </div>

        <div>
          <label htmlFor="ykos-tur" style={{ display: "block", fontSize: "0.8rem", color: "#cbd5e1", marginBottom: "6px" }}>
            Başlangıç Sözcük Türü
          </label>
          <select id="ykos-tur"
            value={kokTur}
            onChange={(e) => setKokTur(e.target.value)}
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: "8px",
              border: "1px solid #334155",
              backgroundColor: "#0f172a",
              color: "#f8fafc",
            }}
          >
            <option value="İSİM">İSİM</option>
            <option value="FİİL">FİİL</option>
          </select>
        </div>

        <div>
          <label htmlFor="ykos-kusak" style={{ display: "block", fontSize: "0.8rem", color: "#cbd5e1", marginBottom: "6px" }}>
            Azami Kuşak Derinliği: {maxKusak}
          </label>
          <input id="ykos-kusak"
            type="range"
            min={1}
            max={3}
            value={maxKusak}
            onChange={(e) => setMaxKusak(Number(e.target.value))}
            style={{ width: "100%", marginTop: "8px" }}
          />
        </div>
      </div>

      {/* Hece Ayrıştırma */}
      <div
        style={{
          backgroundColor: "#0f172a",
          border: "1px solid #1e293b",
          borderRadius: "10px",
          padding: "14px",
          marginBottom: "20px",
        }}
      >
        <div style={{ fontSize: "0.85rem", color: "#94a3b8", marginBottom: "8px" }}>
          Hece Çözümleme ({heceler.length} hece) — Türetme girdisi:{" "}
          <strong style={{ color: "#f5d061" }}>{cekirdekKok || "-"}</strong>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {heceler.map((h, idx) => (
            <span
              key={`${h}-${idx}`}
              style={{
                padding: "6px 12px",
                borderRadius: "6px",
                backgroundColor: idx === 0 ? "rgba(212, 175, 55, 0.2)" : "#1e293b",
                border: idx === 0 ? "1px solid #d4af37" : "1px solid #334155",
                color: idx === 0 ? "#f5d061" : "#e2e8f0",
                fontWeight: idx === 0 ? 700 : 500,
              }}
            >
              {h}
            </span>
          ))}
        </div>
      </div>

      {/* Türetilen Düğümler */}
      <div style={{ marginBottom: "20px" }}>
        <h3 style={{ margin: "0 0 10px", fontSize: "1rem", color: "#f8fafc" }}>
          Üretilen Biçim Adayları ({Math.max(0, analiz.dugumler.length - 1)})
        </h3>
        <p style={{ color: "#cbd5e1", fontSize: "0.85rem" }}>
          {analiz.dugumler.length ? "Biçimler kurallarla üretilen deneme sonuçlarıdır. Sözlük ve tarihî tanıklık doğrulaması ayrıca yapılır." : "Türetme için ünlü içeren tek bir kök veya gövde girin."}
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: "10px",
          }}
        >
          {analiz.dugumler.slice(1).map((d) => (
            <div
              key={d.id}
              style={{
                backgroundColor: "#0f172a",
                border: "1px solid rgba(212, 175, 55, 0.25)",
                borderRadius: "10px",
                padding: "12px",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <strong style={{ color: "#f5d061", fontSize: "1.05rem" }}>{d.sozcuk}</strong>
                <span style={{ fontSize: "0.72rem", color: "#94a3b8" }}>{d.kusak}. Kuşak</span>
              </div>
              <div style={{ fontSize: "0.78rem", color: "#cbd5e1", marginTop: "4px" }}>
                Tür: {d.tur} • {d.anlam}
              </div>
              <div style={{ fontSize: "0.72rem", color: "#64748b", marginTop: "6px" }}>
                Zincir: {d.zincir.join(" -> ")}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Kural Motoru Erken Budama Kayıtları */}
      {analiz.elenenler.length > 0 && (
        <div
          style={{
            backgroundColor: "#0f172a",
            border: "1px solid rgba(239, 68, 68, 0.25)",
            borderRadius: "10px",
            padding: "12px 14px",
            marginBottom: "20px",
          }}
        >
          <div style={{ fontSize: "0.85rem", fontWeight: 600, color: "#fca5a5", marginBottom: "6px" }}>
            Kural Motoru Tarafından Erken Budanan Dallar ({analiz.elenenler.length})
          </div>
          <ul style={{ margin: 0, paddingLeft: "18px", fontSize: "0.8rem", color: "#cbd5e1" }}>
            {analiz.elenenler.slice(0, 6).map((item, i) => (
              <li key={`${item.kaynak}-${item.ek}-${i}`}>
                <strong>{item.kaynak}</strong> + <strong>{item.ek}</strong>: {item.neden}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* TÜRKPATENT Başvuru Bildirimi */}
      <div
        style={{
          borderTop: "1px solid rgba(212, 175, 55, 0.35)",
          paddingTop: "14px",
          fontSize: "0.8rem",
          color: "#94a3b8",
          lineHeight: 1.55,
        }}
      >
        <strong style={{ color: "#d4af37" }}>TÜRKPATENT Kayıt Bilgisi:</strong>{" "}
        <em>YKOS Kökten Türev ve Anlam Ailesi Üretim Sistemi</em> (Başvuru No:{" "}
        <strong style={{ color: "#f5d061" }}>2026/022138</strong>, Evrak No: 2026-GE-867233, Tarih:
        30.11.2026) ve <em>YKOS (Yaşar Kaba Reading System)</em> (Başvuru No:{" "}
        <strong style={{ color: "#f5d061" }}>2026/010367</strong>, Evrak No: 2026-GE-432474, Tarih: 25.06.2026) — Yaşar Kaba.
      </div>
    </div>
  );
}
