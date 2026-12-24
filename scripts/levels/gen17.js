// After the author's play of the brittle batch: (1) a larger "knot" (the first one was too easy), (2) Pad maze enriched
// with a few brittle squares so it stops resembling Eye of the needle. Usage: node gen17.js [knot|padmaze]
const S=require('./sim.js');const fs=require('fs');
function raw(l,blocks){const g=new Map();for(const [x,y,z,t] of blocks)g.set(x+','+y+','+z,t);let o=`${l.w} ${l.d} ${l.h}\n${l.start[0]} ${l.start[2]} ${l.start[1]}\n${l.time}\n`;for(let y=0;y<l.h;y++){o+='\n';for(let z=0;z<l.d;z++){const c=[],t=[];for(let x=0;x<l.w;x++){const v=g.get(x+','+y+','+z);c.push(v?'X':'.');if(v)t.push(v);}o+=c.join(' ')+(t.length?' '+t.join(' '):'')+'\n';}}return o;}
function rng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const pick=(r,a)=>a[Math.floor(r()*a.length)];const DIRS={N:[0,0,-1],S:[0,0,1],E:[1,0,0],W:[-1,0,0],U:[0,1,0],D:[0,-1,0]};const OPP={N:'S',S:'N',E:'W',W:'E',U:'D',D:'U'};
function knot(r){const n=24;const path=[[5,4,8]];const has=new Set(['5,4,8']);let dir='N';let seg=3;
  for(let guard=0;path.length<n&&guard<600;guard++){if(seg===0){dir=pick(r,Object.keys(DIRS).filter(d=>d!==dir&&d!==OPP[dir]));seg=1+Math.floor(r()*3);}
    const p=path[path.length-1],d=DIRS[dir];const q=[p[0]+d[0],p[1]+d[1],p[2]+d[2]];const k=q.join(',');if(q[0]<1||q[0]>9||q[1]<0||q[1]>9||q[2]<1||q[2]>9||has.has(k)){seg=0;continue;}path.push(q);has.add(k);seg--;}
  if(path.length<n||has.has('5,5,8'))return null;const free=(p,f)=>!has.has((p[0]+DIRS[f][0])+','+(p[1]+DIRS[f][1])+','+(p[2]+DIRS[f][2]));
  const T=path.map(()=>'N');const last=path.length-1;const ef=Object.keys(DIRS).filter(f=>free(path[last],f));if(!ef.length)return null;T[last]='E '+pick(r,ef);
  const used=new Set([0,last]);let keys=0;for(let t=0;t<120&&keys<4;t++){const i=3+Math.floor(r()*(last-3));if(used.has(i)||used.has(i-1)||used.has(i+1))continue;const fsx=Object.keys(DIRS).filter(f=>free(path[i],f));if(!fsx.length)continue;used.add(i);T[i]='NI K'+pick(r,fsx);keys++;}
  if(keys<4)return null;for(let t=0,c=0;t<60&&c<4;t++){const i=1+Math.floor(r()*(last-1));if(used.has(i))continue;const fsx=Object.keys(DIRS).filter(f=>free(path[i],f));if(!fsx.length)continue;used.add(i);T[i]='NI '+(c<2?'C':'I')+pick(r,fsx);c++;}
  return {l:{name:'Knot',w:11,d:11,h:10,start:[5,4,8],time:150,tier:'F'},blocks:path.map((p,i)=>[p[0],p[1],p[2],T[i]])};}
function measure(l,blocks,opt){let W;try{W=S.load(raw(l,blocks));}catch(e){return null;}const r=S.solve(W,Object.assign({cap:40000},opt||{}));if(!r.path||r.capped)return null;if(W.items.some(x=>x.type!=='K'&&!r.got.has(x.idx)))return null;
  let flips=0,prev=4;for(const p of r.path){if(p.st.s!==prev)flips++;prev=p.st.s;}return {moves:r.path.length,jumps:r.path.filter(p=>p.act==='J').length,flips,dead:r.deadEnds||0,visited:r.path.map(p=>p.st.p.join(',')+S.DCH[p.st.s])};}
const what=process.argv[2]||'knot';
if(what==='knot'){const r=rng(701);let top=null,found=0;for(let i=0;i<1500;i++){if(i%150===0)process.stderr.write('knot '+i+'/1500 found '+found+'\n');const c=knot(r);if(!c)continue;const m=measure(c.l,c.blocks);if(!m||m.flips<14||m.moves<32||m.moves>50)continue;found++;const s=m.flips+0.2*m.moves;if(!top||s>top.s)top={s,l:Object.assign({},c.l,{blocks:c.blocks}),m};}
  if(top){const chk=measure(top.l,top.l.blocks,{graph:true});top.m.dead=chk?chk.dead:-1;}
  if(!top)console.log('// knot: nothing found');else{delete top.m.visited;top.m.candidates=found;console.log('// knot: '+JSON.stringify(top.m));console.log('L.knot='+JSON.stringify(top.l)+';');}}
else{const L=require('./levels11.js').padmaze;const base=measure(L,L.blocks);const count={};for(const v of base.visited)count[v]=(count[v]||0)+1;
  const cand=L.blocks.filter(b=>{const t=b[3].split(' ');return (t[0]==='N'||(t[0]==='S'&&!t[t.length-1].includes('U')))&&count[b.slice(0,3).join(',')+'U']===1&&!(b[0]===1&&b[2]>=4);});
  const r=rng(709);let top=null,tries=0;for(let i=0;i<40;i++){process.stderr.write('padmaze '+i+'/40\n');const ch=[];while(ch.length<3){const k=pick(r,cand);if(!ch.includes(k))ch.push(k);}const blocks=L.blocks.map(b=>ch.includes(b)?[b[0],b[1],b[2],'B']:b);
    const m=measure(L,blocks,{react:0.3});tries++;if(!m)continue;const s=m.moves+(m.moves>base.moves?5:0);if(!top||s>top.s)top={s,blocks,m,ch:ch.map(b=>b.slice(0,3).join(','))};}
  if(!top)console.log('// padmaze: nothing found among '+cand.length+' candidate squares');else{delete top.m.visited;console.log('// padmaze: '+JSON.stringify(top.m)+' brittle at '+top.ch.join(' ; ')+' (was '+base.moves+' moves)');console.log('L.padmaze='+JSON.stringify(Object.assign({},L,{blocks:top.blocks}))+';');}}
