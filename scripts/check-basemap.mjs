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