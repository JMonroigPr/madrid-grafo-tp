import fs from 'node:fs/promises';
import {gzipSync} from 'node:zlib';
import {walkAllowed51,stationName51} from './pedestrian-rules51.mjs';
import {stationSources52,name52} from './pedestrian-stations52.mjs';
import {enrich52} from './enrich-pedestrian52.mjs';
const root=new URL('../',import.meta.url),cache=new URL('.pedestrian-cache/',root),elements=new Map();let timestamp='';
for(const file of (await fs.readdir(cache)).filter(n=>/^\d.*\.json$/.test(n))){const data=JSON.parse(await fs.readFile(new URL(file,cache),'utf8')),date=data.osm3s?.timestamp_osm_base||data.timestamp;if(date&&date>timestamp)timestamp=date;for(const e of data.elements){const key=e.type+'/'+e.id,old=elements.get(key);if(!old||e.tags||!old.tags)elements.set(key,e)}}
const sources52=await stationSources52(root),stations=sources52.stations,nodes=[],edges=[],edgeTags=[],publicNodes=new Set(),index=new Map(),degree=new Map(),seen=new Set();
const node=id=>elements.get('node/'+id),xy=n=>[+(846.8*(n.lon+3.7)).toFixed(5),+(1111.95*(40.42-n.lat)).toFixed(5)];
const vertex=id=>{if(index.has(id))return index.get(id);const n=node(id);if(!n||!Number.isFinite(n.lat)||!Number.isFinite(n.lon))return null;const i=nodes.length;nodes.push([id,...xy(n)]);index.set(id,i);return i};
for(const e of elements.values())if(e.type==='way'&&(walkAllowed51(e.tags)||(e.tags?.railway==='platform'&&walkAllowed51({...e.tags,highway:'footway',area:'no'}))))for(let j=1;j<e.nodes.length;j++){
 const a=node(e.nodes[j-1]),b=node(e.nodes[j]);if(!a||!b||!walkAllowed51(a.tags,true)||!walkAllowed51(b.tags,true))continue;
 const distance=Math.hypot((a.lat-b.lat)*111195,(a.lon-b.lon)*111195*Math.cos((a.lat+b.lat)*Math.PI/360));if(distance<.05)continue;
 let u=vertex(a.id),v=vertex(b.id);const direction=e.tags['oneway:foot'];if(direction==='-1')[u,v]=[v,u];const one=direction==='yes'||direction==='1'||direction==='-1';
 const key=(one?u+'>'+v:Math.min(u,v)+'~'+Math.max(u,v));if(seen.has(key))continue;seen.add(key);
 edges.push([u,v,+(distance/(e.tags.highway==='steps'?50:75)).toFixed(6),one?1:0]);edgeTags.push(e.tags);if(e.tags.highway&&e.tags.railway!=='platform'&&!['steps','elevator','corridor','platform'].includes(e.tags.highway)&&e.tags.indoor!=='yes'&&e.tags.tunnel!=='yes'&&!(+e.tags.layer<0)){publicNodes.add(a.id);publicNodes.add(b.id)}degree.set(a.id,(degree.get(a.id)||0)+1);degree.set(b.id,(degree.get(b.id)||0)+1);
}
const relations=[...elements.values()].filter(e=>e.type==='relation'&&e.tags?.public_transport==='stop_area'),entrances=[...elements.values()].filter(e=>e.type==='node'&&(e.tags?.railway==='subway_entrance'||e.tags?.entrance)&&degree.has(e.id));
const distance=(ll,n)=>Math.hypot((ll[0]-n.lat)*111195,(ll[1]-n.lon)*84680),stationData={};
const aliases={atocha:['Atocha-Cercanías','Madrid-Puerta de Atocha-Almudena Grandes'],ppio:['Príncipe Pío'],nm:['Nuevos Ministerios'],aeropuerto:['Aeropuerto T4'],mirasierra:['Paco de Lucía'],casar:['El Casar']};
for(const station of stations){
 const official=sources52.matched.get(station.id)||[],names=new Set([station.name,...station.name.split('/'),...(aliases[station.id]||[]),...official.map(f=>f.attributes.DENOMINACION)].map(name52)),access=new Map(),add=(id,delay,kind,source)=>{const n=node(id);if(n&&degree.has(id)&&distance(station.ll,n)<1200&&walkAllowed51(n.tags,true))access.set(index.get(id),{node:index.get(id),delay,kind,...(source?{source}:{} )})};
 for(const r of relations)if(names.has(name52(r.tags.name))){
 const candidates=r.members.filter(m=>m.type==='node').map(m=>node(m.ref)).filter(Boolean);if(!candidates.some(n=>distance(station.ll,n)<600))continue;
 for(const m of r.members){const e=elements.get(m.type+'/'+m.ref);if(!e)continue;if(e.type==='node'&&(m.role==='entrance'||e.tags?.entrance||e.tags?.railway==='subway_entrance'))add(e.id,2,'entrance');}
 }
 for(const entrance of entrances)if(names.has(name52(entrance.tags.name)))add(entrance.id,2,'entrance');
 const officialIds=new Set(official.map(f=>f.attributes.IDESTACION)),officialAccess=sources52.accesses.filter(f=>officialIds.has(f.attributes.IDFESTACION)&&!f.attributes.FECHAFIN);
 // Match an authoritative access to an actual mapped entrance, never to an
 // arbitrary nearby street. Both records identify the same physical feature.
 for(const a of officialAccess)for(const e of entrances)if(distance([a.geometry.y,a.geometry.x],e)<18)add(e.id,2,'entrance','CRTM '+a.attributes.IDACCESO+' / OSM '+e.id);
 // Surface platforms already connected to footways need no invented connector.
 if(!access.size)for(const r of relations)if(names.has(name52(r.tags.name)))for(const m of r.members){const e=elements.get(m.type+'/'+m.ref);if(!e)continue;if(m.role==='platform'||e.tags?.public_transport==='platform'){if(e.type==='node')add(e.id,0,'platform');else if(e.type==='way')for(const id of e.nodes)add(id,0,'platform')}}
 stationData[station.id]={ll:station.ll,name:station.name,proposedOnly:station.proposedOnly,official:official.map(f=>f.attributes.IDESTACION),officialLL:official.map(f=>[f.geometry.y,f.geometry.x]),access:[...access.values()]};
}
const enrichment=await enrich52({root,elements,nodes,edges,index,stationData,sources:sources52,edgeTags,publicNodes});
const records=Object.entries(stationData).map(([id,s])=>({id,name:s.name,proposed:s.proposedOnly,connected:!!s.access.length,provisional:s.access.some(a=>a.kind==='provisional'),official:s.official,access:s.access.map(a=>({osm:nodes[a.node][0],kind:a.kind,delayMinutes:a.delay,source:a.source||'OpenStreetMap',connectionMeters:a.connectionMeters||0,validation:a.validation||'Conectividad OSM al grafo peatonal público'}))}));
const coverageSummary52={existingTotal:records.filter(s=>!s.proposed).length,existingConnected:records.filter(s=>!s.proposed&&s.connected&&!s.provisional).length,proposalTotal:records.filter(s=>s.proposed).length,provisional:records.filter(s=>s.provisional).length};
const report={schema:1,generated:new Date().toISOString(),timestamp,summary:coverageSummary52,sources:{streets:'https://www.openstreetmap.org/copyright',access:'https://data-crtm.opendata.arcgis.com/',officialLicense:'https://www.crtm.es/licencia-de-uso',officialDate:'2026-12-14'},method:'Accesos OSM asociados al CRTM; andenes en superficie; enlaces locales comprobados contra barreras, con pasos ferroviarios cartografiados. Las hipótesis futuras están separadas y son desactivables. Datos procesados, no validados por el CRTM.',stations:records};
await fs.writeFile(new URL('pedestrian-coverage52.json',root),JSON.stringify(report));
const output={schema:1,source:'© OpenStreetMap contributors · Accesos: CRTM',license:'ODbL-1.0; accesos CRTM LDA',sourceUrl:'https://www.openstreetmap.org/copyright',officialSourceUrl:'https://data-crtm.opendata.arcgis.com/',officialLicenseUrl:'https://www.crtm.es/licencia-de-uso',timestamp,coverage:'Calles y accesos asociados a OSM y CRTM; conexiones locales comprobadas contra barreras.',coverageSummary52,nodes,edges,stations:stationData};
await fs.writeFile(new URL('pedestrian-network51.json',root),JSON.stringify(output));
const compressed=gzipSync(JSON.stringify(output),{level:9}),chunks=[];
for(let offset=0;offset<compressed.length;offset+=8000000){const name='pedestrian-network51-'+chunks.length+'.part';chunks.push(name);await fs.writeFile(new URL(name,root),compressed.subarray(offset,offset+8000000))}
await fs.writeFile(new URL('pedestrian-manifest51.json',root),JSON.stringify({schema:1,chunks,bytes:compressed.length,source:output.source,license:output.license,sourceUrl:output.sourceUrl,timestamp}));
const core=await fs.readFile(new URL('scripts/pedestrian-core51.js',root),'utf8');let html=await fs.readFile(new URL('Madrid_v4.4.html',root),'utf8');
const start='/* PEDESTRIAN51_START */',end='/* PEDESTRIAN51_END */';
if(html.includes(start))html=html.slice(0,html.indexOf(start))+start+'\n'+core+'\n'+html.slice(html.indexOf(end));else html=html.replace('function validImport(',start+'\n'+core+'\n'+end+'\nfunction validImport(');
await fs.writeFile(new URL('Madrid_v4.4.html',root),html);
await fs.writeFile(new URL('pedestrian-worker51.js',root),core+'\n'+await fs.readFile(new URL('scripts/pedestrian-worker-handler51.js',root),'utf8'));
console.log(JSON.stringify({nodes:nodes.length,edges:edges.length,stations:Object.keys(stationData).length,withAccess:Object.values(stationData).filter(s=>s.access.length).length,bytes:JSON.stringify(output).length}));

await import('./pack-pedestrian55.mjs');
