// Climbing course, in the order the author asked for: up x1, up x2, up x4, down x1, down x3, up+down x1 (Over the wall, unchanged), up+down several.
const L3=require('./levels3.js');const rails=L3._rails;const L={};
// 139: First step with the exit lowered to the upper floor -> one climb only.
{const o=L3.firststep;const blocks=o.blocks.filter(b=>!(b[0]===3&&b[2]===1));blocks.push([3,3,1,'E U']);
 L.firststep=Object.assign({},o,{blocks,intent:'The first gravity change, on purpose, and the only climb of the level: a railed path ends at a wall two blocks high; walking into it climbs its side, where the first key is. On the upper floor, an island across a gap on the right holds the second key, one on the left an optional coin; the exit is at the end of the upper floor, on the same level.'});}
// 140: turning staircase, two climbs (north, then east); exit on the upper landing.
L.staircase={name:'Staircase',w:7,d:9,h:5,start:[2,1,7],time:90,tier:'C',
 intent:'Two climbs: the first step is climbed heading north, the second heading east. Beyond the top of the first step a one-block spur holds a coin, so one press too many is rewarded, not punished. A key on a side landing, a key on the second riser, the exit at the end of the top landing.',
 blocks:rails([[2,1,7,'N'],[2,1,6,'N'],[2,1,5,'N'],[2,2,5,'NI IS'],[2,2,4,'NI IU'],[1,2,5,'NI KU'],[3,2,5,'N'],[4,2,5,'N'],[4,3,5,'NI KW'],[5,3,5,'NI IU'],[4,3,4,'N'],[4,3,3,'E U']],{'2,2,5':'S','4,3,5':'W'})};
// 141: four climbs on a square spiral, one per side.
L.fourclimbs={name:'Spiral stairs',w:8,d:8,h:8,start:[1,1,5],time:120,tier:'C',
 intent:'Four climbs, one on each side of a square spiral: north, east, south (this one two blocks high), west. Beyond the top of each of the first three steps a one-block spur holds a clock or a coin, so overshooting is safe. The only key is on an island one jump east of the second landing. The exit is the fourth step, high above the start.',
 blocks:rails([[1,1,5,'N'],[1,1,4,'NI IU'],[1,1,3,'N'],[1,2,2,'N'],[1,2,1,'NI CU'],[2,2,2,'N'],[3,2,2,'N'],[4,3,2,'NI IW'],[5,3,2,'NI IU'],[4,3,3,'N'],[6,3,3,'NI KU'],[4,3,4,'N'],
  [4,4,5,'N'],[4,5,5,'N'],[4,5,6,'NI IU'],[3,5,5,'N'],[2,5,5,'N'],[1,6,5,'E U']],{'1,2,2':'S','4,3,2':'W','4,4,5':'N','4,5,5':'N'})};
// guard: like rails, but only where a ball on a top face could enter the side face: the block has a free top (wrap over the edge)
// or a walkable block lies diagonally below-outward (climb). Lower faces of grounded columns stay plain, so tall structures are not bristling.
function guard(blocks,skip={}){const has=new Set(blocks.map(b=>b.slice(0,3).join(',')));const H=(x,y,z)=>has.has(x+','+y+','+z);const sk={};
  for(const [x,y,z,t] of blocks){const typ=t[0];if(typ!=='N'&&typ!=='S')continue;let keep='';for(const [f,dx,dz] of [['N',0,-1],['S',0,1],['E',1,0],['W',-1,0]]){if(H(x+dx,y,z+dz))continue;if(!(!H(x,y+1,z)||H(x+dx,y-1,z+dz)))keep+=f;}
    sk[x+','+y+','+z]=(skip[x+','+y+','+z]||'')+keep;}
  return rails(blocks,sk);}
const col=(x,z,top,t)=>{const o=[];for(let y=1;y<top;y++)o.push([x,y,z,'N']);o.push([x,top,z,t||'N']);return o;};
// 142: first descent. Start on top of a column; the key is on the face to roll down.
L.stepdown={name:'Step down',w:6,d:7,h:5,start:[2,3,4],time:45,tier:'C',
 intent:'The first descent: the ball starts on top of a wall two blocks high. Rolling over the edge in front takes it down the wall face, where the only key is; the exit is on the floor below. Jumping off is safe but misses the key, which can then be fetched by climbing back.',
 blocks:guard([[2,1,4,'N'],[2,2,4,'NI KN'],[2,3,4,'N'],[2,1,3,'N'],[2,1,2,'NI IU'],[2,1,1,'NI IU'],[3,1,2,'N'],[4,1,2,'E U']],{'2,3,4':'N','2,2,4':'N'})};
// 143: three descents on grounded terraces, turning each time; from the second on, the edge to roll over is at the side of the path, so jumping off leads nowhere.
L.terraces={name:'Terraces',w:9,d:8,h:6,start:[1,4,6],time:50,tier:'C',
 intent:'Three descents down a solid stepped hill, one block each: straight ahead, then twice at the end of a terrace after turning (north, then south). A coin on the first riser, a key on the second and on the third. Jumping off an edge is safe everywhere but misses the key on the riser, as in Step down. Exit on the ground.',
 blocks:guard([...col(1,6,4),...col(1,5,4),...col(1,4,4,'NI IN'),...col(1,3,3),...col(2,3,3,'NI IU'),...col(3,3,3,'NI KN'),...col(3,2,2),...col(3,1,2,'NI CU'),...col(4,2,2),...col(5,2,2),...col(6,2,2,'NI KS'),[6,1,3,'N'],[6,1,4,'NI IU'],[7,1,3,'E U']],
  {'1,4,4':'N','3,3,3':'N','6,2,2':'S'})};
// 145: up and down several times; a key on the far face of each wall.
L.ridges={name:'Ridges',w:7,d:11,h:5,start:[2,1,9],time:120,tier:'C',
 intent:'Up and down several times: a low wall, then a high wall, stand across a straight path, and a side branch has a third low wall with a key on top and a coin beyond it. A key on the far face of the two walls of the main path, a clock on top of the high one.',
 blocks:guard([[2,1,9,'N'],[2,1,8,'N'],[2,1,7,'N'],[2,2,7,'NI KN'],[2,1,6,'NI IU'],[2,1,5,'N'],[2,1,4,'N'],[2,2,4,'NI KN'],[2,3,4,'NI CU'],[2,1,3,'N'],[2,1,2,'N'],[2,1,1,'E U'],
  [3,1,5,'N'],[4,1,5,'N'],[4,2,5,'NI KU'],[5,1,5,'NI IU']],
  {'2,2,7':'SN','2,2,4':'SN','2,3,4':'SN','4,2,5':'EW'})};
module.exports=L;
