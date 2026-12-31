export const project52=([lat,lon])=>[(lon+3.7)*846.8,(40.42-lat)*1111.95];
export function nearestOn52(p,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1))),q=[a[0]+t*dx,a[1]+t*dy];return {t,q,d:Math.hypot(p[0]-q[0],p[1]-q[1])*100}}
export function crossing52(a,b,c,d){
 const cross=(u,v)=>u[0]*v[1]-u[1]*v[0],r=[b[0]-a[0],b[1]-a[1]],s=[d[0]-c[0],d[1]-c[1]],den=cross(r,s),v=[c[0]-a[0],c[1]-a[1]];
 if(Math.abs(den)<1e-12){if(Math.abs(cross(v,r))>1e-10)return null;const len=r[0]*r[0]+r[1]*r[1];if(!len)return null;const t1=(v[0]*r[0]+v[1]*r[1])/len,t2=((d[0]-a[0])*r[0]+(d[1]-a[1])*r[1])/len,lo=Math.max(0,Math.min(t1,t2)),hi=Math.min(1,Math.max(t1,t2));return hi-lo>1e-8?(lo+hi)/2:null}const t=cross(v,s)/den,u=cross(v,r)/den;return t>=-1e-8&&t<=1+1e-8&&u>=-1e-8&&u<=1+1e-8?Math.max(0,Math.min(1,t)):null;
}
export function inside52(p,ring){let inside=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const a=ring[i],b=ring[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])inside=!inside}return inside}
export function connectorAllowed52(from,to,barriers,gates=[],door=false,facilities=[],crossings=[],maxMeters=30){
 const length=Math.hypot(to[0]-from[0],to[1]-from[1])*100;
 if(length>maxMeters)return false;
 for(const b of barriers){const t=crossing52(from,to,b.a,b.b);if(t===null)continue;const p=[from[0]+t*(to[0]-from[0]),from[1]+t*(to[1]-from[1])];
 if(b.kind==='building'&&door&&t*length<=2)continue;
 if(b.kind==='building'&&door&&facilities.includes(b.id))continue;
 if(b.kind==='fence'&&gates.some(g=>Math.hypot(g[0]-p[0],g[1]-p[1])*100<1))continue;
 if(b.kind==='rail'&&crossings.some(g=>Math.hypot(g[0]-p[0],g[1]-p[1])*100<1))continue;
 if(t*length<.15||length*(1-t)<.15){if(b.kind==='building'&&door)continue}
 return false;
 }
 return true;
}
export function routeConnector52(from,to,barriers,gates=[],door=false,facilities=[],crossings=[]){
 if(connectorAllowed52(from,to,barriers,gates,door,facilities,crossings))return [from,to];
 const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])*100,points=[from,...crossings.filter(p=>dist(from,p)<=30&&dist(to,p)<=30),to],times=new Map([[0,0]]),previous=new Map(),done=new Set(),end=points.length-1;
 while(true){let u=-1,best=Infinity;for(const[i,time]of times)if(!done.has(i)&&time<best){u=i;best=time}if(u<0||best>60)break;if(u===end){const path=[];while(previous.has(u)){path.unshift(points[u]);u=previous.get(u)}return [from,...path]}done.add(u);for(let v=1;v<points.length;v++){if(v===u)continue;const length=dist(points[u],points[v]);if(length>30||!connectorAllowed52(points[u],points[v],barriers,gates,u===0&&door,u===0?facilities:[],crossings))continue;const next=best+length;if(next<=60&&next<(times.get(v)??Infinity)){times.set(v,next);previous.set(v,u)}}}
 return null;
}
