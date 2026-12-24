// Clocks and time limits per level: base levels against the new ones, from the campaign's own maps.
const fs=require('fs');const S=require('./sim.js');const c=require('./campaign.json');let n=120;const rows=[];
for(const e of c){n++;const W=S.load(fs.readFileSync(`../../maps/map${n}Uncompress.txt`,'utf8'));rows.push({n,id:e.new||'base '+e.base,base:e.base,race:e.tut==='Hurry',cl:W.items.filter(i=>i.type==='C').length,t:W.time,b:W.blocks.size});}
const i=x=>rows.findIndex(r=>r.id===x);const a=i('base 16'),b=i('base 27'),f=i('base 36'),z=i('runway');
for(const [nm,lo,hi] of [['1-15',0,a-1],['pads',a,b-1],['brittle',b,f-1],['fire',f,z]])for(const base of [true,false]){const g=rows.slice(lo,hi+1).filter(r=>!!r.base===base);const w=g.filter(r=>r.cl);console.log((base?'BASE ':'NEW  ')+nm.padEnd(8),'with a clock',w.length+'/'+g.length,'| clocks per level',(g.reduce((s,r)=>s+r.cl,0)/g.length).toFixed(1),'| time mean',Math.round(g.reduce((s,r)=>s+r.t,0)/g.length)+' s');}
console.log(rows.slice(a,z+1).filter(r=>!r.base).map(r=>`${r.id} ${r.t}s c${r.cl}${r.race?' RACE':''}`).join(' ; '));
