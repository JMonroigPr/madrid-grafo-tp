// One-off, resumable OpenStreetMap extract. The published editor never queries
// public Overpass instances on each pan, zoom or calculation.
import fs from 'node:fs/promises';
const root=new URL('../',import.meta.url),cache=new URL('.pedestrian-cache/',root);
await fs.mkdir(cache,{recursive:true});
const html=await fs.readFile(new URL('Madrid_v4.4.html',root),'utf8');
const model=JSON.parse(html.match(/const INITIAL = (.*)/)[1].replace(/;\s*$/,''));
const start=html.indexOf('const [locations,example]=[')+27;
const locations=JSON.parse(html.slice(start,html.indexOf('}',start)+1));
const stations=Object.entries(model.nodes).filter(([id,n])=>!n.junction&&(n.ll44||locations[id])).map(([id,n])=>({id,name:n.alias||n.name,ll:(n.ll44||locations[id]).slice(0,2)}));
const endpoint=process.argv.includes('--private-coffee')?'https://overpass.private.coffee/api/interpreter':'https://maps.vk.com/osm/tools/overpass/api/interpreter';
await fs.writeFile(new URL('stations.json',cache),JSON.stringify(stations));
async function download(selected,name){
 const file=new URL(name+'.json',cache),split=new URL(name+'.split',cache);
 try{JSON.parse(await fs.readFile(file,'utf8'));console.log('Cached',name);return}catch{}
 try{await fs.stat(new URL(name+'.missing',cache));console.log('Known coverage gap',name);return}catch{}
 let divided=false;try{await fs.stat(split);divided=true}catch{}
 if(!divided){
 const near=(s,m)=>'('+[s.ll[0]-m/111195,s.ll[1]-m/84680,s.ll[0]+m/111195,s.ll[1]+m/84680].join(',')+')';
 const ways=selected.map(s=>'way[highway][highway!~"^(motorway|motorway_link|construction|proposed|raceway)$"]'+near(s,1300)+';').join('');
 const access=selected.map(s=>'node[railway=subway_entrance]'+near(s,900)+';relation[public_transport=stop_area]'+near(s,500)+';').join('');
 const query='[out:json][timeout:90][maxsize:134217728];('+ways+access+');out body;>;out body qt;';
 console.log('Downloading',name,selected[0].name);
 let response;try{response=await fetch(endpoint,{method:'POST',body:new URLSearchParams({data:query}),signal:AbortSignal.timeout(30000)})}catch(error){await fs.writeFile(new URL(name+'.missing',cache),selected.map(s=>s.id).join(','));console.log('Coverage missing after timeout',name);return}
 if(response.status===504&&selected.length>1){await fs.writeFile(split,'Split into smaller independent geographic requests');divided=true}
 else{if(response.status===504){await fs.writeFile(new URL(name+'.missing',cache),selected.map(s=>s.id).join(','));console.log('Coverage missing',selected.map(s=>s.id).join(','));return}if(!response.ok)throw Error('Overpass '+response.status);const data=await response.json();if(data.remark||!data.elements?.length)throw Error('Incomplete Overpass response: '+data.remark);await fs.writeFile(file,JSON.stringify(data));console.log('Saved',name,data.elements.length);return}
 }
 const half=Math.ceil(selected.length/2);await download(selected.slice(0,half),name+'a');await download(selected.slice(half),name+'b');
}
for(let offset=0;offset<stations.length;offset+=5){
 const parent=String(Math.floor(offset/20)).padStart(2,'0');
 try{JSON.parse(await fs.readFile(new URL(parent+'.json',cache),'utf8'));console.log('Cached group',parent);continue}catch{}
 await download(stations.slice(offset,offset+5),parent+'-'+(offset%20/5));
}
