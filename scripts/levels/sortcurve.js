// How close can the order get to the target line? Moves only new levels without a hint; never before their mechanics are introduced,
// never inside a run of teaching levels, and keeps the orders decided with the author. Prints a proposal, changes nothing.
const fs=require('fs');const S=require('./sim.js');const C=require('./campaign_resolved.json'),B=require('./base_difficulty.json'),SC=require('./chart_scores.json');
const f=(o,id)=>{for(const [k,v] of Object.entries(o)){if(k===id)return v;if(v&&typeof v==='object'&&!Array.isArray(v)){const r=f(v,id);if(r)return r;}}};
const L=C.map(e=>{const W=S.load(fs.readFileSync(`../../maps/map${e.level}Uncompress.txt`,'utf8'));const m=new Set([...W.blocks.values()].map(b=>b.typ).filter(t=>'JBFIG'.includes(t)));if(W.lasers.length)m.add('las');if(W.thorns.length)m.add('th');if(W.darks.length)m.add('dk');if(W.tele.size)m.add('tel');
 return {id:e.new||'B'+e.base,base:e.base,d:e.new?f(SC,e.new)[0]:B.find(x=>x.level===e.base).score,tut:!!(e.tut&&e.tut!=='None'),m:[...m]};});
const line=i=>4+0.25*(i+1);const N=L.length;
const cost=(o,a=0,b=N)=>{let c=0;for(let i=a;i<b;i++){let s=0,n=0;for(let j=Math.max(0,i-4);j<=Math.min(N-1,i+4);j++){s+=o[j].d;n++;}c+=(s/n-line(i))**2;}return c/(b-a);};
const intro={};L.forEach((x,i)=>{if(x.base)for(const m of x.m)if(!(m in intro))intro[m]=x.id;});console.log('introduced by',JSON.stringify(intro));
const pairs=[['corkscrew','cannon'],['B68','rails'],['B40','everyway'],['tower','trips'],['B57','needle']];
const locked=new Set(['twodecks','slowburn','flashpoint']);
// teaching run: from an introducing level through the next five levels nothing new is inserted
const runs=[];L.forEach((x,i)=>{if(x.base&&Object.values(intro).includes(x.id))runs.push(L.slice(i,i+6).map(y=>y.id));});
const ok=o=>{const p=new Map(o.map((x,i)=>[x.id,i]));for(const x of o)if(!x.base)for(const m of x.m)if(intro[m]&&p.get(x.id)<p.get(intro[m]))return false;
 for(const [a,b] of pairs)if(p.get(a)>p.get(b))return false;if(p.get('twodecks')+1!==p.get('B27')||p.get('slowburn')+1!==p.get('flashpoint'))return false;
 for(const r of runs)if(p.get(r[5])-p.get(r[0])!==5)return false;return true;};
let o=[...L];console.log('valid start',ok(o),'| mean squared gap: all',cost(o).toFixed(1),'| 121-289',cost(o,0,169).toFixed(1),'| 326-338',cost(o,205,N).toFixed(1));
let moved=0;const log=[];
for(let round=0;round<14;round++){let best=null;const c0=cost(o);for(let i=45;i<N;i++){const x=o[i];if(x.base||x.tut||locked.has(x.id))continue;const r=o.filter((_,k)=>k!==i);for(let j=45;j<N;j++){if(j===i)continue;const q=[...r.slice(0,j),x,...r.slice(j)];const c=cost(q);if(c<c0-0.15&&(!best||c<best.c)&&ok(q))best={c,q,s:`${x.id} (${x.d}) ${121+i} -> ${121+j}`};}}
 if(!best)break;o=best.q;log.push(best.s+' gap '+best.c.toFixed(1));}
console.log(log.join('\n'));console.log('after: all',cost(o).toFixed(1),'| 121-289',cost(o,0,169).toFixed(1));
const slope=(100-4)/N;const c2=L.reduce((c,_,i)=>{const a=L.slice(Math.max(0,i-4),i+5);const m=a.reduce((s,x)=>s+x.d,0)/a.length;return c+(m-(4+slope*(i+1)))**2;},0)/N;console.log('with a line ending at 100 on level 338:',c2.toFixed(1));
