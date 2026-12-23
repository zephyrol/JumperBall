// Batch 1, remaining 18 easy levels. Blocks: [x,y,z,'tokens']; y = layer, z = row (0 = north).
const rails=require('./levels3.js')._rails;const L={};
const row=(x,y,zs,t)=>zs.map(z=>[x,y,z,t||'N']);
// ---------- basics only (after base 1: no key, no jump, no spike to avoid)
L.zigzag={name:'Zigzag',w:7,d:9,h:3,start:[1,1,7],time:60,tier:'B',
 intent:'Walking and turning only, on a railed staircase-shaped path. Two one-block spurs at the corners hold coins: the place where a beginner overshoots is a small reward instead of an edge. No key (keys are taught on the next level).',
 blocks:rails([[1,1,7,'N'],[1,1,6,'NI IU'],[1,1,5,'N'],[1,1,4,'NI IU'],[2,1,5,'N'],[3,1,5,'N'],[3,1,4,'NI IU'],[3,1,3,'N'],[3,1,2,'NI IU'],[4,1,3,'N'],[5,1,3,'N'],[5,1,2,'N'],[5,1,1,'E U']])};
// ---------- walking, keys, spikes to walk round (before the jump tutorial)
L.outandback={name:'Out and back',w:7,d:8,h:3,start:[1,1,5],time:60,tier:'S',
 intent:'The locked exit is right behind the start; one key is at the far end of a U-shaped railed path whose legs are too far apart to jump, the other on a spur half way. Out, then back. Walking only.',
 blocks:rails([[1,1,5,'N'],[1,1,6,'E U'],[1,1,4,'N'],[1,1,3,'NI IU'],[2,1,3,'N'],[3,1,3,'N'],[3,1,2,'NI KU'],[4,1,3,'N'],[5,1,3,'NI IU'],[5,1,4,'N'],[5,1,5,'NI KU'],[5,1,6,'NI IU']])};
L.plaza={name:'Plaza',w:6,d:6,h:3,start:[1,1,4],time:60,tier:'S',
 intent:'A 4x4 railed plaza with three spiked blocks to walk round and three keys: one tucked behind the spikes, two in corners. The player reads the floor before moving; several orders work. Walking only.',
 blocks:rails([[1,1,1,'NI KU'],[2,1,1,'N'],[3,1,1,'N'],[4,1,1,'E U'],[1,1,2,'N'],[2,1,2,'S U'],[3,1,2,'S U'],[4,1,2,'NI IU'],
  [1,1,3,'N'],[2,1,3,'S U'],[3,1,3,'NI KU'],[4,1,3,'N'],[1,1,4,'N'],[2,1,4,'NI IU'],[3,1,4,'N'],[4,1,4,'NI KU']])};
L.slalom={name:'Slalom',w:5,d:10,h:3,start:[2,1,8],time:60,tier:'S',
 intent:'A railed lane three blocks wide with spiked blocks in the way: left or right round the first and the last, through the middle between the two in the centre. One key sits in the pocket right behind the first spike, the other beside the exit. Walking only.',
 blocks:rails([[1,1,8,'N'],[2,1,8,'N'],[3,1,8,'N'],[1,1,7,'N'],[2,1,7,'S U'],[3,1,7,'N'],[1,1,6,'N'],[2,1,6,'NI KU'],[3,1,6,'N'],[1,1,5,'S U'],[2,1,5,'N'],[3,1,5,'S U'],
  [1,1,4,'NI IU'],[2,1,4,'N'],[3,1,4,'NI IU'],[1,1,3,'N'],[2,1,3,'S U'],[3,1,3,'N'],[1,1,2,'N'],[2,1,2,'N'],[3,1,2,'N'],[1,1,1,'NI IU'],[2,1,1,'E U'],[3,1,1,'NI KU']])};
L.comb={name:'Comb',w:9,d:11,h:3,start:[4,1,9],time:40,tier:'S',
 intent:'A railed spine with four branches of different lengths and 40 s: a clock at the tip of the first, short one, keys at the tips of the two long ones, a coin round the corner of a bent one. Dead ends to visit in any order, the exit at the far end of the spine. Walking only.',
 blocks:rails([...row(4,1,[9,8,7,6,5,4,3,2]),[4,1,1,'E U'],[3,1,8,'NI CU'],[5,1,6,'N'],[6,1,6,'NI IU'],[7,1,6,'NI KU'],[3,1,4,'N'],[2,1,4,'N'],[2,1,3,'NI IU'],[5,1,3,'N'],[6,1,3,'NI KU']])};
// ---------- jumps known (after base 3 and 4)
L.hurdles={name:'Hurdles',w:5,d:12,h:3,start:[2,1,10],time:35,tier:'S',
 intent:'A straight railed line with three spiked blocks at uneven spacing. The exit is in the middle and the key at the far end, so the ball passes the locked exit, jumps on, and comes back jumping from the other side. Two coin spurs.',
 blocks:rails([[2,1,10,'N'],[2,1,9,'N'],[2,1,8,'S U'],[2,1,7,'N'],[3,1,7,'NI CU'],[2,1,6,'E U'],[2,1,5,'S U'],[2,1,4,'N'],[2,1,3,'S U'],[2,1,2,'N'],[1,1,2,'NI IU'],[2,1,1,'NI KU']])};
L.figureeight={name:'Figure eight',w:7,d:7,h:3,start:[1,1,4],time:50,tier:'S',
 intent:'Two railed rings sharing one block, and that block is spiked on top. The exit is on the first ring, right in front of the start, and one key is on each ring: the ball must jump the crossing to the second ring and jump it again to come back.',
 blocks:rails([[1,1,3,'E U'],[2,1,3,'N'],[3,1,3,'S U'],[1,1,4,'N'],[3,1,4,'N'],[1,1,5,'NI IU'],[2,1,5,'N'],[3,1,5,'NI KU'],
  [3,1,1,'N'],[4,1,1,'NI CU'],[5,1,1,'NI KU'],[3,1,2,'N'],[5,1,2,'NI IU'],[4,1,3,'N'],[5,1,3,'N']])};
L.checkerboard={name:'Checkerboard',w:7,d:7,h:3,start:[3,1,3],time:90,tier:'S',
 intent:'Nine lone railed blocks in a 3x3 grid, one gap apart in every direction: the ball starts in the middle and every move is a jump. Three keys on corners, the exit on the fourth, a coin and a clock on side stones. Free order.',
 blocks:rails([[1,1,1,'NI KU'],[3,1,1,'NI IU'],[5,1,1,'E U'],[1,1,3,'NI CU'],[3,1,3,'N'],[5,1,3,'N'],[1,1,5,'NI KU'],[3,1,5,'NI IU'],[5,1,5,'NI KU']])};
L.catwalk={name:'Catwalk',w:9,d:10,h:3,start:[7,1,8],time:15,race:true,tier:'S',
 intent:'The second race of the batch: 15 s on a winding railed path with one gap to jump. The two clocks are on one-block spurs beyond the second and third corners, so the countdown runs for a while before the first can be taken; the key is on the last straight.',
 blocks:rails([[1,8],[1,7],[1,6],[1,5],[2,5],[4,5],[4,4],[4,3],[4,2],[4,1],[5,2],[6,2],[7,2],[7,1],[7,3],[7,4],[7,5],[7,6]].map(([x,z])=>[8-x,1,z,({'1,5':'NI IU','4,4':'NI IU','4,1':'NI CU','7,1':'NI CU','7,4':'NI KU','7,6':'E U'})[x+','+z]||'N']))};
// ---------- climbing (before base 5)
L.staircase={name:'Staircase',w:7,d:9,h:6,start:[2,1,7],time:90,tier:'C',
 intent:'A staircase that turns: the first step is climbed heading north, the second heading east, the third heading north again, so the ball climbs faces in two directions. A key on the second riser, another on a side landing, the exit on top. Railed except the risers.',
 blocks:rails([[2,1,7,'N'],[2,1,6,'N'],[2,1,5,'N'],[2,2,5,'NI IS'],[1,2,5,'NI KU'],[3,2,5,'N'],[4,2,5,'N'],[4,3,5,'NI KW'],[4,3,4,'NI IU'],[4,3,3,'N'],[4,4,3,'E U']],{'2,2,5':'S','4,3,5':'W'})};
L.noticeboard={name:'Notice board',w:5,d:8,h:6,start:[2,1,6],time:90,tier:'C',
 intent:'A wall three blocks wide and three high stands at the end of a railed floor, with keys at three heights on its face. The ball climbs it and, for the first time, steers left and right on a wall. The exit is on top of the middle column.',
 blocks:rails([...[1,2,3].flatMap(x=>[[x,1,6,'N'],[x,1,5,'N'],[x,1,4,'N'],[x,1,3,'N']]),
  [1,2,3,'NI KS'],[2,2,3,'N'],[3,2,3,'NI IS'],[1,3,3,'N'],[2,3,3,'N'],[3,3,3,'NI KS'],[1,4,3,'NI IS'],[2,4,3,'EI KS U'],[3,4,3,'N']],
  Object.fromEntries([1,2,3].flatMap(x=>[2,3,4].map(y=>[x+','+y+',3','S']))))};
L.pillarroom={name:'Pillar room',w:5,d:5,h:6,start:[2,1,3],time:90,tier:'C',
 intent:'A small railed floor with a pillar three blocks high in the middle. The pillar can be climbed by any of its four faces: one key on top, one hidden on its far face, coins on the other sides; a third key in a floor corner and the exit in another.',
 blocks:[...rails([[1,1,1,'NI KU'],[2,1,1,'N'],[3,1,1,'E U'],[1,1,2,'N'],[2,1,2,'N'],[3,1,2,'N'],[1,1,3,'NI IU'],[2,1,3,'N'],[3,1,3,'N']]),
  [2,2,2,'NI IWS'],[2,3,2,'NI KNIE'],[2,4,2,'NI KU']]};
L.overthewall={name:'Over the wall',w:5,d:9,h:5,start:[1,1,7],time:90,tier:'C',
 intent:'A wall three blocks long and two high stands across the way. The ball climbs its front, walks along its top to the far end (a key on the way), and comes down the back, where the second key hides: the first time it comes down a wall on the far side. Railed elsewhere.',
 blocks:rails([[1,1,7,'N'],[1,1,6,'NI IU'],[1,1,5,'N'],[1,1,4,'N'],[2,1,4,'N'],[3,1,4,'N'],[1,2,4,'N'],[2,2,4,'N'],[3,2,4,'NI KN'],[1,3,4,'NI IS'],[2,3,4,'NI KU'],[3,3,4,'N'],
  [3,1,3,'N'],[3,1,2,'NI IU'],[3,1,1,'E U']],{'1,2,4':'S','2,2,4':'S','3,2,4':'SN','1,3,4':'S','2,3,4':'S','3,3,4':'SN'})};
// ---------- other faces (after the faces run, rails going away)
L.cshape={name:'Upside down',w:5,d:8,h:6,start:[2,1,6],time:90,tier:'F',
 intent:'Floor, wall, ceiling: the ball walks to the wall, climbs it, and at the top walks straight on to the underside of a ceiling that hangs over the floor it came from. One key is under the ceiling and one on top of it, so the ball has to go round its far end; the exit is under the ceiling.',
 blocks:[[2,1,6,'N'],[2,1,5,'N'],[3,1,5,'NI IU'],[2,1,4,'NI IU'],[2,1,3,'N'],[2,2,3,'NI IS'],[2,3,3,'N'],[2,4,3,'N'],[2,4,4,'NI IDKU'],[2,4,5,'NI KD'],[2,4,6,'E D']]};
L.pillarband={name:'Belt',w:5,d:5,h:6,start:[2,1,3],time:90,tier:'F',
 intent:'A lone pillar with the exit on top. Its middle block wears a belt of items on all sides: two keys and a coin, so the ball must walk round the pillar on its faces. A third key is on the back of the start block: look behind you.',
 blocks:[[2,1,3,'NI KS'],[2,1,2,'N'],[2,2,2,'NI IS'],[2,3,2,'NI KENIW'],[2,4,2,'E U']]};
L.twofloors={name:'Two floors',w:5,d:5,h:6,start:[2,1,3],time:45,tier:'F',
 intent:'Summit of the batch: two 3x3 floors joined by one pillar, 45 s. Climbing the pillar leads to the underside of the upper floor. Three keys on three kinds of face: on top of the upper floor, on a side of the pillar, and hidden under the middle of the LOWER floor; a clock on the lower floor and one under the upper floor; the exit on top.',
 blocks:[...[1,2,3].flatMap(x=>[1,2,3].map(z=>[x,1,z,x===1&&z===3?'NI CU':x===3&&z===1?'NI IU':x===2&&z===2?'NI KD':'N'])),[2,2,2,'N'],[2,3,2,'NI KE'],
  ...[1,2,3].flatMap(x=>[1,2,3].map(z=>[x,4,z,x===1&&z===1?'NI KU':x===3&&z===3?'NI CD':x===1&&z===3?'NI ID':x===3&&z===1?'E U':'N']))]};
module.exports=L;
