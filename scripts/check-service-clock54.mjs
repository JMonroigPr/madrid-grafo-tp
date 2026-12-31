import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const html=fs.readFileSync('Madrid_v4.4.html','utf8');
const initial=JSON.parse(html.split('\n').find(l=>l.startsWith('const INITIAL = ')).slice(16).trim().replace(/;$/,''));
const line=html.split('\n').find(l=>l.startsWith('const [locations,example]='));
const [locations,example]=JSON.parse(line.slice(line.indexOf('=')+1));
Object.assign(locations,{sf11:[40.373599,-3.739103,4],berrocales:[40.368,-3.575,-1],canaveral:[40.405,-3.548,-1]});
const slice=(a,b)=>html.slice(html.indexOf(a),html.indexOf(b,html.indexOf(a)));
let source=slice('function routeSegments44(','function validImport(')+slice('function rebuild(','// Modelo 4.1.')+slice('function walkLinks(','function isHub41(')+slice('function params(','function simulation(')+slice('function simulation(','function legs(');
source=source.replace('return {s,m,routes,lines,','return {auditAdj54:adj,s,m,routes,lines,');
const report={scope:'Duración y primera/última salida de los arcos de servicio existentes, con ampliaciones en ambos extremos e inserciones intermedias simultáneas; punta/valle y medianas de Cercanías. No modifica proyectos.',toleranceMinutes:1e-8,walking:'Mismos enlaces peatonales del modelo en ambas redes',cases:[],violations:[],unchangedJourneys:0,checkedPairs:0};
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
for(const insertionSide of ['first','last']){
const infill=clone(extended);
for(const r of infill.routes){const ref=base.routes.find(t=>t.id===r.id);const a=insertionSide==='first'?ref.nodeIds[0]:ref.nodeIds.at(-2),b=insertionSide==='first'?ref.nodeIds[1]:ref.nodeIds.at(-1),p=coord44(a,base),q=coord44(b,base),id='infill-'+r.id;infill.nodes[id]={id,name:id,ll44:[(p[0]+q[0])/2+.0005,(p[1]+q[1])/2]};r.nodeIds.splice(insertionSide==='last'?r.nodeIds.lastIndexOf(b):r.nodeIds.indexOf(b),0,id);r.stops.splice(insertionSide==='last'?r.stops.lastIndexOf(b):r.stops.indexOf(b),0,id)}rebuild(infill);
for(const medians of [false,true])for(const peak of [false,true]){
const scene={model:infill,visible:[]},before=JSON.stringify(scene),models=comparisonModels49(scene),config={origin:'nm',hour:'08:00',peak,medians,network:'all',transfer:5,budget:60,radius:800};
// Exercise the default engine used by advanced planning as well as comparison.
const a=simulateModel49(scene,config,true,models.actual),b=simulateModel49(scene,config,true,models.proposed);
let checked=0,maxClockDriftSeconds=0;
for(const [from,edges] of a.auditAdj54)for(const e of edges){
// Compare concrete service arcs, independent of the selected shortest journey.
const ra=a.m.routes.find(r=>r.id===e.r.id),rb=b.m.routes.find(r=>r.id===e.r.id);
const path=(r)=>{const i=r.nodeIds.indexOf(from),j=r.nodeIds.indexOf(e.to);return (i<j?r.nodeIds.slice(i,j+1):r.nodeIds.slice(j,i+1).reverse()).join('|')};
if(path(ra)!==path(rb))continue;
const other=(b.auditAdj54.get(from)||[]).filter(f=>f.r.id===e.r.id&&f.to===e.to&&Math.abs(f.duration-e.duration)<1e-7);
assert.ok(other.some(f=>Math.abs(f.first-e.first)<1e-7&&Math.abs(f.last-e.last)<1e-7),'Existing timetable changed: '+e.r.id+' '+from+' → '+e.to+' medians='+medians);
maxClockDriftSeconds=Math.max(maxClockDriftSeconds,...other.map(f=>Math.abs(f.first-e.first)));checked++;
}
assert.equal(JSON.stringify(scene),before);report.cases.push({insertionSide,medians,peak,checked,maxClockDriftSeconds});console.log(JSON.stringify(report.cases.at(-1)));
}
}
`,{assert,console,report});
fs.writeFileSync('auditoria-horarios54.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({serviceArcs:report.cases.reduce((sum,c)=>sum+c.checked,0),violations:report.violations.length}));
assert.equal(report.violations.length,0,'Same itinerary and service must retain the same arrival');
