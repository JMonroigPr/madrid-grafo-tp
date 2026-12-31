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
