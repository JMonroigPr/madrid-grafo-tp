import fs from 'node:fs';
const file='Madrid_v4.4.html',helper=fs.readFileSync('civis-correction59.js','utf8'),divider=helper.indexOf('// A legacy manual contorno');let html=fs.readFileSync(file,'utf8');
const replace=(start,end,text)=>{const a=html.indexOf(start),b=html.indexOf(end,a);if(a<0||b<a)throw Error('Missing CIVIS integration marker');html=html.slice(0,a)+text+'\n'+html.slice(b)};
replace('// Only the untouched legacy stop pattern','function baseModel(){',helper.slice(0,divider));replace('// A legacy manual contorno','function seg44(',helper.slice(divider));fs.writeFileSync(file,html);console.log('Compatibilidad CIVIS sincronizada');
