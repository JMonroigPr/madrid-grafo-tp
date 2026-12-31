import fs from 'node:fs/promises';
import {stationSources52}from'./pedestrian-stations52.mjs';
const root=new URL('../',import.meta.url),cache=new URL('.pedestrian-cache/',root),sources=await stationSources52(root),audit=JSON.parse(await fs.readFile(new URL('connection-audit52.json',cache),'utf8')),missing=new Set(audit.filter(a=>!a.connected&&!a.proposedOnly).map(a=>a.id));
const selected=sources.stations.filter(s=>missing.has(s.id));
for(const s of selected){
 const name='52-gap-'+s.id,file=new URL(name+'.json',cache);try{const data=JSON.parse(await fs.readFile(file,'utf8'));if(data.coverage52){console.log('Cached',name);continue}}catch{}
 const ids=new Set((sources.matched.get(s.id)||[]).map(f=>f.attributes.IDESTACION)),points=sources.accesses.filter(f=>ids.has(f.attributes.IDFESTACION)&&!f.attributes.FECHAFIN).map(f=>[f.geometry.y,f.geometry.x]);if(!points.length)points.push(s.ll);
 const boxes=[];for(const[lat,lon]of points){let box=[lat-80/111195,lon-80/84680,lat+80/111195,lon+80/84680],joined=false;for(let i=0;i<boxes.length;i++){const b=boxes[i],union=[Math.min(b[0],box[0]),Math.min(b[1],box[1]),Math.max(b[2],box[2]),Math.max(b[3],box[3])];if(union[2]-union[0]<.004&&union[3]-union[1]<.005){boxes[i]=union;joined=true;break}}if(!joined)boxes.push(box)}
 console.log('Downloading',s.id,s.name,boxes.length);const elements=new Map();let okay=true;
 for(const[south,west,north,east]of boxes){const url='https://api.openstreetmap.org/api/0.6/map.json?bbox='+[west,south,east,north].join(',');const response=await fetch(url,{headers:{'User-Agent':'MadridGrafoTP/1.0 (station access coverage audit; https://github.com/JMonroigPr/madrid-grafo-tp)'},signal:AbortSignal.timeout(30000)});if(!response.ok){console.log('Pending',s.id,response.status);okay=false;break}const data=await response.json();if(!Array.isArray(data.elements))throw Error('Invalid map response');for(const e of data.elements)elements.set(e.type+'/'+e.id,e)}
 if(okay){await fs.writeFile(file,JSON.stringify({elements:[...elements.values()],coverage52:boxes,stations52:[s.id],source:'https://api.openstreetmap.org/api/0.6/map',timestamp:new Date().toISOString()}));console.log('Saved',s.id,elements.size)}
}
