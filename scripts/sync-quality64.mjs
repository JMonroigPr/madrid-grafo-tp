import fs from 'node:fs';
const file=new URL('../Madrid_v4.4.html',import.meta.url),source=fs.readFileSync(new URL('quality64.js',import.meta.url),'utf8').trimEnd();let html=fs.readFileSync(file,'utf8');const begin=html.indexOf('/* QUALITY64_START */'),end=html.indexOf('/* QUALITY64_END */',begin);
if(begin>=0&&end>begin)html=html.slice(0,begin)+source+html.slice(end+'/* QUALITY64_END */'.length);else html=html.replace('function validImport(m){',source+'\nfunction validImport(m){');fs.writeFileSync(file,html);
