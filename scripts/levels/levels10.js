// Batch 3: jump pads (after base 16-19, base 20 and base 21). A pad (J + faces) launches the ball 3 blocks the way it is heading.
const rails=require('./levels3.js')._rails;const L={};
const rect=(x0,x1,z0,z1,y,f)=>{const o=[];for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++)o.push([x,y,z,(f&&f(x,z))||'N']);return o;};
// ---- after base 19
L.padtrap={name:'Mind the pad',w:7,d:19,h:3,start:[2,1,16],time:60,tier:'S',
 intent:'Avoiding a pad is the point. A railed path with pads that do not all help. The first, five blocks from the start so the hint is read first, throws the ball onto spikes: it is jumped over like a spiked block. At the junction, the pad to the east throws the ball into the void and is jumped over too, on the way to the exit. The pad to the north is the good one: it crosses a two-block gap to the key island. The island pad that throws the ball home is round the corner, away from the landing block.',
 blocks:rails([[2,1,16,'N'],[2,1,15,'N'],[2,1,14,'N'],[2,1,13,'N'],[2,1,12,'N'],[2,1,11,'J U'],[2,1,10,'N'],[2,1,9,'NI IU'],[2,1,8,'S U'],[2,1,7,'N'],[3,1,7,'J U'],[4,1,7,'N'],[5,1,7,'E U'],
  [2,1,6,'J U'],[2,1,3,'N'],[2,1,2,'NI KU'],[1,1,2,'NI CU'],[1,1,3,'N'],[1,1,4,'J U'],[1,1,7,'N']])};
L.padplaza={name:'Launch plaza',w:12,d:10,h:4,start:[5,2,8],time:90,tier:'F',
 intent:'A pad throws the ball the way it was going. A 3x3 floating plaza has a pad in the middle of three of its edges; entered from the centre, each one throws the ball across a two-block gap to an island. Entered sideways, it throws the ball into the void. Each island has its own pad pointing home. The likeliest wrong entry (the west pad taken heading north) lands on a spare block with a coin, one jump from the plaza. A key on two islands, the exit on the third; free order.',
 blocks:[[4,2,6,'NI IU'],[5,2,6,'J U'],[6,2,6,'N'],[4,2,7,'J U'],[5,2,7,'N'],[6,2,7,'J U'],[4,2,8,'N'],[5,2,8,'N'],[6,2,8,'NI IU'],
  [5,2,3,'N'],[5,2,2,'NI KU'],[6,2,2,'NI CU'],[6,2,3,'J U'],
  [4,2,4,'NI IU'],[9,2,7,'N'],[10,2,7,'NI KU'],[10,2,8,'N'],[9,2,8,'J U'],
  [1,2,7,'N'],[1,2,6,'E U'],[1,2,8,'NI IU'],[2,2,8,'J U']]};
L.backstop={name:'Backstop',w:9,d:10,h:4,start:[3,1,7],time:60,tier:'S',
 intent:'One pad, two destinations, chosen by the approach. Taken heading east from the side path (where the first key is), the flight is the full three blocks and reaches the second key island; the pad that throws the ball home is at the far end of the island, away from the landing block. Taken heading north, a wall standing three blocks ahead cuts the flight to two and drops the ball on the exit; landing back on the pad from there throws the ball home too, so nothing is lost by trying.',
 blocks:rails([[3,1,8,'N'],[3,1,7,'N'],[3,1,6,'N'],[3,1,5,'J U'],[3,1,3,'E U'],[3,1,2,'N'],[3,2,2,'N'],[2,1,7,'N'],[1,1,7,'NI KU'],[1,1,6,'N'],[1,1,5,'NI CU'],[2,1,5,'N'],
  [6,1,5,'N'],[7,1,5,'NI KU'],[7,1,6,'NI IU'],[7,1,7,'N'],[6,1,7,'J U']],{'3,2,2':'S'})};
L.launchwall={name:'Launch wall',w:5,d:9,h:10,start:[2,1,7],time:60,tier:'C',
 intent:'A pad on a wall, and a decision to take it. A wall three wide has a spiked band two rows deep, too deep for a jump on the wall. The ball arrives in the middle column; on the left column, one row up, a pad throws it three rows up, over the band. The right column is a visible dead end under the band. Above the band: a clock on the right, the key at the top of the left column, the exit behind the top.',
 blocks:rails([[2,1,7,'N'],[2,1,6,'NI IU'],[2,1,5,'N'],[1,1,4,'N'],[2,1,4,'N'],[3,1,4,'N'],[1,2,4,'N'],[2,2,4,'N'],[3,2,4,'N'],[1,3,4,'J S'],[2,3,4,'S S'],[3,3,4,'NI IS'],
  ...[1,2,3].flatMap(x=>[[x,4,4,'S S'],[x,5,4,'S S']]),[1,6,4,'N'],[2,6,4,'N'],[3,6,4,'NI CS'],[1,7,4,'NI KS'],[2,7,4,'N'],[3,7,4,'N'],[1,7,3,'NI IU'],[2,7,3,'E U'],[3,7,3,'N']],
  Object.fromEntries([[1,1],[3,1],[1,2],[2,2],[3,2],[3,3],[1,6],[2,6],[3,6],[1,7],[2,7],[3,7]].map(([x,y])=>[x+','+y+',4','S'])))};
// ---- after base 20
L.trampoline={name:'Trampoline terraces',w:6,d:14,h:7,start:[3,5,12],time:35,tier:'F',
 intent:'Two lanes going downhill, and each edge has a right answer. At the first edge the plain lane is the one to take: a jump lands on a small island with the first key, while the pad of the other lane flies past it (the island can still be reached by walking back up from the terrace below). At the second edge the island under a plain jump is spiked, so the pad is the way, and it lands on the second key. A clock on the middle terrace, 35 s.',
 blocks:[[2,5,12,'NI IU'],[3,5,12,'N'],[2,5,11,'N'],[3,5,11,'N'],[2,5,10,'J U'],[3,5,10,'N'],[3,4,8,'NI KU'],
  [2,3,7,'N'],[3,3,7,'N'],[2,3,6,'NI IU'],[3,3,6,'NI CU'],[2,3,5,'J U'],[3,3,5,'N'],[3,2,3,'S U'],
  [2,1,2,'NI KU'],[3,1,2,'N'],[2,1,1,'E U'],[3,1,1,'N']]};
L.lift={name:'Express lift',w:5,d:7,h:11,start:[2,1,5],time:12,tier:'F',race:true,
 intent:'Up fast, down slow, 12 s. Two pads on the face of a column eight blocks tall carry the ball to the top in one go; one key is on top, the other low on a side face, and the exit is on the floor behind. The lift cannot be stopped on the way up, so the clock, on the other side face half way, is taken on the way down.',
 blocks:[[2,1,5,'N'],[2,1,4,'N'],[2,1,3,'N'],[2,2,3,'J S'],[2,3,3,'NI KW'],[2,4,3,'N'],[2,5,3,'J S'],[2,6,3,'NI CE'],[2,7,3,'NI IW'],[2,8,3,'N'],[2,9,3,'NI KU'],[2,1,2,'N'],[3,1,2,'E U']]};
// ---- after base 21
L.slingshot={name:'Slingshot',w:5,d:14,h:7,start:[2,1,11],time:60,tier:'F',
 intent:'Three rungs at speed: three slabs, each two levels higher and three blocks further on, too far for a jump. A pad on the underside at the end of each slab flings the ball three blocks, and it then falls up under the next. A key under the middle slab and one on top of it; the exit is on the last underside.',
 blocks:[[2,1,12,'N'],[2,1,11,'N'],[2,1,10,'NI IU'],[2,1,9,'J D'],[2,3,6,'NI KU'],[2,3,5,'NI KD'],[2,3,4,'J D'],[2,5,1,'E D']]};
L.overunder={name:'Over and under',w:6,d:11,h:5,start:[2,2,9],time:75,tier:'F',
 intent:'A one-way door. A floating floor is cut by a fence of spiked tops two rows deep; a pad in front of it throws the ball over. There is no pad on the far side, where the first key is: the way back to the exit is under the floor, where the second key and a clock hide under the fence.',
 blocks:[...rect(1,4,8,9,2,(x,z)=>x===4&&z===9?'E U':x===1&&z===8?'NI IU':null),...rect(1,4,7,7,2,(x,z)=>x===2?'J U':null),...rect(1,4,5,6,2,(x,z)=>x===3&&z===5?'SI CD U':x===2&&z===5?'SI KD U':'S U'),...rect(1,4,3,4,2,(x,z)=>x===3&&z===3?'NI KU':x===1&&z===3?'NI IU':null)]};
module.exports=L;
