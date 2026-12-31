// Shared display helpers; these never modify the transport model or walking graph.
const tiles56=new Map(),roads56={data:null,loading:false,error:false};
function streetRequest56(v,width,height){
 if(!v||![v.x,v.y,v.w,v.h,width,height].every(finite)||v.w<=0||v.h<=0||width<=0||height<=0)return null;
 const factor=Math.min(1,1536/Math.max(width,height)),w=Math.max(1,Math.round(width*factor)),h=Math.max(1,Math.round(height*factor)),zoom=Math.max(5,Math.min(17,Math.floor(Math.log2(360*846.8*w/(256*v.w))))),count=2**zoom;
 const tileY=lat=>(1-Math.asinh(Math.tan(Math.max(-85,Math.min(85,lat))*Math.PI/180))/Math.PI)/2*count,nw=ll44([v.x,v.y]),se=ll44([v.x+v.w,v.y+v.h]);
 const x0=Math.max(0,Math.floor((nw[1]+180)/360*count)),x1=Math.min(count-1,Math.floor((se[1]+180)/360*count)),y0=Math.max(0,Math.floor(tileY(nw[0]))),y1=Math.min(count-1,Math.floor(tileY(se[0]))),tiles=[];
 for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++)tiles.push({x,y,url:'https://tile.openstreetmap.org/'+zoom+'/'+x+'/'+y+'.png'});
 if(tiles.length>64)return zoom<=5?null:streetRequest56(v,width*.7,height*.7);return{box:{...v},zoom,tiles,width:w,height:h,key:'osm:'+zoom+':'+[v.x,v.y,v.w,v.h,w,h].join(',')};
}
function tileStrip56(tile,zoom,row,rows=32){
 const n=2**zoom,lat=y=>Math.atan(Math.sinh(Math.PI*(1-2*y/n)))*180/Math.PI,west=tile.x/n*360-180,east=(tile.x+1)/n*360-180,north=lat(tile.y+row/rows),south=lat(tile.y+(row+1)/rows),a=xy44([north,west]),b=xy44([south,east]);return{x:a[0],y:a[1],w:b[0]-a[0],h:b[1]-a[1]};
}
async function streetImage56(request){
 const canvas=document.createElement('canvas');canvas.width=request.width;canvas.height=request.height;const context=canvas.getContext('2d');context.fillStyle='#fafbf8';context.fillRect(0,0,canvas.width,canvas.height);
 const image=tile=>{let entry=tiles56.get(tile.url);if(!entry){entry=new Promise((resolve,reject)=>{const img=new Image();img.crossOrigin='anonymous';img.onload=()=>resolve(img);img.onerror=()=>{tiles56.delete(tile.url);reject(Error('No se pudo cargar OpenStreetMap'))};img.src=tile.url});tiles56.set(tile.url,entry);if(tiles56.size>96)tiles56.delete(tiles56.keys().next().value)}return entry};
 await Promise.all(request.tiles.map(async tile=>{const img=await image(tile);for(let row=0;row<32;row++){const b=tileStrip56(tile,request.zoom,row),v=request.box;context.drawImage(img,0,row*8,256,8,(b.x-v.x)/v.w*canvas.width,(b.y-v.y)/v.h*canvas.height,b.w/v.w*canvas.width,b.h/v.h*canvas.height+.15)}}));
 return URL.createObjectURL(await new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(Error('No se pudo preparar el mapa')),'image/png')));
}
function backgroundRequest56(provider,v,width,height){
 if(provider==='pnoa')return satelliteRequest44(v,width,height);
 if(provider==='streets'||provider==='gray')return streetRequest56(v,width,height);
 if(provider==='density'){const[west,south,east,north]=populationMeta56.bounds,a=xy44([north,west]),b=xy44([south,east]);return{url:'population-density56.png',box:{x:a[0],y:a[1],w:b[0]-a[0],h:b[1]-a[1]}}}return null;
}
function backgroundCredit56(provider){
 if(provider==='pnoa')return 'PNOA · © <a href="https://pnoa.ign.es/pnoa-imagen/ortofotos-pnoa-maxima-actualidad" target="_blank" rel="noopener">IGN / CNIG</a> · CC BY 4.0';
 if(provider==='density')return 'Población 2020 · <a href="https://human-settlement.emergency.copernicus.eu/ghs_pop2023.php" target="_blank" rel="noopener">GHSL R2023A · JRC / CIESIN</a> · CC BY 4.0 · recorte y clasificación propios';
 return '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a> · <a href="https://www.openstreetmap.org/fixthemap" target="_blank" rel="noopener">Corregir mapa</a>';
}
function loadRoads56(){
 if(roads56.data||roads56.loading)return;roads56.loading=true;roads56.error=false;$('roadsStatus56').textContent='Cargando carreteras…';
 fetch('roads56.json').then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.json()}).then(data=>{if(data.schema!==1||!data.routes)throw Error('Capa no compatible');roads56.data=data;roads56.loading=false;$('roadsStatus56').textContent='M-30 · M-40 · M-50 · M-607 · A-1 a A-6 · A-42 · R-5';if(geoMode44)draw44()}).catch(()=>{roads56.loading=false;roads56.error=true;$('roadsStatus56').textContent='No se pudo cargar. Desmarca y vuelve a activar para reintentar.'});
}
function roadPaths56(fn,w){
 if(!$('roads56')?.checked)return '';if(!roads56.data){loadRoads56();return ''}
 return '<g class="roads-layer56" fill="none" pointer-events="none" stroke-linecap="round" stroke-linejoin="round">'+Object.entries(roads56.data.routes).map(([ref,paths])=>'<path d="'+paths.map(p=>line44(p.map(fn))).join('')+'" stroke="#9b9e9d" stroke-opacity=".6" stroke-width="'+w*1.6+'"><title>'+ref+' · carretera · OpenStreetMap</title></path>').join('')+'</g>';
}
function roadLabels56(w,boxes,v){
 if(!$('roads56').checked||!roads56.data)return '';let out='';const placed=[];
 for(const[ref,paths]of Object.entries(roads56.data.routes)){let count=0;for(const path of [...paths].sort((a,b)=>b.length-a.length)){const p=path[Math.floor(path.length/2)],x=p[0],y=p[1],b=[x-w*22,y-w*9,x+w*22,y+w*9];if(x<v.x||x>v.x+v.w||y<v.y||y>v.y+v.h||[...boxes,...placed].some(a=>b[0]<a[2]&&b[2]>a[0]&&b[1]<a[3]&&b[3]>a[1]))continue;placed.push([x-w*100,y-w*45,x+w*100,y+w*45]);out+='<g pointer-events="none"><rect x="'+b[0]+'" y="'+b[1]+'" width="'+w*44+'" height="'+w*18+'" rx="'+w*3+'" fill="#f7f7f3" stroke="#989c99" stroke-width="'+w*.7+'"/><text x="'+x+'" y="'+(y+w*3.5)+'" text-anchor="middle" font-size="'+w*10+'" fill="#626968" font-family="Arial,sans-serif">'+ref+'</text></g>';if(++count>=2)break}}
 return out;
}
