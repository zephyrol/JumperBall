// Port of Camera::followingBallUpdate + getIntrinsicProperties (ball at rest, normal view):
// for each jump on a level's solver route, is the landing block inside the view frustum at take-off, for several screen ratios?
// Occlusion by other blocks is NOT tested.
const fs=require('fs');const DIR={N:[0,0,-1],S:[0,0,1],E:[1,0,0],W:[-1,0,0],U:[0,1,0],D:[0,-1,0]};
const add=(a,b,k=1)=>[a[0]+k*b[0],a[1]+k*b[1],a[2]+k*b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>{const l=Math.hypot(...a);return a.map(v=>v/l);};
const RL=[9/22,9/16,3/4,1,4/3,16/9,22/9,32/9],CP=[[77,1.8,1.8,2,0.6],[72,1.8,1.8,2,0.6],[68,1.8,1.8,2,0.6],[62,1.9,1.8,1.7,0.7],[58,2,1.8,1.6,0.9],[50,2.4,1.8,1.8,1.3],[42,3,1.8,2,2],[30,3.3,1.8,2,2.3]];
function intr(ratio){const T=r=>Math.max(0,Math.min(1,(r-RL[0])/(RL[7]-RL[0])));const t=T(ratio);let i=0;while(i<6&&T(RL[i+1])<t)i++;const a=T(RL[i]),b=T(RL[i+1]),k=b>a?(t-a)/(b-a):0;const v=CP[i].map((x,j)=>x+k*(CP[i+1][j]-x));return {fovY:v[0]*Math.PI/180,behind:v[1],above:v[2],target:v[3],zNear:v[4]};}
function margin(ball,L,U,P,ratio){const I=intr(ratio);const pos=add(add(ball,U,I.above),L,-I.behind),center=add(ball,L,I.target);const f=norm(add(center,pos,-1)),r=norm(cross(f,U)),u=cross(r,f);const d=add(P,pos,-1);const z=dot(d,f);if(z<=I.zNear)return -1;const ty=Math.tan(I.fovY/2);return Math.min(1-Math.abs(dot(d,u))/(z*ty),1-Math.abs(dot(d,r))/(z*ty*ratio));}// >0 inside, share of half-screen left to the nearest edge
const RATIOS=[['phone 9:22',9/22],['phone 9:16',9/16],['4:3',4/3],['16:9',16/9]];
function check(dir,id){const j=JSON.parse(fs.readFileSync(`${dir}/${id}.json`,'utf8'));const h=fs.readFileSync(`${dir}/${id}.raw.txt`,'utf8').split('\n')[1].trim().split(/\s+/).map(Number);
  let prev={p:[h[0],h[2],h[1]],s:'U',l:'N'};const out=[];
  for(const t of String(j.path).trim().split(/\s+/)){const m=t.match(/^(\w)>(-?\d+),(-?\d+),(-?\d+)(\w)(\w)$/);const st={p:[+m[2],+m[3],+m[4]],s:m[5],l:m[6]};
    if(m[1]==='J'){const ball=add(prev.p,DIR[prev.s],0.7),P=add(st.p,DIR[st.s],0.5);const ms=RATIOS.map(([n,r])=>[n,margin(ball,DIR[prev.l],DIR[prev.s],P,r)]);out.push({from:prev.p.join(',')+prev.s+prev.l,to:st.p.join(',')+st.s,ms});}prev=st;}
  return out;}
module.exports={check,margin,intr};
if(require.main===module)for(const id of process.argv.slice(2)){const d=fs.existsSync('out/'+id+'.json')?'out':'out';const r=check(d,id);const bad=r.filter(x=>x.ms.some(m=>m[1]<=0));
  console.log(id.padEnd(12),r.length+' jumps |',bad.length?'OFF-SCREEN landings: '+bad.map(x=>x.from+'->'+x.to+' ['+x.ms.filter(m=>m[1]<=0).map(m=>m[0]).join(', ')+']').join(' ; '):'all landings in view (min margin '+Math.min(...r.flatMap(x=>x.ms.map(m=>m[1]))).toFixed(2)+')');}
