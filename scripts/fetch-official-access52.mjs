import fs from 'node:fs/promises';
const cache=new URL('../.pedestrian-cache/',import.meta.url),base='https://services5.arcgis.com/UxADft6QPcvFyDU1/arcgis/rest/services';await fs.mkdir(cache,{recursive:true});
for(const mode of ['M4','M5','M10'])for(const layer of [0,1]){
 const name='crtm-'+mode+'-'+layer+'.json',file=new URL(name,cache);try{const data=JSON.parse(await fs.readFile(file,'utf8'));if(data.features?.length){console.log('Cached',name);continue}}catch{}
 const query=new URLSearchParams({where:'1=1',outFields:'*',outSR:'4326',f:'json',resultRecordCount:'2000'}),url=base+'/'+mode+'_Red/FeatureServer/'+layer+'/query?'+query,response=await fetch(url,{signal:AbortSignal.timeout(30000)}),data=await response.json();
 if(!response.ok||data.error||data.exceededTransferLimit||!Array.isArray(data.features))throw Error('Datos oficiales incompletos: '+name);await fs.writeFile(file,JSON.stringify({url,fetched:new Date().toISOString(),...data}));console.log('Saved',name,data.features.length);
}
