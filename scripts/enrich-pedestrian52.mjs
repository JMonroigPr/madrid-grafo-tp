import fs from 'node:fs/promises';
import {project52,nearestOn52,connectorAllowed52,crossing52,inside52,routeConnector52}from'./pedestrian-connectors52.mjs';
import {name52}from'./pedestrian-stations52.mjs';
export async function enrich52({root,elements,nodes,edges,index,stationData,sources,edgeTags,publicNodes}){
 const parent=new Int32Array(nodes.length);for(let i=0;i<parent.length;i++)parent[i]=i;const find=i=>{while(parent[i]!==i){parent[i]=parent[parent[i]];i=parent[i]}return i};for(const[a,b]of edges){const u=find(a),v=find(b);if(u!==v)parent[u]=v}const publicComponents=new Set([...publicNodes].map(id=>find(index.get(id))));
 const originalPublic=i=>i<parent.length&&publicComponents.has(find(i));
 for(const s of Object.values(stationData))s.access=s.access.filter(a=>originalPublic(a.node));
 const barrierBoxes=[],barriers=[],gates=[],entrances=[],platforms=[],platformPoints=[],buildings=[],crossings=[];
 const rawNode=id=>elements.get('node/'+id),xy=n=>project52([n.lat,n.lon]);
 for(const file of(await fs.readdir(new URL('.pedestrian-cache/',root))).filter(f=>/^52-(barriers|gap).*\.json$/.test(f))){const data=JSON.parse(await fs.readFile(new URL('.pedestrian-cache/'+file,root),'utf8'));barrierBoxes.push(...data.coverage52||[])}
 for(const e of elements.values()){
 const t=e.tags||{};
 if(e.type==='node'){
 if(['crossing','level_crossing','tram_crossing','tram_level_crossing'].includes(t.railway)&&!['no','private'].includes(t.foot||t.access))crossings.push(xy(e));
 if(t.railway==='platform')platformPoints.push(e);
 if((t.railway==='subway_entrance'||t.entrance)&&!['no','private'].includes(t.access)&&t.locked!=='yes')entrances.push(e);
 if(['gate','lift_gate','swing_gate','kissing_gate','stile','entrance','bollard'].includes(t.barrier)&&!['no','private'].includes(t.foot||t.access)&&t.locked!=='yes')gates.push(xy(e));
 }else if(e.type==='way'){
 if(t.building&&e.nodes[0]===e.nodes.at(-1)){const ring=e.nodes.map(rawNode).filter(Boolean).map(xy),area=Math.abs(ring.slice(1).reduce((sum,p,i)=>sum+ring[i][0]*p[1]-p[0]*ring[i][1],0))/2*10000;if(area<=400)buildings.push({id:e.id,ring})}
 if(t.railway==='platform')platforms.push(e);
 if(t.tunnel==='yes'||+t.layer<0||t.bridge==='yes'&&+t.layer>0)continue;
 const kind=t.building?'building':/rail|tram|subway|light_rail/.test(t.railway||'')?'rail':t.waterway||t.natural==='water'?'water':['wall','fence','hedge','retaining_wall'].includes(t.barrier)?'fence':null;
 if(kind)for(let i=1;i<e.nodes.length;i++){const a=rawNode(e.nodes[i-1]),b=rawNode(e.nodes[i]);if(a&&b)barriers.push({a:xy(a),b:xy(b),kind,id:e.id})}
 }
 }
 const grid=new Map(),addGrid=(x,y,i)=>{const k=Math.floor(x)+','+Math.floor(y);if(!grid.has(k))grid.set(k,[]);grid.get(k).push(i)};
 edges.forEach(([a,b],i)=>{if(!originalPublic(a)||!originalPublic(b))return;const u=nodes[a],v=nodes[b];for(let x=Math.floor(Math.min(u[1],v[1]));x<=Math.floor(Math.max(u[1],v[1]));x++)for(let y=Math.floor(Math.min(u[2],v[2]));y<=Math.floor(Math.max(u[2],v[2]));y++)addGrid(x,y,i)});
 const covered=(p,q)=>barrierBoxes.some(([s,w,n,e])=>[p,q].every(([x,y])=>{const lat=40.42-y/1111.95,lon=x/846.8-3.7;return lat>=s&&lat<=n&&lon>=w&&lon<=e}));
 const candidates=(p,max=30)=>{const indices=new Set(),radius=Math.max(1,Math.ceil(max/100));for(let x=-radius;x<=radius;x++)for(let y=-radius;y<=radius;y++)for(const i of grid.get((Math.floor(p[0])+x)+','+(Math.floor(p[1])+y))||[])indices.add(i);return [...indices].flatMap(i=>{const[a,b]=edges[i],u=nodes[a].slice(1),v=nodes[b].slice(1);return [{i,...nearestOn52(p,u,v)},{i,t:0,q:u,d:Math.hypot(u[0]-p[0],u[1]-p[1])*100},{i,t:1,q:v,d:Math.hypot(v[0]-p[0],v[1]-p[1])*100}]}).filter(c=>c.d<=max).sort((a,b)=>a.d-b.d)};
 const audit=[];const virtual=(text,side)=>{let h=2166136261;for(const c of text)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return -(52000000000+h*2+side)};
 for(const s of sources.stations){const target=stationData[s.id],official=sources.matched.get(s.id)||[],officialIds=new Set(official.map(f=>f.attributes.IDESTACION)),accesses=sources.accesses.filter(f=>officialIds.has(f.attributes.IDFESTACION)&&!f.attributes.FECHAFIN),reasons=new Set();if(target.access.length)continue;
 const options=[],debug=[];
 for(const a of accesses){const p=project52([a.geometry.y,a.geometry.x]),mapped=entrances.filter(e=>Math.hypot(...xy(e).map((v,i)=>v-p[i]))<(e.tags.railway==='subway_entrance'?.18:.05)).sort((a,b)=>Math.hypot(...xy(a).map((v,i)=>v-p[i]))-Math.hypot(...xy(b).map((v,i)=>v-p[i])));options.push({p:mapped.length?xy(mapped[0]):p,id:mapped[0]?.id,delay:2,kind:'entrance',door:true,source:'CRTM '+a.attributes.IDACCESO+(mapped.length?' / OSM '+mapped[0].id:''),level:Number(a.attributes.NIVEL)||0,osmLevel:mapped[0]?.tags.level})}
 if(official.some(f=>['S','E'].includes(f.attributes.SITUACION))){
 const names=new Set([s.name,...official.map(f=>f.attributes.DENOMINACION)].map(name52)),ll=official.length?project52([official[0].geometry.y,official[0].geometry.x]):project52(s.ll);
 for(const n of platformPoints)if(names.has(name52(n.tags.name))&&Math.hypot(...xy(n).map((v,i)=>v-ll[i]))<1)options.push({p:xy(n),id:n.id,delay:0,kind:'platform',door:false,source:'CRTM '+[...officialIds].join('/')+' / plataforma OSM '+n.id,level:0});
 for(const platform of platforms){const pts=platform.nodes.map(rawNode).filter(Boolean);if(!pts.length||!pts.some(n=>Math.hypot(...xy(n).map((v,i)=>v-ll[i]))<1))continue;if(platform.tags.name&&!names.has(name52(platform.tags.name)))continue;for(const n of pts)options.push({p:xy(n),id:n.id,delay:0,kind:'platform',door:false,source:'CRTM '+official.map(f=>f.attributes.IDESTACION).join('/')+' / plataforma OSM '+platform.id,level:0})}
 }
 if(!options.length&&official.length){const ll=project52([official[0].geometry.y,official[0].geometry.x]),named=entrances.filter(e=>e.tags.railway==='subway_entrance'&&Math.hypot(...xy(e).map((v,i)=>v-ll[i]))<.5);if(named.length===1){const n=named[0];options.push({p:xy(n),id:n.id,delay:2,kind:'entrance',door:true,source:'CRTM '+[...officialIds].join('/')+' / único acceso OSM '+n.id,level:0})}}
 if(s.proposedOnly&&!options.length)options.push({p:project52(s.ll),delay:2,kind:'provisional',door:false,source:'Hipótesis editable de acceso para '+s.name,level:0});
 for(const option of options){
 if(option.id&&index.has(option.id)&&originalPublic(index.get(option.id))){target.access.push({node:index.get(option.id),delay:option.delay,kind:option.kind,source:option.source});break}
 for(const candidate of candidates(option.p,option.kind==='provisional'?250:30)){
 const tags=edgeTags[candidate.i]||{};if(option.osmLevel!==undefined&&tags.level!==undefined&&String(tags.level)!==String(option.osmLevel)||tags.tunnel==='yes'||tags.bridge==='yes'||+tags.layer<0){reasons.add('nivel');if(debug.length<5)debug.push({source:option.source,d:candidate.d,tags});continue}
 if(!covered(option.p,candidate.q)){reasons.add('sin comprobación de barreras');continue}
 const local=barriers.filter(b=>Math.max(b.a[0],b.b[0])>=Math.min(option.p[0],candidate.q[0])-.01&&Math.min(b.a[0],b.b[0])<=Math.max(option.p[0],candidate.q[0])+.01&&Math.max(b.a[1],b.b[1])>=Math.min(option.p[1],candidate.q[1])-.01&&Math.min(b.a[1],b.b[1])<=Math.max(option.p[1],candidate.q[1])+.01);
 const facilities=option.door&&option.id&&rawNode(option.id)?.tags.railway==='subway_entrance'?buildings.filter(b=>inside52(option.p,b.ring)).map(b=>b.id):[];
 const nearbyCrossings=crossings.filter(p=>Math.hypot(p[0]-option.p[0],p[1]-option.p[1])<.3),margin=option.kind==='provisional'?2.6:.6,routeBarriers=barriers.filter(b=>Math.max(b.a[0],b.b[0])>=option.p[0]-margin&&Math.min(b.a[0],b.b[0])<=option.p[0]+margin&&Math.max(b.a[1],b.b[1])>=option.p[1]-margin&&Math.min(b.a[1],b.b[1])<=option.p[1]+margin),path=option.kind==='provisional'?(connectorAllowed52(option.p,candidate.q,routeBarriers,gates,false,[],[],250)?[option.p,candidate.q]:null):routeConnector52(option.p,candidate.q,routeBarriers,gates,option.door,facilities,nearbyCrossings);
 if(!path){reasons.add('barrera');if(debug.length<5)debug.push({source:option.source,p:option.p,q:candidate.q,d:candidate.d,blocks:local.filter(b=>crossing52(option.p,candidate.q,b.a,b.b)!==null).map(b=>({kind:b.kind,id:b.id,t:crossing52(option.p,candidate.q,b.a,b.b)}))});continue}
 if(path.some((p,i)=>i&&!covered(path[i-1],p))){reasons.add('sin comprobación de barreras');continue}
 const[a,b,time,direction]=edges[candidate.i],seedId=option.id||virtual(option.source,0),seed=index.has(seedId)?index.get(seedId):nodes.length;if(!index.has(seedId)){nodes.push([seedId,...option.p]);index.set(seedId,seed)}
 let joint=candidate.t<1e-6?a:candidate.t>1-1e-6?b:nodes.length;
 if(joint===nodes.length){const id=virtual(option.source+':'+nodes[a][0]+':'+nodes[b][0],1);nodes.push([id,...candidate.q]);index.set(id,joint);edges.push([a,joint,Math.max(.000001,time*candidate.t),direction],[joint,b,Math.max(.000001,time*(1-candidate.t)),direction])}
 if(option.kind==='provisional'){target.access.push({node:joint,delay:2+candidate.d/75,kind:'provisional',source:option.source,connectionMeters:+candidate.d.toFixed(2),validation:'Supuesto de acceso futuro a calle existente, sin atravesar barreras cartografiadas. No es una entrada construida.'});break}
 const chain=[seed];let walked=0;for(let i=1;i<path.length-1;i++){const id=virtual('crossing:'+path[i].map(n=>n.toFixed(6)).join(','),1);let at=index.get(id);if(at===undefined){at=nodes.length;nodes.push([id,...path[i]]);index.set(id,at)}chain.push(at)}chain.push(joint);for(let i=1;i<chain.length;i++){const a=nodes[chain[i-1]],b=nodes[chain[i]],length=Math.hypot(a[1]-b[1],a[2]-b[2])*100;walked+=length;if(chain[i-1]!==chain[i]&&length>.02)edges.push([chain[i-1],chain[i],Math.max(.000001,length/75),0])}
 target.access.push({node:seed,delay:option.delay,kind:option.kind,source:option.source,connectionMeters:+walked.toFixed(2),validation:path.length>2?'Ruta por pasos ferroviarios OSM cartografiados':'Barreras OSM comprobadas; conexión local ≤30 m'});break;
 }
 if(target.access.length)break;
 }
 audit.push({id:s.id,name:s.name,connected:!!target.access.length,options:options.length,reasons:[...reasons],official:[...officialIds],proposedOnly:s.proposedOnly,...(!target.access.length?{debug}:{})});
 }
 await fs.writeFile(new URL('.pedestrian-cache/connection-audit52.json',root),JSON.stringify(audit));
 return {audit,barrierBoxes:barrierBoxes.length};
}
