// Two levels from the author's own ideas (2026-12-23), placed last before the brittle blocks.
//  - Eye of the needle: a pad throws the ball over two spikes into a single free square boxed in by spikes: the exit.
//    The pad's entry square can only be reached the hard way. Landing on the exit without every key leaves no way out
//    but the void (a deliberate trap).
//  - Two decks: a large upper deck where the ball starts and a large lower deck, one level down across a two-block gap,
//    with spikes and the exit. Only the right chain of pads carries the ball across; there is no way back.
// Usage: node gen14.js -> prints the chosen definitions.
const S=require('./sim.js');const rails=require('./levels3.js')._rails;
function raw(l,blocks){const g=new Map();for(const [x,y,z,t] of blocks)g.set(x+','+y+','+z,t);let o=`${l.w} ${l.d} ${l.h}\n${l.start[0]} ${l.start[2]} ${l.start[1]}\n${l.time}\n`;for(let y=0;y<l.h;y++){o+='\n';for(let z=0;z<l.d;z++){const c=[],t=[];for(let x=0;x<l.w;x++){const v=g.get(x+','+y+','+z);c.push(v?'X':'.');if(v)t.push(v);}o+=c.join(' ')+(t.length?' '+t.join(' '):'')+'\n';}}return o;}
function rng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const pick=(r,a)=>a[Math.floor(r()*a.length)];const far=(a,b,d=2)=>Math.max(Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1]))>=d;
function measure(l,blocks){let W;try{W=S.load(raw(l,blocks));}catch(e){return null;}const r=S.solve(W,{cap:120000});if(!r.path||r.capped)return null;
  if(W.items.some(x=>x.type!=='K'&&!r.got.has(x.idx)))return null;let flights=0,prev={p:[l.start[0],l.start[1],l.start[2]]};
  for(const p of r.path){const d=Math.abs(p.st.p[0]-prev.p[0])+Math.abs(p.st.p[1]-prev.p[1])+Math.abs(p.st.p[2]-prev.p[2]);if(p.act==='F'&&d>=3)flights++;prev=p.st;}
  return {moves:r.path.length,jumps:r.path.filter(p=>p.act==='J').length,flights,time:r.time};}
function search(n,g,score,seed){const r=rng(seed);let top=null,found=0;for(let i=0;i<n;i++){const c=g(r);if(!c)continue;const b=rails(c.blocks,c.skip||{});const m=measure(c.l,b);if(!m)continue;const s=score(m);if(s===null)continue;found++;if(!top||s>top.s)top={s,l:Object.assign({},c.l,{blocks:b}),m};}if(top)top.m.candidates=found;return top;}
function needle(r){const cells=[];for(let x=1;x<=8;x++)for(let z=1;z<=7;z++)cells.push([x,z]);const key=c=>c[0]+','+c[1];const T={};
  for(const c of cells){const [x,z]=c;const k=key(c);if(x>=7){T[k]='S U';continue;}const v=r();T[k]=v<0.27?'S U':v<0.42?'J U':'N';}
  Object.assign(T,{'4,4':'J U','5,4':'S U','6,4':'S U','7,4':'E U','3,4':'N','2,4':'S U','3,3':'S U','3,5':'S U','1,7':'N','1,6':'N','1,5':'N'});
  const free=cells.filter(c=>T[key(c)]==='N'&&!['3,4','1,7','1,6','1,5'].includes(key(c)));if(free.length<6)return null;const ks=[];for(let t=0;t<60&&ks.length<3;t++){const c=pick(r,free);if(ks.every(k=>far(k,c)))ks.push(c);}if(ks.length<3)return null;
  for(const c of ks)T[key(c)]='NI KU';
  return {l:{name:'Eye of the needle',w:10,d:9,h:3,start:[1,1,7],time:150,tier:'S'},blocks:cells.map(([x,z])=>[x,1,z,T[key([x,z])]])};}
function twodecks(r){const A=[],B=[];for(let x=1;x<=7;x++){for(let z=7;z<=11;z++)A.push([x,z]);for(let z=1;z<=4;z++)B.push([x,z]);}const key=c=>c[0]+','+c[1];const T={};
  for(const c of A){const k=key(c);if(['4,11','4,10','4,9'].includes(k)){T[k]='N';continue;}const v=r();T[k]=v<0.24?'S U':v<0.44?'J U':'N';}
  for(const c of B){const v=r();T[key(c)]=v<0.36?'S U':v<0.50?'J U':'N';}
  const ex=pick(r,[1,2,3,4,5,6,7]);T[ex+',1']='E U';const fa=A.filter(c=>T[key(c)]==='N'&&!['4,11','4,10'].includes(key(c))),fb=B.filter(c=>T[key(c)]==='N');if(fa.length<3||fb.length<4)return null;
  const ka=pick(r,fa);T[key(ka)]='NI KU';const kb=[];for(let t=0;t<60&&kb.length<2;t++){const c=pick(r,fb);if(kb.every(k=>far(k,c)))kb.push(c);}if(kb.length<2)return null;for(const c of kb)T[key(c)]='NI KU';
  return {l:{name:'Two decks',w:9,d:13,h:4,start:[4,2,11],time:180,tier:'F'},blocks:[...A.map(([x,z])=>[x,2,z,T[key([x,z])]]),...B.map(([x,z])=>[x,1,z,T[key([x,z])]])]};}
if(require.main===module){const out=[
  ['needle',search(5000,needle,m=>m.flights>=3&&m.moves<=60?4*m.flights+0.3*m.moves:null,401)],
  ['twodecks',search(5000,twodecks,m=>m.flights>=4&&m.moves<=70?4*m.flights+0.3*m.moves:null,409)]];
  for(const [k,v] of out){if(!v){console.log('// '+k+': nothing found');continue;}console.log('// '+k+': '+JSON.stringify(v.m));console.log('L.'+k+'='+JSON.stringify(v.l)+';');}}
