// Extra coins and clocks (decor.json), added to a level definition without touching its design.
// node decor.js <id>... chooses them: only on faces the ball can reach in a state from which the level can still be finished.
const fs=require('fs'),path=require('path');const F=path.join(__dirname,'decor.json');const D='SNEWUD';
const parse=t=>{const w=t.split(' ');const h=w[0],o={type:h[0],opts:h.slice(1),words:{},rest:[]};let i=1;for(const c of o.opts)o.words[c]=w[i++];o.rest=w.slice(i);return o;};
const items=word=>{const r=[];let t=null;for(const c of word||'')if('IKC'.includes(c))t=c;else r.push([t,c]);return r;};
const addItem=(tok,type,dir)=>{const o=parse(tok);const it=items(o.words.I);if(it.some(q=>q[1]===dir))throw new Error('face already taken: '+tok+' '+dir);it.push([type,dir]);
  const word=['I','K','C'].map(t=>{const d=it.filter(q=>q[0]===t).map(q=>q[1]).join('');return d?t+d:'';}).join('');if(word.length>6)throw new Error('item word too long: '+word);
  const opts=o.opts.includes('I')?o.opts:'I'+o.opts;o.words.I=word;return [o.type+opts,...[...opts].map(c=>o.words[c]),...o.rest].join(' ');};
const apply=(id,l)=>{const d=fs.existsSync(F)?JSON.parse(fs.readFileSync(F,'utf8'))[id]:null;if(!d)return l;const blocks=l.blocks.map(b=>[...b]);
  for(const [k,type,dir] of d.items){const b=blocks.find(q=>q.slice(0,3).join(',')===k);if(!b)throw new Error(id+': no block '+k);b[3]=addItem(b[3],type,dir);}
  return {...l,blocks,time:d.time||l.time};};
module.exports={apply};
if(require.main===module){const S=require('./sim.js'),L=require('./all-levels.js');const id=process.argv[2],wantClocks=+process.argv[3]||0,topOnly=process.argv[4]==='top';const l=L[id];
  const g=new Map(l.blocks.map(b=>[b.slice(0,3).join(','),b[3]]));let raw=l.w+' '+l.d+' '+l.h+'\n'+l.start[0]+' '+l.start[2]+' '+l.start[1]+'\n'+l.time+'\n';
  for(let y=0;y<l.h;y++){raw+='\n';for(let z=0;z<l.d;z++){const c=[],t=[];for(let x=0;x<l.w;x++){const v=g.get(x+','+y+','+z);c.push(v?'X':'.');if(v)t.push(v);}raw+=c.join(' ')+(t.length?' '+t.join(' '):'')+'\n';}}
  const W=S.load(raw);const r=S.solve(W,{cap:400000,graph:true,actions:l.pause?'FLRJWP':undefined,race:!!l.race,react:.1});if(!r.okFaces)throw new Error(id+': not explored');
  const V=S.V||null;const vec={S:[0,0,1],N:[0,0,-1],E:[1,0,0],W:[-1,0,0],U:[0,1,0],D:[0,-1,0]};
  const route=new Set(r.path.map(p=>p.st.p.join(',')+'|'+S.DCH[p.st.s]));const pos=(k,d)=>k.split(',').map((v,i)=>+v+vec[d][i]*.75);
  const taken=W.items.map(i=>[i.block,S.DCH[i.dir]]);const chosen=[];const start=l.start.join(',');
  let cand=[...r.okFaces.keys()].map(f=>{const [k,s]=f.split('|');return {k,d:S.DCH[+s],on:route.has(k+'|'+S.DCH[+s])};}).filter(c=>{const b=W.blocks.get(c.k);return b.typ!=='E'&&!(c.k===start&&c.d==='U')&&!taken.some(t=>t[0]===c.k&&t[1]===c.d)&&(!topOnly||c.d==='U'||c.d==='D')&&items(parse(g.get(c.k)).words.I).length<2;});
  const far=c=>Math.min(9,...[...taken,...chosen].map(t=>{const a=pos(t[0],t[1]),b=pos(c.k,c.d);return Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);}));
  const pick=(f,type)=>{const c=cand.filter(f).sort((a,b)=>far(b)-far(a)||(a.k<b.k?-1:1))[0];if(!c)return false;cand=cand.filter(q=>q!==c);chosen.push([c.k,c.d,type]);return true;};
  for(let i=0;i<wantClocks;i++)pick(c=>!c.on&&W.blocks.get(c.k).typ!=='F','C')||pick(c=>W.blocks.get(c.k).typ!=='F','C');
  const have=W.items.filter(i=>i.type==='I').length,target=Math.max(3,Math.min(id==='twodecks'?9:6,Math.round(.2*l.blocks.length)));
  for(let n=have,i=0;n<target;n++,i++)(i%2===0?pick(c=>c.d==='U'&&!c.on,'I')||pick(c=>c.d==='U','I'):pick(c=>c.d!=='U'&&c.on,'I')||pick(c=>c.d!=='U','I'))||pick(()=>true,'I');
  const five=t=>Math.ceil(t/5)*5;const time=l.race||!wantClocks?l.time:Math.min(l.time,Math.max(30,five(8*r.time),five(.7*l.time)));
  console.log(JSON.stringify({[id]:{items:chosen.map(c=>[c[0],c[2],c[1]]),time}}));}
