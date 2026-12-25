// Discrete+timed re-implementation of the ball rules (from Ball.cpp / blocks / enemies) used to prove levels are finishable.
const {parse}=require('./jbmap.js');
const V=[[0,0,-1],[0,0,1],[1,0,0],[-1,0,0],[0,1,0],[0,-1,0]],OPP=[1,0,3,2,5,4],DCH='NSEWUD',G=9.81,SPD=1.2,R=0.2;
const add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k];
const K=p=>p[0]+','+p[1]+','+p[2];
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
function crossIdx(a,b){const A=V[a],B=V[b];const c=[A[1]*B[2]-A[2]*B[1],A[2]*B[0]-A[0]*B[2],A[0]*B[1]-A[1]*B[0]];return V.findIndex(v=>v[0]===c[0]&&v[1]===c[1]&&v[2]===c[2]);}
const center=(p,s)=>add(p,V[s],0.5+R);
function build(m){
  const W={w:m.w,d:m.d,h:m.h,start:m.start,time:m.time,blocks:new Map(),items:[],sharps:[],lasers:[],thorns:[],darks:[],tele:new Map(),nKeys:0,brittle:[],ghostPeriods:[],warn:[]};
  const firstTele={};
  for(const k of m.order){const b=m.blocks.get(k);const B={typ:b.typ,pos:b.pos,key:k,prop:b.prop,specials:[],faces:null,period:0,bi:-1};
    if(b.typ==='S'||b.typ==='J')B.faces=[...DCH].map(c=>b.prop.includes(c));
    if(b.typ==='E')B.exitDir=DCH.indexOf(b.prop[0]);
    if(b.typ==='G'){B.period=parseFloat(b.prop);if(!W.ghostPeriods.includes(B.period))W.ghostPeriods.push(B.period);}
    if(b.typ==='B'){B.bi=W.brittle.length;W.brittle.push(k);}
    if(b.typ==='S')B.faces.forEach((f,i)=>{if(f)W.sharps.push({pos:b.pos,dir:i});});
    if(b.words.I){let t=null;for(const c of b.words.I){if('IKC'.includes(c))t=c;else{const dir=DCH.indexOf(c);if(dir<0||!t){W.warn.push('bad item word '+b.words.I+' @'+k);continue;}
      const it={type:t,dir,block:k,pos:add(b.pos,V[dir],0.755),idx:W.items.length};if(t==='K')it.kbit=1<<(W.nKeys++);if(t==='C')it.cbit=(W.nClocks=(W.nClocks||0)+1)-1;W.items.push(it);}}}
    if(b.words.E){const parts=b.words.E.match(/[LTZ][^LTZ]*/g)||[];if(parts.join('')!==b.words.E)throw new Error('bad enemy word '+b.words.E);
      for(const e of parts){const dir=DCH.indexOf(e[1]);if(dir<0)throw new Error('bad enemy '+e);
        if(e[0]==='L'){if(!'RGBY'.includes(e[2])||!'YN'.includes(e[3])||!/^\d+$/.test(e.slice(4)))throw new Error('bad laser '+e);W.lasers.push({pos:add(b.pos,V[dir],0.55),dir,color:'RGBY'.indexOf(e[2]),on:e[3]==='Y',len:+e.slice(4)});}
        else{const mv=DCH.indexOf(e[2]);if(mv<0||!/^\d+$/.test(e.slice(3)))throw new Error('bad enemy '+e);(e[0]==='T'?W.thorns:W.darks).push({base:add(b.pos,V[dir],e[0]==='T'?0.6:0.7),dir,mv,len:+e.slice(3)});}}}
    if(b.words.S){const w=b.words.S;if(w.length%4)throw new Error('bad special word '+w);
      for(let i=0;i<w.length;i+=4){const type=w[i],color='RGBY'.indexOf(w[i+1]),dir=DCH.indexOf(w[i+2]);if(!'ST'.includes(type)||color<0||dir<0)throw new Error('bad special '+w);
        if(w[i+2]==='S')W.warn.push('special on South face is mis-parsed by the game: '+w+' @'+k);
        const sp={type,color,dir,on:w[i+3]==='Y'};B.specials.push(sp);
        if(type==='T'){const id=k+'|'+dir;if(firstTele[color]===undefined)firstTele[color]={id,key:k,dir};else{const a=firstTele[color];W.tele.set(a.id,{key:k,dir});W.tele.set(id,{key:a.key,dir:a.dir});}}}}
    W.blocks.set(k,B);}
  if(W.brittle.length>30)throw new Error('too many brittle');
  return W;}
const evalX=(tau,D,T)=>{const v=2*D/(T*T);return tau<T?v*T*tau-v*tau*tau/2:D;};
const evalT=(x,D,T)=>{const v=2*D/(T*T);const disc=v*v*T*T-2*v*x;return (v*T-Math.sqrt(Math.max(0,disc)))/v;};
function darkPos(e,t){const T=2*3.2/G;const n=Math.floor(t/T),tc=t-n*T;const trav=evalX(tc,2,T)+n*2,y=3.2*tc-G*tc*tc/2;const nb=Math.floor(trav/2+1e-9),rem=trav-2*nb;
  const mp=(Math.floor(nb/e.len)%2===0)?(nb%e.len)*2+rem:e.len*2-((nb%e.len)*2+rem);return add(add(e.base,V[e.dir],y),V[e.mv],mp);}
const thornPos=(e,t)=>add(e.base,V[e.mv],e.len*(1-Math.cos(Math.PI*t))/2);
// env: {timed:bool, ghostOn(period,t), margin}
// The game casts the position to unsigned int: between -1 and 0 it gives 0, so a ball passing at -1 lands on a block at 0.
// Below -1 the result matches no block. trueCell=false gives the geometric cell instead (to find the levels the cast affects).
const mode={trueCell:true};
const cell=v=>{const w=v+0.5;if(!mode.trueCell)return Math.floor(w);return w<=-1?-999:Math.trunc(w)+0;};
function makeSim(W){
  const allKeys=(1<<W.nKeys)-1;
  function exists(st,k,t,env){const b=W.blocks.get(k);if(!b)return false;if(b.bi>=0&&(st.gone>>b.bi&1))return false;if(b.typ==='G')return env.ghostOn(b.period,t);return true;}
  function hazard(st,c,jumping,t,env){const m=env.margin||0;
    const ss=(jumping?0.31:0.6)+m;
    for(const s of W.sharps){let ok=true;for(let a=0;a<3;a++){let lo=s.pos[a]-0.5,hi=s.pos[a]+0.5;const dv=V[s.dir][a];if(dv<0)lo-=ss;else if(dv>0)hi+=ss;if(!(c[a]>lo&&c[a]<hi)){ok=false;break;}}if(ok)return 'sharp';}
    for(const L of W.lasers){if(L.on===!!(st.sw>>L.color&1))continue;let hit=true;for(let a=0;a<3;a++){const dv=V[L.dir][a];let lo=L.pos[a]-0.2-(dv<0?L.len:0),hi=L.pos[a]+0.2+(dv>0?L.len:0);if(!(c[a]-R-m<hi&&c[a]+R+m>lo)){hit=false;break;}}if(hit)return 'laser';}
    if(env.timed){for(const e of W.thorns)if(dist(c,thornPos(e,t))<R+0.1+m)return 'thorn';for(const e of W.darks)if(dist(c,darkPos(e,t))<R+0.2+m)return 'dark';}
    if(c[0]<-5||c[0]>W.w+5||c[1]<-5||c[1]>W.h+5||c[2]<-5||c[2]>W.d+5)return 'out';
    return null;}
  function sample(ctx,c,jumping){const st=ctx.st;const hz=hazard(st,c,jumping,ctx.t,ctx.env);if(hz){ctx.dead=hz;return false;}
    const r=R+(jumping?0.15:0.3);for(const it of W.items){if(ctx.got.has(it.idx))continue;if(it.type==='K'&&(st.keys&it.kbit))continue;if(it.type==='C'&&ctx.env.race&&((st.clk||0)>>it.cbit&1))continue;if(dist(c,it.pos)<r){ctx.got.add(it.idx);if(it.type==='K')st.keys|=it.kbit;if(it.type==='C'&&ctx.env.race)st.clk=(st.clk||0)|(1<<it.cbit);}}
    return true;}
  const ex=(ctx,p)=>exists(ctx.st,K(p),ctx.t,ctx.env);
  function leave(ctx){const st=ctx.st;if(st.bt>=0){const b=W.blocks.get(K(st.p));st.gone|=1<<b.bi;st.bt=-1;}st.ice=false;}
  function cool(ctx,dur){ctx.st.burn=Math.max(0,ctx.st.burn-dur*100/3);}
  function rest(ctx,dur){ // stay in place for dur seconds
    const c=center(ctx.st.p,ctx.st.s);const n=Math.max(1,Math.round(dur/0.025));for(let i=0;i<n;i++){ctx.t+=dur/n;if(!sample(ctx,c,false))return false;}return true;}
  function forward(ctx){const st=ctx.st,{p,s,l}=st;const c0=center(p,s);const above=add(add(p,V[l]),V[s]),front=add(p,V[l]);let segs,np=p,ns=s,nl=l;
    if(ex(ctx,above)){segs=[[V[l],0.3],[V[s],0.3]];np=above;ns=OPP[l];nl=s;}
    else if(ex(ctx,front)){segs=[[V[l],0.5],[V[l],0.5]];np=front;}
    else{segs=[[V[l],0.7],[V[OPP[s]],0.7]];ns=l;nl=OPP[s];}
    const same=K(np)===K(p);const n=10;
    for(let i=1;i<=n;i++){ctx.t+=0.25/n;const f=i/n;let c=add(c0,segs[0][0],segs[0][1]*Math.min(1,f*2));c=add(c,segs[1][0],segs[1][1]*Math.max(0,f*2-1));if(!sample(ctx,c,false))return;}
    cool(ctx,0.25);
    // rolling round a brittle block does not renew its 0.6 s: once they are over the ball falls from the face it is on
    let over=false;if(same){if(st.bt>=0){st.bt-=25;if(st.bt<=0){st.bt=0;over=true;}}st.ice=false;}else leave(ctx);
    st.p=np;st.s=ns;st.l=nl;if(over){fall(ctx);return;}arrive(ctx);}
  function jump(ctx,long){const st=ctx.st,{p,s,l}=st;const D=long?3:2,v0y=long?4.2:3.2,T=2*v0y/G;
    const up=add(p,V[s]);const n=ex(ctx,add(up,V[l])),bh=ex(ctx,add(up,V[l],-1));if(n&&bh)return false;
    let shock=null;if(n)shock=0.3;else if(ex(ctx,add(up,V[l],2)))shock=1.3;else if(long&&ex(ctx,add(up,V[l],3)))shock=2.3;
    let t1,t2;if(shock!==null){t1=evalT(shock,D,T);t2=evalT(shock+2*R,D,T);}
    leave(ctx);const dt=1/90;const t0=ctx.t;
    for(let k=1;;k++){const tr=k*dt,tau=tr*SPD;ctx.t=t0+tr;let x;
      if(shock===null||tau<=t1)x=evalX(tau,D,T);else x=evalX(t1,D,T)-(evalX(t2+tau-t1,D,T)-evalX(t2,D,T));
      const y=v0y*tau-G*tau*tau/2;const c=add(add(p,V[s],0.5+R+y),V[l],x);
      if(!sample(ctx,c,true))return true;
      if(tau>3.2/G){const u=add(add(p,V[s],0.5+y),V[l],x).map(cell);
        if(ex(ctx,u)){cool(ctx,tr);st.p=u;arrive(ctx);return true;}}
      if(tr>8){ctx.dead='out';return true;}}}
  function fall(ctx){const st=ctx.st,{p,s}=st;leave(ctx);const dt=1/90,t0=ctx.t;
    for(let k=1;;k++){const tr=k*dt,tau=tr*SPD;ctx.t=t0+tr;const y=-G*tau*tau/2;const c=add(p,V[s],0.5+R+y);if(!sample(ctx,c,true))return;
      const u=add(p,V[s],0.5+y).map(cell);if(K(u)!==K(p)&&ex(ctx,u)){cool(ctx,tr);st.p=u;arrive(ctx);return;}
      if(K(u)===K(p)&&k>3&&ex(ctx,u)){ /* block came back under us (ghost) */ arrive(ctx);return;}
      if(tr>8){ctx.dead='out';return;}}}
  function arrive(ctx){const st=ctx.st;if(++ctx.depth>40){ctx.dead='loop';return;}
    const b=W.blocks.get(K(st.p));st.ice=false;
    if(!sample(ctx,center(st.p,st.s),false))return;
    let tele=null;
    if(b.typ!=='E')for(const sp of b.specials){if(sp.dir!==st.s)continue;if(sp.type==='S')st.sw^=1<<sp.color;else if(sp.on!==!!(st.sw>>sp.color&1)){const d=W.tele.get(b.key+'|'+sp.dir);if(d)tele={d,color:sp.color};}}
    if(b.typ==='E'){if(st.keys===allKeys&&st.s===b.exitDir){ctx.win=true;return;}}
    else if(b.typ==='J'&&b.faces[st.s]){if(jump(ctx,true))return;}
    else if(b.typ==='F'){st.burn+=40;if(st.burn>100){ctx.dead='burn';return;}st.onFire=true;}
    else if(b.typ==='B'){if(st.bt<0)st.bt=60;}
    else if(b.typ==='I'){st.ice=true;st.burn=0;tele=null;}
    if(tele){if(!rest(ctx,0.5))return;leave(ctx);const nd=tele.d.dir;const np=W.blocks.get(tele.d.key).pos;
      if(st.s!==nd){if(nd<2){ctx.dead='teleN';return;}st.l=0;}st.p=np;st.s=nd;if(!rest(ctx,0.5))return;}
    if(!ex(ctx,st.p))fall(ctx);}
  // action: F L R J W ; returns ctx or null if not applicable
  function step(st0,act,t,env){const st={...st0};const ctx={st,t,env,dead:null,win:false,got:new Set(),depth:0};
    const b=W.blocks.get(K(st.p));const onFire=b.typ==='F';
    if(act==='W'){ // wait: brittle fall, ghost drop, or cooldown
      if(st.bt>=0){if(!rest(ctx,Math.max(0.01,st.bt/100)))return ctx;fall(ctx);return ctx;}
      if(b.typ==='G'&&!env.timed){fall(ctx);return ctx;}
      if(st.burn>0&&!onFire&&!st.ice){const d=st.burn*3/100;if(!rest(ctx,d))return ctx;st.burn=0;return ctx;}
      return null;}
    if(act==='P'){ // pause 0.1 s on a brittle block, to cool down before it falls (opt in with actions:'FLRJWP')
      if(st.bt<0||!(st.burn>0))return null;if(!rest(ctx,0.1))return ctx;cool(ctx,0.1);st.bt-=10;if(st.bt<=0){st.bt=0;fall(ctx);}return ctx;}
    const react=env.react||0;
    if(st.bt>=0){st.bt-=react*100;if(st.bt<=0)return null;}
    if(onFire&&st.burnOn){st.burn+=react*100/3;if(st.burn>100)return null;}
    if(st.ice){if(act==='F'){if(!rest(ctx,0.2))return ctx;if(st.bt>=0)st.bt-=20;forward(ctx);return ctx;}
      if(act==='J'){if(!jump(ctx,false))return null;return ctx;}return null;}
    if(act==='F'){forward(ctx);return ctx;}
    if(act==='J'){if(!jump(ctx,false))return null;return ctx;}
    if(act==='L'||act==='R'){st.l=act==='L'?crossIdx(st.s,st.l):crossIdx(st.l,st.s);if(!rest(ctx,0.3))return ctx;
      if(onFire&&st.burnOn){st.burn+=10;if(st.burn>100){ctx.dead='burn';return ctx;}}else cool(ctx,0.3);
      if(st.bt>=0){st.bt-=30;if(st.bt<=0){st.bt=0;/* still brittle: gone when left */fall(ctx);}}return ctx;}
    return null;}
  return {step,exists,hazard,allKeys};}
const skey=st=>K(st.p)+'|'+st.s+st.l+'|'+st.keys+'|'+st.gone+'|'+st.sw+'|'+(st.ice?1:0)+'|'+(st.clk||0);
const fullkey=st=>skey(st)+'|'+Math.round(st.burn)+'|'+(st.bt<0?-1:Math.round(st.bt));
class Heap{constructor(){this.a=[];}push(x){const a=this.a;a.push(x);let i=a.length-1;while(i>0){const p=(i-1)>>1;if(a[p].t<=a[i].t)break;[a[p],a[i]]=[a[i],a[p]];i=p;}}
  pop(){const a=this.a,r=a[0],l=a.pop();if(a.length){a[0]=l;let i=0;for(;;){let c=2*i+1;if(c>=a.length)break;if(c+1<a.length&&a[c+1].t<a[c].t)c++;if(a[i].t<=a[c].t)break;[a[i],a[c]]=[a[c],a[i]];i=c;}}return r;}
  get size(){return this.a.length;}}
function fixBurnOn(st,W){const b=W.blocks.get(K(st.p));if(st.onFire)st.burnOn=true;else if(b.typ!=='F')st.burnOn=false;delete st.onFire;/* turning on fire keeps heating */}
function solve(W,opt={}){const sim=makeSim(W);const cap=opt.cap||400000;
  const gp=W.ghostPeriods;const combos=[];const ng=Math.min(gp.length,4);for(let c=0;c<(1<<ng);c++)combos.push(c);
  const bits=x=>{let n=0;for(;x;x>>=1)n+=x&1;return n;};const budget=st=>W.time+30*bits(st.clk||0);
  const envs=combos.map(c=>({timed:false,race:!!opt.race,react:opt.react===undefined?0.1:opt.react,ghostOn:(per)=>{const i=Math.min(gp.indexOf(per),ng-1);return !!(c>>i&1);}}));
  const init={p:W.start,s:4,l:0,keys:0,gone:0,sw:0,burn:0,bt:-1,ice:false,burnOn:false};
  if(!W.blocks.has(K(W.start)))return {err:'start not on a block'};
  const seen=new Map();const heap=new Heap();heap.push({t:0,st:init,prev:null,act:null});const got=new Set();let win=null,n=0;const deaths={};const preds=new Map();const winners=new Set();
  while(heap.size){const node=heap.pop();const fk=fullkey(node.st);if(seen.has(fk))continue;seen.set(fk,node);if(++n>cap)break;
    const here=W.blocks.get(K(node.st.p));
    for(const env of envs){ if(here.typ==='G'&&!env.ghostOn(here.period))continue;
      for(const act of (opt.actions||'FLRJW')){const r=sim.step(node.st,act,0,env);if(!r)continue;for(const g of r.got)got.add(g);
        if(r.dead){deaths[r.dead]=(deaths[r.dead]||0)+1;continue;}
        const nn={t:node.t+r.t+(opt.pad||0),st:r.st,prev:node,act};if(opt.race&&nn.t>budget(node.st)*(opt.raceSlack||1))continue;
        if(r.win){winners.add(fk);if(!win||nn.t<win.t)win=nn;continue;}
        fixBurnOn(r.st,W);{const ck=fullkey(r.st);if(opt.graph){let a=preds.get(ck);if(!a)preds.set(ck,a=[]);a.push(fk);}if(!seen.has(ck))heap.push(nn);}}}
    if(win&&opt.stopAtWin&&heap.size&&heap.a[0].t>win.t)break;}
  const res={states:n,capped:n>cap,got,deaths};
  if(opt.graph&&n<=cap){const ok=new Set(winners);const q=[...winners];while(q.length){const k=q.pop();for(const p of preds.get(k)||[])if(!ok.has(p)){ok.add(p);q.push(p);}}
    // faces the ball can stand on in a state from which the level can still be finished: safe places for an item
    res.okFaces=new Map();for(const [k,node] of seen)if(ok.has(k)){const f=K(node.st.p)+'|'+node.st.s;if(!res.okFaces.has(f)||res.okFaces.get(f)>node.t)res.okFaces.set(f,node.t);}
    const dead=[];for(const [k,node] of seen)if(!ok.has(k))dead.push(node);res.deadEnds=dead.length;res.deadSample=dead.slice(0,400).map(d=>d.st);res.deadNodes=dead.slice(0,400);}
  if(win){const path=[];for(let x=win;x.prev;x=x.prev)path.unshift({act:x.act,st:x.st,t:x.t});res.path=path;res.time=win.t;}
  return res;}
// timed replay of a discrete path with real ghost/enemy timing; waits allowed.
function replay(W,path,opt={}){const sim=makeSim(W);const tick=0.05,limit=opt.limit||W.time;
  const bits=x=>{let n=0;for(;x;x>>=1)n+=x&1;return n;};const env={timed:true,race:!!opt.race,react:0,margin:opt.margin===undefined?0.04:opt.margin,ghostOn:(per,t)=>Math.floor(t/per+1e-9)%2===0};
  const init={p:W.start,s:4,l:0,keys:0,gone:0,sw:0,burn:0,bt:-1,ice:false,burnOn:false};
  const q=[{i:0,t:0,st:init}];const seen=new Set();let best=null,maxI=0,qi=0;const clocks=new Set();
  const vk=n=>n.i+'|'+Math.round(n.t/tick)+'|'+Math.round(n.st.burn/5)+'|'+(n.st.bt<0?-1:Math.round(n.st.bt/5));
  // BFS in time order (bucket queue via sort on insert is costly; use heap)
  const heap=new Heap();heap.push(q[0]);
  while(heap.size){const n=heap.pop();const k=vk(n);if(seen.has(k))continue;seen.add(k);if(n.t>(opt.race?W.time+30*bits(n.st.clk||0):limit))continue;if(n.i>maxI)maxI=n.i;
    if(n.i===path.length){best=n;break;}
    const want=path[n.i];
    // try the action now
    if(want.act==='W'&&n.st.bt<0&&W.blocks.get(K(n.st.p)).typ!=='G'){heap.push({i:n.i+1,t:n.t,st:n.st});} // cooldown: covered by free waits
    else if(want.act!=='W'||n.st.bt>=0){const r=sim.step(n.st,want.act,n.t,env);
      if(r&&!r.dead&&(r.win?n.i===path.length-1:skey(r.st)===skey(want.st))){fixBurnOn(r.st,W);heap.push({i:n.i+1,t:r.t,st:r.st,win:r.win});}}
    // wait one tick
    {const st={...n.st};const b=W.blocks.get(K(st.p));if(st.ice)continue;
      const ctx={st,t:n.t,env};const c=center(st.p,st.s);let dead=false;for(let j=1;j<=2;j++){if(sim.hazard(st,c,false,n.t+tick*j/2,env)){dead=true;break;}}if(dead)continue;
      if(b.typ==='F'&&st.burnOn){st.burn+=tick*100/3;if(st.burn>100)continue;}else st.burn=Math.max(0,st.burn-tick*100/3);
      if(st.bt>=0){st.bt-=tick*100;if(st.bt<=0)continue;}
      if(!sim.exists(st,K(st.p),n.t+tick,env)){ // ghost vanished: forced fall; only ok if path expects W-drop
        if(want.act==='W'){const r=sim.step({...st,bt:1},'W',n.t+tick,env); /* reuse fall */ }
        const ctx2={st:{...st},t:n.t+tick,env,dead:null,win:false,got:new Set(),depth:0};
        if(want.act==='W'){const s2={...st};const r=fallOnly(sim,W,s2,n.t+tick,env);if(r&&!r.dead&&skey(r.st)===skey(want.st)){fixBurnOn(r.st,W);heap.push({i:n.i+1,t:r.t,st:r.st});}}
        continue;}
      heap.push({i:n.i,t:n.t+tick,st});}}
  return best?{ok:true,time:best.t}:{ok:false,reached:maxI,of:path.length};}
function fallOnly(sim,W,st,t,env){ // emulate fall via a fake brittle-less wait: use step 'W' with bt trick is unsafe; do it by marking ghost path
  const env2={...env,timed:false,margin:env.margin,ghostOn:env.ghostOn};const r=sim.step(st,'W',t,{...env,timed:false,_t:true,ghostOn:(per,tt)=>env.ghostOn(per,tt)});return r;}
function load(text){let m;try{m=parse(text);}catch(e){const tk=text.split(/\s+/).filter(Boolean);for(let i=0;i<400;i++){tk.pop();try{m=parse(tk.join(' '));break;}catch(e2){}}if(!m)throw e;}return build(m);}
module.exports={mode,load,build,solve,replay,makeSim,K,V,DCH};
if(require.main===module){const fs=require('fs');const dir=process.argv[2];const from=+process.argv[3]||1,to=+process.argv[4]||120;
  for(let i=from;i<=to;i++){const W=load(fs.readFileSync(`${dir}/map${i}Uncompress.txt`,'utf8'));const t0=Date.now();const r=solve(W,{cap:+process.argv[5]||150000});
    const coins=W.items.filter(x=>x.type!=='K');const missing=coins.filter(x=>!r.got.has(x.idx)).length;let rp='';
    if(r.path){const x=replay(W,r.path,{limit:W.time+60});rp=x.ok?`replay ${x.time.toFixed(1)}s`:`REPLAY FAIL at ${x.reached}/${x.of}`;}
    console.log(String(i).padStart(3),r.path?`OK   ${r.time.toFixed(1)}s/${W.time}s moves ${r.path.length}`.padEnd(30):('UNSOLVED '+JSON.stringify(r.deaths)).padEnd(30),rp.padEnd(24),`states ${r.states}${r.capped?' CAP':''}`,missing?`unreach items ${missing}/${coins.length}`:'',W.warn.length?'warn:'+W.warn.length:'',`${Date.now()-t0}ms`);}}
