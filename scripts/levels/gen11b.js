// Two more generated levels without jump pads: a spiked climbing wall and a garden of lone stones.
const G=require('./gen11.js');const rails=require('./levels3.js')._rails;const pick=(r,a)=>a[Math.floor(r()*a.length)];
// ---- Climbing wall: a wall five wide and seven high whose face carries spiked squares; wall jumps up, down and sideways
function climbingwall(r){const W=5,H=7,z=4;const blocks=[[3,1,7,'N'],[3,1,6,'N'],[3,1,5,'N']];const skip={};const key=(x,y)=>x+','+y;
  const sp=new Set();for(let x=1;x<=W;x++)for(let y=2;y<=H+1;y++){if(x===3&&y===2)continue;if(y===H+1)continue;if(r()<0.40)sp.add(key(x,y));}
  const free=[];for(let x=1;x<=W;x++)for(let y=3;y<=H;y++)if(!sp.has(key(x,y)))free.push([x,y]);if(free.length<6)return null;const ks=new Set();while(ks.size<3){const [x,y]=pick(r,free);ks.add(key(x,y));}
  for(let x=1;x<=W;x++){blocks.push([x,1,z,'N']);if(x===1||x===W)skip[x+',1,'+z]='S';}
  for(let x=1;x<=W;x++)for(let y=2;y<=H+1;y++){const k=key(x,y);blocks.push([x,y,z,sp.has(k)?'S S':ks.has(k)?'NI KS':'N']);if(!sp.has(k))skip[x+','+y+','+z]='S';}
  for(let x=1;x<=W;x++)blocks.push([x,H+1,z-1,x===3?'E U':'N']);
  return {name:'Climbing wall',w:7,d:9,h:H+3,start:[3,1,7],time:120,tier:'C',blocks:rails(blocks,skip)};}
// ---- Stone garden: a 4x4 grid of lone blocks one gap apart, every move a jump, some stones spiked on top
function stonegarden(r,railed){const xs=[1,3,5,7],zs=[1,3,5,7];const key=(x,z)=>x+','+z;const cells=[];for(const x of xs)for(const z of zs)cells.push([x,z]);
  const safe=new Set(['1,7','1,5','7,1']);const sp=new Set();for(const c of cells)if(!safe.has(key(...c))&&r()<0.38)sp.add(key(...c));
  const free=cells.filter(c=>!sp.has(key(...c))&&!safe.has(key(...c)));if(free.length<5)return null;const ks=new Set();while(ks.size<3)ks.add(key(...pick(r,free)));
  const blocks=cells.map(([x,z])=>[x,1,z,x===7&&z===1?'E U':sp.has(key(x,z))?'S U':ks.has(key(x,z))?'NI KU':'N']);
  return {name:'Stone garden',w:9,d:9,h:3,start:[1,1,7],time:120,tier:'F',blocks:railed?rails(blocks):blocks};}
module.exports={climbingwall,stonegarden};
if(require.main===module){
  const A=G.best(2500,climbingwall,m=>m.jumps>=4?m.moves+2*m.jumps:null,71);
  // garden: measured with rails (tops only), so that the route a player sees exists; shipped without rails
  let top=null;{let a=97;const rr=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
    for(let i=0;i<2500;i++){const st=a;const lr=stonegarden(rr,true);if(!lr)continue;const m=G.measure(lr);if(!m||m.jumps<8)continue;const s=m.moves+m.jumps;if(!top||s>top.s){const l=JSON.parse(JSON.stringify(lr));l.blocks=l.blocks.map(b=>{const w=b[3].split(' ');if(w[0]==='S'){return [b[0],b[1],b[2],b[3].includes('U')?'S U':'N'];}if(w[0][0]==='S'&&w[0].length>1){const hasU=w[w.length-1].includes('U');return [b[0],b[1],b[2],(hasU?'S':'N')+w[0].slice(1)+' '+w[1]+(hasU?' U':'')];}return b;});top={s,l,m};}}}
  for(const [k,v] of [['climbingwall',A],['stonegarden',top]]){if(!v){console.log('// '+k+': nothing found');continue;}console.log('// '+k+': '+JSON.stringify(v.m));console.log('L.'+k+'='+JSON.stringify(v.l)+';');}}
