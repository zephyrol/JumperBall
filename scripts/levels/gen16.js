// Two spatial levels for the brittle section, generated: a random path of blocks that turns along all three axes
// ("knot"), with keys on faces that cannot all be seen at once. One has no brittle block; the other (the summit before
// fire) makes about a third of its blocks brittle, so the order in which the path is used up has to be planned.
// Usage: node gen16.js -> prints the chosen definitions.
const S=require('./sim.js');
function raw(l,blocks){const g=new Map();for(const [x,y,z,t] of blocks)g.set(x+','+y+','+z,t);let o=`${l.w} ${l.d} ${l.h}\n${l.start[0]} ${l.start[2]} ${l.start[1]}\n${l.time}\n`;for(let y=0;y<l.h;y++){o+='\n';for(let z=0;z<l.d;z++){const c=[],t=[];for(let x=0;x<l.w;x++){const v=g.get(x+','+y+','+z);c.push(v?'X':'.');if(v)t.push(v);}o+=c.join(' ')+(t.length?' '+t.join(' '):'')+'\n';}}return o;}
function rng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const pick=(r,a)=>a[Math.floor(r()*a.length)];const DIRS={N:[0,0,-1],S:[0,0,1],E:[1,0,0],W:[-1,0,0],U:[0,1,0],D:[0,-1,0]};const OPP={N:'S',S:'N',E:'W',W:'E',U:'D',D:'U'};
function knot(r,brittle){const n=brittle?16:15;const path=[[4,3,6]];const has=new Set(['4,3,6']);let dir='N';let seg=3;
  for(let guard=0;path.length<n&&guard<400;guard++){if(seg===0){const opts=Object.keys(DIRS).filter(d=>d!==dir&&d!==OPP[dir]);dir=pick(r,opts);seg=1+Math.floor(r()*3);}
    const p=path[path.length-1],d=DIRS[dir];const q=[p[0]+d[0],p[1]+d[1],p[2]+d[2]];const k=q.join(',');if(q[0]<1||q[0]>7||q[1]<0||q[1]>7||q[2]<1||q[2]>7||has.has(k)){seg=0;continue;}path.push(q);has.add(k);seg--;}
  if(path.length<n||has.has('4,4,6'))return null;const free=(p,f)=>!has.has((p[0]+DIRS[f][0])+','+(p[1]+DIRS[f][1])+','+(p[2]+DIRS[f][2]));
  const T=path.map(()=>'N');const last=path.length-1;const ef=Object.keys(DIRS).filter(f=>free(path[last],f));if(!ef.length)return null;T[last]='E '+pick(r,ef);
  const used=new Set([0,last]);let keys=0;for(let t=0;t<80&&keys<3;t++){const i=2+Math.floor(r()*(last-2));if(used.has(i))continue;const fs=Object.keys(DIRS).filter(f=>free(path[i],f));if(!fs.length)continue;used.add(i);T[i]='NI K'+pick(r,fs);keys++;}
  if(keys<3)return null;for(let t=0,c=0;t<40&&c<3;t++){const i=1+Math.floor(r()*(last-1));if(used.has(i))continue;const fs=Object.keys(DIRS).filter(f=>free(path[i],f));if(!fs.length)continue;used.add(i);T[i]='NI '+(c===0?'C':'I')+pick(r,fs);c++;}
  if(brittle){const idx=[];for(let i=3;i<last;i++)idx.push(i);for(let c=0;c<4&&idx.length;c++){const i=idx.splice(Math.floor(r()*idx.length),1)[0];T[i]='B'+T[i].slice(1);}}
  return {l:{name:brittle?'House of cards':'Knot',w:9,d:9,h:8,start:[4,3,6],time:brittle?180:150,tier:'F'},blocks:path.map((p,i)=>[p[0],p[1],p[2],T[i]])};}
let CAP=30000;
function measure(l,blocks){let W;try{W=S.load(raw(l,blocks));}catch(e){return null;}const r=S.solve(W,{cap:CAP,graph:true});if(!r.path||r.capped)return null;if(W.items.some(x=>x.type!=='K'&&!r.got.has(x.idx)))return null;
  let flips=0,prev=4;const bset=new Set();for(const p of r.path){if(p.st.s!==prev)flips++;prev=p.st.s;const b=W.blocks.get(S.K(p.st.p));if(b&&b.typ==='B')bset.add(S.K(p.st.p));}
  return {moves:r.path.length,jumps:r.path.filter(p=>p.act==='J').length,flips,brittleUsed:bset.size,dead:r.deadEnds||0};}
function search(n,brittle,score,seed){const r=rng(seed);let top=null,found=0;for(let i=0;i<n;i++){if(i%50===0)process.stderr.write((brittle?'cards ':'knot ')+i+'/'+n+' found '+found+'\n');const c=knot(r,brittle);if(!c)continue;const m=measure(c.l,c.blocks);if(!m)continue;const s=score(m);if(s===null)continue;found++;if(!top||s>top.s)top={s,l:Object.assign({},c.l,{blocks:c.blocks}),m};}if(top)top.m.candidates=found;return top;}
if(require.main===module){const show=(k,v)=>{if(!v){console.log('// '+k+': nothing found');return;}console.log('// '+k+': '+JSON.stringify(v.m));console.log('L.'+k+'='+JSON.stringify(v.l)+';');};
  if(process.argv[2]!=='cards')show('knot',search(2500,false,m=>m.flips>=8&&m.moves<=34&&m.dead===0?m.flips+0.2*m.moves:null,601));
  CAP=25000;show('cards',search(700,true,m=>m.flips>=8&&m.moves<=48&&m.brittleUsed>=3&&m.dead>0?m.flips+2*m.brittleUsed+0.2*m.moves:null,607));}
