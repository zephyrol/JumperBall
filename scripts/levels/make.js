const fs=require('fs');const J=require('./jbmap.js');const S=require('./sim.js');
const file=process.argv[2],L=require.main===module?require(file):null;const outDir=process.argv[3]==='-'?null:process.argv[3];const only=process.argv.slice(4);
// lift: raise the whole level by one. Needed when a ball can pass at height -1, which the game reads as 0 (see castcheck.js)
function raw(l,blocks){if(l.lift){blocks=(blocks||l.blocks).map(([x,y,...r])=>[x,y+1,...r]);l={...l,lift:false,h:l.h+1,start:[l.start[0],l.start[1]+1,l.start[2]],blocks};}
  const g=new Map();for(const [x,y,z,t] of blocks){const k=x+','+y+','+z;if(g.has(k))throw new Error('dup block '+k);if(x<1||y<0||z<1||x>=l.w-1||z>=l.d-1||y>=l.h)throw new Error('block out of margins '+k);g.set(k,t);}
  if(l.start.some(v=>v<1)||l.time<1)throw new Error('start coordinate or time below 1: the compressed format writes 0 as nothing, and the ball would start elsewhere');
  let o=`${l.w} ${l.d} ${l.h}\n${l.start[0]} ${l.start[2]} ${l.start[1]}\n${l.time}\n`;
  for(let y=0;y<l.h;y++){o+='\n';for(let z=0;z<l.d;z++){const cells=[],toks=[];for(let x=0;x<l.w;x++){const t=g.get(x+','+y+','+z);cells.push(t?'X':'.');if(t)toks.push(t);}o+=cells.join(' ')+(toks.length?' '+toks.join(' '):'')+'\n';}}
  return o;}
module.exports={raw};
if(require.main===module)for(const id of Object.keys(L)){if(only.length&&!only.includes(id))continue;const l=require('./decor.js').apply(id,L[id]);// decor.json: extra coins and clocks
  const has=new Set(l.blocks.map(b=>b.slice(0,3).join(',')));for(const [x,y,z] of l.blocks)if([[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].every(d=>has.has((x+d[0])+','+(y+d[1])+','+(z+d[2]))))throw new Error(id+': ENCLOSED block at '+x+','+y+','+z);
  const text=raw(l,l.blocks);const buried=require('./spikeitems.js').inText(text).filter(x=>x[0]==='K');if(buried.length)throw new Error(id+': key buried in spikes: '+buried.join(' ; '));const comp=J.compress(text);const W=S.load(text);const enemies=W.thorns.length+W.darks.length;
  const t0=Date.now();const r=S.solve(W,{cap:l.cap||400000,graph:true,actions:l.pause?'FLRJWP':undefined,race:!!l.race,react:l.race?0.15:0.1,pad:l.race?0.05:0});
  const items=W.items.filter(x=>x.type!=='K');const miss=items.filter(x=>!r.got.has(x.idx));
  let line=`${id.padEnd(10)} blocks ${String(l.blocks.length).padEnd(3)} keys ${W.nKeys} coins ${W.items.filter(x=>x.type==='I').length} clocks ${W.items.filter(x=>x.type==='C').length} enemies ${enemies} | `;
  if(!r.path){console.log(line+'UNSOLVED',JSON.stringify(r.deaths),r.capped?'CAP':'');continue;}
  const rp=S.replay(W,r.path.filter(p=>p.act!=='P'),{limit:l.time+30*(W.nClocks||0),margin:enemies?0.1:0.04,race:!!l.race});
  const faces=new Set(r.path.map(p=>p.st.s)).size;
  line+=`solve ${r.time.toFixed(1)}s ${r.path.length} moves (${r.path.filter(p=>p.act==='J').length} jumps, ${faces} faces) replay ${rp.ok?rp.time.toFixed(1)+'s':'FAIL '+rp.reached+'/'+rp.of} | limit ${l.time}s${l.race?' RACE':''} ratio ${(l.time/r.time).toFixed(1)} | states ${r.states}${r.capped?' CAP':''} ${Date.now()-t0}ms`;
  console.log(line);console.log('   path:',r.path.map(p=>p.act).join(''));
  if(miss.length)console.log('   UNREACHABLE items:',miss.map(i=>i.type+'@'+i.block+':'+S.DCH[i.dir]).join(' '));
  if(W.warn.length)console.log('   WARN',W.warn);
  const calm=(r.deadSample||[]).filter(st=>{const b=W.blocks.get(S.K(st.p));return b.typ!=='F'&&b.typ!=='I'&&b.typ!=='B'&&b.typ!=='G'&&st.bt<0&&!st.ice&&st.burn<1;});
  if(r.deadEnds!==undefined){const pos={};for(const st of calm){const k=st.p.join(',')+S.DCH[st.s]+' k'+st.keys+(st.gone?' g'+st.gone:'');pos[k]=1;}const ks=Object.keys(pos);console.log(`   dead-end states: ${r.deadEnds} total, ${calm.length} calm (soft-locks)${ks.length?': '+ks.slice(0,8).join(' ; '):''}`);}
  let vok=true;for(const v of l.variants||[]){const bl=l.blocks.filter(b=>v.edit[b.slice(0,3).join(',')]!==null).map(b=>{const e=v.edit[b.slice(0,3).join(',')];return e?[b[0],b[1],b[2],e]:b;});
    const r2=S.solve(S.load(raw(l,bl)),{cap:300000,stopAtWin:true});const bad=!!r2.path||r2.capped;if(bad)vok=false;console.log(`   variant "${v.name}": ${r2.path?'STILL SOLVABLE via '+r2.path.map(p=>p.act).join(''):r2.capped?'CAPPED':'unsolvable, as intended'}`);}
  if(outDir){fs.writeFileSync(`${outDir}/${id}.raw.txt`,text);fs.writeFileSync(`${outDir}/${id}.comp.txt`,comp);fs.writeFileSync(`${outDir}/${id}.json`,JSON.stringify({id,name:l.name,ok:rp.ok&&!miss.length&&vok,solve:r.time,replay:rp.time,moves:r.path.length,softlocks:calm.length,path:r.path.map(p=>`${p.act}>${p.st.p.join(',')}${S.DCH[p.st.s]}${S.DCH[p.st.l]}`).join(' ')}));}}
