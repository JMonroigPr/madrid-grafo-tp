import fs from 'node:fs';
const file='Madrid_v4.4.html',helper=fs.readFileSync('cercanias-reference60.js','utf8');let html=fs.readFileSync(file,'utf8');
const start=html.indexOf('// BEGIN EXISTING_CERCANIAS60'),end=html.indexOf('// END EXISTING_CERCANIAS60',start);if(start<0||end<start)throw Error('Missing reference integration');html=html.slice(0,start)+helper.trimEnd()+html.slice(end+'// END EXISTING_CERCANIAS60'.length);fs.writeFileSync(file,html);console.log('Referencia de Cercanías existente sincronizada');
