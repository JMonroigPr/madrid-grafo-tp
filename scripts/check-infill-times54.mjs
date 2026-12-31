import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const html=fs.readFileSync('Madrid_v4.4.html','utf8');
const initial=JSON.parse(html.split('\n').find(l=>l.startsWith('const INITIAL = ')).slice(16).trim().replace(/;$/,''));
const line=html.split('\n').find(l=>l.startsWith('const [locations,example]='));
const [locations,example]=JSON.parse(line.slice(line.indexOf('=')+1));
Object.assign(locations,{sf11:[40.373599,-3.739103,4],berrocales:[40.368,-3.575,-1],canaveral:[40.405,-3.548,-1]});
const slice=(a,b)=>html.slice(html.indexOf(a),html.indexOf(b,html.indexOf(a)));
const source=slice('function routeSegments44(','function validImport(')+slice('function rebuild(','// Modelo 4.1.')+slice('function walkLinks(','function isHub41(')+slice('function params(','function simulation(')+slice('function simulation(','function legs(');
const report={scope:'344 estaciones existentes del modelo incluido en el editor; propuestas incluidas y ampliaciones sintéticas de todas las líneas abiertas. No lee ni escribe proyectos del navegador.',toleranceMinutes:1e-8,walking:'Mismos enlaces peatonales del modelo en ambas redes',cases:[],violations:[],unchangedJourneys:0,checkedPairs:0};
vm.runInNewContext(`
const INITIAL=${JSON.stringify(initial)},locations=${JSON.stringify(locations)},example=${JSON.stringify(example)},scenarios=[],planning={points:[],coords:{}},walkDefaults=[['metro89','embajadores',5],['metro43','metro50',5]];
const clone=x=>JSON.parse(JSON.stringify(x)),keyOf=(a,b)=>[a,b].sort().join('~'),coord44=(id,m)=>m.nodes[id].ll44||locations[id],validPoint=p=>Array.isArray(p)&&p.slice(0,2).every(Number.isFinite),track41=r=>r.group;
const sec=t=>t.split(':').reduce((n,s,i)=>n+Number(s)*[3600,60,1][i],0),km=(a,b)=>Math.hypot((a[0]-b[0])*111.195,(a[1]-b[1])*111.195*Math.cos((a[0]+b[0])*Math.PI/360));
${source}
const base=clone(INITIAL);base.routes=base.routes.filter(r=>!r.proposal);rebuild(base);
const extended=clone(base);
for(const r of extended.routes){
if(r.nodeIds[0]===r.nodeIds.at(-1))continue;
for(const side of ['start','end']){
const id='audit-'+r.id+'-'+side,at=side==='start'?r.nodeIds[0]:r.nodeIds.at(-1),p=coord44(at,base);
extended.nodes[id]={id,name:id,ll44:[p[0]+.007,p[1]+.004]};
side==='start'?(r.nodeIds.unshift(id),r.stops.unshift(id)):(r.nodeIds.push(id),r.stops.push(id));
}r.extension44=true;r.proposal=true;
}rebuild(extended);
const engine=(s,c,m)=>simulateModel49(s,c,true,m);
const signatureCache=new WeakMap();
function signature(result,origin,dest){
const path=journey49(result,origin,dest);if(!path)return null;
return JSON.stringify(path.map(leg=>{
if(leg.walk)return ['walk',leg.from,leg.to,leg.arr-leg.dep];
let cache=signatureCache.get(result.m);if(!cache){cache=new Map();signatureCache.set(result.m,cache)}
const key=leg.line+'|'+leg.from+'|'+leg.to;if(cache.has(key))return cache.get(key);
const r=result.m.routes.find(r=>r.id===leg.line),ids=r.nodeIds,ai=ids.indexOf(leg.from),bi=ids.indexOf(leg.to);
const part=ai<=bi?ids.slice(ai,bi+1):ids.slice(bi,ai+1).reverse();
const op=params(result.m,r);
const value=JSON.stringify([r.id,part.map(id=>[id,coord44(id,result.m),r.stops.includes(id)]),op]);cache.set(key,value);return value;
}));
}
const infillModel=clone(base),ir=infillModel.routes.find(r=>r.id==='L9'),left=coord44(ir.nodeIds[0],base),right=coord44(ir.nodeIds[1],base);infillModel.nodes.auditInfill={id:'auditInfill',name:'Estación intermedia de prueba',ll44:[(left[0]+right[0])/2+.0005,(left[1]+right[1])/2]};ir.nodeIds.splice(1,0,'auditInfill');ir.stops.splice(1,0,'auditInfill');rebuild(infillModel);const fixtures=[['estación intermedia en L9',infillModel]];
for(const [fixture,model] of fixtures){
const scene={name:fixture,model,visible:[]},before=JSON.stringify(scene),models=comparisonModels49(scene);
const origins=[...new Set(models.actual.routes.flatMap(r=>r.stops))].filter(id=>validPoint(coord44(id,model)));
for(const [hour,peak,medians,network,transfer] of [['08:00',true,false,'metro',5]]){
const start=report.checkedPairs,viols=report.violations.length;
for(const origin of origins.filter(id=>['metro139','metro150','metro144'].includes(id)).filter(id=>models.actual.routes.some(r=>(network==='all'||(network==='metro'?r.metro:!r.metro))&&r.stops.includes(id)))){
const config={origin,hour,peak,medians,network,transfer,budget:60,radius:800,timingReference49:models.actual};
const a=engine(scene,config,models.actual),b=engine(scene,config,models.proposed);
if(origin===origins[0]){const {timingReference49,...implicit}=config;const advanced=engine(scene,implicit,models.proposed);for(const id of b.stops)assert.ok(advanced.minutes(id)===b.minutes(id)||Math.abs(advanced.minutes(id)-b.minutes(id))<1e-8,'Advanced clock differs at '+id)}
for(const dest of a.stops){if(dest===origin)continue;report.checkedPairs++;
const sa=signature(a,origin,dest),sb=signature(b,origin,dest);
if(sa===null||sa!==sb)continue;report.unchangedJourneys++;
const delta=a.minutes(dest)-b.minutes(dest);
if(Math.abs(delta)>1e-8)report.violations.push({fixture,hour,peak,medians,network,transfer,origin,dest,actual:a.minutes(dest),proposed:b.minutes(dest),delta});
}
}
report.cases.push({fixture,hour,peak,medians,network,transfer,pairs:report.checkedPairs-start,violations:report.violations.length-viols});
console.log(JSON.stringify(report.cases.at(-1)));
}
assert.equal(JSON.stringify(scene),before,'Audit does not mutate projects');
}
`,{assert,console,report});
fs.writeFileSync('auditoria-intermedia54.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({pairs:report.checkedPairs,unchanged:report.unchangedJourneys,violations:report.violations.length}));
assert.equal(report.violations.length,0,'Same itinerary and service must retain the same arrival');
