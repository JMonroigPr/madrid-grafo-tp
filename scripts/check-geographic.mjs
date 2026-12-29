import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('../Madrid_v4.4.html', import.meta.url), 'utf8');
const source = html.slice(html.indexOf('function seg44('), html.indexOf('function visible44('));
const setup = `
let model={nodes:{a:{ll:[40.4,-3.7]},z:{ll:[40.5,-3.6]}}},geoEdit44=null,tool44='select',routeId=null,placing=false;
const finite=Number.isFinite,clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const llOK44=p=>Array.isArray(p)&&p.length>=2&&p.every(finite)&&p[0]>=38&&p[0]<=43&&p[1]>=-6&&p[1]<=-1;
const xy44=p=>[(p[1]+3.7)*846.8,(40.42-p[0])*1111.95];
const ll44=p=>[+(40.42-p[1]/1111.95).toFixed(6),+(-3.7+p[0]/846.8).toFixed(6)];
const point44=(i,m=model)=>xy44(m.nodes[i].ll),keyOf=(a,b)=>[a,b].sort().join('~');
const ids44=r=>r.nodeIds,dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),simplify=p=>p;
const layers44={paths:{}},planning={coords:{}},refresh=()=>{},clearSelection=()=>{},showToast=()=>{},fit44=()=>{};
const history=[];function commit(fn){history.push(JSON.stringify(model));fn()}
`;
runInNewContext(setup + source + `
const route={id:'TEST',nodeIds:['z','a']};
beginPath44(route,0);
insertPath44(xy44([40.46,-3.68]));
assert.equal(geoEdit44.points.length,3);
assert.equal(model.paths44,undefined,'Un borrador no cambia el modelo');
savePath44();
assert.equal(geoEdit44,null);
assert.equal(history.length,1);
assert.equal(model.paths44['a~z'].length,3);
assert.deepEqual(model.paths44['a~z'][0],model.nodes.a.ll,'Orden canónico');
assert.deepEqual(seg44(model,route,'z','a').path[1],xy44([40.46,-3.68]));
const saved=JSON.parse(JSON.stringify(model));
assert.equal(seg44(saved,route,'a','z').type,'importado','Persiste en JSON');
saved.nodes.a.ll=[40.41,-3.71];
assert.equal(seg44(saved,route,'a','z').path.length,3,'Mover una estación conserva los puntos intermedios');
model=JSON.parse(history[0]);
assert.equal(model.paths44,undefined,'Deshacer recupera la recta');
beginPath44(route,0);insertPath44(xy44([40.47,-3.65]));geoEdit44=null;
assert.equal(model.paths44,undefined,'Cancelar conserva el recorrido anterior');
`, { assert });
console.log('OK: borrador, inserción, guardado, sentido inverso, JSON, deshacer y cancelación');

