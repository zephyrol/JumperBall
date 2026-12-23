// Generators for the planning levels of batch 4: random layouts are solved and the one with the longest
// forced route is kept ("generate and test"). Deterministic: a fixed seed per level.
// Usage: node gen11.js   -> prints the chosen definitions (pasted into levels11.js)
const S=require('./sim.js');
function raw(l,blocks){const g=new Map();for(const [x,y,z,t] of blocks)g.set(x+','+y+','+z,t);let o=`${l.w} ${l.d} ${l.h}\n${l.start[0]} ${l.start[2]} ${l.start[1]}\n${l.time}\n`;for(let y=0;y<l.h;y++){o+='\n';for(let z=0;z<l.d;z++){const cells=[],toks=[];for(let x=0;x<l.w;x++){const t=g.get(x+','+y+','+z);cells.push(t?'X':'.');if(t)toks.push(t);}o+=cells.join(' ')+(toks.length?' '+toks.join(' '):'')+'\n';}}return o;}
const rails=require('./levels3.js')._rails;
function rng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const pick=(r,a)=>a[Math.floor(r()*a.length)];
function measure(l){let W;try{W=S.load(raw(l,l.blocks));}catch(e){return null;}const r=S.solve(W,{cap:60000,graph:true});if(!r.path||r.capped)return null;
  const items=W.items.filter(x=>x.type!=='K');if(items.some(x=>!r.got.has(x.idx)))return null;
  const calm=(r.deadSample||[]).length;const faces=r.path.map(p=>p.st.s);let flips=0;for(let i=1;i<faces.length;i++)if(faces[i]!==faces[i-1])flips++;
  return {moves:r.path.length,jumps:r.path.filter(p=>p.act==='J').length,flips,dead:r.deadEnds||0,time:r.time};}
function best(n,make,score,seed){const r=rng(seed);let top=null;for(let i=0;i<n;i++){const l=make(r);if(!l)continue;const m=measure(l);if(!m)continue;const s=score(m,l);if(s===null)continue;if(!top||s>top.s)top={s,l,m};}return top;}
// ---- Minefield: railed 5x5 floor, spiked tops, three keys, exit in the far corner
function minefield(r){const cells=[];for(let x=1;x<=5;x++)for(let z=1;z<=5;z++)cells.push([x,z]);const key=([x,z])=>x+','+z;const safe=new Set(['1,5','1,4','1,3','5,1']);
  const sp=new Set();for(const c of cells)if(!safe.has(key(c))&&r()<0.44)sp.add(key(c));const free=cells.filter(c=>!sp.has(key(c))&&!safe.has(key(c)));if(free.length<5)return null;
  const ks=new Set();while(ks.size<3)ks.add(key(pick(r,free)));
  return {name:'Minefield',w:7,d:7,h:3,start:[1,1,5],time:120,tier:'S',blocks:rails(cells.map(([x,z])=>[x,1,z,x===5&&z===1?'E U':sp.has(key([x,z]))?'S U':ks.has(key([x,z]))?'NI KU':'N']))};}
// ---- Pad maze: railed 6x6 floor with pads, spiked tops and three keys
function padmaze(r){const cells=[];for(let x=1;x<=6;x++)for(let z=1;z<=6;z++)cells.push([x,z]);const key=([x,z])=>x+','+z;const safe=new Set(['1,6','1,5','1,4','6,1']);
  const sp=new Set(),pd=new Set();for(const c of cells){if(safe.has(key(c)))continue;const v=r();if(v<0.30)sp.add(key(c));else if(v<0.44)pd.add(key(c));}
  const free=cells.filter(c=>!sp.has(key(c))&&!pd.has(key(c))&&!safe.has(key(c)));if(free.length<5||pd.size<3)return null;const ks=new Set();while(ks.size<3)ks.add(key(pick(r,free)));
  return {name:'Pad maze',w:8,d:8,h:3,start:[1,1,6],time:120,tier:'S',blocks:rails(cells.map(([x,z])=>[x,1,z,x===6&&z===1?'E U':sp.has(key([x,z]))?'S U':pd.has(key([x,z]))?'J U':ks.has(key([x,z]))?'NI KU':'N']))};}
// ---- Two-sided board: 4x5 floating board, spikes on top and underneath, three open edges to flip sides
function twosided(r){const cells=[];for(let x=1;x<=4;x++)for(let z=1;z<=5;z++)cells.push([x,z]);const key=([x,z])=>x+','+z;const edge=cells.filter(([x,z])=>x===1||x===4||z===1||z===5);
  const open=new Set();while(open.size<3)open.add(key(pick(r,edge)));const up=new Set(),dn=new Set();for(const c of cells){if(key(c)==='2,5'||key(c)==='2,4'||key(c)==='2,3')continue;if(r()<0.33)up.add(key(c));if(r()<0.33)dn.add(key(c));}
  const fu=cells.filter(c=>!up.has(key(c))&&key(c)!=='2,5'),fd=cells.filter(c=>!dn.has(key(c)));if(fu.length<4||fd.length<3)return null;const ku=key(pick(r,fu)),kd=key(pick(r,fd));let ex=key(pick(r,fu));if(ex===ku||ex===kd||ex==='2,5')return null;if(ku===kd)return null;
  const skip={};const blocks=cells.map(([x,z])=>{const k=key([x,z]);const f=(up.has(k)?'U':'')+(dn.has(k)?'D':'');let t;if(k===ex)t='E U';else if(k===ku&&!up.has(k))t=f.includes('D')?'SI KU D':'NI KU';else if(k===kd)t=up.has(k)?'SI KD U':'NI KD';else t=f?'S '+f:'N';
    if(open.has(k))skip[x+',2,'+z]='NSEW';return [x,2,z,t];});
  return {name:'Two-sided board',w:6,d:7,h:5,start:[2,2,5],time:120,tier:'F',blocks:rails(blocks,skip)};}
// ---- Corkscrew: one beam twelve long, a spike pattern on each of its four faces, keys on three faces, exit under the far end
function corkscrew(r){const blocks=[];const F=['U','D','E','W'];const kz=new Set();while(kz.size<3)kz.add(2+Math.floor(r()*9));const kf={};for(const z of kz)kf[z]=pick(r,F);if(new Set(Object.values(kf)).size<3)return null;
  for(let z=12;z>=1;z--){if(z===1){blocks.push([2,2,1,'E D']);continue;}let f='';if(z<11)for(const c of F)if(r()<0.36&&kf[z]!==c)f+=c;if(f.length===4)f=f.slice(0,3);
    blocks.push([2,2,z,kf[z]?(f?'SI K'+kf[z]+' '+f:'NI K'+kf[z]):(f?'S '+f:'N')]);}
  return {name:'Corkscrew',w:5,d:14,h:5,start:[2,2,12],time:150,tier:'F',blocks};}
module.exports={best,minefield,padmaze,twosided,corkscrew,measure};
if(require.main===module){const out={};
  const A=best(2500,minefield,m=>m.jumps>=5?m.moves+2*m.jumps:null,11);out.minefield=A;
  const B=best(2500,padmaze,(m,l)=>m.jumps+0>=2?m.moves:null,23);out.padmaze=B;
  const C=best(2500,twosided,m=>m.flips>=6?m.moves+3*m.flips:null,37);out.twosided=C;
  const D=best(2500,corkscrew,m=>m.flips>=6?m.moves+2*m.flips:null,53);out.corkscrew=D;
  for(const [k,v] of Object.entries(out)){if(!v){console.log('// '+k+': nothing found');continue;}console.log('// '+k+': '+JSON.stringify(v.m));console.log('L.'+k+'='+JSON.stringify(v.l)+';');}}
