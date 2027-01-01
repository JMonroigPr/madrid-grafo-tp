import fs from 'node:fs';
const file=new URL('../Madrid_v4.4.html',import.meta.url),source=fs.readFileSync(new URL('accessibility62.js',import.meta.url),'utf8').trimEnd();
let html=fs.readFileSync(file,'utf8');
const begin=html.indexOf('/* ACCESSIBILITY62_START */'),end=html.indexOf('/* ACCESSIBILITY62_END */',begin);
if(begin>=0&&end>begin)html=html.slice(0,begin)+source+html.slice(end+'/* ACCESSIBILITY62_END */'.length);
else html=html.replace('function comparisonModels49(scene){',source+'\nfunction comparisonModels49(scene){');
fs.writeFileSync(file,html);
