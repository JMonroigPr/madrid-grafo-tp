import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const html=fs.readFileSync('Madrid_v4.4.html','utf8'),helper=fs.readFileSync('scripts/accessibility62.js','utf8').trimEnd();
assert.ok(html.includes(helper),'El módulo y el HTML publicado coinciden');
const slice=(a,b)=>{const start=html.indexOf(a),end=html.indexOf(b,start);assert.ok(start>=0&&end>start,a);return html.slice(start,end)};
const journey=slice('function journey49(','function accessibilityRow49('),scope=vm.createContext({console,assert,walkFrom:()=>[]});
vm.runInContext(journey+helper,scope);
// Exhaustive path oracle on a directed acyclic network. It shares no label
// pruning, heap, departure formula or transfer-counting code with the solver.
let seed=62;const random=n=>{seed=(seed*1664525+1013904223)>>>0;return seed%n};
let alternatives=0;
for(let test=0;test<160;test++){
 const begin=28800,adj=new Map(),walks=new Map(),ids=['a','b','c','d','e'],transfer=random(3),config={origin:'a',transfer,walkTimes51:walks};
 for(let i=0;i<4;i++)for(let j=i+1;j<5;j++){
 if(random(3)!==0||j===i+1){const edge={to:ids[j],r:{id:'R'+random(3)},h:60*(1+random(5)),duration:60*(1+random(12)),first:begin+60*random(9),last:begin+3600};if(!adj.has(ids[i]))adj.set(ids[i],[]);adj.get(ids[i]).push(edge)}
 if(random(5)===0){if(!walks.has(ids[i]))walks.set(ids[i],[]);walks.get(ids[i]).push([ids[j],1+random(25)])}
 }
 const paths=[];
 function enumerate(id,time,path){
 if(id==='e'){let boards=0,previous=null;for(const leg of path){if(leg.walk)previous=null;else{if(previous!==leg.line)boards++;previous=leg.line}}paths.push({path,arr:time,changes:Math.max(0,boards-1)});return}
 for(const [to,minutes] of walks.get(id)||[])enumerate(to,time+minutes*60,[...path,{from:id,to,dep:time,arr:time+minutes*60,line:'A pie',walk:true}]);
 for(const edge of adj.get(id)||[]){let departure=edge.first;const ready=time+(id==='a'?0:transfer*60);while(departure<ready-1e-7)departure+=edge.h;if(departure<=edge.last)enumerate(edge.to,departure+edge.duration,[...path,{from:id,to:edge.to,line:edge.r.id,dep:departure,arr:departure+edge.duration}])}
 }
 enumerate('a',begin,[]);paths.sort((a,b)=>a.arr-b.arr);const fastest=paths[0],prev=new Map(fastest.path.map(leg=>[leg.to,leg]));
 const result={m:{},prev,minutes:id=>id==='a'?0:(fastest.arr-begin)/60,journeyNetwork62:{adj,config,begin,stops:new Set(ids)}};
 const expected=paths.filter(p=>p.changes<fastest.changes&&p.arr<=fastest.arr+3600+1e-7).sort((a,b)=>a.changes-b.changes||a.arr-b.arr)[0];
 const actual=scope.alternativeJourney62(result,'e');
 if(!expected)assert.equal(actual,null);else{alternatives++;assert.equal(actual.changes,expected.changes);assert.ok(Math.abs(actual.minutes-(expected.arr-begin)/60)<1e-8);assert.ok(actual.extra<=60+1e-8);assert.ok(actual.extra>=-1e-8);assert.equal(scope.alternativeJourney62(result,'e'),actual,'Se reutiliza el resultado del mismo destino')}
}
assert.ok(alternatives>10,'Se cubren alternativas útiles, no solo ausencia de ellas');
const read=p=>JSON.parse(html.split('\n').find(l=>l.startsWith(p)).slice(p.length).trim().replace(/;$/,'')),INITIAL=read('const INITIAL = '),[locations,example]=read('const [locations,example]=');
const context=vm.createContext({INITIAL,locations,example,scenarios:[],planning:{coords:{},points:[]},clone:structuredClone,keyOf:(a,b)=>[a,b].sort().join('~'),console,finite:Number.isFinite,clamp:(n,a,b)=>Math.max(a,Math.min(b,n)),loadActive:()=>{},walkDefaults:[],samples:new Map(),validPoint:p=>Array.isArray(p)&&p.slice(0,2).every(Number.isFinite),track41:r=>r.group,coord44:(id,m)=>m.nodes[id].ll44||locations[id],sec:t=>t.split(':').reduce((n,s,i)=>n+Number(s)*[3600,60,1][i],0),km:(a,b)=>Math.hypot((a[0]-b[0])*111.195,(a[1]-b[1])*111.195*Math.cos((a[0]+b[0])*Math.PI/360))});
vm.runInContext(slice('function routeSegments44(','function validImport(')+slice('function rebuild(','// Modelo 4.1.')+slice('function correctCivis59(','function baseModel(')+slice('function walkLinks(','function isHub41(')+slice('function params(','function simulation(')+slice('function simulation(','function legs(')+slice('function topologyOK(','function swapLayout(')+slice('function validImport(','// Cada escenario conserva')+slice('function readProject(','function restoreLocal('),context);
const model=structuredClone(INITIAL);model.paths44={'mora~sanfer':[[40.49,-3.65],[40.46,-3.62],[40.44,-3.55]]};model.routes.find(r=>r.id==='L11').proposalNames44={'extension:inicio':'Mi L11 norte'};model.routes.find(r=>r.id==='ET').calculation46={route:false};
const scene={name:'Mis propuestas',model,visible:['CIVIS','L11']},settings={origin:'metro139',destination:'metro179',hour:'08:00',network:'all',transfer:5,budget:45,radius:800,peak:true,medians:false,scene:0,walkTimes51:new Map()},engine=(s,c,m)=>context.simulateModel49(s,c,true,m),before=JSON.stringify(scene),comparison=context.compareAccessibility49(scene,settings,engine);
let realAlternatives=0;
for(const id of ['atocha','chamartin','sol','parla','alcala','mostoles','metro179','metro180','metro56','metro80','metro100','metro160'])if(comparison.ids.includes(id))for(const result of [comparison.actual,comparison.proposed]){
 const alternative=context.alternativeJourney62(result,id);if(!alternative)continue;realAlternatives++;assert.ok(alternative.minutes>=result.minutes(id)-1e-8);assert.ok(alternative.changes<context.transfers49(result,settings.origin,id));let time=28800;
 for(const leg of alternative.path){assert.ok(leg.dep>=time-1e-8);if(!leg.walk)assert.ok(result.journeyNetwork62.adj.get(leg.from).some(e=>e.to===leg.to&&e.r.id===leg.line&&Math.abs(e.duration-(leg.arr-leg.dep))<1e-7&&leg.dep>=e.first-1e-7&&leg.dep<=e.last+1e-7&&Math.abs((leg.dep-e.first)/e.h-Math.round((leg.dep-e.first)/e.h))<1e-7));time=leg.arr}
 assert.ok(Math.abs((time-28800)/60-alternative.minutes)<1e-8);
}
const secondScene={...scene};const secondSettings={...settings,origin:'atocha'};const second=context.compareAccessibility49(secondScene,secondSettings,engine);let exampleAlternative=null;
for(const row of second.rows.filter(r=>r.changesActual>0||r.changesProposed>0))for(const result of [second.actual,second.proposed]){const value=context.alternativeJourney62(result,row.id);if(value){realAlternatives++;exampleAlternative||={origin:'Atocha Renfe',destination:model.nodes[row.id].alias||model.nodes[row.id].name,id:row.id,fast:result.minutes(row.id),fastChanges:context.transfers49(result,'atocha',row.id),alternative:value};assert.ok(value.minutes>=result.minutes(row.id)-1e-8);assert.ok(value.changes<context.transfers49(result,'atocha',row.id));let arrival=28800;for(const leg of value.path){assert.ok(leg.dep>=arrival-1e-8);assert.ok(!leg.walk,'Fixture has no walking links');assert.ok(result.journeyNetwork62.adj.get(leg.from).some(e=>e.to===leg.to&&e.r.id===leg.line&&Math.abs(e.duration-(leg.arr-leg.dep))<1e-7&&leg.dep>=e.first-1e-7&&leg.dep<=e.last+1e-7&&Math.abs((leg.dep-e.first)/e.h-Math.round((leg.dep-e.first)/e.h))<1e-7),'Cada alternativa usa salidas y tiempos del mismo horario');arrival=leg.arr}assert.ok(Math.abs((arrival-28800)/60-value.minutes)<1e-8)}}
assert.ok(realAlternatives>0,'Alternativas verificadas también en la red real');console.log(JSON.stringify({exampleAlternative:exampleAlternative?{...exampleAlternative,alternative:{minutes:exampleAlternative.alternative.minutes,changes:exampleAlternative.alternative.changes}}:null}));
const sensitivity=context.departureSensitivity62(scene,settings,engine,'metro179');assert.deepEqual(Array.from(sensitivity,r=>r.hour),['07:45','08:00','08:15']);assert.equal(sensitivity[1].actual,comparison.rows.find(r=>r.id==='metro179').actual);
for(const row of sensitivity){assert.ok(Math.abs(row.savings)<1e-8,'Colombia–Bernabéu no gana tiempo por cambiar la hora');assert.equal(row.changesActual,row.changesProposed)}
assert.equal(JSON.stringify(scene),before,'Alternativas y sensibilidad no alteran el proyecto');
const cleanSettings={...settings};delete cleanSettings.walkTimes51;
const project={format:'madrid-v4.4',active:0,info:{name:'Conservar'},scenarios:[scene],planning:{coords:{},points:[],file:'Mis datos.csv'}},original=JSON.stringify(project),bundle=context.analysisBundle62(comparison,scene,cleanSettings,project,{revision:'62.1',sources:{pedestrian:{version:'fixture'}},readiness:'Preparado',sensitivity:{destination:'metro179',rows:sensitivity}});
assert.equal(JSON.stringify(project),original);assert.equal(bundle.format,'madrid-v4.4');assert.equal(bundle.planning.analysisArchive62.rows.length,comparison.rows.length);assert.equal(bundle.planning.analysisArchive62.sensitivity.rows.length,3);assert.equal(JSON.stringify(bundle.scenarios),JSON.stringify(project.scenarios));assert.equal(bundle.planning.file,'Mis datos.csv');assert.ok(!JSON.stringify(bundle).includes('journeyNetwork62'),'No exporta grafos ni cachés');
context.readProject(JSON.parse(JSON.stringify(bundle)));assert.equal(context.scenarios[0].name,scene.name);assert.equal(JSON.stringify(context.scenarios[0].model.paths44),JSON.stringify(model.paths44));assert.equal(JSON.stringify(context.scenarios[0].model.routes),JSON.stringify(model.routes));assert.equal(context.planning.accessibility49.origin,settings.origin);assert.equal(context.planning.accessibility49.destination,settings.destination);assert.deepEqual(Array.from(context.scenarios[0].visible),scene.visible);
console.log('OK: 160 redes contra enumeración exhaustiva; '+alternatives+' alternativas sintéticas y '+realAlternatives+' reales; mismos horarios, sensibilidad y copia importable con propuestas y trazados intactos');
