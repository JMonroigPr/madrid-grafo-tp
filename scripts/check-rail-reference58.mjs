import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const html=fs.readFileSync('Madrid_v4.4.html','utf8'),read=p=>JSON.parse(html.split('\n').find(l=>l.startsWith(p)).slice(p.length).trim().replace(/;$/,'')),INITIAL=read('const INITIAL = '),railwayRefs58=read('const railwayRefs58='),layers44=read('const layers44='),[locations]=read('const [locations,example]='),hash=s=>createHash('sha256').update(s).digest('hex'),slice=(a,b)=>html.slice(html.indexOf(a),html.indexOf(b,html.indexOf(a)));
assert.equal(hash(html.split('\n').find(l=>l.startsWith('const INITIAL = '))),'3e2d8b439b5ad35dd9d102cc23feaead2258b5417799d6653d6b403c7162f1f1','Baseline includes only the verified CIVIS stop correction');
const timingSource=slice('function simulation(','function legs(');
assert.ok(timingSource.includes(',journeyNetwork62:{adj,config,begin,stops}'),'Expose the same calculated service arcs to the alternative viewer');
assert.equal(hash(timingSource.replace(',journeyNetwork62:{adj,config,begin,stops}','')),'52e26ccd18d4aabcd331a308f146a3e4d97a57e5468f9cb3104975d25a38635f','Service timing engine is unchanged; only the derived graph is exposed');
const reference=JSON.parse(fs.readFileSync('rail-reference58.json'));assert.deepEqual(railwayRefs58,reference.paths);assert.equal(reference.evidence.length,24);
const planning={coords:{}},xy44=p=>[(p[1]+3.7)*846.8,(40.42-p[0])*1111.95],scope=vm.createContext({railwayRefs58,layers44,planning,xy44,point44:(id,m)=>xy44(m.nodes[id].ll44||planning.coords[id]||locations[id]),keyOf:(a,b)=>[a,b].sort().join('~'),dist:(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])});
vm.runInContext(html.split('\n').find(l=>l.startsWith('function simplify('))+'\n'+slice('function seg44(','function segments44('),scope);
for(const item of reference.evidence){const model=structuredClone(INITIAL),r=model.routes.find(r=>r.id===item.line),before=JSON.stringify(model),edge=scope.seg44(model,r,item.a,item.b);assert.equal(edge.type,'OSM');assert.ok(edge.path.length>2);assert.ok(edge.path.flat().every(Number.isFinite));assert.equal(JSON.stringify(model),before,'Reading a legacy project never migrates or changes it');const reverse=scope.seg44(model,r,item.b,item.a);assert.deepEqual(JSON.parse(JSON.stringify(reverse.path)),JSON.parse(JSON.stringify(edge.path)).reverse());
 const key=[item.a,item.b].sort().join('~'),p=locations[item.a],q=locations[item.b];model.paths44={[key]:item.a<item.b?[p,[40.43,-3.68],q]:[q,[40.43,-3.68],p]};const manual=JSON.stringify(model);assert.equal(scope.seg44(model,r,item.a,item.b).type,'importado');assert.equal(JSON.stringify(model),manual,'Manual path retained exactly');delete model.paths44;
 model.nodes[item.a].ll44=[p[0]+.001,p[1]];assert.equal(scope.seg44(model,r,item.a,item.b).type,'recta','Moved station does not receive stale references');delete model.nodes[item.a].ll44;
 planning.coords[item.a]=[p[0]+.002,p[1]];assert.equal(scope.seg44(model,r,item.a,item.b).type,'recta','Project coordinates retain priority');delete planning.coords[item.a];
 const proposal={...r,id:'manual-proposal',proposal:true};assert.equal(scope.seg44(model,proposal,item.a,item.b).type,'recta','New proposals do not inherit another service geometry');
}
const report=JSON.parse(fs.readFileSync('auditoria-recorridos58.json')),corrected=report.details.filter(l=>l.type==='OSM');assert.equal(corrected.length,35);for(const l of corrected){assert.ok(l.p95<2,l.line+' '+l.a+' '+l.b);assert.ok(l.max<80,l.line+' local deviation');assert.equal(l.status,'Alineado')}
assert.ok(html.includes("['recta','CRTM','OSM'].includes(props.source)"),'Reimported default OSM paths are not incorrectly converted to manual overrides');
console.log('OK: 24 referencias (incluye San Fernando); 35 tramos de la auditoría geométrica anterior en dos escenarios; vía propia, reversibilidad, proyectos antiguos, trazados manuales y coordenadas conservados; motor de horarios intacto');
