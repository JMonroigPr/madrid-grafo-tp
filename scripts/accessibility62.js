/* ACCESSIBILITY62_START */
// Derived results only: no station, project, operation or manual geometry writes.
const alternativeCache62=new WeakMap();
function alternativeJourney62(result,destination){
 if(!result.journeyNetwork62)return null;
 let cache=alternativeCache62.get(result);if(!cache){cache=new Map();alternativeCache62.set(result,cache)}
 if(cache.has(destination))return cache.get(destination);
 const {adj,config,begin,stops}=result.journeyNetwork62,origin=config.origin;
 const fastest=journey49(result,origin,destination),changes=transfers49(result,origin,destination);
 const finish=value=>{cache.set(destination,value);return value};
 if(!fastest?.length||!changes)return finish(null);
 // Useful alternatives only: strictly fewer changes, at most 60 min later.
 const limit=begin+result.minutes(destination)*60+3600,maxBoardings=changes;
 const labels=new Map(),heap=[];
 const push=value=>{heap.push(value);let i=heap.length-1;while(i){const p=(i-1)>>1;if(heap[p].arr<=value.arr)break;heap[i]=heap[p];i=p}heap[i]=value};
 const pop=()=>{const first=heap[0],last=heap.pop();if(heap.length){let i=0;while(i*2+1<heap.length){let c=i*2+1;if(c+1<heap.length&&heap[c+1].arr<heap[c].arr)c++;if(heap[c].arr>=last.arr)break;heap[i]=heap[c];i=c}heap[i]=last}return first};
 const add=candidate=>{
 if(candidate.arr>limit+1e-7||candidate.boardings>maxBoardings)return;
 const key=JSON.stringify([candidate.id,candidate.lastLine]),front=labels.get(key)||[];
 if(front.some(t=>!t.dead&&t.boardings<=candidate.boardings&&t.arr<=candidate.arr+1e-7))return;
 for(const t of front)if(candidate.boardings<=t.boardings&&candidate.arr<=t.arr+1e-7)t.dead=true;
 labels.set(key,[...front.filter(t=>!t.dead),candidate]);push(candidate);
 };
 add({id:origin,arr:begin,boardings:0,lastLine:null,previous:null,leg:null});
 let best=null;
 while(heap.length){
 const current=pop();if(current.dead)continue;
 if(current.id===destination){const count=Math.max(0,current.boardings-1);if(count<changes&&(!best||count<Math.max(0,best.boardings-1)||count===Math.max(0,best.boardings-1)&&current.arr<best.arr))best=current;continue}
 const walks=config.walkTimes51?(config.walkTimes51.get(current.id)||[]):walkFrom(result.m,current.id);
 for(const [to,minutes] of walks){if(!stops.has(to))continue;const arr=current.arr+minutes*60;add({id:to,arr,boardings:current.boardings,lastLine:null,previous:current,leg:{from:current.id,to,line:'A pie',walk:true,dep:current.arr,arr}})}
 for(const edge of adj.get(current.id)||[]){
 const ready=current.arr+(current.id===origin?0:config.transfer*60),dep=edge.first+Math.max(0,Math.ceil((ready-edge.first-1e-7)/edge.h))*edge.h;
 if(dep>edge.last)continue;
 const arr=dep+edge.duration;add({id:edge.to,arr,boardings:current.boardings+(current.lastLine===edge.r.id?0:1),lastLine:edge.r.id,previous:current,leg:{from:current.id,to:edge.to,line:edge.r.id,dep,arr}});
 }
 }
 if(!best)return finish(null);
 const path=[];for(let t=best;t.previous;t=t.previous)path.unshift(t.leg);
 return finish({path,minutes:(best.arr-begin)/60,changes:Math.max(0,best.boardings-1),extra:(best.arr-begin)/60-result.minutes(destination),maxExtraMinutes:60});
}
function analysisBundle62(comparison,scene,settings,projectData,metadata){
 const start=Number(settings.hour.slice(0,2))*3600+Number(settings.hour.slice(3,5))*60;
 const itineraries=result=>comparison.ids.map(id=>({id,path:journey49(result,settings.origin,id),...(id===settings.destination?{alternative:alternativeJourney62(result,id)}:{})}));
 // The complete project captures shared coordinates, operations, scenarios and
 // manual paths. Derived graphs and caches are deliberately not serialized.
 const copy=JSON.parse(JSON.stringify(projectData));
 copy.planning={...copy.planning,accessibility49:{...settings,sourceActive:copy.active}};
 delete copy.planning.analysisArchive62;
 copy.planning.analysisArchive62={format:'madrid-accessibility-analysis',schema:1,createdAt:new Date().toISOString(),application:{revision:metadata.revision},method:'Estimación por distancia, velocidad e intervalos; no horarios reales GTFS',reference:'Base del proyecto sin propuestas; conserva ediciones y operación del escenario',scenario:scene.name,settings:JSON.parse(JSON.stringify(settings)),sources:metadata.sources,readiness:metadata.readiness,sensitivity:metadata.sensitivity||null,rows:comparison.rows.map(r=>({...r})),itineraries:{actual:itineraries(comparison.actual),proposed:itineraries(comparison.proposed)},rounding:{clock:'Minuto mostrado por truncamiento; cálculos en segundos',departureSeconds:start},limitations:['Alternativas: menos transbordos y hasta 60 minutos adicionales; mismas condiciones del modelo. Solo se archiva la alternativa del destino seleccionado','La red peatonal utilizada debe coincidir con la versión indicada al reproducir; el paquete no incluye las teselas de fondo ni el grafo peatonal','Las áreas son corredores conectados y no certifican accesibilidad universal ni apertura de accesos']};
 copy.planning.analysisArchive62.parameters={distanceFactor:1.15,operations:{actual:(comparison.actual.lines||[]).map(({r,op})=>({line:r.id,...op})),proposed:(comparison.proposed.lines||[]).map(({r,op})=>({line:r.id,...op}))},finalWalk:{maxMinutes:15,speedKmh:4.5,stairsKmh:3,accessMinutes:2},alternativesMaxExtraMinutes:60};
 const reference=typeof referenceMetadata63==='function'?referenceMetadata63(scene.model):null;
 copy.planning.analysisArchive62.referenceVersion63=reference;
 copy.planning.analysisArchive62.runtime64=metadata.runtime64?JSON.parse(JSON.stringify(metadata.runtime64)):null;
 if(reference)copy.planning.analysisArchive62.reference='Referencia congelada v'+reference.version+' · '+reference.name+' · '+reference.createdAt;
 return copy;
}
function departureSensitivity62(scene,settings,engine,destination){
 const minutes=Number(settings.hour.slice(0,2))*60+Number(settings.hour.slice(3,5));
 return [...new Set([-15,0,15].map(offset=>Math.max(0,Math.min(1439,minutes+offset))))].map(value=>{
 const hour=[Math.floor(value/60),value%60].map(n=>String(n).padStart(2,'0')).join(':'),comparison=compareAccessibility49(scene,{...settings,hour},engine);
 return {hour,...comparison.rows.find(r=>r.id===destination)};
 });
}
/* ACCESSIBILITY62_END */
