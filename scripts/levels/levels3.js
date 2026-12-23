// Batch 1 pilot: six easy levels. Blocks: [x,y,z,'tokens'].
const L={};
const SIDES=[['N',0,0,-1],['S',0,0,1],['E',1,0,0],['W',-1,0,0]];
// rails: every plain or spiked block gets spikes on its exposed SIDE faces (not top, not underside),
// except the faces listed in skip[x,y,z]. Other block types are left alone.
function rails(blocks,skip={}){const has=new Set(blocks.map(b=>b.slice(0,3).join(',')));return blocks.map(b=>{const [x,y,z,t]=b;const w=t.split(' ');const typ=w[0][0];if(typ!=='N'&&typ!=='S')return b;
  const nOpt=w[0].length-1;const own=typ==='S'?w[1+nOpt]:'';const k=x+','+y+','+z;
  const f=SIDES.filter(d=>!has.has((x+d[1])+','+(y+d[2])+','+(z+d[3]))&&!(skip[k]||'').includes(d[0])&&!own.includes(d[0])).map(d=>d[0]).join('');
  const faces=own+f;if(!faces)return b;return [x,y,z,['S'+w[0].slice(1),...w.slice(1,1+nOpt),faces].join(' ')];});}
// A — ring with two routes, fully railed
L.tworoutes={name:'Two ways round',w:9,d:6,h:3,start:[1,1,4],time:40,tier:'S',rails:'full',
 intent:'Flat rectangular ring, every side face spiked (guard rails). One key each way round: going north the ball meets a key, then two spiked blocks to hop, then a clock; going east it is a safe walk past the locked exit to the other key. Whatever the direction, the player ends up doing the full lap. 40 s.',
 blocks:rails([[1,1,4,'N'],[1,1,3,'NI KU'],[1,1,2,'S U'],[1,1,1,'N'],
  [2,1,1,'NI IU'],[3,1,1,'S U'],[4,1,1,'NI CU'],[5,1,1,'N'],[6,1,1,'NI IU'],[7,1,1,'N'],
  [7,1,2,'N'],[7,1,3,'NI KU'],[7,1,4,'N'],
  [6,1,4,'NI IU'],[5,1,4,'N'],[4,1,4,'E U'],[3,1,4,'NI IU'],[2,1,4,'N']])};
// B — flat spiral, fully railed, walking only (placed between base 2 and base 3, before the jump tutorial)
L.snail={name:'Snail',w:9,d:9,h:3,start:[7,1,7],time:60,tier:'S',rails:'full',
 intent:'A flat spiral winding in to the exit at its centre, every side face spiked: the first guard-rail level, played entirely by walking and turning. One key on the outer coil, one on the inner coil. The coils are one gap apart, so a jump across is an optional shortcut for a player who already knows how to jump. 60 s.',
 blocks:rails([[7,1,7,'N'],[7,1,6,'N'],[7,1,5,'NI IU'],[7,1,4,'N'],[7,1,3,'N'],[7,1,2,'N'],[7,1,1,'N'],[6,1,1,'N'],[5,1,1,'N'],[4,1,1,'NI IU'],[3,1,1,'N'],[2,1,1,'N'],[1,1,1,'NI IU'],[1,1,2,'N'],[1,1,3,'N'],[1,1,4,'NI KU'],[1,1,5,'N'],[1,1,6,'N'],[1,1,7,'NI IU'],[2,1,7,'NI IU'],[3,1,7,'N'],[4,1,7,'N'],[5,1,7,'N'],[5,1,6,'N'],[5,1,5,'N'],[5,1,4,'NI KU'],[5,1,3,'N'],[4,1,3,'N'],[3,1,3,'N'],[3,1,4,'N'],[3,1,5,'E U']])};
// C — hub with four arms, the one race of the three flat levels
L.crossroads={name:'Crossroads',w:9,d:9,h:3,start:[4,1,4],time:25,race:true,tier:'S',rails:'full',
 intent:'A hub with four arms and 25 s on the clock, every side face spiked. North: a key behind a spiked block to hop. East: an L-shaped arm with the key round the corner and a coin on a spur. West: a clock at the end of a plain arm. South: the exit. Free order; taking the clock first is the sensible plan.',
 blocks:rails([[4,1,4,'N'],
  [4,1,3,'NI IU'],[4,1,2,'S U'],[4,1,1,'NI KU'],
  [5,1,4,'N'],[6,1,4,'N'],[6,1,3,'N'],[6,1,2,'NI KU'],[6,1,5,'NI IU'],
  [3,1,4,'N'],[2,1,4,'NI IU'],[1,1,4,'NI CU'],
  [4,1,5,'N'],[4,1,6,'N'],[4,1,7,'E U']])};
// D — first climb
L.firststep={name:'First step',w:7,d:10,h:6,start:[3,1,8],time:90,tier:'C',rails:'full',
 intent:'The first gravity change, on purpose: a railed path ends at a wall two blocks high standing in front of the ball; walking into it climbs its side, where the first key is. On the upper floor, an island across a gap on the right holds the second key and one on the left holds an optional coin; a second step up leads to the exit.',
 blocks:rails([[3,1,8,'N'],[3,1,7,'NI IU'],[3,1,6,'N'],[3,1,5,'N'],
  [3,2,5,'NI KS'],[3,3,5,'N'],[3,3,4,'N'],[3,3,3,'N'],[3,3,2,'N'],[5,3,3,'NI KU'],[1,3,3,'NI IU'],
  [3,3,1,'N'],[3,4,1,'E U']],{'3,2,5':'S','3,3,5':'S'})};
// E — two columns, set well apart (the author found columns one gap apart, bristling with spikes, unpleasant to look at)
L.twocolumns={name:'Two columns',w:9,d:7,h:6,start:[4,1,5],time:45,tier:'C',rails:'full',
 intent:'A wide railed floor with a column near each end of its far row, three blocks apart. Each is climbed by its inner face only and has a one-block landing behind its top, so one press too many is forgiven. The short column leads to a clock, the tall one to a key, with a coin on the way up; a second key is in a floor corner and the exit in the middle of the floor. 45 s.',
 blocks:rails([[1,1,3,'N'],[2,1,3,'N'],[3,1,3,'N'],[4,1,3,'NI IU'],[5,1,3,'N'],[6,1,3,'N'],[7,1,3,'N'],
  [1,1,4,'N'],[2,1,4,'N'],[3,1,4,'N'],[4,1,4,'E U'],[5,1,4,'N'],[6,1,4,'N'],[7,1,4,'N'],
  [1,1,5,'NI KU'],[2,1,5,'N'],[3,1,5,'N'],[4,1,5,'N'],[5,1,5,'N'],[6,1,5,'N'],[7,1,5,'NI IU'],
  [2,2,3,'N'],[2,3,3,'N'],[1,3,3,'NI CU'],
  [6,2,3,'N'],[6,3,3,'NI IW'],[6,4,3,'N'],[7,4,3,'NI KU']],{'2,2,3':'E','2,3,3':'E','6,2,3':'W','6,3,3':'W','6,4,3':'W'})};
// F — under the slab (after the faces run)
L.underslab={name:'Under the slab',w:7,d:7,h:4,start:[3,2,4],time:40,tier:'F',rails:'partial',
 intent:'A 3x3 slab whose middle row is spiked on top. The exit and one key are across the spikes, a jump away. The other key is hidden under the centre: the south edge is the only open one, a clock on it shows the way, and the ball must come back up the same way and jump the spiked row. A coin hides under a corner. 40 s.',
 blocks:[[2,2,4,'SI ID W'],[3,2,4,'NI CS'],[4,2,4,'S E'],
  [2,2,3,'S UW'],[3,2,3,'SI KD U'],[4,2,3,'S UE'],
  [2,2,2,'SI KU NW'],[3,2,2,'E U'],[4,2,2,'SI ID NE'],[3,2,1,'SI IU NEW']]};
module.exports=L;Object.defineProperty(module.exports,"_rails",{value:rails,enumerable:false});
