const fs=require('fs');for(const id of process.argv.slice(2)){const d=fs.existsSync('out/'+id+'.json')?'out':'out';const j=JSON.parse(fs.readFileSync(d+'/'+id+'.json','utf8'));
 const st=String(j.path).trim().split(/\s+/).map(t=>{const m=t.match(/^(\w)>(-?\d+),(-?\d+),(-?\d+)(\w)(\w)$/);return {y:+m[3],s:m[5]};});
 const raw=fs.readFileSync(d+'/'+id+'.raw.txt','utf8').split('\n')[1].trim().split(/\s+/);let up=0,down=0,fall=0,lastY=+raw[2],via=false;for(const s of st){if(s.s==='U'){if(lastY!==null&&s.y!==lastY){if(via){s.y>lastY?up++:down++;}else fall++;}lastY=s.y;via=false;}else via=true;}
 console.log(id.padEnd(12),'ok',j.ok,'| climbs',up,'descents',down,'jump-falls',fall,'| moves',st.length);}
