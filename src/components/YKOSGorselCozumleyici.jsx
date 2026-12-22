import React, { useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { grayscale, detectRegions, descriptor, match, mergeReferences, validReference, buildReviewRecord, MAX_REFS, VERSION } from "../vision/shapeEngine.mjs";
import "./ykosVision.css";

const STORAGE_KEY = "ykos-vision-reference-bank-v2";
const uid = () => globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2);
const emptySource = { country: "", region: "", catalog: "", context: "inscription", note: "" };
function loadBank() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]").filter(validReference).slice(0, MAX_REFS); }
  catch { return []; }
}
function download(data, name) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], {type:"application/json"}));
  const a = document.createElement("a"); a.href=url; a.download=name; a.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
const motorWord = value => /^[a-zçğıöşüâîû]+$/i.test(value) && /[aeıioöuü]/i.test(value);
const format = n => (n*100).toFixed(1)+"%";

export default function YKOSGorselCozumleyici(){
  const navigate = useNavigate();
  const [image, setImage] = useState(null);
  const [regions, setRegions] = useState([]);
  const [selected, setSelected] = useState("");
  const [polarity, setPolarity] = useState("dark");
  const [source, setSource] = useState(emptySource);
  const [reviews, setReviews] = useState({});
  const [bank, setBank] = useState(loadBank);
  const [label, setLabel] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [manual, setManual] = useState(false);
  const [draft, setDraft] = useState(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const runId = useRef(0), dragStart=useRef(null);
  const active=regions.find(r=>r.id===selected);
  const feature=useMemo(()=>{
    if(!image||!active)return null;
    const [x,y,w,h]=active.bbox;
    const pad=active.manual?0:Math.max(2,Math.round(Math.max(w,h)*.08));
    const left=Math.max(0,x-pad),top=Math.max(0,y-pad);
    return descriptor(image.gray,image.width,image.height,[left,top,Math.min(image.width,x+w+pad)-left,Math.min(image.height,y+h+pad)-top],polarity);
  },[image,active,polarity]);
  const candidates=useMemo(()=>match(feature,bank, image&&active?image.id+":"+active.id:null),[feature,bank,image,active]);
  const reviewed=Object.values(reviews).filter(r=>r.status==="human_reviewed").length;
  const recordSource = image ? {...source,filename:image.name,original_width:image.originalWidth,original_height:image.originalHeight,
    analysis_width:image.width,analysis_height:image.height,coordinate_space:"analysis_pixels"} : source;
  const selectRegion = (id) => { setSelected(id);setLabel(reviews[id]?.label||"");setConfirmed(false); };
  function resetResults(){setRegions([]);setSelected("");setReviews({});setLabel("");setConfirmed(false);setDraft(null);dragStart.current=null;}
  function updateBank(next){
    setBank(next);
    try{localStorage.setItem(STORAGE_KEY,JSON.stringify(next));setMessage("Referanslar bu tarayıcıya kaydedildi.");}
    catch{setMessage("Tarayıcı kaydı kullanılamadı; oturum kapanmadan referans JSON dosyasını indiriniz.");}
  }
  async function chooseFile(file){
    if(!file)return;
    const current=++runId.current;
    setError("");setMessage("");setBusy(true);setImage(null);resetResults();setSource(emptySource);
    try{
      if(file.size>15*1024*1024 || !/^image\/(png|jpeg|webp|gif|bmp|avif)$/i.test(file.type))throw new Error("PNG, JPEG, WebP, GIF, BMP veya AVIF biçiminde en fazla 15 MB görsel seçin.");
      const bitmap=await createImageBitmap(file);
      try {
        const scale=Math.min(1,1400/Math.max(bitmap.width,bitmap.height));
        const width=Math.max(2,Math.round(bitmap.width*scale)),height=Math.max(2,Math.round(bitmap.height*scale));
        const canvas=document.createElement("canvas");canvas.width=width;canvas.height=height;
        const ctx=canvas.getContext("2d",{willReadFrequently:true});
        if(!ctx)throw new Error("Görsel işleme tarayıcıda başlatılamadı.");
        ctx.fillStyle="#fff";ctx.fillRect(0,0,width,height);ctx.drawImage(bitmap,0,0,width,height);
        const gray=grayscale(ctx.getImageData(0,0,width,height).data,width,height);
        if(current!==runId.current)return;
        setImage({id:uid(),name:file.name,width,height,originalWidth:bitmap.width,originalHeight:bitmap.height,gray,url:canvas.toDataURL("image/png")});
        setMessage("Görsel hazır. Analiz et düğmesiyle piksel taramasını başlatın.");
      }finally{bitmap.close();}
    }catch(e){if(current===runId.current)setError(e.message||"Görsel açılamadı.");}
    finally{if(current===runId.current)setBusy(false);}
  }
  function analyze(){
    if(!image)return;
    setError("");resetResults();
    const next=detectRegions(image.gray,image.width,image.height,polarity);
    setRegions(next);setSelected(next[0]?.id||"");
    setMessage(next.length?next.length+" görsel bölge gösteriliyor"+(next.length===80?" (otomatik üst sınır)":"")+". Bunlar işaret adayıdır; tek tek kontrol edin.":"Otomatik bölge bulunamadı. Açık/koyu tercihini değiştirin veya elle alan seçin.");
  }
  function point(e){
    const svg=e.currentTarget,rect=svg.getBoundingClientRect();
    return [Math.max(0,Math.min(image.width,Math.round((e.clientX-rect.left)*image.width/rect.width))),Math.max(0,Math.min(image.height,Math.round((e.clientY-rect.top)*image.height/rect.height)))];
  }
  const box=(a,b)=>[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1])];
  function startDraw(e){if(!manual)return;const p=point(e);dragStart.current=p;setDraft([p[0],p[1],0,0]);e.currentTarget.setPointerCapture(e.pointerId);}
  function moveDraw(e){if(manual&&dragStart.current)setDraft(box(dragStart.current,point(e)));}
  function endDraw(e){
    if(!dragStart.current)return;
    const b=box(dragStart.current,point(e));dragStart.current=null;setDraft(null);
    if(b[2]<3||b[3]<3){setError("Daha geniş bir alan seçin.");return;}
    if(regions.length>=100){setError("En fazla 100 bölge seçilebilir.");return;}
    const id="manual_"+uid();setRegions(old=>[...old,{id,bbox:b,status:"needs_review",manual:true}]);selectRegion(id);setManual(false);setError("");
  }
  function verify(){
    if(!active || !confirmed || !label.trim() || !source.catalog.trim()){setError("İşaret etiketi, kaynak/katalog künyesi ve insan onayı gerekli.");return;}
    setReviews(old=>({...old,[active.id]:{status:"human_reviewed",label:label.trim(),source:source.catalog.trim(),reviewed_at:new Date().toISOString()}}));
    setConfirmed(false);setError("");setMessage("İşaret insan onaylı çalışma kaydı olarak işaretlendi.");
  }
  function addReference(){
    const r=reviews[active?.id];
    if(!r||r.status!=="human_reviewed"||!feature){setError("Önce kaynaklı bir bölgeyi onaylayın. Siluet çıkarılamadıysa başka alan seçin.");return;}
    if(bank.length>=MAX_REFS && !bank.some(x=>x.id===image.id+":"+active.id)){setError("200 referans sınırına ulaşıldı. Dışa aktararak saklayın.");return;}
    if(source.context==="editorial"){setError("Temsili/kompozit görseller referans eğitimine alınmaz.");return;}
    updateBank(mergeReferences(bank,[{id:image.id+":"+active.id,label:r.label,source:r.source,status:"human_reviewed",feature,
      provenance:{...recordSource,bbox:active.bbox,polarity},reviewed_at:r.reviewed_at}]));
  }
  async function importBank(file){
    if(!file)return;setError("");
    try{
      if(file.size>2*1024*1024)throw new Error("Referans dosyası en fazla 2 MB olabilir.");
      const parsed=JSON.parse(await file.text());
      if(parsed.schema_version!=="0.2.0" || parsed.engine!==VERSION)throw new Error("Bu dosya YKOS piksel referans formatında değil.");
      updateBank(mergeReferences(bank,parsed.references));
    }catch(e){setError(e.message||"Referans dosyası okunamadı.");}
  }
  function exportReview(){download(buildReviewRecord({recordId:image.id,source:recordSource,segments:regions,review:reviews,polarity}),"ykos_vision_"+image.id+".json");}
  function sendToMotor(){
    const r=reviews[active?.id];
    if(!r||r.status!=="human_reviewed"||!motorWord(r.label)){setError("Kök-hece motoruna yalnız insan onaylı, Türkçe harflerden oluşan tek bir sözcük aktarılabilir. Diğer işaretleri JSON olarak indirin.");return;}
    navigate("/kok-hece-motoru",{state:{vision:{label:r.label,record_id:image.id,segment_id:active.id,source:{...recordSource,catalog:r.source},bbox:active.bbox,review_status:r.status}}});
  }
  const sourceField = (key,value) => {
    setSource(old=>({...old,[key]:value}));
    // A changed künye must be reviewed again; earlier approvals cannot silently inherit it.
    setReviews({});setConfirmed(false);
  };
  return <main className="ykos-vision">
    <nav><Link to="/">← Ana sayfa</Link><Link to="/analiz">Sözcük analizi</Link><Link to="/kok-hece-motoru">Kök-hece motoru</Link></nav>
    <header><h1>YKOS Görsel Çözümleme</h1><p>Deneysel sürüm · {VERSION} · Eğitilmiş sinir ağı bağlı değil</p>
      <p>Görsel bölgeler piksel verisinden çıkarılır. Benzerlik, insan tarafından eklenen kaynaklı referanslarla hesaplanır; kesin okuma, tarih veya köken sonucu değildir. Görselleriniz bu cihazda işlenir.</p>
    </header>
    <section className="vision-card">
      <h2>1. Görsel ve künye</h2>
      <label>Görsel yükle<input data-testid="vision-file" type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/bmp,image/avif" onChange={e=>chooseFile(e.target.files?.[0])}/></label>
      {busy&&<p role="status">Görsel hazırlanıyor…</p>}
      <div className="vision-fields">
        <label>Ülke<input value={source.country} maxLength={100} onChange={e=>sourceField("country",e.target.value)}/></label>
        <label>Bölge / buluntu yeri<input value={source.region} maxLength={160} onChange={e=>sourceField("region",e.target.value)}/></label>
        <label>Kaynak, katalog numarası / bağlantı<input data-testid="vision-catalog" value={source.catalog} maxLength={500} onChange={e=>sourceField("catalog",e.target.value)} placeholder="Örn. müze envanteri, yayın, tanıklık"/></label>
        <label>Tür<select value={source.context} onChange={e=>sourceField("context",e.target.value)}><option value="inscription">Yazıt</option><option value="rock_art">Kaya resmi / damga</option><option value="textile">Halı / dokuma</option><option value="object">Nesne / seramik</option><option value="editorial">Temsili / kompozit görsel</option><option value="other">Diğer</option></select></label>
        <label>Not<input value={source.note} maxLength={500} onChange={e=>sourceField("note",e.target.value)}/></label>
      </div>
      <div className="vision-actions"><label>İşaret tonu<select value={polarity} onChange={e=>{setPolarity(e.target.value);resetResults();}}><option value="dark">Koyu çizgi</option><option value="light">Açık çizgi</option></select></label><button data-testid="vision-analyze" disabled={!image||busy} onClick={analyze}>Görseli analiz et</button><button disabled={!image} onClick={()=>{setManual(!manual);setDraft(null);dragStart.current=null;}}>{manual?"Elle seçimi bitir":"Elle alan seç"}</button></div>
      {message&&<p role="status" className="vision-message">{message}</p>}{error&&<p role="alert" className="vision-error">{error}</p>}
    </section>
    {image&&<section className="vision-card"><h2>2. Görsel bölgeler — {regions.length}</h2><p>{image.name} · {image.width} × {image.height} analiz pikseli {manual?"— Görüntü üzerinde alanı sürükleyin.":""}</p>
      <div className="vision-image"><img src={image.url} alt="İncelenen görsel"/><svg viewBox={`0 0 ${image.width} ${image.height}`} aria-label="Bölge seçim katmanı" style={{touchAction:manual?"none":"auto",cursor:manual?"crosshair":"pointer"}} onPointerDown={startDraw} onPointerMove={moveDraw} onPointerUp={endDraw} onPointerCancel={()=>{dragStart.current=null;setDraft(null);}}>
        {regions.map(r=><rect key={r.id} x={r.bbox[0]} y={r.bbox[1]} width={r.bbox[2]} height={r.bbox[3]} fill={r.id===selected?"#ffd70033":"#00d9ff15"} stroke={r.id===selected?"#ffd700":reviews[r.id]?.status==="human_reviewed"?"#67e8a0":"#00d9ff"} strokeWidth="2" vectorEffect="non-scaling-stroke" onClick={()=>{if(!manual)selectRegion(r.id);}}/>)}
        {draft&&<rect x={draft[0]} y={draft[1]} width={draft[2]} height={draft[3]} fill="#ffd70033" stroke="#ffd700" strokeWidth="2" vectorEffect="non-scaling-stroke"/>}
      </svg></div>
      <div className="vision-regions">{regions.map((r,i)=><button key={r.id} aria-pressed={r.id===selected} onClick={()=>selectRegion(r.id)}>{i+1}. {reviews[r.id]?.status==="human_reviewed"?"Onaylı":r.manual?"Elle seçilen":"Aday"}</button>)}</div>
      {active&&<div className="vision-selection"><h3>Seçili bölge · {selected}</h3>
        <p>Koordinat: {active.bbox.join(", ")} · {feature?"Siluet çıkarıldı":"Siluet çıkarılamadı; daha geniş alan deneyin."}</p>
        <h3>En yakın görsel referanslar</h3>
        {candidates.length?<ul>{candidates.map(c=><li key={c.reference_id}><strong>{c.label}</strong> · {format(c.score)} şekil benzerliği · {c.source}</li>)}</ul>:<p>Karşılaştırılabilir onaylı referans yok. Okuma adayı üretilmedi.</p>}
        <label>Uzman / araştırmacı etiketi<input data-testid="vision-label" maxLength={100} value={label} onChange={e=>{setLabel(e.target.value);setConfirmed(false);}} placeholder="Etiket veya çevriyazı; kaynakla karşılaştırın"/></label>
        <label className="vision-check"><input data-testid="vision-confirm" type="checkbox" checked={confirmed} onChange={e=>setConfirmed(e.target.checked)}/>Bu alan ve etiketi kaynak üzerinden insan olarak kontrol ettim.</label>
        <div className="vision-actions"><button data-testid="vision-verify" onClick={verify} disabled={!confirmed||!label.trim()||!source.catalog.trim()}>Onaylı çalışma kaydı</button><button data-testid="vision-add-reference" disabled={!feature||reviews[active.id]?.status!=="human_reviewed"||source.context==="editorial"} onClick={addReference}>Referans bankasına ekle</button><button data-testid="vision-send" disabled={reviews[active.id]?.status!=="human_reviewed"||!motorWord(reviews[active.id]?.label||"")} onClick={sendToMotor}>Kök-hece motoruna gönder</button></div>
        <p>{reviews[active.id]?.status==="human_reviewed"?"Onaylı etiket: "+reviews[active.id].label:"İnsan onayı bekleniyor."}</p>
      </div>}
      <button disabled={!regions.length} onClick={exportReview}>Analiz kaydını indir · {reviewed} insan onayı</button>
    </section>}
    <section className="vision-card"><h2>3. Kaynaklı referans bankası · {bank.length}/{MAX_REFS}</h2>
      <p>İlk aşamada banka tarayıcıya özeldir. Referanslar diğer cihazlara JSON aktarımıyla taşınabilir; merkezi arşive otomatik kaydedilmez. Temsili görseller eğitim kaydı olarak kullanılmaz.</p>
      <div className="vision-actions"><button disabled={!bank.length} onClick={()=>download({schema_version:"0.2.0",engine:VERSION,references:bank},"ykos_vision_referanslar.json")}>Referansları indir</button><label>Referans JSON yükle<input type="file" accept=".json,application/json" onChange={e=>importBank(e.target.files?.[0])}/></label></div>
      {bank.length>0&&<ul>{bank.slice(0,20).map(r=><li key={r.id}>{r.label} · {r.source}</li>)}</ul>}
    </section>
  </main>;
}
