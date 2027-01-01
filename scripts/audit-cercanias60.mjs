import fs from 'node:fs';
import readline from 'node:readline';
import {createHash} from 'node:crypto';
const root='.pedestrian-cache/renfe59/',parse=line=>{const out=[];let value='',quoted=false;for(let i=0;i<=line.length;i++){const c=line[i];if(c==='"'){if(quoted&&line[i+1]==='"'){value+='"';i++}else quoted=!quoted}else if(!quoted&&(c===','||i===line.length)){out.push(value.trim());value=''}else value+=c}return out};
async function rows(file,fn){let header;for await(const line of readline.createInterface({input:fs.createReadStream(root+file),crlfDelay:Infinity})){if(!line.trim())continue;const values=parse(line.replace(/^\ufeff/,''));if(!header){header=values;continue}fn(Object.fromEntries(header.map((k,i)=>[k,values[i]])))}}
const routes=new Map(),trips=new Map(),stops=new Map(),calendar=new Map();
await rows('routes.txt',r=>{if(r.route_id.startsWith('10'))routes.set(r.route_id,r)});
await rows('trips.txt',r=>{if(routes.has(r.route_id))trips.set(r.trip_id,{...r,times:[]})});
await rows('stops.txt',r=>stops.set(r.stop_id,r));await rows('calendar.txt',r=>calendar.set(r.service_id,r));
await rows('stop_times.txt',r=>{const trip=trips.get(r.trip_id);if(trip)trip.times.push({id:r.stop_id,seq:+r.stop_sequence,arrival:r.arrival_time,departure:r.departure_time})});
const patterns=new Map();for(const trip of trips.values()){trip.times.sort((a,b)=>a.seq-b.seq);const key=trip.route_id+'|'+trip.times.map(s=>s.id).join('|');if(!patterns.has(key))patterns.set(key,{route:routes.get(trip.route_id),stops:trip.times.map(t=>({id:t.id,name:stops.get(t.id)?.stop_name})),trips:0,example:trip.times,calendar:calendar.get(trip.service_id)});patterns.get(key).trips++}
const report={source:'https://ssl.renfe.com/ftransit/Fichero_CER_FOMENTO/fomento_transit.zip',catalogue:'https://data.renfe.com/dataset/horarios-cercanias/resource/6f1523c6-a9e3-48e3-9ace-bb107a762be6',license:'Renfe Operadora · CC BY 4.0',sha256:createHash('sha256').update(fs.readFileSync('.pedestrian-cache/renfe59.zip')).digest('hex'),routes:[...routes.keys()],trips:trips.size,patterns:[...patterns.values()]};
if(!report.patterns.length)throw Error('No Madrid Cercanías services found');fs.writeFileSync('.pedestrian-cache/auditoria-cercanias60-raw.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({routes:report.routes.length,trips:report.trips,patterns:report.patterns.length}));
