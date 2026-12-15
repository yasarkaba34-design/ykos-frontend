import React, { useState, useMemo } from 'react';
import { Globe, Layers, Search, Copy, Check, MapPin, BookOpen, Code } from 'lucide-react';

import YKOS_DATA from './ykos_kuresel_harita_verisi.json';
import './atlas.css';
const LAYERS = [
  { id: 'turk_ana', label: 'Türk Dili ve Lehçeleri (Ana Gövde)', color: '#F59E0B' },
  { id: 'avrasya', label: 'Avrasya Sondan Eklemeli Kuşağı', color: '#38BDF8' },
  { id: 'guney_asya', label: 'Güney Asya (Dravid)', color: '#10B981' },
  { id: 'amerika', label: 'Amerika Yerli Dilleri', color: '#F43F5E' }
];

export default function YKOSKureselHarita() {
  const [zoom, setZoom] = useState(1);
  const [wide, setWide] = useState(false);
  const frame = React.useRef(null);
  React.useLayoutEffect(() => {
    const box = frame.current;
    if (!box) return;
    const p = selectedNode?.svgPos || {x:500,y:250};
    box.scrollLeft = box.scrollWidth * p.x / 1000 - box.clientWidth / 2;
    box.scrollTop = box.scrollHeight * p.y / 500 - box.clientHeight / 2;
  }, [zoom, wide, selectedId, searchQuery]);
  
  const [activeLayers, setActiveLayers] = useState(['turk_ana', 'avrasya', 'guney_asya', 'amerika']);
  const [selectedId, setSelectedId] = useState('turk-anadolu');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('matrix');
  const [copied, setCopied] = useState(false);

  const toggleLayer = (layerId) => {
    setActiveLayers((prev) =>
      prev.includes(layerId) ? prev.filter((id) => id !== layerId) : [...prev, layerId]
    );
  };

  const filteredData = useMemo(() => {
    return YKOS_DATA.filter((item) => {
      const matchesLayer = activeLayers.includes(item.layer);
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.rootExample.toLowerCase().includes(q) ||
        item.toponymyNote.toLowerCase().includes(q);
      return matchesLayer && matchesSearch;
    });
  }, [activeLayers, searchQuery]);

  const selectedNode = useMemo(
    () => filteredData.find((d) => d.id === selectedId) || filteredData[0],
    [selectedId, filteredData]
  );

  const getLayerColor = (layerId) => LAYERS.find((l) => l.id === layerId)?.color || '#F59E0B';

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(filteredData, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="khAtlas" className="min-h-screen bg-[#070B14] text-slate-100 p-4 md:p-6 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        <nav><a href="/">← YKOS</a><a href="/dil-atlasi">Bağımsız atlas ↗</a><a href="https://ykos-dil-atlasi.vercel.app/veri.html">969 dil kaydı ↗</a></nav>
<p>Pilot çalışma · Harita şematiktir. Kök sabitliği ve yer adı yorumları YKOS araştırma önerileridir.</p>
        <header className="border border-amber-500/30 bg-[#0B1221] rounded-xl p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold tracking-widest uppercase">
              <Globe className="w-4 h-4" />
              <span>YKOS • Türk Dilleri ve Tarihi Araştırmaları Merkezi</span>
            </div>
            <h1 className="text-xl md:text-2xl font-bold text-amber-300 mt-1">
              Küresel Kök-Hece ve Sondan Eklemeli Dil Haritası
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              Türk dili ve lehçeleri ana gövdesi merkezli tipolojik, morfolojik ve toponomik karşılaştırma katmanları
            </p>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-amber-400/70 absolute left-3 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Bölge, kök veya toponimi ara..."
              className="w-full bg-[#070B14] border border-amber-500/30 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-400"
            />
          </div>
        </header>

        {/* Katman Filtreleri */}
        <div className="bg-[#0B1221] border border-slate-800 rounded-xl p-4 flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-slate-400 mr-2">
            <Layers className="w-4 h-4 text-amber-400" />
            <span>Katmanlar:</span>
          </div>
          {LAYERS.map((layer) => {
            const active = activeLayers.includes(layer.id);
            return (
              <button
                key={layer.id}
                aria-pressed={active} onClick={() => toggleLayer(layer.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition flex items-center gap-2 ${
                  active
                    ? 'bg-slate-900 border-amber-400/60 text-slate-100'
                    : 'bg-[#070B14] border-slate-800 text-slate-500'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: active ? layer.color : '#475569' }}
                />
                {layer.label}
              </button>
            );
          })}
        </div>

        {/* Ana Harita ve Sağ Detay Paneli */}
        <div className={wide ? "grid khWide" : "grid"}>
          {/* Sol: Etkileşimli Dünya Haritası */}
          <div className="lg:col-span-8 bg-[#0B1221] border border-amber-500/20 rounded-xl p-4 relative overflow-hidden">
            <div className="text-xs text-slate-400 mb-2 flex justify-between items-center">
              <span>Koordinatlı Kök-Hece Dağılım Haritası (Düğüme tıklayarak inceleyin)</span>
              <span className="text-amber-400 font-mono">{filteredData.length} Aktif Bölge</span>
            </div>
            <div className="khTools">
              <button aria-label="Uzaklaştır" disabled={zoom<=1} onClick={()=>setZoom(zoom-.5)}>−</button>
              <output aria-live="polite">%{zoom*100}</output>
              <button aria-label="Yakınlaştır" disabled={zoom>=3} onClick={()=>setZoom(zoom+.5)}>+</button>
              <button onClick={()=>setZoom(1)}>Sıfırla</button>
              <button aria-pressed={wide} onClick={()=>setWide(!wide)}>{wide?'Paneli yana al':'Haritayı genişlet'}</button>
            </div>
            <div className="khFrame" ref={frame} tabIndex={0} aria-label="Kaydırılabilir dünya haritası">
            <svg style={{width:zoom*100+'%',minWidth:zoom*780+'px',display:'block'}} viewBox="0 0 1000 500" className="w-full h-auto bg-[#060911] rounded-lg border border-slate-800/80">
              {/* Enlem-Boylam Izgarası */}
              {[100, 200, 300, 400].map((y) => (
                <line key={y} x1="0" y1={y} x2="1000" y2={y} stroke="#1E293B" strokeWidth="0.7" strokeDasharray="4 4" />
              ))}
              {[200, 400, 600, 800].map((x) => (
                <line key={x} x1={x} y1="0" x2={x} y2="500" stroke="#1E293B" strokeWidth="0.7" strokeDasharray="4 4" />
              ))}

              {/* Kıta Silüetleri (Şematik) */}
              {/* Kuzey Amerika */}
              <path d="M120,95 L270,85 L310,160 L255,245 L210,295 L180,240 L130,175 Z" fill="#111C33" stroke="#263554" strokeWidth="1.5" />
              {/* Güney Amerika */}
              <path d="M265,315 L345,335 L360,415 L305,470 L275,400 Z" fill="#111C33" stroke="#263554" strokeWidth="1.5" />
              {/* Avrupa */}
              <path d="M475,110 L585,95 L605,175 L540,205 L480,185 Z" fill="#111C33" stroke="#263554" strokeWidth="1.5" />
              {/* Afrika */}
              <path d="M480,225 L585,225 L615,325 L555,425 L500,340 Z" fill="#111C33" stroke="#263554" strokeWidth="1.5" />
              {/* Asya */}
              <path d="M590,100 L860,110 L875,245 L765,305 L675,325 L610,235 L585,180 Z" fill="#111C33" stroke="#263554" strokeWidth="1.5" />
              {/* Avustralya */}
              <path d="M775,355 L875,355 L885,425 L785,430 Z" fill="#111C33" stroke="#263554" strokeWidth="1.5" />

              {/* Türk Dili ve Lehçeleri Ana Gövde Bağlantı Hattı */}
              {activeLayers.includes('turk_ana') && (
                <path
                  d="M565,215 L605,165 L675,205 L790,135"
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                  opacity="0.7"
                />
              )}

              {/* Bölge Düğümleri */}
              {filteredData.map((node) => {
                const [label,dx,dy] = ({
                  'turk-anadolu':['Anadolu · Balkanlar',-24,24],
                  'turk-ortaasya':['Orta Asya',-10,49],
                  'turk-sibirya':['Sibirya',16,-36],
                  'turk-idilural':['İdil-Ural',20,-43],
                  'avrasya-mogol':['Moğol · Tunguz',23,-18],
                  'avrasya-finugor':['Fin-Ugor',-25,-17],
                  'avrasya-kore-japon':['Kore · Japonya',17,31],
                  'guneyasya-dravid':['Dravid',22,23],
                  'amerika-kecuva':['Keçuva · Aymara',26,23],
                  'amerika-nahuatl':['Nahuatl',25,-21]
                })[node.id] || [node.name,20,20];
                const isSelected = selectedNode?.id === node.id;
                const color = getLayerColor(node.layer);
                return (
                  <g
                    key={node.id} role="button" tabIndex={0} aria-label={node.name} aria-pressed={isSelected}
                    onKeyDown={e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();setSelectedId(node.id)}}}
                    onClick={() => setSelectedId(node.id)}
                    className="cursor-pointer transition-transform"
                  >
                    <title>{node.name}</title>
                    <line x1={node.svgPos.x} y1={node.svgPos.y} x2={node.svgPos.x+dx} y2={node.svgPos.y+dy} stroke={color} opacity=".75"/>
                    <circle cx={node.svgPos.x} cy={node.svgPos.y} r="24" fill="transparent"/>
                    {isSelected && (
                      <circle
                        cx={node.svgPos.x}
                        cy={node.svgPos.y}
                        r="16"
                        fill="none"
                        stroke={color}
                        strokeWidth="2"
                        opacity="0.6"
                      />
                    )}
                    <circle
                      cx={node.svgPos.x}
                      cy={node.svgPos.y}
                      r={isSelected ? '8' : '6'}
                      fill={color}
                      stroke="#070B14"
                      strokeWidth="2"
                    />
                    <text
                      x={node.svgPos.x + dx} textAnchor={dx<0?"end":"start"} stroke="#060911" strokeWidth="5" paintOrder="stroke"
                      y={node.svgPos.y + dy + 5}
                      fill={isSelected ? '#FDE68A' : '#CBD5E1'}
                      fontSize="17"
                      fontWeight={isSelected ? 'bold' : 'normal'}
                    >
                      {label}
                    </text>
                  </g>
                );
              })}
            </svg></div>
          </div>

          {/* Sağ: Seçili Bölge Kök-Ek Çözümleme Paneli */}
          <div className="lg:col-span-4 bg-[#0B1221] border border-amber-500/30 rounded-xl p-5 flex flex-col justify-between">
            {!selectedNode && <p>Seçilen filtrelere uygun bölge bulunamadı.</p>}
            {selectedNode && (
              <div className="space-y-4">
                <div>
                  <span
                    className="inline-block px-2.5 py-1 rounded text-xs font-semibold mb-2"
                    style={{
                      backgroundColor: `${getLayerColor(selectedNode.layer)}20`,
                      color: getLayerColor(selectedNode.layer)
                    }}
                  >
                    {selectedNode.layerLabel}
                  </span>
                  <h2 className="text-lg font-bold text-amber-300">{selectedNode.name}</h2>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-1 font-mono">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    <span>
                      Koordinat: {selectedNode.coords[0]}°, {selectedNode.coords[1]}°
                    </span>
                  </div>
                </div>

                <div className="bg-[#070B14] border border-slate-800 rounded-lg p-3 space-y-2">
                  <div className="text-xs text-slate-400">Kök-Hece Yapısı</div>
                  <div className="text-sm font-mono text-amber-400">{selectedNode.rootExample}</div>
                  {selectedNode.id === 'turk-anadolu' && <a className="khMotor" href="/kok-hece-motoru?atlas=gor">“gör” kökünü motorda incele →</a>}
                  <div className="text-xs text-slate-400 pt-1">Sondan Eklemeli Zincir Örneği</div>
                  <div className="text-sm font-mono text-sky-300">{selectedNode.suffixChain}</div>
                </div>

                <div>
                  <div className="text-xs text-slate-400 mb-1">Kök Sabitliği & İşleyiş</div>
                  <div className="text-sm text-slate-200">{selectedNode.rootStability}</div>
                </div>

                <div>
                  <div className="text-xs text-slate-400 mb-1">YKOS Toponimi & Karşılaştırma Notu</div>
                  <p className="text-sm text-slate-300 leading-relaxed">{selectedNode.toponymyNote}</p>
                </div>

                <div>
                  <div className="text-xs text-slate-400 mb-1.5">Temel Söz Varlığı Örnekleri (su, taş, dağ, ak, kara, yol, gün, ay)</div>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedNode.sampleWords.map((w, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 bg-slate-900 border border-amber-500/20 rounded text-xs font-mono text-amber-200"
                      >
                        {w}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Alt Bölüm: Veri Matrisi ve JSON Dışa Aktarma */}
        <div className="bg-[#0B1221] border border-slate-800 rounded-xl p-5">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-4">
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab('matrix')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 ${
                  activeTab === 'matrix'
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                Karşılaştırmalı Veri Matrisi
              </button>
              <button
                onClick={() => setActiveTab('json')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 ${
                  activeTab === 'json'
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Code className="w-3.5 h-3.5" />
                YKOS Motor JSON Çıktısı
              </button>
            </div>

            <button
              onClick={handleCopyJson}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900 border border-amber-500/40 text-amber-300 hover:bg-slate-800 flex items-center gap-1.5"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'JSON Kopyalandı' : 'JSON Kopyala'}
            </button>
          </div>

          {activeTab === 'matrix' ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-800 text-amber-400 text-xs uppercase">
                    <th className="py-2.5 px-3">Bölge / Saha</th>
                    <th className="py-2.5 px-3">Katman</th>
                    <th className="py-2.5 px-3">Kök Örneği</th>
                    <th className="py-2.5 px-3">Ek Zinciri</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {filteredData.map((row) => (
                    <tr
                      key={row.id}
                      onClick={() => setSelectedId(row.id)}
                      className={`cursor-pointer hover:bg-slate-900/80 ${
                        selectedNode?.id === row.id ? 'bg-amber-500/10' : ''
                      }`}
                    >
                      <td className="py-2.5 px-3 font-medium text-slate-200">{row.name}</td>
                      <td className="py-2.5 px-3 text-xs text-slate-400">{row.layerLabel}</td>
                      <td className="py-2.5 px-3 font-mono text-xs text-amber-300">{row.rootExample}</td>
                      <td className="py-2.5 px-3 font-mono text-xs text-sky-300">{row.suffixChain}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <pre className="bg-[#070B14] border border-slate-800 rounded-lg p-4 text-xs font-mono text-emerald-300 overflow-x-auto max-h-80">
              {JSON.stringify(filteredData, null, 2)}
            </pre>
          )}
        </div>
      </div>
    </div>
  );
}
