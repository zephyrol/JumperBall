// Items whose cell is also entered by the spikes of a neighbouring block: they look buried in spikes.
const S=require('./sim.js'),fs=require('fs');const c=require('./campaign.json');const D=S.DCH;const V={S:[0,0,1],N:[0,0,-1],E:[1,0,0],W:[-1,0,0],U:[0,1,0],D:[0,-1,0]};const O={S:'N',N:'S',E:'W',W:'E',U:'D',D:'U'};
const inText=t=>{const W=S.load(t);const out=[];for(const it of W.items){const p=it.block.split(',').map(Number),d=D[it.dir],cell=p.map((v,i)=>v+V[d][i]);
  for(const e of 'SNEWUD'){const q=cell.map((v,i)=>v+V[e][i]).join(',');if(q===it.block)continue;const b=W.blocks.get(q);if(b&&b.typ==='S'&&b.faces[D.indexOf(O[e])])out.push(it.type+' on '+it.block+' '+d+' <- spikes '+q+' '+O[e]);}}return out;};
const find=f=>inText(fs.readFileSync(f,'utf8'));
module.exports=find;find.inText=inText;
if(require.main===module){let n=120;for(const e of c){n++;const r=find('../../maps/map'+n+'Uncompress.txt');const k=r.filter(x=>x[0]==='K');if(r.length)console.log(n,e.new||'base '+e.base,'| keys',k.length,'| others',r.length-k.length,k.length&&e.new?'| '+k.join(' ; '):'');}}
