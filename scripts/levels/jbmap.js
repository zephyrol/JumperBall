const fs=require('fs');
const BASE=92, FIRST=34, AL='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', HASPROP='GSJE';
function compNum(n){let o='';while(n>0){o=String.fromCharCode(n%BASE+FIRST)+o;n=Math.floor(n/BASE);}return o;}
function compStr(s){let v=0;for(let i=0;i<s.length;i++){const k=AL.indexOf(s[i]);if(k<0)throw new Error('bad char in '+s);
  const p=36**(s.length-1-i);if(p>=2**32||k*p>=2**32)throw new Error('overflow token '+s);v+=k*p;}
  if(s[0]==='A')throw new Error('leading A '+s);return compNum(v);}
function parse(text){const tk=text.split(/\s+/).filter(Boolean);let p=0;const nxt=()=>{if(p>=tk.length)throw new Error('eof');return tk[p++];};
  const w=+nxt(),d=+nxt(),h=+nxt(),bx=+nxt(),bz=+nxt(),by=+nxt(),time=+nxt();const blocks=new Map(),order=[];
  for(let i=0;i<d*h;i++){const row=[];for(let x=0;x<w;x++){const c=nxt();if(c!=='.'&&c!=='X')throw new Error(`bad cell ${c} row ${i}`);row.push(c);}
    row.forEach((c,x)=>{if(c!=='X')return;const info=nxt(),typ=info[0],opts=info.slice(1);if(!'NFIBGSJE'.includes(typ))throw new Error('bad type '+info);
      const words={};for(const o of opts){if(!'IES'.includes(o))throw new Error('bad opt '+info);words[o]=nxt();}
      const prop=HASPROP.includes(typ)?nxt():'';const pos=[x,Math.floor(i/d),i%d];blocks.set(pos.join(','),{typ,opts,words,prop,pos});order.push(pos.join(','));});}
  if(p!==tk.length)throw new Error('trailing tokens '+tk.slice(p,p+5));
  return {w,d,h,start:[bx,by,bz],time,blocks,order};}
function compress(text){const m=parse(text),{w,d,h}=m;const out=[w,d,h,...m.start,m.time].map(compNum);let cur=0;
  for(const k of m.order){const b=m.blocks.get(k),[x,y,z]=b.pos,idx=y*w*d+z*w+x;if(idx>cur)out.push('!'+compNum(idx-cur));
    out.push(compStr(b.typ+b.opts));for(const o of b.opts)out.push(compStr(b.words[o]));if(HASPROP.includes(b.typ))out.push(compStr(b.prop));cur=idx+1;}
  if(w*d*h>cur)out.push('!'+compNum(w*d*h-cur));return out.map(t=>t+' ').join('');}
module.exports={parse,compress};
if(require.main===module){const maps=process.argv[2];let ok=0,bad=0;
  for(let i=1;i<=120;i++){const raw=fs.readFileSync(`${maps}/map${i}Uncompress.txt`,'utf8'),ref=fs.readFileSync(`${maps}/map${i}.txt`,'latin1');
    try{const c=compress(raw);if(c===ref)ok++;else{bad++;console.log(i,'DIFF',JSON.stringify(c.slice(0,70)),JSON.stringify(ref.slice(0,70)),c.length,ref.length);}}
    catch(e){bad++;console.log(i,'ERR',e.message);}}
  console.log('ok',ok,'bad',bad);}
