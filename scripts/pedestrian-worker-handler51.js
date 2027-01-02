let graph51=null,latest51=0,painted51=null,renderGeneration55=0;
const coords51=(id,m)=>m.nodes[id]?.ll44,pause55=()=>new Promise(resolve=>setTimeout(resolve,0));
const now64=()=>typeof performance!=='undefined'?performance.now():Date.now();
function sameModels64(a,b){return a===b||JSON.stringify(a)===JSON.stringify(b)}
function sameAreas64(message){
 return sameModels64(message.models63?.actual||message.model,message.models63?.proposed||message.model)&&sameModels64([...message.actualStops].sort(),[...message.proposedStops].sort())&&message.rows.every(r=>r.actual===r.proposed);
}
function compactAreas55(result){
 return result.areas.map(area=>{let count=0;for(let i=0;i<area.left.length;i++){const a=area.left[i],b=area.right[i];if(a>0||b>0)count+=(a>0&&b>0&&a+b<1)?2:1}const edges=new Uint32Array(count),ranges=new Float64Array(count*2);let n=0;const put=(i,lo,hi)=>{edges[n]=i;ranges[n*2]=lo;ranges[n*2+1]=hi;n++};for(let i=0;i<area.left.length;i++){const a=area.left[i],b=area.right[i];if(a+b>=1)put(i,0,1);else{if(a>0)put(i,0,a);if(b>0)put(i,1-b,1)}}area.left=area.right=null;return{minutes:area.minutes,edges,ranges}});
}
// Display-only LOD: no snapped geometry, filled cells, bridge removal or routing changes.
function pedestrianLod56(box,size={}){
 const requestedWidth=Math.max(256,Math.min(1536,Math.round(size.width||1024))),requestedHeight=Math.max(256,Math.min(1536,Math.round(size.height||720))),metresPerPixel=100*Math.max(box.w/requestedWidth,box.h/requestedHeight);
 const factor=metresPerPixel>60?.6:metresPerPixel>20?.8:1;
 return {width:Math.max(256,Math.round(requestedWidth*factor)),height:Math.max(256,Math.round(requestedHeight*factor)),coarse:metresPerPixel>20,metresPerPixel};
}
function indexArea56(area){
 if(area.tiles56||area.edges.length<1024)return;
 const tiles=new Map(),large=[];for(let i=0;i<area.edges.length;i++){const[a,b]=graph51.data.edges[area.edges[i]],u=graph51.data.nodes[a],v=graph51.data.nodes[b],x0=Math.floor(Math.min(u[1],v[1])/20),x1=Math.floor(Math.max(u[1],v[1])/20),y0=Math.floor(Math.min(u[2],v[2])/20),y1=Math.floor(Math.max(u[2],v[2])/20);
 if((x1-x0+1)*(y1-y0+1)>64){large.push(i);continue}for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++){const key=x+','+y;if(!tiles.has(key))tiles.set(key,[]);tiles.get(key).push(i)}}
 area.tiles56=new Map([...tiles].map(([key,list])=>[key,new Uint32Array(list)]));area.large56=new Uint32Array(large);
}
function visibleArea56(area,box){
 indexArea56(area);if(!area.tiles56)return null;
 const x0=Math.floor((box.x-.08)/20),x1=Math.floor((box.x+box.w+.08)/20),y0=Math.floor((box.y-.08)/20),y1=Math.floor((box.y+box.h+.08)/20);
 if((x1-x0+1)*(y1-y0+1)>area.tiles56.size*.6)return null;
 const indices=new Set(area.large56);for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++)for(const i of area.tiles56.get(x+','+y)||[])indices.add(i);return Uint32Array.from(indices);
}
async function paint51(areas,box,size={},current=()=>true){
 const {width,height,coarse}=pedestrianLod56(box,size),canvas=new OffscreenCanvas(width,height),context=canvas.getContext('2d'),colors={15:'#65b99a',30:'#a0c96d',45:'#dfc264',60:'#e2a56d'};
 context.setTransform(width/box.w,0,0,height/box.h,-box.x*width/box.w,-box.y*height/box.h);context.lineWidth=.08;context.lineCap='round';context.lineJoin='round';
 for(const area of areas){context.strokeStyle=colors[area.minutes];context.beginPath();const visible=visibleArea56(area,box),count=visible?visible.length:area.edges.length,occupied=coarse?new Set():null;
 for(let n=0;n<count;n++){
 const i=visible?visible[n]:n;
 if(n%8192===0){context.stroke();context.beginPath();await pause55();if(!current())return null}
 const[a,b]=graph51.data.edges[area.edges[i]],u=graph51.data.nodes[a],v=graph51.data.nodes[b];
 if(Math.max(u[1],v[1])<box.x-.08||Math.min(u[1],v[1])>box.x+box.w+.08||Math.max(u[2],v[2])<box.y-.08||Math.min(u[2],v[2])>box.y+box.h+.08)continue;
 const lo=area.ranges[i*2],hi=area.ranges[i*2+1],dx=v[1]-u[1],dy=v[2]-u[2];const x=u[1]+dx*lo,y=u[2]+dy*lo,endX=u[1]+dx*hi,endY=u[2]+dy*hi;if(occupied){const px=Math.floor((x-box.x)*width/box.w),py=Math.floor((y-box.y)*height/box.h),qx=Math.floor((endX-box.x)*width/box.w),qy=Math.floor((endY-box.y)*height/box.h);if(px===qx&&py===qy&&px>=0&&px<width&&py>=0&&py<height){const key=py*width+px;if(occupied.has(key))continue;occupied.add(key)}}context.moveTo(x,y);context.lineTo(endX,endY);
 }context.stroke();if(!current())return null;
 }
 const blob=await canvas.convertToBlob({type:'image/png'});return current()?blob:null;
}
async function load55(){
 const started64=now64();let cachedParts64=0,networkParts64=0;
 postMessage({type:'progress55',phase:'load',text:'Descargando red peatonal compacta…'});
 const response=await fetch('pedestrian-manifest55.json',{signal:AbortSignal.timeout(60000)});if(!response.ok)throw Error('Descarga HTTP '+response.status);const manifest=await response.json();
 if(manifest.schema!==1||manifest.format!=='compact55'||!Array.isArray(manifest.chunks)||manifest.chunks.length>20||!/^\w{16}$/.test(manifest.version))throw Error('Manifest peatonal inválido');
 let cache=null;try{cache=await caches.open('madrid-pedestrian55')}catch{}
 let done=0;const chunks=await Promise.all(manifest.chunks.map(async name=>{
 if(!/^pedestrian-network55-\d+\.part$/.test(name))throw Error('Archivo peatonal inválido');const url=new URL(name+'?v='+manifest.version,location.href).href;
 let part=null;try{part=await cache?.match(url)}catch{}if(part)cachedParts64++;else{networkParts64++;part=await fetch(url,{signal:AbortSignal.timeout(60000)});if(!part.ok)throw Error('Descarga HTTP '+part.status);try{await cache?.put(url,part.clone())}catch{}}
 const bytes=await part.arrayBuffer();done+=bytes.byteLength;postMessage({type:'progress55',phase:'load',text:'Red peatonal: '+(done/1000000).toFixed(1)+' / '+(manifest.bytes/1000000).toFixed(1)+' MB'});return bytes;
 }));
 if(done!==manifest.bytes)throw Error('Descarga peatonal incompleta');
 const downloaded64=now64();
 const stream=new Blob(chunks).stream().pipeThrough(new DecompressionStream('gzip')),buffer=await new Response(stream).arrayBuffer();
 if(buffer.byteLength!==manifest.unpackedBytes)throw Error('Datos peatonales incompletos');
 postMessage({type:'progress55',phase:'load',text:'Preparando calles y accesos…'});const data=pedestrianDecode55(buffer),decoded64=now64();graph51=pedestrianGraph51(data);graph51.version63=manifest.version;postMessage({type:'loaded',timestamp:data.timestamp,version63:manifest.version,coverage:data.coverageSummary52,metrics64:{ms:now64()-started64,fetchMs:downloaded64-started64,decodeMs:decoded64-downloaded64,graphMs:now64()-decoded64,cachedParts:cachedParts64,networkParts:networkParts64,bytes:manifest.bytes,nodes:data.nodes.length,edges:data.edges.length}});
}
onmessage=async({data:message})=>{
 try{
 if(message.type==='load'){await load55();return}
 if(!graph51)throw Error('Red peatonal pendiente');
 if(message.type==='render'){
 if(!painted51||painted51.request!==message.request)return;const started64=now64(),job=++renderGeneration55,snapshot=painted51,current=()=>job===renderGeneration55&&painted51===snapshot&&latest51===message.request,images={};
 for(const view of['actual','proposed']){images[view]=view==='proposed'&&snapshot.actual===snapshot.proposed?images.actual:await paint51(snapshot[view],message.box,message.size,current);if(!images[view])return}
 if(current())postMessage({type:'render',request:message.request,token:message.token,box:message.box,images,metrics64:{ms:now64()-started64,reused:snapshot.actual===snapshot.proposed}});return;
 }
 if(message.type==='prepare'){
 const started64=now64();let reused64=!message.models63;
 latest51=message.request;renderGeneration55++;
 const views63={};for(const view of ['actual','proposed']){
 const model=message.models63?.[view]||message.model,walkLinks=message.links63?.[view]||message.links,access={},accessInfo={},resolvedAccess={};
 if(view==='proposed'&&sameModels64(model,message.models63.actual)&&sameModels64(walkLinks,message.links63?.actual||message.links)){views63.proposed=views63.actual;reused64=true;break}
 const source64=a=>a.source||(a.kind==='manual'?'Acceso manual del proyecto':'OSM');
 for(const[id,node]of Object.entries(model.nodes)){const a=pedestrianAccess51(graph51,id,node,coords51(id,model));access[id]=a.length;accessInfo[id]={provisional:a.some(a=>a.kind==='provisional'),provisionalAvailable:!!graph51.data.stations[id]?.access.some(a=>a.kind==='provisional'),sources:[...new Set(a.map(source64))]};resolvedAccess[id]=a.map(a=>({osm:String(graph51.data.nodes[a.node][0]),delay:a.delay,kind:a.kind,source:source64(a)}))}
 const links=new Set(walkLinks.flatMap(([a,b])=>[a,b])),transfers=[...links].map(id=>[id,pedestrianTransfers51(graph51,model,id,coords51,walkLinks)]);
 views63[view]={access,accessInfo,resolvedAccess,transfers};
 if(!message.models63){views63.proposed=views63.actual;break}
 }
 postMessage({type:'prepared',request:message.request,key:message.key,...views63.proposed,views63,metrics64:{ms:now64()-started64,reused:reused64,stationsActual:Object.keys(views63.actual.access).length,stationsProposed:Object.keys(views63.proposed.access).length}});return;
 }
 if(message.type==='streets'){
 const p=[(message.ll[1]+3.7)*846.8,(40.42-message.ll[0])*1111.95],near=new Set(),paths=[];
 graph51.data.nodes.forEach((n,i)=>{if(Math.abs(n[1]-p[0])<15&&Math.abs(n[2]-p[1])<15&&pedestrianDegree55(graph51,i))near.add(i)});
 for(const[a,b]of graph51.data.edges)if(near.has(a)&&near.has(b)){const u=graph51.data.nodes[a],v=graph51.data.nodes[b];paths.push('M'+u[1]+','+u[2]+'L'+v[1]+','+v[2])}
 postMessage({type:'streets',station:message.station,key:message.key,path:paths.join(''),nodes:[...near].map(i=>graph51.data.nodes[i])});return;
 }
 if(message.type==='areas'){
 const started64=now64(),reused64=sameAreas64(message),request=message.request;latest51=request;renderGeneration55++;let actual=null,proposed=null;const aStops=new Set(message.actualStops),pStops=new Set(message.proposedStops),current=()=>latest51===request;
 // Process both alternatives for each station while its bounded catchment is hot.
 for(let i=0;i<message.rows.length;i++){
 if(!current())return;const row=[message.rows[i]];actual=pedestrianAreas55(graph51,row,'actual',aStops,message.origin,message.models63?.actual||message.model,coords51,actual);if(!reused64)proposed=pedestrianAreas55(graph51,row,'proposed',pStops,message.origin,message.models63?.proposed||message.model,coords51,proposed);
 if(i%4===0){postMessage({type:'progress55',request,phase:'areas',text:'Calculando áreas: '+Math.round((i+1)/message.rows.length*100)+' %'});await pause55()}
 }
 if(!actual)actual=pedestrianAreas55(graph51,[],'actual',aStops,message.origin,message.models63?.actual||message.model,coords51);if(reused64)proposed=actual;else if(!proposed)proposed=pedestrianAreas55(graph51,[],'proposed',pStops,message.origin,message.models63?.proposed||message.model,coords51);
 const output={},snapshot={request};for(const[view,result]of[['actual',actual],['proposed',proposed]]){snapshot[view]=view==='proposed'&&reused64?snapshot.actual:compactAreas55(result);output[view]={missing:result.missing,used:result.used,provisional:result.provisional,box:message.box};result.areas=null}
 actual=proposed=null;if(!current())return;
 const routed64=now64();for(const view of['actual','proposed']){output[view].image=view==='proposed'&&reused64?output.actual.image:await paint51(snapshot[view],message.box,message.size,current);if(!output[view].image)return}
 if(current()){painted51=snapshot;postMessage({type:'areas',request,views:output,metrics64:{routingMs:routed64-started64,paintMs:now64()-routed64,ms:now64()-started64,reused:reused64}})}
 }
 }catch(error){postMessage({type:'error',request:message.request,message:error.message})}
};
