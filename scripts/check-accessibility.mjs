import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const html=fs.readFileSync(new URL('../Madrid_v4.4.html',import.meta.url),'utf8');
const slice=(a,b)=>{const start=html.indexOf(a),end=html.indexOf(b,start);assert.ok(start>=0&&end>start,a);return html.slice(start,end)};
const source=slice('function routeSegments44(','function validImport(')+slice('function rebuild(','// Modelo 4.1.')+slice('function walkLinks(','function isHub41(')+slice('function params(','const samples=')+slice('function simulation(','function legs(');
const scope={assert,console};
vm.runInNewContext(`
const clone=x=>JSON.parse(JSON.stringify(x)),keyOf=(a,b)=>[a,b].sort().join('~'),walkDefaults=[],samples=new Map(),planning={points:[],coords:{}};
const sec=t=>t.split(':').reduce((n,s,i)=>n+Number(s)*[3600,60,1][i],0),km=(a,b)=>Math.hypot((a[0]-b[0])*111.195,(a[1]-b[1])*111.195*Math.cos((a[0]+b[0])*Math.PI/360));
const coord44=(id,m)=>m.nodes[id].ll44,validPoint=p=>Array.isArray(p)&&p.every(Number.isFinite);
const track41=r=>r.group,val=()=>networkFilter;
let origin='a',hour='08:00',peak=true,transfer=1,budget=45,radius=800,networkFilter='all';
const route=(id,ids,proposal=false)=>({id,name:id,group:id,nodeIds:ids.slice(),stops:ids.slice(),color:'#007766',metro:true,proposal});
const nodes=Object.fromEntries(['a','b','c','d','e','n','f','g'].map((id,i)=>[id,{id,name:id,ll44:[40.4+({a:0,b:2,c:4,n:1,d:5,e:6,f:10,g:11}[id])*.01,-3.7],x:i*10,y:0}]));
const INITIAL={nodes,routes:[route('R',['a','b','c']),route('W',['f','g'])],edges:{},settings:{angle:'free'},combined:true},scenarios=[];
${source}
rebuild(INITIAL);
const model=clone(INITIAL);model.routes[0].nodeIds=['a','n','b','c','e'];model.routes[0].stops=model.routes[0].nodeIds.slice();model.routes[0].proposal=true;model.routes[0].extension44=true;
model.routes.push(route('X',['a','b'],true),route('Y',['b','c'],true),route('NEW',['c','d'],true));
model.ops4={R:{speed:5,peak:6,off:12,start:'00:00',end:'23:59'},X:{speed:180,peak:1,off:2,start:'00:00',end:'23:59'},Y:{speed:180,peak:1,off:2,start:'00:00',end:'23:59'},NEW:{speed:80,peak:1,off:2,start:'00:00',end:'23:59'}};rebuild(model);
const scene={name:'Alternativa',model,visible:[]},settings={origin,hour,peak,transfer,budget,radius,network:'all',medians:false};
const engine=(s,c,m)=>simulateModel49(s,c,true,m),before=JSON.stringify(scene),comparison=compareAccessibility49(scene,settings,engine),c=comparison.rows.find(r=>r.id==='c');
assert.equal(JSON.stringify(scene),before,'Comparar no altera el escenario, la visibilidad ni las propuestas');
assert.ok(c.savings>0&&c.reduction>0);assert.equal(c.changesActual,0);assert.equal(c.changesProposed,1,'Los cambios son los del viaje rápido, aunque exista una línea directa lenta');
assert.ok(Math.abs(c.savings-(c.actual-c.proposed))<1e-10);assert.ok(Math.abs(c.reduction-c.savings/c.actual*100)<1e-10);
const fresh=comparison.rows.find(r=>r.id==='d');assert.equal(fresh.status,'Nueva conexión');assert.equal(fresh.actual,null);assert.ok(fresh.proposed>0);assert.equal(fresh.savings,null);assert.equal(fresh.reduction,null);
const disconnected=comparison.rows.find(r=>r.id==='f');assert.equal(disconnected.status,'Sin conexión');assert.equal(disconnected.savings,null);assert.equal(disconnected.changesActual,null);
const start=comparison.rows.find(r=>r.id==='a');assert.equal(start.actual,0);assert.equal(start.proposed,0);assert.equal(start.reduction,null);assert.equal(start.changesActual,0);
assert.equal(comparison.actual.m.routes.find(r=>r.id==='R').nodeIds.join(','),'a,b,c','Actual reconecta la estación intermedia y elimina solo la extensión');
assert.equal(comparison.actual.m.ops4.R.speed,comparison.proposed.m.ops4.R.speed,'Misma operación existente');
assert.equal(comparison.actual.s,scene);assert.equal(comparison.proposed.s,scene,'El motor conserva la identidad del escenario para herramientas avanzadas');
assert.equal(timeBand49(0),0);assert.equal(timeBand49(15),0);assert.equal(timeBand49(15.1),1);assert.equal(timeBand49(30),1);assert.equal(timeBand49(45),2);assert.equal(timeBand49(60),3);assert.equal(timeBand49(61),4);assert.equal(timeBand49(null),-1);assert.equal(timeBand49(Infinity),-1);
const csv=accessibilityRows49(comparison,scene,settings,id=>id),row=csv.find(r=>r[0]==='d');assert.equal(row[1],'');assert.equal(row[4],'');assert.equal(row.at(-1),'Nueva conexión');assert.ok(!csv.flat().some(v=>typeof v==='number'&&!Number.isFinite(v)));
assert.ok(comparison.stats.common<comparison.rows.length-1,'No se incluyen origen ni destinos inaccesibles en el ahorro medio');
const allOff=clone(model);setAllProposalsIncluded46(false,allOff);const off=compareAccessibility49({...scene,model:allOff},settings,engine);for(const r of off.rows){assert.equal(r.actual,r.proposed);assert.equal(r.changesActual,r.changesProposed);if(r.actual!==null)assert.equal(r.savings,0)}assert.equal(off.stats.improved,0);assert.equal(off.stats.newConnections,0);
const inaccessibleOrigin=compareAccessibility49(scene,{...settings,origin:'d'},engine);assert.ok(!inaccessibleOrigin.actual.stops.has('d'));assert.equal(inaccessibleOrigin.rows.find(r=>r.id==='a').reduction,null);
const valid=normalizeAccessibility49({scene:1,sourceActive:0,origin:'a',hour:'09:15',network:'metro',view:'savings',metric:'percent',transfer:2},2,0);assert.equal(valid.scene,1);assert.equal(valid.hour,'09:15');assert.equal(valid.metric,'percent');
const invalid=normalizeAccessibility49({scene:99,origin:{},hour:'99:90',network:'visible',transfer:999,budget:-1,view:'bad',medians:true},2,0);assert.equal(invalid.scene,0);assert.equal(invalid.origin,'');assert.equal(invalid.hour,'08:00');assert.equal(invalid.network,'all');assert.equal(invalid.transfer,45);assert.equal(invalid.budget,5);assert.equal(invalid.medians,false);
const persisted=normalizeAccessibility49(JSON.parse(JSON.stringify(valid)),2,0);assert.equal(persisted.origin,'a');assert.equal(persisted.view,'savings');
// Filled isochrones preserve disconnected catchments and consume the remaining
// travel budget on the final walk, with the same geographic scale in both maps.
assert.equal(invalid.areas,true);assert.equal(normalizeAccessibility49({areas:false},2,0).areas,false);
const areaRows=[{id:'a',actual:0,proposed:0},{id:'b',actual:14,proposed:5},{id:'c',actual:30,proposed:20},{id:'d',actual:null,proposed:44},{id:'e',actual:61,proposed:61}];
const areaPoints=new Map(areaRows.map((r,i)=>[r.id,[i*100,0]])),areaStops=new Set(['a','b','c','d','e']);
const actualAreas=accessibilityAreas50(areaRows,areaPoints,'actual',areaStops,'a'),proposalAreas=accessibilityAreas50(areaRows,areaPoints,'proposed',areaStops,'a');
assert.deepEqual(Array.from(actualAreas,a=>a.minutes),[60,45,30,15]);
assert.equal(actualAreas[3].discs.length,2);assert.equal(actualAreas[3].discs[1].radius,.75,'One minute left gives 75 m, not a full walking buffer');
assert.equal(actualAreas[0].discs[0].radius,11.25,'Final walk is capped at 15 min / 1125 m');
assert.equal(actualAreas[2].discs.length,2,'Arrival exactly at threshold adds no area');
assert.equal(actualAreas[0].discs.length,3,'Unreachable and over-budget destinations add no area');
assert.equal(proposalAreas[1].discs.length,4,'New connections extend the proposed area');
assert.equal(accessibilityAreas50(areaRows,areaPoints,'actual',new Set(['a']),'a')[0].discs.length,1,'Excluded stops cannot create catchments');
assert.equal(accessibilityAreas50(areaRows,new Map(),'actual',areaStops,'a')[0].discs.length,0);
const areaPath=accessibilityAreaPath50(actualAreas[3].discs);assert.equal((areaPath.match(/M/g)||[]).length,2,'Separate discs never bridge distant stops');assert.ok(!/NaN|Infinity/.test(areaPath));
for(let i=1;i<actualAreas.length;i++)for(const disc of actualAreas[i].discs){const outer=actualAreas[i-1].discs.find(d=>d.x===disc.x);assert.ok(outer&&outer.radius>=disc.radius,'Cumulative areas remain nested')}
console.log('OK: áreas isócronas acumulativas, paseo restante, límite, propuestas y zonas desconectadas');
// Walking legs and repeated same-service legs do not invent extra transfers.
const walking={minutes:()=>10,prev:new Map([['b',{from:'a',to:'b',line:'A pie',walk:true}],['c',{from:'b',to:'c',line:'R'}]])};assert.equal(transfers49(walking,'a','c'),0);walking.prev.set('d',{from:'c',to:'d',line:'R'});assert.equal(transfers49(walking,'a','d'),0);walking.prev.set('e',{from:'d',to:'e',line:'Y'});assert.equal(transfers49(walking,'a','e'),1);
// Existing planning retains its original model and settings through the adapter.
const legacy=simulation(scene,hour,true),adapted=engine(scene,settings,calculationModel46(model));assert.equal(legacy.minutes('c'),adapted.minutes('c'));assert.equal(legacy.serviceKm,adapted.serviceKm);
console.log('OK: comparación con base común, no mutación, isócronas, ahorro y porcentaje');
console.log('OK: viajes rápidos y transbordos, nuevas conexiones, origen y destinos inaccesibles');
console.log('OK: propuestas desactivadas, CSV, persistencia, validación y compatibilidad del motor avanzado');
`,scope);

