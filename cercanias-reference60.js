// BEGIN EXISTING_CERCANIAS60
// INITIAL also carries proposal presets. The existing rail service must exclude
// the proposed Cercanías stop at Alonso Martínez; its Metro services stay intact.
function existingRoute60(id){
 const r=INITIAL.routes.find(t=>t.id===id&&!t.proposal)
 if(!r||!['C3','C4a','C4b'].includes(id)||!r.nodeIds.includes('alonso'))return r
 return {...r,nodeIds:r.nodeIds.filter(id=>id!=='alonso'),stops:r.stops.filter(id=>id!=='alonso')}
}
// END EXISTING_CERCANIAS60
