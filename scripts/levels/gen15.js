// Eye of the needle, second version (after review): the needle now points west and the pad's entry square is hard to reach:
//   exit (2,3) boxed by spikes; pad (5,3) entered heading west from the entry square (6,3), itself boxed by spikes;
//   the entry square is reached only by a jump over a spike from the take-off square (6,5), itself boxed by spikes;
//   the take-off square is reached only as the landing of a pad flight (pad (6,8) entered heading north).
// So: one flight to the take-off, one jump to the entry, one flight through the needle. Usage: node gen15.js
const S=require('./sim.js');const rails=require('./levels3.js')._rails;
function raw(l,blocks){const g=new Map();for(const [x,y,z,t] of blocks)g.set(x+','+y+','+z,t);let o=`${l.w} ${l.d} ${l.h}\n${l.start[0]} ${l.start[2]} ${l.start[1]}\n${l.time}\n`;for(let y=0;y<l.h;y++){o+='\n';for(let z=0;z<l.d;z++){const c=[],t=[];for(let x=0;x<l.w;x++){const v=g.get(x+','+y+','+z);c.push(v?'X':'.');if(v)t.push(v);}o+=c.join(' ')+(t.length?' '+t.join(' '):'')+'\n';}}return o;}
function rng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const pick=(r,a)=>a[Math.floor(r()*a.length)];const far=(a,b)=>Math.max(Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1]))>=2;
function measure(l,blocks){let W;try{W=S.load(raw(l,blocks));}catch(e){return null;}const r=S.solve(W,{cap:150000});if(!r.path||r.capped)return null;if(W.items.some(x=>x.type!=='K'&&!r.got.has(x.idx)))return null;
  let flights=0,prev={p:[l.start[0],l.start[1],l.start[2]]};for(const p of r.path){const d=Math.abs(p.st.p[0]-prev.p[0])+Math.abs(p.st.p[2]-prev.p[2]);if(p.act==='F'&&d>=3)flights++;prev=p.st;}
  return {moves:r.path.length,jumps:r.path.filter(p=>p.act==='J').length,flights,time:r.time};}
const FIX={'2,3':'E U','1,3':'S U','3,3':'S U','4,3':'S U','2,2':'S U','2,4':'S U','2,1':'S U','2,5':'S U','5,3':'J U','6,3':'N','7,3':'S U','8,3':'S U','6,2':'S U','6,4':'S U','6,1':'S U',
  '6,5':'N','5,5':'S U','7,5':'S U','6,6':'S U','4,5':'S U','8,5':'S U','6,7':'S U','6,8':'J U','6,9':'N','1,9':'N','1,8':'N','1,7':'N'};
function needle(r){const cells=[];for(let x=1;x<=8;x++)for(let z=1;z<=9;z++)cells.push([x,z]);const key=c=>c[0]+','+c[1];const T={};
  for(const c of cells){const k=key(c);if(FIX[k]){T[k]=FIX[k];continue;}const v=r();T[k]=v<0.26?'S U':v<0.40?'J U':'N';}
  for(const k of ['2,6','5,6','5,2','5,4','1,6','3,5'])if(T[k]==='J U')T[k]='N';        // no pad that would land on the exit, the entry or the take-off, or kill on the first presses
  const free=cells.filter(c=>T[key(c)]==='N'&&!FIX[key(c)]);if(free.length<8)return null;const ks=[];for(let t=0;t<60&&ks.length<3;t++){const c=pick(r,free);if(ks.every(k=>far(k,c)))ks.push(c);}if(ks.length<3)return null;for(const c of ks)T[key(c)]='NI KU';
  const rest=free.filter(c=>T[key(c)]==='N');for(let i=0;i<3&&rest.length;i++){const c=rest.splice(Math.floor(r()*rest.length),1)[0];T[key(c)]=i===0?'NI CU':'NI IU';}
  return {l:{name:'Eye of the needle',w:10,d:11,h:3,start:[1,1,9],time:180,tier:'S'},blocks:cells.map(([x,z])=>[x,1,z,T[key([x,z])]])};}
if(require.main===module){const r=rng(503);let top=null,found=0;for(let i=0;i<6000;i++){const c=needle(r);if(!c)continue;const b=rails(c.blocks);const m=measure(c.l,b);if(!m||m.flights<4||m.moves>70)continue;found++;const s=4*m.flights+0.3*m.moves;if(!top||s>top.s)top={s,l:Object.assign({},c.l,{blocks:b}),m};}
  if(!top)console.log('// needle: nothing found');else{top.m.candidates=found;console.log('// needle: '+JSON.stringify(top.m));console.log('L.needle='+JSON.stringify(top.l)+';');}}
