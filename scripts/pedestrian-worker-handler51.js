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
