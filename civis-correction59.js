// Only the untouched legacy stop pattern is corrected. Customized services are retained.
function correctCivis59(m){
 const legacy=['chamartin','mora','torrejon','sotoh','garena','alcala','alcalau','meco','azuqueca','guadalajara']
 const r=m.routes.find(r=>r.id==='CIVIS'),same=ids=>Array.isArray(ids)&&ids.join('|')===legacy.join('|')
 if(!r||!m.nodes.sanfer||!same(r.nodeIds)||!same(r.stops)||r.proposal||r.extension44)return m
 const edge=m.edges['mora~torrejon'],rail=[[1005,581],[1120,696],[1140,716]],expected=m.combined===false?[rail,[]]:[[],rail]
 if(edge&&JSON.stringify([edge.handles||[],edge.railHandles||[]])!==JSON.stringify(expected))return m
 const updated={...r,nodeIds:[...legacy.slice(0,2),'sanfer',...legacy.slice(2)],stops:['chamartin','mora','sanfer','torrejon','alcala','alcalau','meco','azuqueca','guadalajara'],civisRevision59:{source:'Renfe GTFS C2c',previousNodeIds:[...r.nodeIds],previousStops:[...r.stops],previousEdge:edge?JSON.parse(JSON.stringify(edge)):undefined}}
 const result={...m,routes:m.routes.map(t=>t===r?updated:t),edges:{...m.edges}}
 if(edge&&!result.edges['mora~sanfer'])result.edges['mora~sanfer']={...edge,id:'mora~sanfer',a:'mora',b:'sanfer'}
 rebuild(result)
 return result
}
// A legacy manual contorno remains stored verbatim. Its two new segments read
// from that same polyline, retaining every vertex and linking the new stop.
function legacyCivisPath59(m,r,a,b){
 if(r.id!=='CIVIS'||!r.civisRevision59||!['mora~sanfer','sanfer~torrejon'].includes(keyOf(a,b)))return null
 const original=m.paths44?.['mora~torrejon'],station=point44('sanfer',m)
 if(!original||original.length<2||!station)return null
 let best=null
 for(let i=1;i<original.length;i++){
  const u=xy44(original[i-1]),v=xy44(original[i]),dx=v[0]-u[0],dy=v[1]-u[1],length=dx*dx+dy*dy
  const t=length?Math.max(0,Math.min(1,((station[0]-u[0])*dx+(station[1]-u[1])*dy)/length)):0
  const p=[u[0]+t*dx,u[1]+t*dy],distance=dist(p,station)
  if(!best||distance<best.distance)best={i,t,distance}
 }
 const {i,t}=best,u=original[i-1],v=original[i],p=[u[0]+t*(v[0]-u[0]),u[1]+t*(v[1]-u[1])],stop=coord44('sanfer',m).slice(0,2)
 return keyOf(a,b)==='mora~sanfer'?[...original.slice(0,i),p,stop]:[stop,p,...original.slice(i)]
}
