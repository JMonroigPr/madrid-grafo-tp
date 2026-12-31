import fs from 'node:fs/promises';
import {stationName51} from './pedestrian-rules51.mjs';
export const name52=value=>stationName51(String(value).replace(/^(.+),\s*(EL|LA|LOS|LAS)$/i,'$2 $1'));
const aliases={santa:['Santa María de la Alameda'],zorreras:['Las Zorreras'],cotos:['Cotos'],navacerrada:['Puerto Navacerrada'],molinos:['Los Molinos'],barrial:['BARRIAL-C.COM.POZUELO, EL'],serna:['La Serna'],margaritas:['Las Margaritas-Universidad'],metro216:['Palas de Rey'],atocha:['Atocha-Cercanías','Madrid-Puerta de Atocha-Almudena Grandes']};
export async function stationSources52(root){
 const html=await fs.readFile(new URL('Madrid_v4.4.html',root),'utf8'),model=JSON.parse(html.match(/const INITIAL = (.*)/)[1].replace(/;\s*$/,''));
 const start=html.indexOf('const [locations,example]=[')+27,locations=JSON.parse(html.slice(start,html.indexOf('}',start)+1));
 for(const match of html.matchAll(/locations\.([\w-]+)=(\[[^\]\n]+\])/g))locations[match[1]]=JSON.parse(match[2]);
 const stations=Object.entries(model.nodes).filter(([id,n])=>!n.junction&&(n.ll44||locations[id])).map(([id,n])=>{
 const routes=model.routes.filter(r=>r.stops.includes(id)),modes=[...new Set(routes.map(r=>r.metro?(r.id.startsWith('ML')?'M10':'M4'):'M5'))];
 return {id,name:n.alias||n.name,ll:(n.ll44||locations[id]).slice(0,2),modes,proposedOnly:!routes.some(r=>!r.proposal)};
 });
 const official=[],accesses=[];
 for(const mode of ['M4','M5','M10'])for(const layer of [0,1]){const data=JSON.parse(await fs.readFile(new URL('.pedestrian-cache/crtm-'+mode+'-'+layer+'.json',root),'utf8'));for(const feature of data.features)(layer?accesses:official).push({...feature,mode})}
 const matched=new Map();
 for(const s of stations){
 const names=new Set([s.name,...s.name.split('/'),...(aliases[s.id]||[])].map(name52));
 const candidates=official.filter(f=>s.modes.includes(f.mode)&&names.has(name52(f.attributes.DENOMINACION))&&Math.hypot((f.geometry.x-s.ll[1])*84680,(f.geometry.y-s.ll[0])*111195)<1200);
 const chosen=[];for(const mode of s.modes){const list=candidates.filter(f=>f.mode===mode).sort((a,b)=>Math.hypot(a.geometry.x-s.ll[1],a.geometry.y-s.ll[0])-Math.hypot(b.geometry.x-s.ll[1],b.geometry.y-s.ll[0]));if(list.length)chosen.push(list[0])}
 matched.set(s.id,chosen);
 }
 return {stations,official,accesses,matched};
}
