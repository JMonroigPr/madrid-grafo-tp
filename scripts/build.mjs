import { mkdir, copyFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const output = new URL('public/', root);
await mkdir(output, { recursive: true });
for (const [source, target] of [
  ['Madrid_v4.4.html', 'index.html'],
  ['Plantilla_territorio.csv', 'Plantilla_territorio.csv'],
]) {
  await copyFile(new URL(source, root), new URL(target, output));
}
console.log('Editor preparado en public/index.html');
