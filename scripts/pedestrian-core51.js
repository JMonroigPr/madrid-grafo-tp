// Pure routing functions, embedded in the standalone editor by build-pedestrian.
function pedestrianGraph51(data){
 if(data?.schema!==1||!Array.isArray(data.nodes)||!Array.isArray(data.edges))throw Error('Formato de red peatonal no compatible');
 const offsets=new Uint32Array(data.nodes.length+1),byId=new Map();
 data.nodes.forEach((n,i)=>{if(!Array.isArray(n)||n.length<3||!n.every(Number.isFinite))throw Error('Coordenadas peatonales inválidas');byId.set(n[0],i)});
 let count=0;data.edges.forEach(([a,b,time,direction=0])=>{if(!Number.isInteger(a)||!Number.isInteger(b)||a<0||b<0||a>=data.nodes.length||b>=data.nodes.length||!Number.isFinite(time)||time<=0)throw Error('Arista peatonal inválida');offsets[a+1]++;count++;if(!direction){offsets[b+1]++;count++}});
 for(let i=1;i<offsets.length;i++)offsets[i]+=offsets[i-1];
 const targets=new Uint32Array(count),weights=new Float64Array(count),edgeIds=new Uint32Array(count),cursor=offsets.slice();
 data.edges.forEach(([a,b,time,direction=0],edge)=>{let i=cursor[a]++;targets[i]=b;weights[i]=time;edgeIds[i]=edge;if(!direction){i=cursor[b]++;targets[i]=a;weights[i]=time;edgeIds[i]=edge}});
 return {data,offsets,targets,weights,edgeIds,byId:{get:id=>byId.get(Number(id))},cache:new Map(),cacheBytes55:0};
}
function pedestrianDegree55(graph,node){return Number.isInteger(node)&&node>=0&&node+1<graph.offsets.length?graph.offsets[node+1]-graph.offsets[node]:0}
function pedestrianAccess51(graph,id,node,ll){
 // Frozen references never silently rematch an entrance after an update.
 if(Array.isArray(node?.frozenAccess63)){
 if(node.frozenGraphVersion63!==graph.version63)return [];
 return node.frozenAccess63.flatMap(a=>{const index=graph.byId.get(a.osm);return index!==undefined&&pedestrianDegree55(graph,index)&&Number.isFinite(a.delay)&&a.delay>=0?[{node:index,delay:a.delay,kind:a.kind,source:a.source}]:[]});
 }
 const explicit=node?.walkAccess51;
 if(Array.isArray(explicit))return explicit.slice(0,32).flatMap(a=>{const index=graph.byId.get(String(a?.osm)),p=index!==undefined?graph.data.nodes[index]:null;return p&&Array.isArray(a.station)&&a.station.length===2&&a.station.every(Number.isFinite)&&ll&&Math.hypot((a.station[0]-ll[0])*111.195,(a.station[1]-ll[1])*84.68)<.04&&Math.hypot(p[1]-(ll[1]+3.7)*846.8,p[2]-(40.42-ll[0])*1111.95)<=20?[{node:index,delay:2,kind:'manual'}]:[]});
 const normalize=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
 const samePlace=s=>ll&&[s.ll,...s.officialLL||[]].some(p=>Math.hypot((p[0]-ll[0])*111.195,(p[1]-ll[1])*84.68)<.04);
 let source=Object.hasOwn(graph.data.stations,id)?graph.data.stations[id]:null;
 if(!source&&ll&&(node?.name||node?.alias)){const names=new Set([node.name,node.alias].filter(Boolean).map(normalize)),matches=Object.values(graph.data.stations).filter(s=>names.has(normalize(s.name))&&samePlace(s));if(matches.length===1)source=matches[0]}
 if(!source||!samePlace(source))return [];
 return source.access.filter(a=>pedestrianDegree55(graph,a.node)&&(a.kind!=='provisional'||node?.allowProvisional52!==false));
}
function pedestrianHeap51(){
 const queue=[];return {get length(){return queue.length},push(node,time){let i=queue.length;queue.push([node,time]);while(i){const p=(i-1)>>1;if(queue[p][1]<=time)break;queue[i]=queue[p];i=p}queue[i]=[node,time]},pop(){const head=queue[0],last=queue.pop();if(queue.length){let i=0;while(i*2+1<queue.length){let c=i*2+1;if(c+1<queue.length&&queue[c+1][1]<queue[c][1])c++;if(queue[c][1]>=last[1])break;queue[i]=queue[c];i=c}queue[i]=last}return head}};
}
function pedestrianCatchment51(graph,access){
 const key=access.map(a=>a.node+':'+a.delay).sort().join(','),cached=graph.cache.get(key);if(cached){graph.cache.delete(key);graph.cache.set(key,cached);return cached;}
 const times=new Map(),heap=pedestrianHeap51(),limit=15+Math.min(...access.map(a=>a.delay));
 for(const a of access)if(pedestrianDegree55(graph,a.node)&&Number.isFinite(a.delay)&&a.delay>=0){if(a.delay<(times.get(a.node)??Infinity)){times.set(a.node,a.delay);heap.push(a.node,a.delay)}}
 while(heap.length){const [from,time]=heap.pop();if(time!==times.get(from)||time>limit)continue;for(let i=graph.offsets[from];i<graph.offsets[from+1];i++){const to=graph.targets[i],next=time+graph.weights[i];if(next<=limit&&next<(times.get(to)??Infinity)){times.set(to,next);heap.push(to,next)}}}
 // Keep directed edge start labels. Partially reached edges are clipped later.
 const reached=[];for(const [from,time] of times)for(let i=graph.offsets[from];i<graph.offsets[from+1];i++)reached.push({from,to:graph.targets[i],edge:graph.edgeIds[i],walk:time,duration:graph.weights[i],limit});
 // Bound station catchments; retaining hundreds of object graphs can exhaust a tab.
 const bytes=reached.length*96;if(bytes<=16777216){while(graph.cacheBytes55+bytes>16777216&&graph.cache.size){const first=graph.cache.keys().next().value;graph.cacheBytes55-=graph.cache.get(first).length*96;graph.cache.delete(first)}graph.cache.set(key,reached);graph.cacheBytes55+=bytes}return reached;
}
function pedestrianAreas51(graph,rows,view,stops,origin,model,coordinates,target=null){
 const field=view==='actual'?'actual':'proposed',limits=[60,45,30,15],{areas,missing,used,provisional}=target||{areas:limits.map(minutes=>({minutes,edges:new Map()})),missing:[],used:[],provisional:[]};
 for(const row of rows){const arrival=row.id===origin?0:row[field];if(arrival===null||!Number.isFinite(arrival)||arrival>=60||(row.id!==origin&&!stops.has(row.id)))continue;
 const ll=coordinates(row.id,model),access=pedestrianAccess51(graph,row.id,model.nodes[row.id],ll);if(!access.length){missing.push(row.id);continue}used.push(row.id);if(access.some(a=>a.kind==='provisional'))provisional.push(row.id);
 for(const segment of pedestrianCatchment51(graph,access))for(const area of areas){const remaining=Math.min(segment.limit-segment.walk,area.minutes-arrival-segment.walk);if(remaining<=0)continue;const fraction=Math.min(1,remaining/segment.duration);if(fraction<=0)continue;
 const raw=graph.data.edges[segment.edge],start=raw[0]===segment.from?0:1,end=start===0?fraction:1-fraction,lo=Math.min(start,end),hi=Math.max(start,end),ranges=area.edges.get(segment.edge)||[];if(!ranges.length)ranges.push([lo,hi]);else if(start===0){if(ranges[0][0]===0)ranges[0][1]=Math.max(ranges[0][1],hi);else ranges.unshift([lo,hi])}else{const last=ranges.at(-1);if(last[1]===1)last[0]=Math.min(last[0],lo);else ranges.push([lo,hi])}if(ranges.length===2&&ranges[0][1]>=ranges[1][0]){ranges[0][1]=ranges[1][1];ranges.pop()}area.edges.set(segment.edge,ranges);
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
// Dense endpoint labels replace millions of Map entries during whole-network areas.
// A reached interval always starts at an edge endpoint, so two maxima are sufficient.
function pedestrianAreas55(graph,rows,view,stops,origin,model,coordinates,target=null){
 const field=view==='actual'?'actual':'proposed',result=target||{areas:[60,45,30,15].map(minutes=>({minutes,left:new Float64Array(graph.data.edges.length),right:new Float64Array(graph.data.edges.length)})),missing:[],used:[],provisional:[]};
 for(const row of rows){const arrival=row.id===origin?0:row[field];if(arrival===null||!Number.isFinite(arrival)||arrival>=60||(row.id!==origin&&!stops.has(row.id)))continue;
 const access=pedestrianAccess51(graph,row.id,model.nodes[row.id],coordinates(row.id,model));if(!access.length){result.missing.push(row.id);continue}result.used.push(row.id);if(access.some(a=>a.kind==='provisional'))result.provisional.push(row.id);
 for(const segment of pedestrianCatchment51(graph,access)){
 const raw=graph.data.edges[segment.edge],fromLeft=raw[0]===segment.from;
 for(const area of result.areas){const remaining=Math.min(segment.limit-segment.walk,area.minutes-arrival-segment.walk);if(remaining<=0)continue;const fraction=Math.min(1,remaining/segment.duration),side=fromLeft?area.left:area.right;if(fraction>side[segment.edge])side[segment.edge]=fraction}
 }
 }return result;
}
function pedestrianDenseRanges55(area,index){const a=area.left[index],b=area.right[index];return a+b>=1?[[0,1]]:a>0?(b>0?[[0,a],[1-b,1]]:[[0,a]]):b>0?[[1-b,1]]:[]}
