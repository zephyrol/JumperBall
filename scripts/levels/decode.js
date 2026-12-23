// Port of MapGenerator::uncompressMap: decode a compressed map and compare with its raw version.
const fs=require('fs');const {parse}=require('./jbmap.js');const AL='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const num=s=>[...s].reduce((v,c)=>v*92+(c.charCodeAt(0)-34),0);
const str=s=>{let v=num(s),o='';while(v>0){o=AL[v%36]+o;v=Math.floor(v/36);}return o;};
function decode(text){const tk=text.split(/\s+/).filter(Boolean);let p=0;const nx=()=>tk[p++];const w=num(nx()),d=num(nx()),h=num(nx()),bx=num(nx()),by=num(nx()),bz=num(nx()),time=num(nx());
  const blocks=[];let cur=0;while(p<tk.length){const t=nx();if(t[0]==='!'){cur+=num(t.slice(1));continue;}const info=str(t),typ=info[0],opts=info.slice(1);const words=[...opts].map(()=>str(nx()));const prop='GSJE'.includes(typ)?str(nx()):'';
    blocks.push([cur%w,Math.floor(cur/(w*d)),Math.floor((cur%(w*d))/w),[info,...words,prop].filter(Boolean).join(' ')].join('|'));cur++;}
  return JSON.stringify({w,d,h,start:[bx,by,bz],time,total:cur===w*d*h,blocks});}
function fromRaw(text){const m=parse(text);return JSON.stringify({w:m.w,d:m.d,h:m.h,start:m.start,time:m.time,total:true,blocks:m.order.map(k=>{const b=m.blocks.get(k);return [...b.pos,[b.typ+b.opts,...[...b.opts].map(o=>b.words[o]),b.prop].filter(Boolean).join(' ')].join('|');})});}
const [dir,a,b]=process.argv.slice(2);let ok=0,bad=[];for(let i=+a;i<=+b;i++){try{const r=fromRaw(fs.readFileSync(`${dir}/map${i}Uncompress.txt`,'utf8'));const c=decode(fs.readFileSync(`${dir}/map${i}.txt`,'latin1'));if(r===c)ok++;else bad.push(i);}catch(e){bad.push(i+':'+e.message.slice(0,30));}}
console.log('round-trip ok',ok,'bad',bad.join(' '));
