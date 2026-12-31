import fs from 'node:fs/promises';
const root=new URL('../',import.meta.url),cache=new URL('.pedestrian-cache/',root);
const endpoint='https://maps.vk.com/osm/tools/overpass/api/interpreter';
const bbox='40.00,-4.31,40.85,-3.14';
const queries={};
for(let row=0;row<3;row++)for(let col=0;col<4;col++){const box=[40+row*.285,-4.31+col*.295,40+(row+1)*.285,-4.31+(col+1)*.295].join(',');queries['52-rail-'+row+'-'+col]='[out:json][timeout:60];(node[railway~"^(station|halt|tram_stop|subway_entrance)$"]('+box+');way[railway=platform]('+box+');)->.rail;(.rail;rel(bn.rail)[public_transport=stop_area];rel(bw.rail)[public_transport=stop_area];);out body;>;out body qt;'}
queries['52-fortuna-roads']='[out:json][timeout:60];way[highway](40.337,-3.806,40.379,-3.751);out body;>;out body qt;';
queries['52-proposal-roads']='[out:json][timeout:60];(way[highway](40.351,-3.596,40.384,-3.554);way[highway](40.389,-3.569,40.421,-3.527););out body;>;out body qt;';

for(const [name,query]of Object.entries(queries)){
 const file=new URL(name+'.json',cache);try{const j=JSON.parse(await fs.readFile(file,'utf8'));if(Array.isArray(j.elements)){console.log('Cached',name,j.elements.length);continue}}catch{}
 console.log('Downloading',name);const r=await fetch(endpoint,{method:'POST',body:new URLSearchParams({data:query}),signal:AbortSignal.timeout(150000)});if(!r.ok){console.log('Pending',name,r.status);continue}const j=await r.json();if(j.remark||!Array.isArray(j.elements))throw Error(j.remark||'Invalid result');await fs.writeFile(file,JSON.stringify(j));console.log('Saved',name,j.elements.length);
}
