// Compact transport format; routing coordinates, OSM identifiers and weights are restored exactly.
function pedestrianDecode55(buffer){
 const bytes=new Uint8Array(buffer),view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);if(bytes.length<8||view.getUint32(0)!==0x4d545035)throw Error('Datos peatonales compactos inválidos');
 const length=view.getUint32(4,true);if(length>20000000||8+length>bytes.length)throw Error('Cabecera peatonal incompleta');
 const meta=JSON.parse(new TextDecoder().decode(bytes.subarray(8,8+length))),N=meta.nodeCount55,E=meta.edgeCount55;
 if(!Number.isInteger(N)||N<0||N>10000000||!Number.isInteger(E)||E<0||E>20000000)throw Error('Tamaño de red no compatible');
 let offset=8+length;
 const uint=()=>{let value=0,multiplier=1;for(let i=0;i<8;i++){if(offset>=bytes.length)throw Error('Red peatonal incompleta');const b=bytes[offset++];value+=(b&127)*multiplier;if(b<128){if(!Number.isSafeInteger(value))throw Error('Número peatonal inválido');return value}multiplier*=128}throw Error('Número peatonal demasiado largo')};
 const sint=()=>{const v=uint();return v%2?-(v+1)/2:v/2},nodes=Array.from({length:N},()=>[0,0,0]),edges=Array.from({length:E},()=>[0,0,0,0]);
 for(let col=0;col<3;col++){let value=0;for(let i=0;i<N;i++){value+=sint();nodes[i][col]=col?value/100000:value}}
 for(let col=0;col<2;col++){let value=0;for(let i=0;i<E;i++){value+=sint();edges[i][col]=value}}
 for(let i=0;i<E;i++)edges[i][2]=uint()/1000000;
 for(let i=0;i<E;i+=8){if(offset>=bytes.length)throw Error('Sentidos peatonales incompletos');const bits=bytes[offset++];for(let j=0;j<8&&i+j<E;j++)edges[i+j][3]=(bits>>j)&1}
 for(const [i,col,value]of meta.coordinateOverrides55||[]){if(!nodes[i]||(col!==1&&col!==2)||!Number.isFinite(value))throw Error('Coordenada de precisión inválida');nodes[i][col]=value}
 for(const [i,value]of meta.timeOverrides55||[]){if(!edges[i]||!Number.isFinite(value)||value<=0)throw Error('Tiempo de precisión inválido');edges[i][2]=value}
 if(offset!==bytes.length)throw Error('Datos peatonales sobrantes');
 delete meta.nodeCount55;delete meta.edgeCount55;delete meta.coordinateOverrides55;delete meta.timeOverrides55;
 return {...meta,nodes,edges};
}
