import fs from 'node:fs/promises';
import {gzipSync}from'node:zlib';
import{createHash}from'node:crypto';
const root=new URL('../',import.meta.url),data=JSON.parse(await fs.readFile(new URL('pedestrian-network51.json',root),'utf8')),{nodes,edges,...meta}=data;
const coordinateOverrides55=[],timeOverrides55=[];
nodes.forEach((n,i)=>{for(const col of[1,2])if(Math.round(n[col]*1e5)/1e5!==n[col])coordinateOverrides55.push([i,col,n[col]])});
edges.forEach((e,i)=>{if(Math.round(e[2]*1e6)/1e6!==e[2])timeOverrides55.push([i,e[2]])});
const json=Buffer.from(JSON.stringify({...meta,nodeCount55:nodes.length,edgeCount55:edges.length,coordinateOverrides55,timeOverrides55})),buffer=Buffer.alloc(8+json.length+nodes.length*30+edges.length*25);let offset=8+json.length;
buffer.writeUInt32BE(0x4d545035,0);buffer.writeUInt32LE(json.length,4);json.copy(buffer,8);
function uint(value){if(!Number.isSafeInteger(value)||value<0)throw Error('Unsafe number');while(value>=128){buffer[offset++]=(value%128)|128;value=Math.floor(value/128)}buffer[offset++]=value}
const sint=value=>uint(value>=0?value*2:-value*2-1);
for(const col of[0,1,2]){let last=0;for(const n of nodes){const value=col?Math.round(n[col]*1e5):n[col];sint(value-last);last=value}}
for(const col of[0,1]){let last=0;for(const e of edges){sint(e[col]-last);last=e[col]}}
for(const e of edges)uint(Math.round(e[2]*1e6));
for(let i=0;i<edges.length;i+=8){let bits=0;for(let j=0;j<8&&i+j<edges.length;j++)bits|=(edges[i+j][3]||0)<<j;buffer[offset++]=bits}
const compressed=gzipSync(buffer.subarray(0,offset),{level:9}),version=createHash('sha256').update(compressed).digest('hex').slice(0,16),chunks=[];
for(let i=0;i<compressed.length;i+=6000000){const name='pedestrian-network55-'+chunks.length+'.part';chunks.push(name);await fs.writeFile(new URL(name,root),compressed.subarray(i,i+6000000))}
await fs.writeFile(new URL('pedestrian-manifest55.json',root),JSON.stringify({schema:1,format:'compact55',version,chunks,bytes:compressed.length,unpackedBytes:offset,source:data.source,license:data.license,sourceUrl:data.sourceUrl,timestamp:data.timestamp}));
const core=await fs.readFile(new URL('scripts/pedestrian-core51.js',root),'utf8'),codec=await fs.readFile(new URL('scripts/pedestrian-codec55.js',root),'utf8'),handler=await fs.readFile(new URL('scripts/pedestrian-worker-handler51.js',root),'utf8');
let html=await fs.readFile(new URL('Madrid_v4.4.html',root),'utf8');const start='/* PEDESTRIAN51_START */',end='/* PEDESTRIAN51_END */';html=html.slice(0,html.indexOf(start))+start+'\n'+core+'\n'+html.slice(html.indexOf(end));await fs.writeFile(new URL('Madrid_v4.4.html',root),html);
await fs.writeFile(new URL('pedestrian-worker51.js',root),core+'\n'+codec+'\n'+handler);
console.log(JSON.stringify({bytes:compressed.length,raw:offset,version,coordinateOverrides:coordinateOverrides55.length,timeOverrides:timeOverrides55.length}));
