import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const html=fs.readFileSync(new URL('../Madrid_v4.4.html',import.meta.url),'utf8');
for(const m of html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g))new vm.Script(m[1]);
const source=html.slice(html.indexOf('function applyContext45('),html.indexOf('function tabs45('));
const controls=Object.fromEntries(['a','b','n'].map(k=>[k,{value:''}]));
const planning={};let saves=0;
const context={planning,scenarios:[{},{}],active:1,$:id=>controls[id],autosave:()=>saves++};
vm.runInNewContext(source,context);
context.applyContext45('a','b','n');assert.equal(controls.n.value,'all');assert.equal(controls.b.value,'1');
controls.a.value='1';controls.b.value='0';controls.n.value='metro';context.rememberContext45('a','b','n');
assert.equal(saves,1);const saved=JSON.stringify(planning);context.applyContext45('a','b','n');assert.equal(controls.n.value,'metro');assert.equal(controls.a.value,'1');assert.equal(JSON.stringify(planning),saved);
planning.context45={a:99,b:-2,network:'invalid'};context.applyContext45('a','b','n');assert.equal(controls.a.value,'0');assert.equal(controls.b.value,'1');assert.equal(controls.n.value,'all');
console.log('OK: sintaxis, contexto compartido, persistencia y referencias inválidas de proyectos antiguos');

