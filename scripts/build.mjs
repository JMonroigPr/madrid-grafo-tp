import { mkdir, copyFile, readFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const output = new URL('public/', root);
await mkdir(output, { recursive: true });
for (const [source, target] of [
  ['Madrid_v4.4.html', 'index.html'],
  ['Plantilla_territorio.csv', 'Plantilla_territorio.csv'],
  ['pedestrian-manifest51.json', 'pedestrian-manifest51.json'],
  ['pedestrian-worker51.js', 'pedestrian-worker51.js'],
  ['pedestrian-coverage52.json', 'pedestrian-coverage52.json'],
]) {
  await copyFile(new URL(source, root), new URL(target, output));
}
const manifest=JSON.parse(await readFile(new URL('pedestrian-manifest51.json',root),'utf8'));
for(const name of manifest.chunks){if(!/^pedestrian-network51-\d+\.part$/.test(name))throw Error('Invalid pedestrian data filename');await copyFile(new URL(name,root),new URL(name,output))}
console.log('Editor preparado en public/index.html');
