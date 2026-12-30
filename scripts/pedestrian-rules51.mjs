export function walkAllowed51(tags={},node=false){
 const foot=tags.foot??tags['access:foot'],explicit=['yes','designated','permissive','destination','customers'].includes(foot);
 if(['no','private','use_sidepath'].includes(foot)||tags['foot:conditional']||tags['access:conditional']||tags.locked==='yes')return false;
 if(!explicit&&['no','private','agricultural','forestry','delivery'].includes(tags.access))return false;
 if(node)return explicit||!['wall','fence','hedge','retaining_wall','yes','block','jersey_barrier'].includes(tags.barrier);
 if(!tags.highway||['motorway','motorway_link','construction','proposed','raceway'].includes(tags.highway)||tags.area==='yes')return false;
 if(!explicit&&(tags.motorroad==='yes'||tags.sidewalk==='separate'))return false;
 return true;
}
export const stationName51=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\([^)]*\)/g,'').replace(/\bl\d+\b/g,'').replace(/cercanias|renfe|metro|madrid|estacion de|estacion del/g,'').replace(/[^a-z0-9]/g,'');

