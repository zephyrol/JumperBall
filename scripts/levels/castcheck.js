// Levels where the unsigned cast of the game changes something: compares every reachable move with and without it.
// node castcheck.js <from> <to> [mapsDir]
const S=require('./sim.js'),fs=require('fs');const [,,a,b,dir='../../maps']=process.argv;
const names=require('./campaign_resolved.json');
for(let n=+a;n<=+b;n++){const text=fs.readFileSync(dir+'/map'+n+'Uncompress.txt','utf8');const e=names.find(x=>x.level===n)||{};let W;try{W=S.load(text);}catch(x){console.log(n,'load',x.message);continue;}
 if(![...W.blocks.values()].some(x=>x.pos.includes(0)))continue;
 const run=t=>{S.mode.trueCell=t;const sim=S.makeSim(W),env={timed:false,react:0.1,ghostOn:()=>true};
  const key=s=>JSON.stringify([s.p,s.s,s.l,s.keys,s.gone,s.sw,s.ice]);const seen=new Map();const q=[{p:W.start,s:4,l:0,keys:0,gone:0,sw:0,burn:0,bt:-1,ice:false,burnOn:false}];
  while(q.length&&seen.size<4000){const st=q.pop();const k=key(st);if(seen.has(k))continue;const o={};seen.set(k,o);for(const act of 'FLRJW'){const r=sim.step(st,act,0,env);if(!r)continue;o[act]=r.dead?'dead':r.win?'win':r.st.p+'|'+r.st.s;if(!r.dead&&!r.win)q.push(r.st);}}return seen;};
 const g=run(false),t=run(true);let diff=0,ex='';for(const [k,o] of t){const h=g.get(k);if(!h)continue;for(const x in o)if(o[x]!==h[x]){diff++;if(!ex)ex=k+' '+x+': '+h[x]+' => '+o[x];}}
 if(!diff)continue;S.mode.trueCell=true;const r=S.solve(W,{cap:40000,react:0.1,stopAtWin:true});
 console.log(n,e.new||('base '+e.base),'| moves changed',diff,'|',r.path?'solvable '+r.path.length:(r.capped?'not settled':'IMPOSSIBLE'),'|',ex);}
