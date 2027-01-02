/* QUALITY64_START */
const geometryStates64=new WeakMap();
const qualityNow64=()=>typeof performance!=='undefined'?performance.now():Date.now();
const foldText64=value=>String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const escapeText64=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function geometryRows64(route,model,segments){
 const ids=route.nodeIds.filter(id=>!model.nodes[id]?.junction),name=id=>model.nodes[id]?.alias||model.nodes[id]?.name||id;
 return segments.map((edge,index)=>{const a=ids[index],b=ids[index+1],kind=!edge?'missing':edge.type==='recta'?'straight':edge.type==='importado'?'custom':edge.type==='OSM'?'OSM':'CRTM';return {index,a,b,aName:name(a),bName:name(b),kind,label:({missing:'Sin coordenadas · revisar ubicación',straight:'Aproximación recta · revisar recorrido',custom:'Trazado personalizado · se conserva',OSM:'Referencia OSM · contraste anterior',CRTM:'Referencia CRTM · simplificada'})[kind]}});
}
function geometryPage64(rows,state,size=12){
 const q=foldText64(state.query),filtered=rows.filter(r=>(state.kind==='all'||state.kind==='pending'&&['missing','straight'].includes(r.kind)||state.kind===r.kind)&&foldText64(r.aName+' '+r.bName).includes(q));
 const pages=Math.max(1,Math.ceil(filtered.length/size)),page=Math.min(pages-1,Math.max(0,Number.isInteger(state.page)?state.page:0));return {rows:filtered.slice(page*size,(page+1)*size),total:filtered.length,pages,page};
}
function mountGeometry64(host,route,model,segments,edit,locate){
 let states=geometryStates64.get(model);if(!states){states=new Map();geometryStates64.set(model,states)}
 const state=states.get(route.id)||{kind:'all',query:'',page:0};states.set(route.id,state);const rows=geometryRows64(route,model,segments),pending=rows.filter(r=>['missing','straight'].includes(r.kind)).length;
 host.innerHTML='<p>'+rows.length+' tramos · '+pending+' aproximados o sin ubicar. La fuente describe la geometría, no certifica su precisión.</p><label>Buscar tramo<input type="search" data-geometry-query64 aria-label="Buscar tramo" placeholder="Estación de origen o destino…"></label><label>Mostrar tramos<select data-geometry-kind64 aria-label="Filtrar tramos por fuente"><option value="all">Todos</option><option value="pending">Aproximados o sin ubicar</option><option value="custom">Personalizados</option><option value="CRTM">Referencia CRTM</option><option value="OSM">Referencia OSM</option></select></label><div data-geometry-rows64></div><div class="geometry-pages64"><button data-geometry-prev64>Anterior</button><span data-geometry-page64 role="status"></span><button data-geometry-next64>Siguiente</button></div><small>Los filtros solo ordenan la revisión: no ocultan líneas ni cambian cálculos. Las referencias OSM proceden del contraste de 2026-12-31; <a href="rail-reference58.json" target="_blank" rel="noopener">ver procedencia</a>. Los personalizados siempre tienen prioridad.</small>';
 const input=host.querySelector('[data-geometry-query64]'),select=host.querySelector('[data-geometry-kind64]');input.value=state.query;select.value=state.kind;
 const render=()=>{const page=geometryPage64(rows,state);state.page=page.page;host.querySelector('[data-geometry-rows64]').innerHTML=page.rows.map(r=>'<div class="geometry-row64">'+(r.kind==='missing'?'<span>'+escapeText64(r.aName+' → '+r.bName)+'</span>'+[r.a,r.b].filter(id=>!coord44(id,model)).map(id=>'<button data-geometry-locate64="'+escapeText64(id)+'">Ubicar '+escapeText64(model.nodes[id]?.name||id)+'</button>').join(''):'<button data-geometry-edit64="'+r.index+'">Editar '+escapeText64(r.aName+' → '+r.bName)+'</button>')+'<small>'+escapeText64(r.label)+'</small></div>').join('')||'<p>No hay tramos que coincidan.</p>';host.querySelector('[data-geometry-page64]').textContent=page.total+' tramos · '+(page.page+1)+'/'+page.pages;host.querySelector('[data-geometry-prev64]').disabled=page.page===0;host.querySelector('[data-geometry-next64]').disabled=page.page===page.pages-1};
 input.oninput=()=>{state.query=input.value;state.page=0;render()};select.onchange=()=>{state.kind=select.value;state.page=0;render()};
 host.onclick=e=>{const target=e.target.closest('button');if(!target)return;if(target.dataset.geometryEdit64!==undefined)edit(+target.dataset.geometryEdit64);else if(target.dataset.geometryLocate64)locate(target.dataset.geometryLocate64);else if(target.hasAttribute('data-geometry-prev64')){state.page--;render()}else if(target.hasAttribute('data-geometry-next64')){state.page++;render()}};render();
}
function accessSummary64(entries=[]){
 const result={total:entries.length,manual:0,provisional:0,official:0,osm:0,sources:[]};
 for(const a of entries){if(a.kind==='manual')result.manual++;else if(a.kind==='provisional')result.provisional++;else if(/^CRTM\b/i.test(a.source||''))result.official++;else result.osm++;const source=a.kind==='manual'?'Acceso manual del proyecto':a.source||'OSM';if(!result.sources.includes(source))result.sources.push(source)}return result;
}
function runtimeRows64(metrics){
 const seconds=n=>Number.isFinite(n)?(n/1000).toLocaleString('es-ES',{maximumFractionDigits:2})+' s':'Pendiente',m=metrics||{},rows=[['Cálculo de viajes',seconds(m.transitMs)],['Carga de calles',seconds(m.load?.ms)],['Descarga / caché',m.load?m.load.cachedParts+' partes de caché · '+m.load.networkParts+' de red':'Pendiente'],['Descompresión y lectura',seconds(m.load?.decodeMs)],['Preparación del grafo',seconds(m.load?.graphMs)],['Accesos y conexiones',seconds(m.prepare?.ms)],['Recorridos peatonales',seconds(m.areas?.routingMs)],['Dibujo de áreas',seconds(m.areas?.paintMs)],['Último redibujado por zoom',seconds(m.render?.ms)]];
 if(m.prepare)rows.push(['Preparación compartida',m.prepare.reused?'Sí · modelos idénticos':'No · modelos independientes']);if(m.areas)rows.push(['Áreas compartidas',m.areas.reused?'Sí · mismos modelos, paradas y tiempos':'No · comparación independiente']);if(m.load)rows.push(['Calles / conexiones',(m.load.nodes??0).toLocaleString('es-ES')+' / '+(m.load.edges??0).toLocaleString('es-ES')]);return rows;
}
/* QUALITY64_END */
