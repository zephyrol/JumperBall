// Third pass (after the author's play): combined-principle levels. A single plane with spikes is easy; what is hard is a
// route that cannot be seen in one go. So these mix pads, spikes, wall jumps and changes of face, with a locked exit
// next to the start (the obvious direction is the wrong one).
// Usage: node gen13.js -> prints the chosen definitions.
const S=require('./sim.js');const rails=require('./levels3.js')._rails;
function raw(l,blocks){const g=new Map();for(const [x,y,z,t] of blocks)g.set(x+','+y+','+z,t);let o=`${l.w} ${l.d} ${l.h}\n${l.start[0]} ${l.start[2]} ${l.start[1]}\n${l.time}\n`;for(let y=0;y<l.h;y++){o+='\n';for(let z=0;z<l.d;z++){const c=[],t=[];for(let x=0;x<l.w;x++){const v=g.get(x+','+y+','+z);c.push(v?'X':'.');if(v)t.push(v);}o+=c.join(' ')+(t.length?' '+t.join(' '):'')+'\n';}}return o;}
function rng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const pick=(r,a)=>a[Math.floor(r()*a.length)];const far=(a,b)=>Math.max(Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1]))>=2;
function measure(l,blocks){let W;try{W=S.load(raw(l,blocks));}catch(e){return null;}const r=S.solve(W,{cap:80000,graph:true});if(!r.path||r.capped)return null;
  if(W.items.some(x=>x.type!=='K'&&!r.got.has(x.idx)))return null;let flips=0,flights=0,prev={p:[l.start[0],l.start[1],l.start[2]],s:4};const faces=new Set();
  for(const p of r.path){const d=Math.abs(p.st.p[0]-prev.p[0])+Math.abs(p.st.p[1]-prev.p[1])+Math.abs(p.st.p[2]-prev.p[2]);if(p.st.s!==prev.s)flips++;if(p.act==='F'&&d>=3)flights++;faces.add(S.DCH[p.st.s]);prev=p.st;}
  return {moves:r.path.length,jumps:r.path.filter(p=>p.act==='J').length,flips,flights,faces:[...faces].join(''),dead:r.deadEnds||0};}
function search(n,g,score,seed){const r=rng(seed);let top=null;for(let i=0;i<n;i++){const c=g(r);if(!c)continue;const b=rails(c.blocks,c.skip||{});const m=measure(c.l,b);if(!m||m.dead)continue;const s=score(m);if(s===null)continue;if(!top||s>top.s)top={s,l:Object.assign({},c.l,{blocks:b}),m};}return top;}
// ---- Flip side: a 5x5 floating board, spikes and pads on BOTH sides, three open edges, locked exit beside the start
function flipside(r){const cells=[];for(let x=1;x<=5;x++)for(let z=1;z<=5;z++)cells.push([x,z]);const key=c=>c[0]+','+c[1];const inner=([x,z])=>x>=2&&x<=4&&z>=2&&z<=4;
  const fixed=new Set(['3,5','3,4','2,5']);const edge=cells.filter(c=>!inner(c)&&!fixed.has(key(c)));const open=[];for(let t=0;t<40&&open.length<3;t++){const c=pick(r,edge);if(open.every(o=>far(o,c)))open.push(c);}if(open.length<3)return null;const ok=new Set(open.map(key));
  const T={};for(const c of cells){const k=key(c);if(fixed.has(k)||ok.has(k)){T[k]='N';continue;}const v=r();if(inner(c)&&v<0.26){T[k]='J '+pick(r,['U','D','UD']);}else if(v<0.55){T[k]='S '+pick(r,['U','D','U','D','UD']);}else T[k]='N';}
  const plain=(k,f)=>T[k]==='N'||(T[k][0]==='S'&&!T[k].slice(2).includes(f));const cand=[];for(const c of cells){const k=key(c);if(fixed.has(k)||ok.has(k)||T[k][0]==='J')continue;for(const f of ['U','D'])if(plain(k,f))cand.push([c,f]);}
  if(cand.length<6)return null;const ks=[];for(let t=0;t<60&&ks.length<3;t++){const k=pick(r,cand);if(ks.every(q=>far(q[0],k[0])))ks.push(k);}if(ks.length<3||!ks.some(k=>k[1]==='D')||!ks.some(k=>k[1]==='U'))return null;
  for(const [c,f] of ks){const k=key(c);T[k]=T[k]==='N'?'NI K'+f:'SI K'+f+' '+T[k].slice(2);}T['2,5']='E U';const skip={};for(const o of open)skip[o[0]+',2,'+o[1]]='NSEW';
  return {l:{name:'Flip side',w:7,d:7,h:5,start:[3,2,5],time:150,tier:'F'},blocks:cells.map(([x,z])=>[x,2,z,T[key([x,z])]]),skip};}
// ---- Wall of doors: a wall with spikes and pads on its front, a key on its back reached over the top, exit on top
function doorwall(r){const z=4,H=6;const blocks=[[3,1,7,'N'],[3,1,6,'N'],[3,1,5,'N']];const skip={};const key=(x,y)=>x+','+y;const T={};
  for(let x=1;x<=5;x++)for(let y=2;y<=H+1;y++){const k=key(x,y);if((x===3&&y===2)||(x===5&&y>=H-1)){T[k]='N';continue;}const v=r();T[k]=(x>=2&&x<=4&&v<0.22)?'J S':v<0.52?'S S':'N';}
  const free=[];for(let x=1;x<=5;x++)for(let y=3;y<=H+1;y++)if(T[key(x,y)]==='N'&&!(x===5&&y>=H-1))free.push([x,y]);if(free.length<5)return null;const ks=[];for(let t=0;t<40&&ks.length<2;t++){const c=pick(r,free);if(ks.every(k=>far(k,c)))ks.push(c);}if(ks.length<2)return null;
  for(const c of ks)T[key(...c)]='NI KS';
  for(let x=1;x<=5;x++)blocks.push([x,1,z,x===3?'N':'S S']);
  for(let x=1;x<=5;x++)for(let y=2;y<=H+1;y++){let t=T[key(x,y)];let sk='';if(t!=='S S')sk+='S';if(x===5&&y>=H-1){sk+='N';if(y===H-1)t='NI KN';}if(t[0]!=='J'&&sk)skip[x+','+y+','+z]=sk;blocks.push([x,y,z,t]);}
  blocks.push([1,H+2,z,'E U']);for(let x=2;x<=5;x++)blocks.push([x,H+2,z,'N']);for(let x=2;x<=5;x++)skip[x+','+(H+2)+','+z]=(x===5?'SN':'S');
  return {l:{name:'Wall of doors',w:7,d:9,h:H+4,start:[3,1,7],time:150,tier:'C'},blocks,skip};}
if(require.main===module){const out=[
  ['flipside',search(4000,flipside,m=>m.flips>=4&&m.flights>=2&&m.moves<=48?3*m.flips+4*m.flights+0.3*m.moves:null,307)],
  ['doorwall',search(4000,doorwall,m=>m.flights>=2&&m.jumps>=2&&m.moves<=44&&m.faces.includes('N')?4*m.flights+2*m.jumps+0.3*m.moves:null,311)]];
  for(const [k,v] of out){if(!v){console.log('// '+k+': nothing found');continue;}console.log('// '+k+': '+JSON.stringify(v.m));console.log('L.'+k+'='+JSON.stringify(v.l)+';');}}
