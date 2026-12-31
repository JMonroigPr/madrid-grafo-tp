// Pure routing functions, embedded in the standalone editor by build-pedestrian.
function pedestrianGraph51(data){
 if(data?.schema!==1||!Array.isArray(data.nodes)||!Array.isArray(data.edges))throw Error('Formato de red peatonal no compatible');
 const adjacency=Array.from(data.nodes,()=>[]),byId=new Map();
 data.nodes.forEach((n,i)=>{if(!Array.isArray(n)||n.length<3||!n.every(Number.isFinite))throw Error('Coordenadas peatonales inválidas');byId.set(String(n[0]),i)});
 data.edges.forEach(([a,b,time,direction=0],edge)=>{if(!Number.isInteger(a)||!Number.isInteger(b)||!adjacency[a]||!adjacency[b]||!Number.isFinite(time)||time<=0)throw Error('Arista peatonal inválida');adjacency[a].push({to:b,time,edge});if(!direction)adjacency[b].push({to:a,time,edge})});
 return {data,adjacency,byId,cache:new Map()};
}
function pedestrianAccess51(graph,id,node,ll){
 const explicit=node?.walkAccess51;
 if(Array.isArray(explicit))return explicit.slice(0,32).flatMap(a=>{const index=graph.byId.get(String(a?.osm)),p=index!==undefined?graph.data.nodes[index]:null;return p&&Array.isArray(a.station)&&a.station.length===2&&a.station.every(Number.isFinite)&&ll&&Math.hypot((a.station[0]-ll[0])*111.195,(a.station[1]-ll[1])*84.68)<.04&&Math.hypot(p[1]-(ll[1]+3.7)*846.8,p[2]-(40.42-ll[0])*1111.95)<=20?[{node:index,delay:2,kind:'manual'}]:[]});
 const normalize=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
 const samePlace=s=>ll&&[s.ll,...s.officialLL||[]].some(p=>Math.hypot((p[0]-ll[0])*111.195,(p[1]-ll[1])*84.68)<.04);
 let source=Object.hasOwn(graph.data.stations,id)?graph.data.stations[id]:null;
 if(!source&&ll&&(node?.name||node?.alias)){const names=new Set([node.name,node.alias].filter(Boolean).map(normalize)),matches=Object.values(graph.data.stations).filter(s=>names.has(normalize(s.name))&&samePlace(s));if(matches.length===1)source=matches[0]}
 if(!source||!samePlace(source))return [];
 return source.access.filter(a=>graph.adjacency[a.node]?.length&&(a.kind!=='provisional'||node?.allowProvisional52!==false));
}
function pedestrianHeap51(){
 const queue=[];return {get length(){return queue.length},push(node,time){let i=queue.length;queue.push([node,time]);while(i){const p=(i-1)>>1;if(queue[p][1]<=time)break;queue[i]=queue[p];i=p}queue[i]=[node,time]},pop(){const head=queue[0],last=queue.pop();if(queue.length){let i=0;while(i*2+1<queue.length){let c=i*2+1;if(c+1<queue.length&&queue[c+1][1]<queue[c][1])c++;if(queue[c][1]>=last[1])break;queue[i]=queue[c];i=c}queue[i]=last}return head}};
}
function pedestrianCatchment51(graph,access){
 const key=access.map(a=>a.node+':'+a.delay).sort().join(','),cached=graph.cache.get(key);if(cached)return cached;
 const times=new Map(),heap=pedestrianHeap51(),limit=15+Math.min(...access.map(a=>a.delay));
 for(const a of access)if(graph.adjacency[a.node]&&Number.isFinite(a.delay)&&a.delay>=0){if(a.delay<(times.get(a.node)??Infinity)){times.set(a.node,a.delay);heap.push(a.node,a.delay)}}
 while(heap.length){const [from,time]=heap.pop();if(time!==times.get(from)||time>limit)continue;for(const edge of graph.adjacency[from]){const next=time+edge.time;if(next<=limit&&next<(times.get(edge.to)??Infinity)){times.set(edge.to,next);heap.push(edge.to,next)}}}
 // Keep directed edge start labels. Partially reached edges are clipped later.
 const reached=[];for(const [from,time] of times)for(const e of graph.adjacency[from])reached.push({from,to:e.to,edge:e.edge,walk:time,duration:e.time,limit});
 if(graph.cache.size>500)graph.cache.clear();graph.cache.set(key,reached);return reached;
}
function pedestrianAreas51(graph,rows,view,stops,origin,model,coordinates,target=null){
 const field=view==='actual'?'actual':'proposed',limits=[60,45,30,15],{areas,missing,used,provisional}=target||{areas:limits.map(minutes=>({minutes,edges:new Map()})),missing:[],used:[],provisional:[]};
 for(const row of rows){const arrival=row.id===origin?0:row[field];if(arrival===null||!Number.isFinite(arrival)||arrival>=60||(row.id!==origin&&!stops.has(row.id)))continue;
 const ll=coordinates(row.id,model),access=pedestrianAccess51(graph,row.id,model.nodes[row.id],ll);if(!access.length){missing.push(row.id);continue}used.push(row.id);if(access.some(a=>a.kind==='provisional'))provisional.push(row.id);
 for(const segment of pedestrianCatchment51(graph,access))for(const area of areas){const remaining=Math.min(segment.limit-segment.walk,area.minutes-arrival-segment.walk);if(remaining<=0)continue;const fraction=Math.min(1,remaining/segment.duration);if(fraction<=0)continue;
 const raw=graph.data.edges[segment.edge],start=raw[0]===segment.from?0:1,end=start===0?fraction:1-fraction,lo=Math.min(start,end),hi=Math.max(start,end),ranges=area.edges.get(segment.edge)||[];ranges.push([lo,hi]);ranges.sort((a,b)=>a[0]-b[0]);const merged=[];for(const range of ranges){const previous=merged.at(-1);if(previous&&range[0]<=previous[1])previous[1]=Math.max(previous[1],range[1]);else merged.push(range)}area.edges.set(segment.edge,merged);
 }
 }
 return {areas,missing,used,provisional};
}
function pedestrianAreaPath51(graph,area){
 const paths=[];for(const [index,ranges] of area.edges){const [a,b]=graph.data.edges[index],u=graph.data.nodes[a],v=graph.data.nodes[b],point=t=>[(u[1]+(v[1]-u[1])*t).toFixed(4),(u[2]+(v[2]-u[2])*t).toFixed(4)].join(',');for(const [lo,hi] of ranges)paths.push('M'+point(lo)+'L'+point(hi))}return paths.join('');
}
function pedestrianTransfers51(graph,model,id,coordinates,links){
 const candidates=links.flatMap(([a,b])=>a===id?[b]:b===id?[a]:[]);if(!candidates.length)return [];
 const access=pedestrianAccess51(graph,id,model.nodes[id],coordinates(id,model));if(!access.length)return [];
 const labels=new Map();for(const segment of pedestrianCatchment51(graph,access))labels.set(segment.from,Math.min(labels.get(segment.from)??Infinity,segment.walk));
 return candidates.flatMap(to=>{const target=pedestrianAccess51(graph,to,model.nodes[to],coordinates(to,model));let time=Infinity;for(const entrance of target)time=Math.min(time,(labels.get(entrance.node)??Infinity)+entrance.delay);return Number.isFinite(time)?[[to,time]]:[]});
}

let graph51=null,latest51=0,painted51=null;
const coords51=(id,m)=>m.nodes[id]?.ll44;
async function paint51(paths,box){
 const size=2048,canvas=new OffscreenCanvas(size,size),context=canvas.getContext('2d'),colors={15:'#65b99a',30:'#a0c96d',45:'#dfc264',60:'#e2a56d'};
 context.setTransform(size/box.w,0,0,size/box.h,-box.x*size/box.w,-box.y*size/box.h);context.lineWidth=.08;context.lineCap='round';context.lineJoin='round';
 for(const area of paths){context.strokeStyle=colors[area.minutes];context.stroke(new Path2D(area.path));await new Promise(r=>setTimeout(r,0))}
 const blob=await canvas.convertToBlob({type:'image/png'}),bytes=new Uint8Array(await blob.arrayBuffer());let binary='';for(let i=0;i<bytes.length;i+=32768)binary+=String.fromCharCode(...bytes.subarray(i,i+32768));return 'data:image/png;base64,'+btoa(binary);
}
onmessage=async({data:message})=>{
 try{
 if(message.type==='load'){
 const response=await fetch('pedestrian-manifest51.json',{signal:AbortSignal.timeout(60000)});if(!response.ok)throw Error('Descarga HTTP '+response.status);const manifest=await response.json();if(manifest.schema!==1||!Array.isArray(manifest.chunks)||manifest.chunks.length>20)throw Error('Manifest peatonal inválido');
 const chunks=[];for(const name of manifest.chunks){if(!/^pedestrian-network51-\d+\.part$/.test(name))throw Error('Archivo peatonal inválido');const part=await fetch(name,{signal:AbortSignal.timeout(60000)});if(!part.ok)throw Error('Descarga HTTP '+part.status);chunks.push(await part.arrayBuffer())}
 const stream=new Blob(chunks).stream().pipeThrough(new DecompressionStream('gzip')),data=JSON.parse(await new Response(stream).text());
 graph51=pedestrianGraph51(data);postMessage({type:'loaded',timestamp:data.timestamp,coverage:data.coverageSummary52});return;
 }
 if(!graph51)throw Error('Red peatonal pendiente');
 if(message.type==='render'){
 if(!painted51||painted51.request!==message.request)return;const images={};for(const view of ['actual','proposed'])images[view]=await paint51(painted51[view],message.box);if(painted51.request===message.request)postMessage({type:'render',request:message.request,token:message.token,box:message.box,images});return;
 }
 if(message.type==='prepare'){
 latest51=message.request;
 const access=Object.fromEntries(Object.keys(message.model.nodes).map(id=>[id,pedestrianAccess51(graph51,id,message.model.nodes[id],coords51(id,message.model)).length])),accessInfo=Object.fromEntries(Object.keys(message.model.nodes).map(id=>{const a=pedestrianAccess51(graph51,id,message.model.nodes[id],coords51(id,message.model));return[id,{provisional:a.some(a=>a.kind==='provisional'),provisionalAvailable:!!graph51.data.stations[id]?.access.some(a=>a.kind==='provisional'),sources:[...new Set(a.map(a=>a.source||'OSM'))]}]}));
 const links=new Set(message.links.flatMap(([a,b])=>[a,b])),transfers=[...links].map(id=>[id,pedestrianTransfers51(graph51,message.model,id,coords51,message.links)]);
 postMessage({type:'prepared',key:message.key,access,accessInfo,transfers});return;
 }
 if(message.type==='streets'){
 const p=[(message.ll[1]+3.7)*846.8,(40.42-message.ll[0])*1111.95],near=new Set(),paths=[];
 graph51.data.nodes.forEach((n,i)=>{if(Math.abs(n[1]-p[0])<15&&Math.abs(n[2]-p[1])<15&&graph51.adjacency[i].length)near.add(i)});
 for(const [a,b] of graph51.data.edges)if(near.has(a)&&near.has(b)){const u=graph51.data.nodes[a],v=graph51.data.nodes[b];paths.push('M'+u[1]+','+u[2]+'L'+v[1]+','+v[2])}
 postMessage({type:'streets',station:message.station,key:message.key,path:paths.join(''),nodes:[...near].map(i=>graph51.data.nodes[i])});return;
 }
 if(message.type==='areas'){
 const request=message.request;latest51=request;const output={},paths={request};
 for(const view of ['actual','proposed']){let result=null;const stops=new Set(message[view+'Stops']);
 for(let offset=0;offset<message.rows.length;offset+=12){if(request!==latest51)return;result=pedestrianAreas51(graph51,message.rows.slice(offset,offset+12),view,stops,message.origin,message.model,coords51,result);await new Promise(r=>setTimeout(r,0))}
 if(request!==latest51)return;paths[view]=result.areas.map(area=>({minutes:area.minutes,path:pedestrianAreaPath51(graph51,area)}));output[view]={missing:result.missing,used:result.used,provisional:result.provisional,image:await paint51(paths[view],message.box),box:message.box};
 }
 if(request===latest51){painted51=paths;postMessage({type:'areas',request,views:output})}
 }
 }catch(error){postMessage({type:'error',request:message.request,message:error.message})}
};
