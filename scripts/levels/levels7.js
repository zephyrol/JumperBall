// Batch 2a: lateral-face course (author's idea) and jump-to-another-height reinforcement (after base 9-11).
const rails=require('./levels3.js')._rails;const L={};
function guard(blocks,skip={}){const has=new Set(blocks.map(b=>b.slice(0,3).join(',')));const H=(x,y,z)=>has.has(x+','+y+','+z);const sk={};
  for(const [x,y,z,t] of blocks){const typ=t[0];if(typ!=='N'&&typ!=='S')continue;let keep='';for(const [f,dx,dz] of [['N',0,-1],['S',0,1],['E',1,0],['W',-1,0]]){if(H(x+dx,y,z+dz))continue;if(!(!H(x,y+1,z)||H(x+dx,y-1,z+dz)))keep+=f;}
    sk[x+','+y+','+z]=(skip[x+','+y+','+z]||'')+keep;}
  return rails(blocks,sk);}
// ---- lateral faces, after the up/down course
L.sidestep={name:'Sidestep',w:5,d:8,h:5,start:[2,1,6],time:90,tier:'C',
 intent:'First sideways move on a wall. The path reaches the middle of a wall three wide and two high; straight above, the wall face is spiked, so the ball must turn on the wall and roll one column sideways before going on up. A key high on each side column, so both sides are visited; behind the top of each column a block makes an extra press safe. The exit is behind the middle of the top.',
 blocks:rails([[2,1,6,'N'],[2,1,5,'NI IU'],[2,1,4,'N'],[1,1,3,'N'],[2,1,3,'N'],[3,1,3,'N'],[1,2,3,'N'],[2,2,3,'N'],[3,2,3,'N'],[1,3,3,'NI KS'],[2,3,3,'S S'],[3,3,3,'NI KS'],[1,3,2,'NI IU'],[2,3,2,'E U'],[3,3,2,'N']],
  {'1,1,3':'S','3,1,3':'S','1,2,3':'S','2,2,3':'S','3,2,3':'S','1,3,3':'S','3,3,3':'S'})};
L.corner={name:'Round the corner',w:5,d:8,h:6,start:[2,1,6],time:90,tier:'C',
 intent:'Sideways, then up: a pillar three blocks high stands between two pieces of floor. Its front face is spiked above the first block, so the way on is sideways round the corner onto the east face (a clock) or the west face (a coin), up that face, and onto the back face where the key is high up; then down to the far floor and the exit.',
 blocks:guard([[2,1,6,'N'],[2,1,5,'NI IU'],[2,1,4,'N'],[2,1,3,'N'],[2,2,3,'NI IW'],[2,3,3,'SI CE S'],[2,4,3,'SI KN S'],[2,1,2,'N'],[2,1,1,'E U']],{'2,2,3':'SN','2,3,3':'NEW','2,4,3':'NEW'})};
// ---- jump to another height (no rails from here on: the base says edges can be rolled over)
L.drop={name:'Drop',w:5,d:11,h:6,start:[2,4,8],time:45,tier:'F',jumpFree:true,
 intent:'Simplest form of the jump down, placed before base 9: three slabs in a line, each lower than the last. A jump off the end of one lands on the next, and every jump along the line is safe. A coin behind the start, coins on and under the middle slab; the key is on the east side face of the last slab, the exit at its end.',
 blocks:[[2,4,9,'NI IU'],[2,4,8,'N'],[2,4,7,'N'],[2,2,6,'N'],[2,2,5,'NI ID'],[2,2,4,'NI CU'],[2,1,3,'N'],[2,1,2,'NI KE'],[2,1,1,'E U']]};
L.skyislands={name:'Sky islands',w:6,d:9,h:6,start:[2,1,5],time:120,tier:'F',jumpFree:true,
 intent:'A floor, a wall behind the start and a deck on top of the wall. Two islands float below the deck, each reached only by jumping off it; each holds a key, and from each a second jump lands back on the floor. Every jump north off the deck lands somewhere, and nothing is lost by dropping: the wall leads back up. Exit at the far end of the floor.',
 blocks:[[2,1,7,'N'],[2,1,6,'N'],[2,1,5,'N'],[2,1,4,'N'],[2,1,3,'N'],[2,1,2,'N'],[2,1,1,'E U'],[1,1,3,'NI IU'],[3,1,5,'NI IU'],
  [2,2,7,'NI IE'],[2,3,7,'NI IW'],[2,4,7,'NI CU'],[3,4,7,'N'],[4,4,7,'N'],[1,4,7,'N'],[4,2,5,'NI KU'],[1,3,5,'NI KU']]};
L.spiraldrop={name:'Spiral drop',w:9,d:8,h:7,start:[1,5,6],time:60,tier:'F',
 intent:'Four slabs of different lengths round a square, each lower than the last: walk a slab, turn right, jump down from its very end. One key is on the outer side face of the second slab, the other on the landing block of the fourth; a clock hides under the third. The last jump lands on the exit. No way back up, and a jump taken too early falls into the void.',
 blocks:[[1,5,6,'N'],[1,5,5,'NI IU'],[1,5,4,'N'],[1,4,2,'N'],[2,4,2,'NI KN'],[3,4,2,'N'],[4,4,2,'N'],[6,3,2,'N'],[6,3,3,'NI CD'],[6,2,5,'NI KU'],[5,2,5,'NI IU'],[4,2,5,'N'],[2,1,5,'E U']]};
L.fallingup={name:'Falling up',w:5,d:10,h:7,start:[2,2,7],time:60,tier:'F',
 intent:'Two slabs, the second higher and further on. Under a block, down is up: the ball rolls under the first slab and jumps, and falls upwards onto the underside of the second, where a key is. It then rolls round the end to the top, where the exit is. A key behind the start; jumping off the top of the upper slab lands back on the lower one.',
 blocks:[[2,2,8,'NI KU'],[2,2,7,'N'],[2,2,6,'NI ID'],[2,2,5,'NI CD'],[2,2,4,'N'],[2,4,3,'N'],[2,4,2,'NI KD'],[2,4,1,'E U']]};
module.exports=L;
