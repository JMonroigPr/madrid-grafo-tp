import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const html=fs.readFileSync(new URL('../Madrid_v4.4.html',import.meta.url),'utf8');
const initialLine=html.split('\n').find(l=>l.startsWith('const INITIAL = '));
const INITIAL=JSON.parse(initialLine.slice('const INITIAL = '.length).trim().replace(/;$/,''));
const slice=(from,to)=>html.slice(html.indexOf(from),html.indexOf(to,html.indexOf(from)));
const source=slice('function routeSegments44(','function validImport(')+
 slice('function validImport(','// Cada escenario conserva')+
 slice('function rebuild(','// Modelo 4.1.')+
 slice('function walkLinks(','function isHub41(')+
 slice('function topologyOK(','function swapLayout(')+
 slice('function network(scene,','const dlg=$(\'analysis\')')+
 slice('function simulation(','function legs(');
// Functions are extracted from the application, not duplicated in this test.
const scope={assert,console,fixture:null};
vm.createContext(scope);
vm.runInContext(`
const INITIAL=${JSON.stringify(INITIAL)};
const clone=x=>JSON.parse(JSON.stringify(x)),keyOf=(a,b)=>[a,b].sort().join('~'),finite=Number.isFinite;
const scenarios=[],walkDefaults=[],planning={points:[],coords:{}},samples=new Map();
const val=()=>net,sec=t=>t.split(':').reduce((n,s,i)=>n+Number(s)*[3600,60,1][i],0);
let net='all',hour='08:00',peak=true,origin='metro222',transfer=5,budget=1000,radius=800;
const coord44=(id,m)=>m.nodes[id].ll44||[40.4+(Object.keys(INITIAL.nodes).indexOf(id)+1)*.0001,-3.7];
const validPoint=p=>Array.isArray(p)&&p.every(Number.isFinite),km=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])*111;
const params=(m,r)=>({peak:5,off:10,speed:30,seats:500,start:'05:00',end:'23:00',...m.ops4?.[r.id]}),track41=r=>r.group;
${source}
const m=clone(INITIAL),base11=INITIAL.routes.find(r=>r.id==='L11'),base9=INITIAL.routes.find(r=>r.id==='L9');
const r11=m.routes.find(r=>r.id==='L11'),r9=m.routes.find(r=>r.id==='L9');
for(const [id,p] of [['north',[40.6,-3.7]],['south',[40.2,-3.7]],['infill',[40.45,-3.65]]])m.nodes[id]={...clone(m.nodes[r11.stops[0]]),id,name:id,ll44:p};
r11.nodeIds.unshift('north');r11.nodeIds.push('south');r11.stops.unshift('north');r11.stops.push('south');r11.proposal=true;r11.extension44=true;
const a=base9.stops[0],b=base9.stops[1],at=r9.nodeIds.indexOf(b);r9.nodeIds.splice(at,0,'infill');r9.stops.splice(1,0,'infill');
const added={...clone(r11),id:'NEW',group:'NEW',name:'Nueva línea',nodeIds:['north','infill','south'],stops:['north','infill','south'],proposal:true};delete added.extension44;m.routes.push(added);
rebuild(m);assert.ok(topologyOK(m));assert.ok(validImport(m));
const scene={name:'Prueba',model:m,visible:m.routes.map(r=>r.id)};
fixture=JSON.stringify({format:'madrid-v4.4',info:{name:'Prueba de inclusión · datos sintéticos',notes:'Proyecto de verificación, no datos de planificación reales.'},active:0,planning:{coords:{},points:[]},publication:{frames:[],style:{}},scenarios:[scene]});
origin=base11.stops[0];
const cs=routeChanges44(r11,m),north=cs.find(c=>c.side==='inicio'),south=cs.find(c=>c.side==='final'),infill=routeChanges44(r9,m)[0];
assert.ok(north&&south&&infill);
assert.equal(calculationModel46(m),m,'Los proyectos antiguos mantienen el modelo y los resultados por defecto');
const before=JSON.stringify(m),baseResult=simulation(scene),baseGraph=network(scene,'all');
assert.ok(baseResult.stops.has('north'));assert.ok(baseGraph.at.has('infill'));
assert.ok(Number.isFinite(baseResult.minutes('north')),'La ampliación incluida tiene un viaje calculado');
// Visibility is independent for full routes and for each individual addition.
scene.visible=[];setExtensionsVisible44(false,m);
assert.equal(calculationModel46(m),m);assert.deepEqual([...simulation(scene).stops],[...baseResult.stops]);assert.deepEqual(network(scene,'all').ids,baseGraph.ids);
assert.equal(simulation(scene).serviceKm,baseResult.serviceKm);
assert.equal(network(scene,'visible').rs.length,0,'El filtro explícito de líneas visibles conserva su alcance');
scene.visible=m.routes.map(r=>r.id);
setProposalIncluded46(r11,north,false);setProposalIncluded46(added,null,false);
const saved=JSON.stringify(m),derived=calculationModel46(m),d11=derived.routes.find(r=>r.id==='L11');
assert.equal(JSON.stringify(m),saved,'Calcular nunca cambia el proyecto, geometrías ni visibilidad');
assert.ok(!d11.stops.includes('north'));assert.ok(d11.stops.includes('south'));assert.ok(d11.stops.includes(base11.stops[0]));
assert.ok(!derived.routes.some(r=>r.id==='NEW'));assert.ok(topologyOK(derived));
assert.ok(!network(scene,'all').at.has('north'));assert.ok(!simulation(scene).stops.has('north'));assert.ok(simulation(scene).stops.has('south'));
assert.equal(simulation(scene).minutes('north'),Infinity);assert.ok(Number.isFinite(simulation(scene).minutes(base11.stops.at(-1))),'La línea existente conserva el viaje');
assert.ok(simulation(scene).serviceKm<baseResult.serviceKm,'La oferta se recalcula al excluir actuaciones');
// Excluded but visible, then hidden but included: all four combinations work.
setExtensionsVisible44(true,m);assert.ok(changeVisible44(r11,north));assert.ok(!network(scene,'all').at.has('north'));
setExtensionsVisible44(false,m);setProposalIncluded46(r11,north,true);assert.ok(network(scene,'all').at.has('north'));
setProposalIncluded46(r11,north,false);setProposalIncluded46(r11,south,false);setProposalIncluded46(r9,infill,false);
const result=calculationModel46(m),restored11=result.routes.find(r=>r.id==='L11'),restored9=result.routes.find(r=>r.id==='L9');
assert.deepEqual(restored11.nodeIds,base11.nodeIds);assert.deepEqual(restored11.stops,base11.stops);assert.equal(restored11.proposal,false);
assert.deepEqual(restored9.nodeIds,base9.nodeIds);assert.deepEqual(restored9.stops,base9.stops);assert.ok(result.edges[keyOf(a,b)],'La estación intermedia excluida no corta la línea');
assert.deepEqual(result.edges[keyOf(a,b)].handles,INITIAL.edges[keyOf(a,b)].handles,'Recupera la geometría del tramo base');
assert.ok(!network(scene,'all').at.has('infill'));assert.ok(!simulation(scene).stops.has('infill'));assert.ok(topologyOK(result));
assert.ok(m.nodes.infill&&r9.stops.includes('infill'),'La estación se conserva en el proyecto');
const swapped=clone(m);swapped.combined=!INITIAL.combined;
for(const e of Object.values(swapped.edges))[e.handles,e.railHandles]=[e.railHandles,e.handles];
assert.deepEqual(calculationModel46(swapped).edges[keyOf(a,b)].handles,INITIAL.edges[keyOf(a,b)].railHandles,'La conexión restaurada respeta la representación del esquema');
// A station shared with another service remains usable on that other service.
m.routes.push({...clone(r9),id:'SHARED',group:'SHARED',proposal:false,nodeIds:[a,'infill',b],stops:[a,'infill',b]});rebuild(m);
assert.ok(network(scene,'all').at.has('infill'));assert.ok(simulation(scene).stops.has('infill'));assert.ok(!calculationModel46(m).routes.find(r=>r.id==='L9').stops.includes('infill'));
// Inclusion survives JSON, naming changes, longer extensions and undo snapshots.
const round=JSON.parse(JSON.stringify(m));assert.ok(validImport(round));assert.equal(proposalIncluded46(round.routes.find(r=>r.id==='L11'),north),false);
setProposalName44(r11,north,'L11 norte');assert.equal(proposalIncluded46(r11,north),false);
m.nodes.north2={...clone(m.nodes.north),id:'north2',name:'north2'};r11.nodeIds.unshift('north2');r11.stops.unshift('north2');rebuild(m);
assert.equal(proposalIncluded46(r11,routeChanges44(r11,m).find(c=>c.side==='inicio')),false,'Ampliación sucesiva conserva la exclusión del mismo extremo');
assert.equal(calculationStatus46(m).excluded.includes('L11 norte'),true);
assert.ok(calculationRows46([scene]).some(row=>row[1]==='L11 norte'&&row[2]==='No'));
const restored=JSON.parse(before);assert.equal(proposalIncluded46(restored.routes.find(r=>r.id==='L11'),north),true,'Deshacer recupera la inclusión anterior');
const invalid=clone(m);invalid.routes[0].calculation46={route:'no'};assert.equal(validImport(invalid),false,'Importación rechaza valores no booleanos');
// Operations are read from the original scenario and survive use of a derived graph.
m.ops4={L11:{speed:42,peak:7}};const op=simulation(scene).lines.find(l=>l.r.id==='L11').op;assert.equal(op.speed,42);assert.equal(op.peak,7);
// The global choice uses the same per-proposal flags and is one undoable edit.
const globalModel=JSON.parse(before),globalScene={name:'Global',model:globalModel,visible:scene.visible.slice()};
const strip=m=>{const copy=clone(m);copy.routes.forEach(r=>delete r.calculation46);return JSON.stringify(copy)};
const graphBefore=strip(globalModel),visibleBefore=JSON.stringify(globalScene.visible);
assert.equal(calculationStatus46(globalModel).checked,true);assert.equal(calculationStatus46(globalModel).mixed,false);
const first=calculationProposals46(globalModel)[0];setProposalIncluded46(first.r,first.c,false);
assert.equal(calculationStatus46(globalModel).mixed,true);assert.equal(calculationStatus46(globalModel).checked,false);
const undoGlobal=JSON.stringify(globalModel);
setAllProposalsIncluded46(false,globalModel);
assert.equal(calculationStatus46(globalModel).included,0);assert.equal(calculationStatus46(globalModel).mixed,false);assert.equal(calculationStatus46(globalModel).checked,false);
assert.equal(strip(globalModel),graphBefore,'El control global solo modifica inclusión en cálculos');assert.equal(JSON.stringify(globalScene.visible),visibleBefore);
const globalDerived=calculationModel46(globalModel);
for(const id of ['L11','L9']){const r=globalDerived.routes.find(r=>r.id===id),base=INITIAL.routes.find(r=>r.id===id);assert.deepEqual(r.nodeIds,base.nodeIds);assert.deepEqual(r.stops,base.stops)}
assert.ok(topologyOK(globalDerived));assert.ok(!network(globalScene,'all').at.has('north'));assert.ok(!simulation(globalScene).stops.has('south'));
assert.ok(!globalDerived.routes.some(r=>r.id==='NEW'));assert.ok(validImport(JSON.parse(JSON.stringify(globalModel))));
assert.equal(calculationStatus46(JSON.parse(undoGlobal)).mixed,true,'Deshacer recupera la selección parcial anterior');
setAllProposalsIncluded46(true,globalModel);assert.equal(calculationStatus46(globalModel).checked,true);assert.equal(strip(globalModel),graphBefore);
assert.equal(calculationModel46(globalModel),globalModel,'Incluir todas recupera los cálculos completos');
const empty=clone(INITIAL);empty.routes=empty.routes.filter(r=>!r.proposal).map(r=>clone(existingRoute60(r.id)));rebuild(empty);const emptyBefore=JSON.stringify(empty);
assert.equal(calculationStatus46(empty).total,0);assert.equal(calculationStatus46(empty).checked,false);assert.equal(calculationStatus46(empty).mixed,false);
setAllProposalsIncluded46(false,empty);assert.equal(JSON.stringify(empty),emptyBefore,'Escenario sin propuestas intacto');
console.log('OK: modelo derivado, norte/sur independientes, línea nueva, estación intermedia, red base y geometría');
console.log('OK: integración de Analizar y Planificar, visibilidad independiente, servicios compartidos y operación');
console.log('OK: compatibilidad, JSON, validación, nombres, ampliaciones sucesivas, deshacer y contexto CSV');
console.log('OK: control global, estado mixto, red base, visibilidad intacta, JSON, restauración y escenario sin propuestas');
`,scope);
if(process.argv.includes('--fixture')){
 const dir=new URL('./fixtures/',import.meta.url);fs.mkdirSync(dir,{recursive:true});
 fs.writeFileSync(new URL('calculation-project.json',dir),scope.fixture);
 console.log('Fixture de revisión: scripts/fixtures/calculation-project.json');
}
