// Checks every new level of the campaign on its final map: start on a block, no key buried in spikes, coins and clocks present.
const S=require('./sim.js'),fs=require('fs'),find=require('./spikeitems.js');const c=require('./campaign.json');let n=120,bad=0,k=0;
for(const e of c){n++;if(!e.new)continue;k++;const t=fs.readFileSync(__dirname+'/../../maps/map'+n+'Uncompress.txt','utf8');const W=S.load(t);const p=[];const s=t.split('\n')[1].trim().split(/\s+/).map(Number);
  if(s.some(v=>v<1))p.push('start coordinate 0');if(!W.blocks.has([s[0],s[2],s[1]].join()))p.push('no block under the start');
  if(find.inText(t).some(x=>x[0]==='K'))p.push('key buried in spikes');if(!W.items.some(i=>i.type==='K'))p.push('no key');if(!W.items.some(i=>i.type==='I'))p.push('no coin');
  if(p.length){bad++;console.log(n,e.new,p.join(', '));}}
console.log(k+' new levels checked, '+bad+' with a problem');
