// YKOS Vision experimental pixel engine. No inferred reading, date or origin.
export const SIDE = 24;
export const VERSION = "0.2.0-pixel";
export const MAX_REFS = 200;

export function grayscale(rgba, width, height) {
  if (!Number.isInteger(width) || !Number.isInteger(height) || width < 2 || height < 2 ||
      width > 1600 || height > 1600 || rgba.length !== width * height * 4) {
    throw new Error("Görsel boyutu geçersiz veya 1600 piksel sınırını aşıyor.");
  }
  const gray = new Uint8Array(width * height);
  for (let i = 0; i < gray.length; i++) {
    const j = i * 4, alpha = rgba[j + 3] / 255;
    gray[i] = Math.round((rgba[j] * .299 + rgba[j + 1] * .587 + rgba[j + 2] * .114) * alpha + 255 * (1 - alpha));
  }
  return gray;
}

export function threshold(gray, width, height, polarity = "dark") {
  // Otsu threshold; constant or almost constant images cannot contain a reliable silhouette.
  const histogram = new Uint32Array(256);
  let sum = 0, min = 255, max = 0;
  for (const value of gray) { histogram[value]++; sum += value; min = Math.min(min, value); max = Math.max(max, value); }
  const mask = new Uint8Array(width * height);
  if (max - min < 12) return mask;
  let n = 0, total = 0, best = -1, cutoff = min;
  for (let t = min; t < max; t++) {
    n += histogram[t]; total += t * histogram[t];
    if (!n || n === gray.length) continue;
    const d = total / n - (sum - total) / (gray.length - n);
    const score = n * (gray.length - n) * d * d;
    if (score > best) { best = score; cutoff = t; }
  }
  for (let i = 0; i < mask.length; i++) mask[i] = polarity === "light" ? +(gray[i] > cutoff) : +(gray[i] <= cutoff);
  return mask;
}

export function detectRegions(gray, width, height, polarity = "dark") {
  const mask = threshold(gray, width, height, polarity);
  const visited = new Uint8Array(mask.length);
  const queue = new Int32Array(mask.length);
  const regions = [];
  const minPixels = Math.max(7, Math.floor(width * height * 0.00012));
  for (let start = 0; start < mask.length; start++) {
    if (!mask[start] || visited[start]) continue;
    let head = 0, tail = 1, minX = start % width, maxX = minX;
    let minY = Math.floor(start / width), maxY = minY;
    visited[start] = 1; queue[0] = start;
    while (head < tail) {
      const index = queue[head++], x = index % width, y = Math.floor(index / width);
      minX = Math.min(minX, x); maxX = Math.max(maxX, x);
      minY = Math.min(minY, y); maxY = Math.max(maxY, y);
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        if (!dx && !dy) continue;
        const xx = x + dx, yy = y + dy;
        if (xx < 0 || xx >= width || yy < 0 || yy >= height) continue;
        const next = yy * width + xx;
        if (mask[next] && !visited[next]) { visited[next] = 1; queue[tail++] = next; }
      }
    }
    const w = maxX - minX + 1, h = maxY - minY + 1;
    if (tail < minPixels || w < 4 || h < 4 || w * h > width * height * .75) continue;
    regions.push({ bbox: [minX, minY, w, h], pixels: tail });
  }
  // Prioritize larger components; cap computation, then order geometrically (not a reading order).
  return regions.sort((a,b) => b.pixels - a.pixels).slice(0,80)
    .sort((a,b) => a.bbox[1] - b.bbox[1] || a.bbox[0] - b.bbox[0])
    .map((r,i) => ({ id: "seg_" + (i+1), ...r, status: "needs_review" }));
}

export function descriptor(gray, width, height, bbox, polarity = "dark") {
  if (!Array.isArray(bbox) || bbox.length !== 4 || !bbox.every(Number.isFinite)) return null;
  const [rawX, rawY, rawW, rawH] = bbox;
  const x = Math.max(0, Math.floor(rawX)), y = Math.max(0, Math.floor(rawY));
  const w = Math.min(width - x, Math.ceil(rawW)), h = Math.min(height - y, Math.ceil(rawH));
  if (w < 2 || h < 2) return null;
  const crop = new Uint8Array(w*h);
  for (let j=0;j<h;j++) crop.set(gray.subarray((y+j)*width+x,(y+j)*width+x+w),j*w);
  const mask = threshold(crop,w,h,polarity);
  let left=w, right=-1, top=h, bottom=-1, count=0;
  for (let j=0;j<h;j++) for(let i=0;i<w;i++) if(mask[j*w+i]){
    left=Math.min(left,i); right=Math.max(right,i); top=Math.min(top,j); bottom=Math.max(bottom,j); count++;
  }
  if(count<4 || count===w*h) return null;
  const cw=right-left+1,ch=bottom-top+1, scale=(SIDE-2)/Math.max(cw,ch);
  const ow=Math.max(1,Math.round(cw*scale)),oh=Math.max(1,Math.round(ch*scale));
  const ox=Math.floor((SIDE-ow)/2),oy=Math.floor((SIDE-oh)/2);
  const feature = Array(SIDE*SIDE).fill(0);
  for(let j=0;j<oh;j++) for(let i=0;i<ow;i++){
    const sx0=left+Math.floor(i*cw/ow),sx1=left+Math.max(Math.floor(i*cw/ow)+1,Math.ceil((i+1)*cw/ow));
    const sy0=top+Math.floor(j*ch/oh),sy1=top+Math.max(Math.floor(j*ch/oh)+1,Math.ceil((j+1)*ch/oh));
    let foreground=0, area=0;
    for(let yy=sy0;yy<Math.min(bottom+1,sy1);yy++) for(let xx=sx0;xx<Math.min(right+1,sx1);xx++){foreground+=mask[yy*w+xx];area++;}
    feature[(oy+j)*SIDE+ox+i]=+(foreground/Math.max(1,area)>=.33);
  }
  return feature.some(Boolean) ? feature : null;
}

export function similarity(a,b){
  if (!a || !b || a.length!==SIDE*SIDE || b.length!==SIDE*SIDE) return 0;
  let countA=0,countB=0;
  for(let i=0;i<a.length;i++){countA+=a[i];countB+=b[i];}
  if(!countA || !countB) return 0;
  let best=0;
  for(let dy=-1;dy<=1;dy++) for(let dx=-1;dx<=1;dx++){
    let overlap=0;
    for(let y=0;y<SIDE;y++) for(let x=0;x<SIDE;x++){
      const xx=x+dx,yy=y+dy;
      if(xx>=0&&xx<SIDE&&yy>=0&&yy<SIDE) overlap+=a[y*SIDE+x]*b[yy*SIDE+xx];
    }
    best=Math.max(best,2*overlap/(countA+countB));
  }
  return best; // Dice overlap, not a calibrated probability.
}

export const validReference = r => !!r && typeof r.id==="string" &&
  typeof r.label==="string" && r.label.trim().length>0 && r.label.length<=100 &&
  typeof r.source==="string" && r.source.trim().length>0 && r.source.length<=500 &&
  r.status==="human_reviewed" && r.provenance?.context!=="editorial" && r.feature?.length===SIDE*SIDE &&
  Array.isArray(r.feature) && r.feature.every(v=>v===0||v===1) && r.feature.some(Boolean);

export function match(feature,references,excludeId){
  if(!feature)return [];
  const bestByLabel = new Map();
  for(const ref of references.filter(validReference).slice(0,MAX_REFS)){
    if(ref.id===excludeId)continue;
    const score=similarity(feature,ref.feature);
    const old=bestByLabel.get(ref.label);
    if(!old || score>old.score)bestByLabel.set(ref.label,{label:ref.label,score,source:ref.source,reference_id:ref.id});
  }
  return [...bestByLabel.values()].sort((a,b)=>b.score-a.score).slice(0,3);
}

export function mergeReferences(existing,incoming){
  if(!Array.isArray(incoming) || incoming.length>MAX_REFS || !incoming.every(validReference))
    throw new Error("Geçersiz veya kaynak/onay bilgisi eksik referans dosyası.");
  return [...new Map([...existing.filter(validReference),...incoming].map(r=>[r.id,r])).values()].slice(0,MAX_REFS);
}

export function buildReviewRecord({recordId,source,segments,review,polarity}){
  const reviewed=segments.filter(s=>review[s.id]?.status==="human_reviewed" && review[s.id]?.label?.trim());
  return {schema_version:"0.2.0",engine:VERSION,model_loaded:false,record_id:recordId,source,
    polarity,segments:segments.map(s=>({segment_id:s.id,bbox:s.bbox,review:review[s.id]||{status:"needs_review"}})),
    verified_count:reviewed.length,sequence_order:"user selection required; geometric order is not reading order",
    sequenceText:"",reviewed_labels:reviewed.map(s=>({segment_id:s.id,label:review[s.id].label})),
    warning:"Görsel benzerliği ve insan etiketi tarih, dil, köken veya kesin okuma kanıtı değildir."};
}
