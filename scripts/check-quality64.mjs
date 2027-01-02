import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const quality=fs.readFileSync('scripts/quality64.js','utf8'),html=fs.readFileSync('Madrid_v4.4.html','utf8');assert.ok(html.includes(quality.trim()));
const q=vm.createContext({});vm.runInContext(quality,q);
const model={nodes:Object.fromEntries(Array.from({length:31},(_,i)=>['s'+i,{name:i===20?'Ópera':'Estación '+i}]))},route={nodeIds:Object.keys(model.nodes)},segments=Array.from({length:30},(_,i)=>i===4?null:{type:i===19?'importado':i===20?'recta':'OSM'}),before=JSON.stringify(model),rows=q.geometryRows64(route,model,segments);
assert.equal(q.geometryPage64(rows,{query:'',kind:'all',page:1}).rows[0].index,12);
assert.equal(q.geometryPage64(rows,{query:'opera',kind:'custom',page:9}).rows[0].index,19);
assert.equal(q.geometryPage64(rows,{query:'',kind:'pending',page:0}).total,2);
assert.equal(JSON.stringify(model),before);assert.equal(q.accessSummary64([{kind:'manual',source:'OSM'},{kind:'provisional'},{kind:'entrance',source:'CRTM 2026'}]).sources[0],'Acceso manual del proyecto');assert.ok(q.runtimeRows64({}).every(r=>typeof r[1]==='string'));
let canvases=0;const messages=[];class Canvas{constructor(){canvases++}getContext(){return{setTransform(){},stroke(){},beginPath(){},moveTo(){},lineTo(){}}}async convertToBlob(){return new Blob(['png'])}}
const w=vm.createContext({postMessage:m=>messages.push(m),OffscreenCanvas:Canvas,Blob,setTimeout});vm.runInContext(fs.readFileSync('scripts/pedestrian-core51.js','utf8')+'\n'+fs.readFileSync('scripts/pedestrian-worker-handler51.js','utf8'),w);
vm.runInContext(`graph51=pedestrianGraph51({schema:1,nodes:[[1,0,0],[2,1,0],[3,100,0],[4,101,0]],edges:[[0,1,1,0],[2,3,1,0]],stations:{a:{ll:[40.42,-3.7],access:[{node:0,delay:0,kind:'entrance'}]}}});`,w);
const m={nodes:{a:{ll44:[40.42,-3.7]}}},msg={type:'areas',request:1,rows:[{id:'a',actual:0,proposed:0}],actualStops:['a'],proposedStops:['a'],origin:'a',models63:{actual:m,proposed:structuredClone(m)},box:{x:-1,y:-1,w:4,h:4},size:{width:512,height:320}};
assert.equal(w.sameAreas64(msg),true);for(const mutate of [x=>x.rows[0].proposed=1,x=>x.proposedStops=[],x=>x.models63.proposed.nodes.a.ll44[0]=41,x=>x.models63.proposed.frozenGraphVersion63='other']){const changed=structuredClone(msg);mutate(changed);assert.equal(w.sameAreas64(changed),false)}
await w.onmessage({data:msg});assert.equal(messages.at(-1).type,'areas');assert.equal(messages.at(-1).metrics64.reused,true);assert.equal(canvases,1);const compact=vm.runInContext('painted51.actual',w);assert.ok(compact.every(a=>[...a.edges].every(i=>i===0)),'No se atraviesa la barrera desconectada');
await w.onmessage({data:{...msg,type:'render',token:1}});assert.equal(canvases,2);
const independent=structuredClone(msg);independent.request=2;independent.models63.proposed.nodes.a.label='distinto';await w.onmessage({data:independent});assert.equal(messages.at(-1).metrics64.reused,false);assert.equal(canvases,4);assert.equal(JSON.stringify(vm.runInContext('painted51.actual.map(a=>[a.minutes,[...a.edges],[...a.ranges]])',w)),JSON.stringify(compact.map(a=>[a.minutes,[...a.edges],[...a.ranges]])));
messages.length=0;await w.onmessage({data:{type:'prepare',request:3,models63:msg.models63,links63:{actual:[],proposed:[]}}});assert.equal(messages.at(-1).metrics64.reused,true);await w.onmessage({data:{type:'prepare',request:4,models63:independent.models63,links63:{actual:[],proposed:[]}}});assert.equal(messages.at(-1).metrics64.reused,false);
assert.ok(html.includes('runtime64,sources:'));console.log('OK: filtros conservan índices y datos; procedencia manual; métricas; reutilización estricta de preparación y áreas; barreras y resultados idénticos');
