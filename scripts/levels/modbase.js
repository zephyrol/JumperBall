// Modified campaign copies of base levels: guard spikes where a beginner overshoots.
const fs=require('fs');const {parse}=require('./jbmap.js');const S=require('./sim.js');function raw(l,blocks){const g=new Map();for(const [x,y,z,t] of blocks)g.set(x+','+y+','+z,t);let o=`${l.w} ${l.d} ${l.h}\n${l.start[0]} ${l.start[2]} ${l.start[1]}\n${l.time}\n`;for(let y=0;y<l.h;y++){o+='\n';for(let z=0;z<l.d;z++){const cells=[],toks=[];for(let x=0;x<l.w;x++){const t=g.get(x+','+y+','+z);cells.push(t?'X':'.');if(t)toks.push(t);}o+=cells.join(' ')+(toks.length?' '+toks.join(' '):'')+'\n';}}return o;}
const repo=require('path').resolve(__dirname,'../..').replace(/\\/g,'/');const SIDES={N:[0,0,-1],S:[0,0,1],E:[1,0,0],W:[-1,0,0]},OPP={N:'S',S:'N',E:'W',W:'E'};
// "ends" rule: spike a side face when the block has no neighbour on that side but has one on the opposite side.
const ends=(b,has)=>Object.keys(SIDES).filter(f=>!has(b.pos,SIDES[f])&&has(b.pos,SIDES[OPP[f]])).join('');
// base 4 (six 2x2 islands, three columns by two rows, one-block gaps; the route runs west and north):
// the outer rim, and at each gap only the take-off side in the direction of travel, never two spiked faces across a gap.
const strips4=(b,has)=>{let f='';const [x,,z]=b.pos;if(!has(b.pos,SIDES.N)&&(z===1||z===4))f+='N';if(!has(b.pos,SIDES.S)&&z===5)f+='S';if(!has(b.pos,SIDES.W)&&(x===1||x===4||x===7))f+='W';if(!has(b.pos,SIDES.E)&&x===8)f+='E';return f;};
// full rule: every exposed side face (outer rim and along any hole).
const full=(b,has)=>Object.keys(SIDES).filter(f=>!has(b.pos,SIDES[f])).join('');
const plan={1:full,2:ends,3:ends,4:strips4};
for(const n of Object.keys(plan)){const text=fs.readFileSync(`${repo}/maps/map${n}Uncompress.txt`,'utf8');const m=parse(text);const has=(p,d)=>m.blocks.has((p[0]+d[0])+','+(p[1]+d[1])+','+(p[2]+d[2]));
  let added=0;const blocks=m.order.map(k=>{const b=m.blocks.get(k);let typ=b.typ,prop=b.prop;
    if(typ==='N'||typ==='S'){const f=[...plan[n](b,has)].filter(c=>!(typ==='S'&&prop.includes(c))).join('');if(f){added+=f.length;prop=(typ==='S'?prop:'')+f;typ='S';}}
    return [...b.pos,[typ+b.opts,...[...b.opts].map(o=>b.words[o]),prop].filter(Boolean).join(' ')];});
  const out=raw({w:m.w,d:m.d,h:m.h,start:m.start,time:m.time},blocks);fs.writeFileSync(`basemod/map${n}Uncompress.txt`,out);
  const A=S.solve(S.load(text),{cap:200000,graph:true}),W2=S.load(out),B=S.solve(W2,{cap:200000,graph:true});
  const items=W2.items.filter(x=>x.type!=='K');const miss=items.filter(x=>!B.got.has(x.idx)).length;
  console.log(`base ${n}: +${added} spiked faces | original ${A.path?A.time.toFixed(1)+'s '+A.path.length+' moves':'UNSOLVED'} -> modified ${B.path?B.time.toFixed(1)+'s '+B.path.length+' moves':'UNSOLVED'} | unreachable items ${miss}/${items.length} | start block ${W2.blocks.get(S.K(W2.start)).typ}`);}
