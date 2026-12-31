import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const html=fs.readFileSync('Madrid_v4.4.html','utf8');
const initial=JSON.parse(html.split('\n').find(l=>l.startsWith('const INITIAL = ')).slice(16).trim().replace(/;$/,''));
const line=html.split('\n').find(l=>l.startsWith('const [locations,example]='));
const locations=JSON.parse(line.slice(line.indexOf('[{')+1,line.indexOf('},[[')+1));
const slice=(a,b)=>html.slice(html.indexOf(a),html.indexOf(b,html.indexOf(a)));
const source=slice('function routeSegments44(','function validImport(')+slice('function rebuild(','// Modelo 4.1.')+slice('function walkLinks(','function isHub41(')+slice('function params(','const samples=')+slice('function simulation(','function legs(');
vm.runInNewContext(`
const INITIAL=${JSON.stringify(initial)},locations=${JSON.stringify(locations)},scenarios=[],planning={points:[],coords:{}},walkDefaults=[],samples=new Map();
const clone=x=>JSON.parse(JSON.stringify(x)),keyOf=(a,b)=>[a,b].sort().join('~'),coord44=(id,m)=>m.nodes[id].ll44||locations[id],validPoint=p=>Array.isArray(p)&&p.slice(0,2).every(Number.isFinite),track41=r=>r.group;
const sec=t=>t.split(':').reduce((n,s,i)=>n+Number(s)*[3600,60,1][i],0),km=(a,b)=>Math.hypot((a[0]-b[0])*111.195,(a[1]-b[1])*111.195*Math.cos((a[0]+b[0])*Math.PI/360));
${source}
const base=clone(INITIAL);base.routes=base.routes.filter(r=>!r.proposal);rebuild(base);
const alt=clone(base),r=alt.routes.find(r=>r.id==='L10');
alt.nodes.newNorth={id:'newNorth',name:'North',ll44:[40.57,-3.60]};alt.nodes.newSouth={id:'newSouth',name:'South',ll44:[40.33,-3.83]};
r.nodeIds.unshift('newNorth');r.nodeIds.push('newSouth');r.stops=r.nodeIds.slice();r.proposal=true;r.extension44=true;rebuild(alt);
const before=JSON.stringify(alt),settings={origin:'metro139',hour:'08:00',transfer:5,peak:true,budget:60,radius:800,network:'metro',medians:false,timingReference49:base};
for(const [origin,dest] of [['metro139','metro179'],['metro179','metro139'],['nm','metro178'],['metro178','nm']]){
const config={...settings,origin},scene={model:alt,visible:[]},a=simulateModel49(scene,config,true,base),b=simulateModel49(scene,config,true,alt);
assert.ok(Number.isFinite(a.minutes(dest)));assert.ok(Math.abs(a.minutes(dest)-b.minutes(dest))<1e-9,origin+' → '+dest);
assert.deepEqual(journey49(a,origin,dest),journey49(b,origin,dest));
const {timingReference49,...implicit}=config;const advanced=simulateModel49(scene,implicit,true,alt);assert.ok(Math.abs(a.minutes(dest)-advanced.minutes(dest))<1e-9,'Advanced analysis must share the same service clock: '+origin+' → '+dest);
console.log(origin+' → '+dest+': '+a.minutes(dest).toFixed(6)+' = '+b.minutes(dest).toFixed(6));
}
assert.equal(JSON.stringify(alt),before,'No mutation of saved project');
const scene={model:alt,visible:[]},result=compareAccessibility49(scene,settings,(s,c,m)=>simulateModel49(s,c,true,m));
const row=result.rows.find(r=>r.id==='metro179');assert.ok(Math.abs(row.savings)<1e-9);assert.equal(row.status,'Sin cambio');
const boundary=clone(base);boundary.routes=[{...boundary.routes.find(r=>r.id==='L10'),nodeIds:['nm','metro179'],stops:['nm','metro179']}];boundary.ops4={L10:{start:'08:00'}};rebuild(boundary);
const nearDeparture=simulateModel49({model:boundary,visible:[]},{...settings,timingReference49:boundary,origin:'nm',hour:'08:00:0.000000001'},true,boundary);assert.ok(nearDeparture.minutes('metro179')<2,'Numerical noise cannot miss a train at the same departure');
console.log('OK: Colombia–Santiago Bernabéu, ambos sentidos, ampliaciones en ambos extremos, comparación y proyecto intacto');
`,{assert,console});
