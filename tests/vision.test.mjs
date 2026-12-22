import {test} from "node:test";
import assert from "node:assert/strict";
import {grayscale,detectRegions,descriptor,match,similarity,mergeReferences,buildReviewRecord,SIDE} from "../src/vision/shapeEngine.mjs";

const w=72,h=72;
function fixture(kind,dx=0,dy=0){
  const a=new Uint8Array(w*h).fill(255);
  for(let y=12;y<57;y++)for(let x=12;x<57;x++){
    const mark=kind==="cross"?Math.abs(x-34)<4||Math.abs(y-34)<4:Math.abs(x-y)<4;
    if(mark)a[(y+dy)*w+x+dx]=0;
  }
  return a;
}
test("transparent pixels are white; invalid dimensions rejected",()=>{
  assert.equal(grayscale(new Uint8Array(16),2,2)[0],255);
  assert.throws(()=>grayscale(new Uint8Array(4),2,2));
});
test("real regions and no false positives in plain image",()=>{
  assert.equal(detectRegions(fixture("cross"),w,h).length,1);
  assert.equal(detectRegions(new Uint8Array(w*h).fill(255),w,h).length,0);
});
test("descriptor discriminates shapes and tolerates translations",()=>{
  const a=descriptor(fixture("cross"),w,h,[0,0,w,h]), b=descriptor(fixture("cross",4,3),w,h,[0,0,w,h]), c=descriptor(fixture("diagonal"),w,h,[0,0,w,h]);
  assert.equal(a.length,SIDE*SIDE);
  assert.equal(similarity(a,b),1);
  assert.ok(similarity(a,c)<.7);
  const refs=[{id:"a",label:"cross",source:"synthetic test fixture",status:"human_reviewed",feature:a},{id:"c",label:"diagonal",source:"synthetic test fixture",status:"human_reviewed",feature:c}];
  assert.equal(match(b,refs)[0].label,"cross");
  assert.equal(match(b,refs,"a")[0].label,"diagonal");
  assert.deepEqual(match(b,[]),[]);
  assert.deepEqual(match(b,[{...refs[0],status:"unverified"}]),[]);
  assert.throws(()=>mergeReferences([],[{...refs[0],source:""}]));
});
test("no automatic linguistic sequence; reviewed data retains source",()=>{
  const result=buildReviewRecord({recordId:"r",source:{catalog:"test"},segments:[{id:"a",bbox:[1,2,3,4]},{id:"b",bbox:[5,6,7,8]}],review:{a:{status:"human_reviewed",label:"test"}},polarity:"dark"});
  assert.equal(result.verified_count,1);assert.equal(result.sequenceText,"");assert.equal(result.model_loaded,false);
  assert.equal(result.segments[1].review.status,"needs_review");assert.equal(result.source.catalog,"test");
});
