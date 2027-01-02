/* REFERENCE63_START */
function derivedBase63(m){
 const base={...m,routes:m.routes.map(r=>({...r,calculation46:{...r.calculation46}}))};
 setAllProposalsIncluded46(false,base);return calculationModel46(base);
}
function activeReference63(m){const store=m.references63;return store?.schema===1?store.versions.find(v=>v.id===store.active)||null:null}
function referenceLabel63(m){const ref=activeReference63(m);return ref?'Base congelada · v'+ref.version+' · '+ref.name:'Base del proyecto · sin propuestas'}
function referenceMetadata63(m){const ref=activeReference63(m);return ref?{id:ref.id,version:ref.version,name:ref.name,createdAt:ref.createdAt,application:ref.application,pedestrian:{...ref.pedestrian.source}}:null}
function captureReference63(m,options){
 if((m.references63?.versions.length||0)>=32)throw Error('Este escenario ya conserva 32 versiones. Exporta una copia para archivar el proyecto.');
 const base=derivedBase63(m),source={...base};delete source.references63;
 const frozen=JSON.parse(JSON.stringify(source));
 frozen.ops4=JSON.parse(JSON.stringify(options.operations));frozen.walk41=JSON.parse(JSON.stringify(options.walkLinks));
 frozen.referencePaths63={};
 // Capture the rendered route-specific paths before baking station coordinates.
 // Shared manual paths in the editable model remain completely untouched.
 for(const r of base.routes)for(const edge of options.geometry(r,base)||[])if(edge)frozen.referencePaths63[r.id+'|'+edge.key]={a:edge.a,b:edge.b,type:edge.type,path:edge.path.map(p=>p.slice())};
 for(const [id,n] of Object.entries(frozen.nodes)){
 const ll=options.coordinates(id,base);if(ll&&ll.slice(0,2).every(Number.isFinite))n.ll44=ll.slice(0,2);else delete n.ll44;
 n.frozenGraphVersion63=options.walking.source.version;
 n.frozenAccess63=JSON.parse(JSON.stringify(options.walking.resolvedAccess[id]||[]));
 }
 frozen.frozenReference63=true;
 const version=1+Math.max(0,...(m.references63?.versions||[]).map(v=>v.version));
 return {id:'v'+version,version,name:options.name.trim().slice(0,80)||'Base del proyecto',createdAt:options.createdAt||new Date().toISOString(),application:options.application,kind:'project-base-without-proposals',model:frozen,pedestrian:{source:{...options.walking.source},transfers:JSON.parse(JSON.stringify(options.walking.transfers))}};
}
function appendReference63(m,reference){
 const previous=m.references63?.versions||[];
 if(previous.some(v=>v.id===reference.id))throw Error('La versión de referencia ya existe.');
 m.references63={schema:1,active:reference.id,versions:[...previous,reference]};
}
function validReferences63(store){
 if(!store||store.schema!==1||!Array.isArray(store.versions)||store.versions.length>32||!(store.active===null||typeof store.active==='string')||store.active!==null&&!store.versions.some(v=>v?.id===store.active))return false;
 const ids=new Set(),versions=new Set(),record=v=>v&&typeof v==='object'&&!Array.isArray(v),ll=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)&&p[0]>=38&&p[0]<=43&&p[1]>=-6&&p[1]<=-1;
 for(const v of store.versions){
 if(!v||typeof v.id!=='string'||!/^v\d+$/.test(v.id)||!Number.isInteger(v.version)||v.version<1||v.id!=='v'+v.version||ids.has(v.id)||versions.has(v.version)||typeof v.name!=='string'||!v.name.trim()||v.name.length>80||typeof v.createdAt!=='string'||!Number.isFinite(Date.parse(v.createdAt))||typeof v.application!=='string'||v.application.length>40||v.kind!=='project-base-without-proposals')return false;
 ids.add(v.id);versions.add(v.version);
 const m=v.model;if(!m||m.references63!=null||m.frozenReference63!==true||!validImport(m)||!record(m.referencePaths63)||!record(m.ops4))return false;
 if(m.routes.some(r=>{const o=m.ops4[r.id];return !o||!['peak','off','seats','speed'].every(k=>Number.isFinite(o[k])&&o[k]>=0)||o.peak>360||o.off>360||o.speed<=0||o.speed>300||o.seats<1||o.seats>5000||![o.start,o.end].every(t=>typeof t==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(t))||o.start>o.end}))return false;
 if(!Array.isArray(m.walk41)||!m.walk41.every(w=>Array.isArray(w)&&w.length===3&&typeof w[0]==='string'&&typeof w[1]==='string'&&m.nodes[w[0]]&&m.nodes[w[1]]&&w[0]!==w[1]&&Number.isFinite(w[2])&&w[2]>=1&&w[2]<=90))return false;
 const pedestrian=v.pedestrian;if(!record(pedestrian?.source)||typeof pedestrian.source.version!=='string'||!/^\w{16}$/.test(pedestrian.source.version)||typeof pedestrian.source.timestamp!=='string'||!Array.isArray(pedestrian.transfers))return false;
 const transferIds=new Set();for(const t of pedestrian.transfers){if(!Array.isArray(t)||t.length!==2||typeof t[0]!=='string'||!m.nodes[t[0]]||transferIds.has(t[0])||!Array.isArray(t[1])||!t[1].every(w=>Array.isArray(w)&&w.length===2&&typeof w[0]==='string'&&m.nodes[w[0]]&&Number.isFinite(w[1])&&w[1]>=0&&w[1]<=180))return false;transferIds.add(t[0])}
 // Negative identifiers are the existing virtual connectors associated with
 // official CRTM entrances, not malformed OSM identifiers.
 for(const n of Object.values(m.nodes))if(n.frozenGraphVersion63!==pedestrian.source.version||!Array.isArray(n.frozenAccess63)||n.frozenAccess63.length>64||!n.frozenAccess63.every(a=>a&&typeof a.osm==='string'&&/^-?\d+$/.test(a.osm)&&Number.isSafeInteger(Number(a.osm))&&Number.isFinite(a.delay)&&a.delay>=0&&a.delay<=180&&typeof a.kind==='string'&&a.kind.length<=80&&typeof a.source==='string'&&a.source.length<=300)||n.ll44&&!ll(n.ll44))return false;
 for(const [key,p] of Object.entries(m.referencePaths63))if(!record(p)||!m.routes.some(r=>key===r.id+'|'+keyOf(p.a,p.b))||!m.nodes[p.a]||!m.nodes[p.b]||!['recta','OSM','CRTM','importado'].includes(p.type)||!Array.isArray(p.path)||p.path.length<2||p.path.length>100000||!p.path.every(t=>Array.isArray(t)&&t.length===2&&t.every(x=>Number.isFinite(x)&&x>=-5000&&x<=10000)))return false;
 }
 return true;
}
/* REFERENCE63_END */
