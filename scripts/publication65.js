/* PUBLICATION65_START */
function publicationFrame65(bounds,width,height){
 if(!bounds||![bounds.x,bounds.y,bounds.w,bounds.h,width,height].every(Number.isFinite)||Math.min(bounds.w,bounds.h,width,height)<=0)throw Error('Encuadre no válido');
 const scale=Math.min(width/bounds.w,height/bounds.h),w=width/scale,h=height/scale;return{x:bounds.x+(bounds.w-w)/2,y:bounds.y+(bounds.h-h)/2,w,h,scale};
}
const publicationImages65=new Map();
function publicationCredit65(provider){return({pnoa:'Ortofoto PNOA · IGN / CNIG · CC BY 4.0',streets:'© OpenStreetMap contributors · openstreetmap.org/copyright',gray:'© OpenStreetMap contributors · openstreetmap.org/copyright',density:'Población 2020 · GHSL R2023A · JRC / CIESIN · CC BY 4.0'})[provider]||''}
function publicationRequest65(provider,frame,width,height){
 if(provider==='none')return null;const request=backgroundRequest56(provider,frame,width,height);if(!request)throw Error('No se puede cargar el fondo para este encuadre');return {provider,request,key:JSON.stringify([provider,request])};
}
function preparePublication65(job){
 if(!job)return Promise.resolve(null);const old=publicationImages65.get(job.key);if(old)return old.promise;
 const entry={data:null,error:null,promise:null};entry.promise=(async()=>{let temporary=null;try{
 const url=['streets','gray'].includes(job.provider)?temporary=await streetImage56(job.request):job.request.url;
 const response=await fetch(url,{signal:AbortSignal.timeout(45000)});if(!response.ok)throw Error('HTTP '+response.status);let blob=await response.blob();
 if(job.provider==='gray'){const object=URL.createObjectURL(blob);try{const image=new Image();image.src=object;await image.decode();const canvas=document.createElement('canvas');canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;const ctx=canvas.getContext('2d');ctx.filter='grayscale(1)';ctx.drawImage(image,0,0);blob=await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('No se pudo preparar el fondo gris')),'image/png'))}finally{URL.revokeObjectURL(object)}}
 entry.data=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(Error('No se pudo incorporar la imagen'));reader.readAsDataURL(blob)});return entry.data;
 }catch(error){entry.error=error.message;throw error}finally{if(temporary)URL.revokeObjectURL(temporary)}})();
 publicationImages65.set(job.key,entry);while(publicationImages65.size>6)publicationImages65.delete(publicationImages65.keys().next().value);return entry.promise;
}

const publicationRoads66={data:null,promise:null,error:null};
function preparePublicationRoads66(){
 if(publicationRoads66.data)return Promise.resolve(publicationRoads66.data);
 if(publicationRoads66.promise)return publicationRoads66.promise;
 publicationRoads66.promise=(async()=>{try{const response=await fetch('roads56.json',{signal:AbortSignal.timeout(30000)});if(!response.ok)throw Error('HTTP '+response.status);const data=await response.json();if(data.schema!==1||!data.routes||!Object.values(data.routes).every(paths=>Array.isArray(paths)&&paths.every(path=>Array.isArray(path)&&path.length>=2&&path.every(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)))))throw Error('Capa de carreteras no compatible');publicationRoads66.data=data;return data}catch(error){publicationRoads66.error=error.message;throw error}})();return publicationRoads66.promise;
}
function publicationRoadMarkup66(data,xy,frame,boxes,width,opacity){
 if(!data)return '';const placed=[...boxes],inside=p=>p[0]>=frame.x+24&&p[0]<=frame.x+frame.w-24&&p[1]>=frame.y+10&&p[1]<=frame.y+frame.h-10,escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let out='<g data-roads66="true" opacity="'+Math.max(0,Math.min(1,Number(opacity)))+'" fill="none" stroke-linecap="round" stroke-linejoin="round">',labels='';
 for(const[ref,paths]of Object.entries(data.routes)){
 out+='<path d="'+paths.map(path=>'M'+path.map(p=>xy(p).join(',')).join('L')).join('')+'" stroke="#8e979d" stroke-width="'+width*1.6+'"><title>'+escape(ref)+' · carretera · OpenStreetMap</title></path>';
 for(const path of [...paths].sort((a,b)=>b.length-a.length)){const p=xy(path[Math.floor(path.length/2)]),[x,y]=p,b=[x-24,y-10,x+24,y+10];if(!inside(p)||placed.some(a=>b[0]<a[2]&&b[2]>a[0]&&b[1]<a[3]&&b[3]>a[1]))continue;placed.push(b);labels+='<g><rect x="'+b[0]+'" y="'+b[1]+'" width="48" height="20" rx="3" fill="white" stroke="#8e979d" stroke-width="1"/><text x="'+x+'" y="'+(y+4)+'" text-anchor="middle" font-size="12" fill="#52616a">'+escape(ref)+'</text></g>';break}
 }return out+labels+'</g>';
}
/* PUBLICATION65_END */
