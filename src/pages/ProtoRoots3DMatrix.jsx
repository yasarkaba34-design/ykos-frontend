import React, { useState } from "react";
import rootData from "../data/protoRoots100.json";
import "./ProtoRoots3DMatrix.css";

const records = Array.isArray(rootData?.records) ? rootData.records : [];

const categoryGroups = [
  {
    name: "Doğa–Coğrafya",
    labels: new Set(["su", "taş", "gün", "ay", "kara", "yer", "suyolu", "dağ", "ateş", "yıl", "yıldız", "toprak", "rüzgâr", "deniz", "kül", "bulut", "yağmur", "evren", "dünya", "gökyüzü", "yeraltı", "ışık", "gölge"])
  },
  {
    name: "İnsan–Beden",
    labels: new Set(["el", "göz", "yüz", "kalp", "akıl", "kan", "kemik", "omuz", "baş", "kulak", "dil"])
  },
  {
    name: "Hayvan–Bitki",
    labels: new Set(["balık", "kuş", "ağaç", "söğüt", "çiçek", "köpek", "at", "kurt", "tilki", "yılan", "arı", "elma", "armut", "üzüm", "buğday", "arpa"])
  },
  {
    name: "Yaşam–Kültür",
    labels: new Set(["yol", "söz", "kapı", "ev", "demir", "tahta", "köy", "tarla", "ekmek", "bal", "süt", "yağ", "tuz", "sucuk", "peynir", "yemek", "çorba", "tabak", "kaşık", "çatal", "bıçak", "sofra", "koltuk", "masa", "sandalye", "eşik", "kültür", "tarih", "yazı", "kitap", "oku", "yazmak"])
  }
];

const getCategory = (label) =>
  categoryGroups.find((category) => category.labels.has(label))?.name || "Soyut–Sistem";

const alphabeticalRecords = [...records].sort((a, b) =>
  a.label.localeCompare(b.label, "tr", { sensitivity: "base" })
);
const recordsPerKeyboard = 100;
const keyboardPages = Array.from(
  { length: Math.max(1, Math.ceil(alphabeticalRecords.length / recordsPerKeyboard)) },
  (_, index) => {
  const pageRecords = alphabeticalRecords.slice(
    index * recordsPerKeyboard,
    (index + 1) * recordsPerKeyboard
  );
  const firstLabel = pageRecords[0]?.label || "—";
  const lastLabel = pageRecords[pageRecords.length - 1]?.label || "—";
  return {
    title: `${firstLabel.toLocaleUpperCase("tr-TR")} – ${lastLabel.toLocaleUpperCase("tr-TR")}`,
    records: pageRecords
  };
});

export default function ProtoRoots3DMatrix({ onGoHome = () => {} }) {
  const [selectedId, setSelectedId] = useState(records[0]?.id ?? null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [keyboardIndex, setKeyboardIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState(null);
  const selected = records.find((record) => record.id === selectedId) || null;
  const selectedCategory = selected ? (selected.category || getCategory(selected.label)) : "—";
  const currentKeyboard = keyboardPages[keyboardIndex] || keyboardPages[0];
  const currentRecords = currentKeyboard?.records || [];
  const previousIndex = (keyboardIndex - 1 + keyboardPages.length) % keyboardPages.length;
  const nextIndex = (keyboardIndex + 1) % keyboardPages.length;

  const changeKeyboard = (nextKeyboardIndex) => {
    const nextKeyboard = keyboardPages[nextKeyboardIndex];
    setKeyboardIndex(nextKeyboardIndex);
    setSelectedId(nextKeyboard?.records[0]?.id ?? null);
    setIsDetailOpen(false);
  };

  const handleTouchEnd = (event) => {
    if (touchStartX === null) return;
    const endX = event.changedTouches?.[0]?.clientX ?? touchStartX;
    const distance = endX - touchStartX;
    if (Math.abs(distance) > 55) {
      changeKeyboard(distance < 0 ? nextIndex : previousIndex);
    }
    setTouchStartX(null);
  };

  return (
    <main className="proto-matrix-page" style={{ minHeight: "100vh", padding: "20px", background: "#030712", color: "#f8fafc", fontFamily: "Segoe UI, sans-serif", boxSizing: "border-box" }}>
      <div style={{ width: "min(100%, 1180px)", margin: "0 auto" }}>
        <button type="button" onClick={onGoHome} style={{ marginBottom: "16px", padding: "9px 14px", border: "1px solid #f59e0b", borderRadius: "8px", background: "#111827", color: "#fbbf24", fontWeight: 800, cursor: "pointer" }}>
          {window.location.hostname.toLowerCase().includes("tuditam") ? "← TÜDİTAM’a Dön" : "← Ana sayfaya dön"}
        </button>

        <section className="proto-matrix-section" style={{ padding: "clamp(18px, 3vw, 30px)", border: "1px solid #806414", borderRadius: "16px", background: "linear-gradient(145deg, #0b1020, #050811)" }}>
          <p style={{ margin: "0 0 6px", color: "#22d3ee", fontSize: "0.78rem", fontWeight: 800, letterSpacing: "1.5px" }}>YKOS • 3D KÖK-HECE MATRİSİ</p>
          <h1 style={{ margin: "0 0 8px", color: "#fbbf24", fontSize: "clamp(1.5rem, 4vw, 2.2rem)" }}>1.000 Kayıt Hedefli Akademik Ön Çalışma</h1>
          <p style={{ maxWidth: "850px", color: "#cbd5e1", lineHeight: 1.6 }}>
            Beş ana kategoride büyütülen matrisin mevcut aşamasında {records.length} aday kayıt bulunmaktadır. Her klavye 100 kayıt taşır; kayıtlar araştırma adayıdır ve kaynaklandırılmadan tarihsel ya da etimolojik sonuç sayılmaz.
          </p>

          <div className={`proto-keyboard-switcher${keyboardPages.length === 1 ? " is-single" : ""}`} aria-label="3D klavye seçimi">
            {keyboardPages.length > 1 && (
            <button type="button" className="proto-keyboard-ear proto-keyboard-ear-left" onClick={() => changeKeyboard(previousIndex)} aria-label="Önceki klavye">
              <span>‹</span>
              <small>{keyboardPages[previousIndex].title}</small>
            </button>
            )}
            <div className="proto-keyboard-current">
              <strong>{currentKeyboard.title}</strong>
              <span>Klavye {keyboardIndex + 1} / {keyboardPages.length} · {currentRecords.length} kayıt</span>
              <div className="proto-keyboard-dots" aria-label="Klavye numaraları">
                {keyboardPages.map((page, index) => (
                  <button
                    key={page.title}
                    type="button"
                    className={index === keyboardIndex ? "is-active" : ""}
                    onClick={() => changeKeyboard(index)}
                    aria-label={`Klavye ${index + 1}: ${page.title}`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
            </div>
            {keyboardPages.length > 1 && (
            <button type="button" className="proto-keyboard-ear proto-keyboard-ear-right" onClick={() => changeKeyboard(nextIndex)} aria-label="Sonraki klavye">
              <small>{keyboardPages[nextIndex].title}</small>
              <span>›</span>
            </button>
            )}
          </div>

          <div className="proto-matrix-layout" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.5fr) minmax(240px, 0.7fr)", gap: "24px", alignItems: "center" }}>
            <div className="proto-matrix-scroll" onTouchStart={(event) => setTouchStartX(event.touches?.[0]?.clientX ?? null)} onTouchEnd={handleTouchEnd} style={{ overflow: "auto", padding: "24px 12px 50px" }}>
              <div className="proto-matrix-stage" style={{ perspective: "1100px", minWidth: "640px", minHeight: "420px", display: "grid", placeItems: "center" }}>
                <div className="proto-matrix-grid" style={{ display: "grid", gridTemplateColumns: "repeat(10, minmax(48px, 1fr))", gap: "8px", width: "min(100%, 680px)", padding: "16px", border: "1px solid rgba(34,211,238,.45)", borderRadius: "14px", background: "radial-gradient(ellipse at center, rgba(14,116,144,.22), rgba(3,7,18,.92))", boxShadow: "0 25px 55px rgba(0,0,0,.55)", transform: "rotateX(48deg) rotateZ(-8deg)", transformStyle: "preserve-3d" }}>
                  {currentRecords.map((record) => {
                    const active = record.id === selectedId;
                    return (
                      <button
                        key={record.id}
                        type="button"
                        onClick={() => {
                          setSelectedId(record.id);
                          setIsDetailOpen(true);
                        }}
                        aria-label={`Kayıt ${record.id}: ${record.label}, prototip hece ${record.proto_hece || 'henüz incelenmedi'}`}
                        title={`${record.label} · ${record.proto_hece || 'henüz incelenmedi'}`}
                        style={{
                          minHeight: "48px",
                          padding: "4px",
                          border: active ? "2px solid #fbbf24" : "1px solid rgba(34,211,238,.55)",
                          borderRadius: "7px",
                          background: active ? "rgba(180,83,9,.88)" : "rgba(8,47,73,.82)",
                          color: active ? "#fff7ed" : "#cffafe",
                          fontSize: "0.65rem",
                          fontWeight: 800,
                          cursor: "pointer",
                          transform: `translateZ(${(record.id % 5) * 3}px)`,
                          boxShadow: active ? "0 0 18px rgba(251,191,36,.65)" : "0 5px 10px rgba(0,0,0,.35)"
                        }}
                      >
                        <span style={{ display: "block" }}>{record.label}</span>
                        <span style={{ display: "block", marginTop: "3px", opacity: 0.8 }}>{record.proto_hece || '—'}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <aside className={`proto-matrix-detail${isDetailOpen ? " is-open" : ""}`} role="dialog" aria-modal={isDetailOpen ? "true" : undefined} aria-label="Seçili kayıt ayrıntısı" style={{ minHeight: "210px", padding: "18px", border: "1px solid rgba(245,158,11,.5)", borderRadius: "12px", background: "#090d17" }}>
              <button type="button" className="proto-matrix-detail-close" onClick={() => setIsDetailOpen(false)} aria-label="Ayrıntı panelini kapat">×</button>
              <div style={{ color: "#94a3b8", fontSize: "0.78rem" }}>Seçili kayıt {selected ? `#${selected.id}` : ""}</div>
              <h2 style={{ margin: "8px 0", color: "#fbbf24", fontSize: "1.6rem" }}>{selected?.label || "Kayıt yok"}</h2>
              <dl style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "8px 12px", margin: 0, lineHeight: 1.45 }}>
                <dt style={{ color: "#94a3b8" }}>Kategori</dt><dd style={{ margin: 0, color: "#86efac", fontWeight: 800 }}>{selectedCategory}</dd>
                <dt style={{ color: "#94a3b8" }}>Kayıt durumu</dt><dd style={{ margin: 0 }}>Ön çalışma · doğrulanmamış aday</dd>
                <dt style={{ color: "#94a3b8" }}>Prototip hece</dt><dd style={{ margin: 0, color: "#67e8f9", fontWeight: 800 }}>{selected?.proto_hece || "—"}</dd>
                <dt style={{ color: "#94a3b8" }}>Ritim</dt><dd style={{ margin: 0 }}>{selected?.ritim || "—"}</dd>
                <dt style={{ color: "#94a3b8" }}>Semiyotik not</dt><dd style={{ margin: 0 }}>{selected?.semiyotik || "—"}</dd>
                <dt style={{ color: "#94a3b8" }}>Coğrafi not</dt><dd style={{ margin: 0 }}>{selected?.geo || "—"}</dd>
              </dl>
              <p style={{ margin: "16px 0 0", color: "#fcd34d", fontSize: "0.78rem", lineHeight: 1.5 }}>Akademik uyarı: kaynak, en eski belgeli tanıklık ve tarih bilgileri eklenmeden bu kayıt kesin etimoloji olarak kullanılamaz.</p>
            </aside>
          </div>
        </section>
      </div>
    </main>
  );
}
