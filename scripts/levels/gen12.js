// Second pass of the generated levels of batch 4, after the three reviews: keys spread out, no blind deaths,
// routes confined to what the player can see, a cap on length, then coins and a clock added off the route.
// Usage: node gen12.js  -> prints the chosen definitions.
const S=require('./sim.js');const rails=require('./levels3.js')._rails;
function raw(l,blocks){const g=new Map();for(const [x,y,z,t] of blocks)g.set(x+','+y+','+z,t);let o=`${l.w} ${l.d} ${l.h}\n${l.start[0]} ${l.start[2]} ${l.start[1]}\n${l.time}\n`;for(let y=0;y<l.h;y++){o+='\n';for(let z=0;z<l.d;z++){const c=[],t=[];for(let x=0;x<l.w;x++){const v=g.get(x+','+y+','+z);c.push(v?'X':'.');if(v)t.push(v);}o+=c.join(' ')+(t.length?' '+t.join(' '):'')+'\n';}}return o;}
function rng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const pick=(r,a)=>a[Math.floor(r()*a.length)];
function measure(l,blocks){let W;try{W=S.load(raw(l,blocks));}catch(e){return null;}const r=S.solve(W,{cap:60000,graph:true});if(!r.path||r.capped)return null;
  if(W.items.some(x=>x.type!=='K'&&!r.got.has(x.idx)))return null;const faces=new Set(r.path.map(p=>S.DCH[p.st.s]));let flips=0;for(let i=1;i<r.path.length;i++)if(r.path[i].st.s!==r.path[i-1].st.s)flips++;
  return {moves:r.path.length,jumps:r.path.filter(p=>p.act==='J').length,flips,faces:[...faces].join(''),dead:r.deadEnds||0,visited:new Set(r.path.map(p=>p.st.p.join(',')+S.DCH[p.st.s]))};}
// g(r) -> {l (header), blocks (before rails), skip, plain:[[x,y,z,face],...] cells that may receive an item}
function search(n,g,accept,seed){const r=rng(seed);let top=null;for(let i=0;i<n;i++){const c=g(r);if(!c)continue;const m=measure(c.l,rails(c.blocks,c.skip||{}));if(!m)continue;const s=accept(m,c);if(s===null)continue;if(!top||s>top.s)top={s,c,m};}
  if(!top)return null;const {c,m}=top;const cand=c.plain.filter(([x,y,z,f])=>!m.visited.has(x+','+y+','+z+f));let blocks=c.blocks;
  for(let t=0;t<40&&cand.length>=3;t++){const ch=[];while(ch.length<3){const k=pick(r,cand);if(!ch.includes(k))ch.push(k);}
    const b2=c.blocks.map(b=>{const i=ch.findIndex(k=>k[0]===b[0]&&k[1]===b[1]&&k[2]===b[2]);if(i<0)return b;const it=(i===0?'C':'I')+ch[i][3];const w=b[3].split(' ');return [b[0],b[1],b[2],w[0]==='N'?'NI '+it:'SI '+it+' '+w.slice(1).join(' ')];});
    const m2=measure(c.l,rails(b2,c.skip||{}));if(m2&&m2.dead===0){blocks=b2;top.m=m2;break;}}
  return {l:Object.assign({},c.l,{blocks:rails(blocks,c.skip||{})}),m:top.m};}
const far=(a,b)=>Math.max(Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1]))>=2;
function minefield(r){const cells=[];for(let x=1;x<=5;x++)for(let z=1;z<=5;z++)cells.push([x,z]);const key=c=>c[0]+','+c[1];const safe=new Set(['1,5','1,4','1,3','5,1']);
  const sp=new Set();for(const c of cells)if(!safe.has(key(c))&&r()<0.42)sp.add(key(c));const free=cells.filter(c=>!sp.has(key(c))&&!safe.has(key(c)));if(free.length<8)return null;
  const ks=[];for(let t=0;t<30&&ks.length<3;t++){const c=pick(r,free);if(ks.every(k=>far(k,c)))ks.push(c);}if(ks.length<3)return null;const kk=new Set(ks.map(key));
  const blocks=cells.map(([x,z])=>[x,1,z,x===5&&z===1?'E U':sp.has(key([x,z]))?'S U':kk.has(key([x,z]))?'NI KU':'N']);
  return {l:{name:'Minefield',w:7,d:7,h:3,start:[1,1,5],time:90,tier:'S'},blocks,plain:blocks.filter(b=>b[3]==='N'&&!(b[0]===1&&b[2]>=4)).map(b=>[b[0],b[1],b[2],'U'])};}
function twosided(r){const cells=[];for(let x=1;x<=4;x++)for(let z=1;z<=5;z++)cells.push([x,z]);const key=c=>c[0]+','+c[1];const edge=cells.filter(([x,z])=>(x===1||x===4||z===1||z===5)&&!(x===2&&z===5));
  const open=[];for(let t=0;t<40&&open.length<3;t++){const c=pick(r,edge);if(open.every(o=>far(o,c)))open.push(c);}if(open.length<3)return null;const ok=new Set(open.map(key));
  const nostart=new Set(['2,5','2,4','2,3']);const up=new Set(),dn=new Set();for(const c of cells){const k=key(c);if(ok.has(k))continue;if(!nostart.has(k)&&r()<0.36)up.add(k);if(r()<0.36)dn.add(k);}
  const fu=cells.filter(c=>!up.has(key(c))&&!nostart.has(key(c))&&!ok.has(key(c))),fd=cells.filter(c=>!dn.has(key(c))&&!ok.has(key(c)));if(fu.length<4||fd.length<3)return null;
  const ku=key(pick(r,fu)),kd=key(pick(r,fd)),ex=key(pick(r,fu));if(new Set([ku,kd,ex]).size<3)return null;const skip={};
  const blocks=cells.map(([x,z])=>{const k=key([x,z]);const f=(up.has(k)?'U':'')+(dn.has(k)?'D':'');let t;if(k===ex)t='E U';else if(k===ku)t=dn.has(k)?'SI KU D':'NI KU';else if(k===kd)t=up.has(k)?'SI KD U':'NI KD';else t=f?'S '+f:'N';if(ok.has(k))skip[x+',2,'+z]='NSEW';return [x,2,z,t];});
  return {l:{name:'Two-sided board',w:6,d:7,h:5,start:[2,2,5],time:150,tier:'F'},blocks,skip,plain:blocks.filter(b=>b[3]==='N'&&!ok.has(b[0]+','+b[2])).flatMap(b=>[[b[0],b[1],b[2],'U'],[b[0],b[1],b[2],'D']])};}
function corkscrew(r){const F=['U','D','E','W'];const kz=[];for(let t=0;t<40&&kz.length<3;t++){const z=2+Math.floor(r()*7);if(kz.every(k=>Math.abs(k-z)>=2))kz.push(z);}if(kz.length<3)return null;
  const kf={};const fs=[...F].sort(()=>r()-0.5);kz.forEach((z,i)=>kf[z]=fs[i]);const blocks=[];
  for(let z=12;z>=1;z--){if(z===1){blocks.push([2,2,1,'E D']);continue;}let f='';if(z<10)for(const c of F)if(r()<0.36&&kf[z]!==c)f+=c;if(f.length===4)f=f.slice(0,3);blocks.push([2,2,z,kf[z]?(f?'SI K'+kf[z]+' '+f:'NI K'+kf[z]):(f?'S '+f:'N')]);}
  return {l:{name:'Corkscrew',w:5,d:14,h:5,start:[2,2,12],time:150,tier:'F'},blocks,noRails:true,plain:blocks.filter(b=>b[3]==='N'&&b[2]<12).flatMap(b=>F.map(f=>[b[0],b[1],b[2],f]))};}
function climbingwall(r){const Wd=5,H=6,z=4;const blocks=[[3,1,7,'N'],[3,1,6,'N'],[3,1,5,'N']];const skip={};const key=(x,y)=>x+','+y;
  const sp=new Set();for(let x=1;x<=Wd;x++)for(let y=2;y<=H;y++){if(x===3&&y===2)continue;if(r()<0.38)sp.add(key(x,y));}
  const free=[];for(let x=1;x<=Wd;x++)for(let y=3;y<=H;y++)if(!sp.has(key(x,y)))free.push([x,y]);if(free.length<7)return null;const ks=[];for(let t=0;t<40&&ks.length<3;t++){const c=pick(r,free);if(ks.every(k=>far(k,c)))ks.push(c);}if(ks.length<3)return null;const kk=new Set(ks.map(c=>key(...c)));
  for(let x=1;x<=Wd;x++)blocks.push([x,1,z,x===3?'N':'S S']);                     // base row: spiked except under the arrival column, so nothing leads under the wall
  for(let x=1;x<=Wd;x++)for(let y=2;y<=H+1;y++){const k=key(x,y);const t=y<=H&&sp.has(k)?'S S':kk.has(k)?'NI KS':'N';blocks.push([x,y,z,t]);if(t!=='S S')skip[x+','+y+','+z]='S';}
  for(let x=1;x<=Wd;x++)blocks.push([x,H+1,z-1,x===3?'E U':'N']);
  return {l:{name:'Climbing wall',w:7,d:9,h:H+3,start:[3,1,7],time:120,tier:'C'},blocks,skip,plain:blocks.filter(b=>b[3]==='N'&&b[2]===z&&b[1]>=2&&b[1]<=H).map(b=>[b[0],b[1],b[2],'S'])};}
if(require.main===module){const R=rails;const out=[
  ['minefield',search(3000,minefield,m=>m.jumps>=5&&m.moves<=34?m.moves+2*m.jumps:null,211)],
  ['twosided',search(3000,twosided,m=>m.flips>=6&&m.moves<=40?m.moves+3*m.flips:null,223)],
  ['corkscrew',search(3000,c=>{const x=corkscrew(c);if(!x)return null;x.skip=Object.fromEntries(x.blocks.map(b=>[b[0]+','+b[1]+','+b[2],'NSEW']));return x;},m=>m.flips>=6&&m.moves<=40?m.moves+2*m.flips:null,227)],
  ['climbingwall',search(3000,climbingwall,m=>m.jumps>=4&&m.moves<=32&&!/[DNEW]/.test(m.faces)?m.moves+3*m.jumps:null,229)]];
  for(const [k,v] of out){if(!v){console.log('// '+k+': nothing found');continue;}const mm=Object.assign({},v.m);delete mm.visited;console.log('// '+k+': '+JSON.stringify(mm));console.log('L.'+k+'='+JSON.stringify(v.l)+';');}}
