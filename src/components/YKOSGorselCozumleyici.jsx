import React, { useState } from "react";

export default function YKOSGorselCozumleyici({ apiBase, glyphCatalog, onExportToMotor }) {
  const [file, setFile] = useState(null);
  const [source, setSource] = useState({ source_type: "stele", country: "", region: "", record_id: "" });
  const [analysis, setAnalysis] = useState(null);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const analyze = async () => {
    if (!file) return setStatus("Önce bir görsel seçin.");
    setLoading(true);
    setStatus("Görsel çözümleniyor…");

    try {
      const form = new FormData();
      form.append("file", file);
      Object.entries(source).forEach(([key, value]) => form.append(key, value));
      const response = await fetch(`${apiBase.replace(/\/$/, "")}/analyze`, { method: "POST", body: form });
      if (!response.ok) throw new Error(`Vision API ${response.status}`);
      const result = await response.json();
      setAnalysis({ ...result, source: { ...(result.source || {}), ...source } });
      setStatus("Çözümleme hazır. Motor aktarımını başlatabilirsiniz.");
    } catch (error) {
      setStatus(`Görsel çözümleme başarısız: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const exportToMotor = () => {
    if (!analysis) return;
    onExportToMotor?.(analysis, glyphCatalog);
    setStatus("Geçerli Vision adayları motor girdisine aktarıldı.");
  };

  return (
    <section style={{ background: "#0f172a", border: "1px solid #334155", borderRadius: 10, padding: 14, marginBottom: 20 }}>
      <h3 style={{ margin: "0 0 12px", color: "#f5d061" }}>YKOS Görsel Çözümleyici</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 10 }}>
        <input aria-label="Çözümlenecek görsel" type="file" accept="image/*" onChange={(event) => setFile(event.target.files?.[0] || null)} />
        <select value={source.source_type} onChange={(event) => setSource((old) => ({ ...old, source_type: event.target.value }))}>
          <option value="stele">Taş sütun / stel</option>
          <option value="cave">Mağara</option>
          <option value="inscription">Yazıt</option>
          <option value="other">Diğer</option>
        </select>
        <input placeholder="Ülke" value={source.country} onChange={(event) => setSource((old) => ({ ...old, country: event.target.value }))} />
        <input placeholder="Bölge" value={source.region} onChange={(event) => setSource((old) => ({ ...old, region: event.target.value }))} />
        <input placeholder="Kayıt no" value={source.record_id} onChange={(event) => setSource((old) => ({ ...old, record_id: event.target.value }))} />
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 12 }}>
        <button type="button" onClick={analyze} disabled={loading || !file}>{loading ? "Çözümleniyor…" : "Görseli çözümle"}</button>
        <button type="button" onClick={exportToMotor} disabled={!analysis}>Motora aktar</button>
      </div>
      {status && <p role="status" style={{ color: "#cbd5e1", marginBottom: 0 }}>{status}</p>}
    </section>
  );
}
