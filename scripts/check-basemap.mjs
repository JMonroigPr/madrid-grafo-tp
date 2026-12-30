import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';
const html=readFileSync(new URL('../Madrid_v4.4.html',import.meta.url),'utf8');
const source=html.slice(html.indexOf('function satelliteRequest44('),html.indexOf('function positionSatellite44('));
runInNewContext(`
const finite=Number.isFinite;
const ll44=p=>[+(40.42-p[1]/1111.95).toFixed(6),+(-3.7+p[0]/846.8).toFixed(6)];
${source}
const v={x:-20,y:-10,w:40,h:20},req=satelliteRequest44(v,1200,600),url=new URL(req.url);
assert.equal(url.origin,'https://www.ign.es');
assert.equal(url.searchParams.get('LAYERS'),'OI.OrthoimageCoverage');
assert.equal(url.searchParams.get('CRS'),'EPSG:4326');
const bbox=url.searchParams.get('BBOX').split(',').map(Number);
assert.ok(bbox[0]<bbox[2]&&bbox[1]<bbox[3]);
assert.ok(bbox[0]>40&&bbox[1]<-3,'Orden de ejes latitud, longitud de WMS 1.3.0');
assert.deepEqual(bbox,[ll44([req.box.x,req.box.y+req.box.h])[0],ll44([req.box.x,req.box.y])[1],ll44([req.box.x,req.box.y])[0],ll44([req.box.x+req.box.w,req.box.y])[1]]);
assert.ok(req.box.x<v.x&&req.box.y<v.y&&req.box.x+req.box.w>v.x+v.w,'Margen para desplazar sin huecos');
const large=new URL(satelliteRequest44(v,4000,2000).url);
assert.equal(large.searchParams.get('WIDTH'),'1536');assert.equal(large.searchParams.get('HEIGHT'),'768');
assert.equal(satelliteRequest44(v,0,600),null);
assert.equal(satelliteRequest44({...v,w:-1},1200,600),null);
assert.equal(satelliteRequest44({...v,x:Infinity},1200,600),null);
assert.equal(satelliteRequest44({...v,y:200000},1200,600),null);
`,{assert,URL,URLSearchParams});
console.log('OK: WMS del IGN, ejes geográficos, alineación, margen y límites de imagen');

const positioning=html.slice(html.indexOf('function positionSatellite44('),html.indexOf('function updateSatellite44('));
const moving=html.slice(html.indexOf('map44.onpointermove=e=>{'),html.indexOf('map44.onpointercancel='));
const zooming=html.slice(html.indexOf('function zoom44('),html.indexOf('function inside44('));
runInNewContext(`
const image={style:{},src:'imagen-ya-cargada'},coords={},opacity={value:'65'};
const $=id=>id==='satelliteImage44'?image:id==='satelliteOpacity44'?opacity:coords;
const satellite44={box:{x:-12,y:-6,w:124,h:62}};
let view44={x:0,y:0,w:100,h:50},geoEdit44=null;
const map44={clientWidth:1000,setAttribute:(k,v)=>map44[k]=v};
const drag44={v:{...view44},x:0,y:0,pointer:1,move:false,moved:false};
const loc44=()=>[0,0],ll44=p=>p,clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
let draws=0;const draw44=()=>{draws++;assert.equal(image.style.width,'248%','El fondo ya está escalado antes de redibujar la red')};
${positioning}
${moving}
${zooming}
positionSatellite44();
map44.onpointermove({clientX:100,clientY:50,pointerId:1});
assert.equal(map44.viewBox,'-10 -5 100 50');
assert.equal(image.style.left,'-2%');assert.equal(image.style.top,'-2%');
assert.equal(image.src,'imagen-ya-cargada','Arrastrar reutiliza la imagen sin esperar a la red');
assert.equal(draws,0,'Se sincroniza durante el arrastre, antes de soltar');
zoom44(2);
assert.equal(map44.viewBox,'15 7.5 50 25');
assert.equal(image.style.left,'-54%');assert.equal(image.style.top,'-54%');
assert.equal(image.style.width,'248%');assert.equal(image.style.opacity,'0.65');
assert.equal(draws,1);assert.equal(image.src,'imagen-ya-cargada');
`,{assert});
console.log('OK: arrastre sincronizado antes de soltar y zoom inmediato con la imagen cargada');

const resizing=html.slice(html.indexOf('function resizedView44('),html.indexOf('function fit44('));
runInNewContext(`
${resizing}
const original={x:-20,y:10,w:120,h:80};let v={...original};
for(let i=0;i<1000;i++)v=resizedView44(v,900,i%2?600:560);
assert.equal(v.w,original.w,'Los cambios de altura no deben producir zoom-out acumulativo');
assert.equal(v.x,original.x);
assert.ok(Math.abs(v.y+v.h/2-(original.y+original.h/2))<1e-10,'Mantiene el centro');
const repeated=resizedView44(v,900,600);assert.deepEqual(repeated,v,'Mismo tamaño no altera el encuadre');
`,{assert});
console.log('OK: 1000 cambios de altura sin zoom automático ni deriva del centro');