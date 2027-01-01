import { mkdir, copyFile, readFile } from 'node:fs/promises';
import {execFileSync} from 'node:child_process';

const root = new URL('../', import.meta.url);
execFileSync(process.execPath,['--run','test'],{cwd:root,stdio:'inherit'});
const output = new URL('public/', root);
const release=JSON.parse(await readFile(new URL('release61.json',root),'utf8'));
const editor=await readFile(new URL('Madrid_v4.4.html',root),'utf8');
if(!editor.includes("const RELEASE61='"+release.revision+"'"))throw Error('La revisión del editor no coincide con release61.json');
await mkdir(output, { recursive: true });
for (const [source, target] of [
  ['Madrid_v4.4.html', 'index.html'],
  ['release61.json', 'release61.json'],
  ['Plantilla_territorio.csv', 'Plantilla_territorio.csv'],
  ['pedestrian-manifest51.json', 'pedestrian-manifest51.json'],
  ['pedestrian-manifest55.json', 'pedestrian-manifest55.json'],
  ['pedestrian-worker51.js', 'pedestrian-worker51.js'],
  ['pedestrian-coverage52.json', 'pedestrian-coverage52.json'],
  ['population-density56.png','population-density56.png'],
  ['population-density56.json','population-density56.json'],
  ['roads56.json','roads56.json'],
  ['Revision_trazados58.html','Revision_trazados58.html'],
  ['Revision_trazados58.md','Revision_trazados58.md'],
  ['Auditoria_recorridos58.csv','Auditoria_recorridos58.csv'],
  ['rail-reference58.json','rail-reference58.json'],
  ['Revision_CIVIS59.md','Revision_CIVIS59.md'],
  ['auditoria-civis59.json','auditoria-civis59.json'],
  ['Revision_Cercanias60.md','Revision_Cercanias60.md'],
  ['auditoria-cercanias60.json','auditoria-cercanias60.json'],
  ['auditoria-tiempos60.json','auditoria-tiempos60.json'],
]) {
  await copyFile(new URL(source, root), new URL(target, output));
}
const manifest=JSON.parse(await readFile(new URL('pedestrian-manifest51.json',root),'utf8'));
for(const name of manifest.chunks){if(!/^pedestrian-network51-\d+\.part$/.test(name))throw Error('Invalid pedestrian data filename');await copyFile(new URL(name,root),new URL(name,output))}
const compact=JSON.parse(await readFile(new URL('pedestrian-manifest55.json',root),'utf8'));for(const name of compact.chunks){if(!/^pedestrian-network55-\d+\.part$/.test(name))throw Error('Invalid compact filename');await copyFile(new URL(name,root),new URL(name,output))}
console.log('Editor preparado en public/index.html');
