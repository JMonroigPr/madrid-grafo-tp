import fs from 'node:fs/promises';
import {stationSources52}from'./pedestrian-stations52.mjs';
const root=new URL('../',import.meta.url),cache=new URL('.pedestrian-cache/',root),sources=await stationSources52(root),old=await fs.readFile(new URL('missing-stations52.json',cache),'utf8').then(JSON.parse).catch(async()=>JSON.parse(await fs.readFile(new URL('connection-audit52.json',cache),'utf8')).filter(s=>!s.connected)),ids=new Set(old.map(s=>s.id));ids.add('sf11');
const groups=sources.stations.filter(s=>ids.has(s.id));
for(let offset=0;offset<groups.length;offset+=4){
 const name='52-barriers-'+String(offset/4).padStart(2,'0'),file=new URL(name+'.json',cache);try{const data=JSON.parse(await fs.readFile(file,'utf8'));if(data.coverage52){console.log('Cached',name);continue}}catch{}
 const selected=groups.slice(offset,offset+4),points=[];
 for(const s of selected){const ids=new Set((sources.matched.get(s.id)||[]).map(f=>f.attributes.IDESTACION));for(const a of sources.accesses.filter(a=>ids.has(a.attributes.IDFESTACION)&&!a.attributes.FECHAFIN))points.push([a.geometry.y,a.geometry.x]);if(!points.length||s.id.startsWith('metro2'))points.push(s.ll)}
 const boxes=points.map(([lat,lon])=>[lat-40/111195,lon-40/84680,lat+40/111195,lon+40/84680]);
 const selectors=boxes.map(box=>{const b='('+box.join(',')+')';return 'way[barrier]'+b+';node[barrier]'+b+';way[railway~"^(rail|light_rail|tram|subway)$"]'+b+';way[waterway]'+b+';way[natural=water]'+b+';way[waterway=riverbank]'+b+';way[building]'+b+';'}).join('');
 if(!boxes.length)continue;const query='[out:json][timeout:60];('+selectors+');out body;>;out body qt;';console.log('Downloading',name,selected.map(s=>s.id).join(','));
 let saved=false;for(const endpoint of ['https://maps.vk.com/osm/tools/overpass/api/interpreter','https://overpass.private.coffee/api/interpreter'])try{const r=await fetch(endpoint,{method:'POST',body:new URLSearchParams({data:query}),signal:AbortSignal.timeout(25000)});if(!r.ok){console.log('Endpoint',r.status);continue}const data=await r.json();if(data.remark||!Array.isArray(data.elements))continue;data.coverage52=boxes;data.stations52=selected.map(s=>s.id);await fs.writeFile(file,JSON.stringify(data));console.log('Saved',name,data.elements.length);saved=true;break}catch(e){console.log('Endpoint',e.name)}
 if(!saved)console.log('Pending',name);
}
