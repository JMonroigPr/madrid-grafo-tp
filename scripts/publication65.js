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
/* PUBLICATION65_END */
