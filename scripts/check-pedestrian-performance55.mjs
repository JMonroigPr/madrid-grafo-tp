import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import{gunzipSync}from'node:zlib';
const core=fs.readFileSync('scripts/pedestrian-core51.js','utf8'),oldCore=fs.readFileSync('scripts/fixtures/pedestrian-core54.js','utf8'),codec=fs.readFileSync('scripts/pedestrian-codec55.js','utf8');
const context=vm.createContext({TextDecoder,Uint8Array,DataView});vm.runInContext(codec,context);
const manifest=JSON.parse(fs.readFileSync('pedestrian-manifest55.json','utf8')),packed=Buffer.concat(manifest.chunks.map(p=>fs.readFileSync(p))),raw=gunzipSync(packed),original=JSON.parse(gunzipSync(Buffer.concat(JSON.parse(fs.readFileSync('pedestrian-manifest51.json','utf8')).chunks.map(p=>fs.readFileSync(p)))).toString());
assert.equal(packed.length,manifest.bytes);assert.equal(raw.length,manifest.unpackedBytes);const decoded=context.pedestrianDecode55(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength));
assert.equal(decoded.nodes.length,original.nodes.length);assert.equal(decoded.edges.length,original.edges.length);
for(let i=0;i<original.nodes.length;i++)for(let j=0;j<3;j++)assert.equal(decoded.nodes[i][j],original.nodes[i][j],'Node '+i+'/'+j);
for(let i=0;i<original.edges.length;i++)for(let j=0;j<4;j++)assert.equal(decoded.edges[i][j],original.edges[i][j],'Edge '+i+'/'+j);
assert.equal(JSON.stringify(decoded.stations),JSON.stringify(original.stations));assert.equal(JSON.stringify(decoded.coverageSummary52),JSON.stringify(original.coverageSummary52));
assert.throws(()=>context.pedestrianDecode55(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength-1)),/incomplet/);
const oldBytes=JSON.parse(fs.readFileSync('pedestrian-manifest51.json','utf8')).bytes;assert.ok(manifest.bytes<oldBytes*.6);
console.log('OK: formato compacto exacto: '+original.nodes.length+' nodos, '+original.edges.length+' aristas, todos los accesos; '+(100*(1-manifest.bytes/oldBytes)).toFixed(1)+' % menos descarga');
// Compare independent old and optimized implementations on deterministic networks.
function scope(source){const c=vm.createContext({});vm.runInContext(source,c);return c}
const old=scope(oldCore),now=scope(core),ll=[40.42,-3.7],coordinates=()=>ll;
let seed=55;const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
function normalized(r){return JSON.stringify({areas:r.areas.map(a=>[a.minutes,[...a.edges].sort((a,b)=>a[0]-b[0]).map(([e,r])=>[e,r.map(pair=>pair.map(v=>+v.toFixed(12)))])]),missing:r.missing,used:r.used,provisional:r.provisional})}
for(let t=0;t<25;t++){
const nodes=Array.from({length:40},(_,i)=>[i,i%8,Math.floor(i/8)]),edges=[];for(let i=1;i<40;i++)edges.push([i-1,i,.1+random()*4,random()<.2?1:0]);for(let i=0;i<30;i++){const a=Math.floor(random()*40),b=Math.floor(random()*40);if(a!==b)edges.push([a,b,.1+random()*3,random()<.2?1:0])}
const stations=Object.fromEntries(Array.from({length:8},(_,i)=>['s'+i,{ll,name:'s'+i,access:[{node:i*5,delay:i%3,kind:'entrance'}]}])),model={nodes:Object.fromEntries(Object.keys(stations).map(id=>[id,{}]))},rows=Object.keys(stations).map(id=>({id,actual:Math.floor(random()*65),proposed:Math.floor(random()*65)})),stops=new Set(Object.keys(stations)),data={schema:1,nodes,edges,stations},a=old.pedestrianGraph51(data),b=now.pedestrianGraph51(data);
for(const view of['actual','proposed']){const expected=normalized(old.pedestrianAreas51(a,rows,view,stops,'s0',model,coordinates));assert.equal(normalized(now.pedestrianAreas51(b,rows,view,stops,'s0',model,coordinates)),expected,'Unchanged reachability '+t+'/'+view);const dense=now.pedestrianAreas55(b,rows,view,stops,'s0',model,coordinates);for(const area of dense.areas){area.edges=new Map();for(let i=0;i<edges.length;i++){const parts=now.pedestrianDenseRanges55(area,i);if(parts.length)area.edges.set(i,parts)}}assert.equal(normalized(dense),expected,'Dense labels preserve partial and disconnected intervals')}
assert.ok(b.cacheBytes55<=16777216);
}
console.log('OK: misma cobertura y recorte en 50 comparaciones con sentidos, cruces, accesos múltiples y límites');
// Worker cancellation and atomic complete pairs, using a small deterministic canvas.
const messages=[],draws=[],pause=()=>new Promise(r=>setTimeout(r,0));
class Canvas{constructor(w,h){this.width=w;this.height=h}getContext(){return{setTransform(){},beginPath(){},stroke(){},moveTo(x,y){draws.push([x,y])},lineTo(){}}}async convertToBlob(){return new Blob(['png'])}}
const worker=vm.createContext({postMessage:m=>messages.push(m),OffscreenCanvas:Canvas,Blob,setTimeout,TextDecoder,Uint8Array,DataView});vm.runInContext(core+'\n'+fs.readFileSync('scripts/pedestrian-worker-handler51.js','utf8'),worker);
vm.runInContext(`graph51=pedestrianGraph51({schema:1,nodes:[[1,0,0],[2,1,0],[3,100,100],[4,101,100]],edges:[[0,1,1,0],[2,3,1,0]],stations:{a:{ll:[40.42,-3.7],access:[{node:0,delay:0,kind:'entrance'}]},b:{ll:[40.42,-3.7],access:[{node:2,delay:0,kind:'entrance'}]}}});`,worker);
const message=request=>({data:{type:'areas',request,rows:[{id:'a',actual:0,proposed:0},{id:'b',actual:0,proposed:0}],actualStops:['a','b'],proposedStops:['a','b'],origin:'a',model:{nodes:{a:{ll44:ll},b:{ll44:ll}}},box:{x:-1,y:-1,w:4,h:4},size:{width:512,height:320}}});
const first=worker.onmessage(message(1));await pause();const last=worker.onmessage(message(2));await Promise.all([first,last]);
const pairs=messages.filter(m=>m.type==='areas');assert.equal(pairs.length,1);assert.equal(pairs[0].request,2);assert.ok(pairs[0].views.actual.image instanceof Blob&&pairs[0].views.proposed.image instanceof Blob);assert.ok(draws.every(([x,y])=>x<10&&y<10),'Off-screen streets are not rasterized');
messages.length=0;const render=token=>({data:{type:'render',request:2,token,box:{x:-1,y:-1,w:4,h:4},size:{width:512,height:320}}});const r1=worker.onmessage(render(1));await pause();const r2=worker.onmessage(render(2));await Promise.all([r1,r2]);assert.equal(messages.filter(m=>m.type==='render').length,1);assert.equal(messages.find(m=>m.type==='render').token,2);
console.log('OK: cancelación de cálculos y zoom antiguos, dos mapas completos, tamaño adaptado y dibujo solo del área visible');
const html=fs.readFileSync('Madrid_v4.4.html','utf8');assert.ok(html.includes('URL.createObjectURL(views[view].image)'));assert.ok(html.includes('URL.revokeObjectURL(old)'));assert.ok(html.includes("if(!state.areas||state.view==='savings')return null"));
