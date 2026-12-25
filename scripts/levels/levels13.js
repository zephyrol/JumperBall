// Batch 5: the brittle section (between base 27 and the fire introduction, base 36).
// A brittle block (B) starts to fall 0.6 s after the ball touches it and is gone for the rest of the attempt.
const rails=require('./levels3.js')._rails;const L={};
// ---- teaching, right after base 27
L.brittle1={name:'Keep moving',w:7,d:11,h:4,start:[2,2,9],time:45,tier:'S',
 intent:'Brittle blocks as the only way, twice. Three brittle blocks over the void join the start to a landing: no floor below, no way round, so they are crossed without stopping. On the landing the path simply ends on one more brittle block, with the key and the exit two levels below it: standing still on it is the way down. Guard spikes on the solid blocks keep the ball on the tops.',
 blocks:rails([[2,2,9,'N'],[2,2,8,'N'],[2,2,7,'B'],[2,2,6,'B'],[2,2,5,'B'],[2,2,4,'NI IU'],[2,2,3,'B'],[2,0,3,'N'],[3,0,3,'NI KU'],[4,0,3,'E U']])};
L.bridge={name:'Two bridges',w:7,d:11,h:3,start:[2,1,8],time:60,tier:'S',
 intent:'Two brittle bridges over the void and nothing else. One leads from the start to the island with the key; it falls behind the ball. The other leads from the island back to the exit, which is beside the start. Each bridge works once, and there is no solid way round. Guard spikes on the solid blocks.',
 blocks:rails([[2,1,9,'N'],[2,1,8,'N'],[3,1,8,'E U'],[4,1,8,'N'],[4,1,9,'NI IU'],[2,1,7,'B'],[2,1,6,'B'],[2,1,5,'B'],[2,1,4,'N'],[3,1,4,'NI KU'],[4,1,4,'N'],[4,1,5,'B'],[4,1,6,'BI CU'],[4,1,7,'B']])};
// ---- ramp to base 29
L.trapdoor={name:'Trapdoor',w:6,d:11,h:5,start:[2,3,8],time:60,tier:'F',
 intent:'Brittle as a floor that opens when stood on. A deck has two brittle squares. The first one the ball meets is above the exit corridor, the second above a small room with the key and a clock, each two levels down. Standing on the first one is the natural move and the wrong one: nothing leads back from the exit corridor. It has to be jumped over; stairs lead from the key room back to the far end of the deck, and the hole left by the first trapdoor is then the way down to the exit. Guard spikes keep the ball on the top of the deck, so the first trapdoor cannot be walked round.',
 blocks:rails([[2,3,9,'N'],[2,3,8,'N'],[2,3,7,'N'],[2,3,6,'B'],[2,3,5,'NI IU'],[2,3,4,'N'],[2,3,3,'B'],[2,3,2,'N'],
  [2,1,6,'N'],[3,1,6,'NI IU'],[4,1,6,'E U'],
  [2,1,3,'NI KU'],[2,1,2,'NI CU'],[2,2,1,'N']],{'2,2,1':'S','2,3,2':'N'})};
L.tower={name:'Small tower',w:7,d:7,h:7,start:[3,5,4],time:75,tier:'F',
 intent:'Three small floors stacked two levels apart, each with one brittle block as the lift down, and each hiding its key differently. Top: the key is on a side stone, one jump away. Middle: the lift is the first block ahead and the key is beyond it, so the lift must be jumped over and back before it is ridden; a clock on a side stone. Bottom: the key is under the floor and the exit on top. Each lift works once and nothing leads back up.',
 blocks:[[3,5,4,'N'],[3,5,3,'NI IU'],[3,5,2,'B'],[5,5,3,'NI KU'],
  [3,3,2,'N'],[3,3,3,'B'],[3,3,4,'N'],[3,3,5,'NI KU'],[1,3,2,'NI CU'],
  [3,1,3,'N'],[3,1,2,'NI KD'],[3,1,4,'E U']]};
// ---- no brittle: a false good direction
// ---- brittle with pads
L.demolition={name:'Demolition',w:9,d:12,h:6,start:[2,3,9],time:60,tier:'F',
 intent:'A brittle block changes what a pad does, once. Straight ahead of the start, a step leads to a walkway that runs round to the top of a brittle block and across it to a clock: the bait. The second key is at the very end of that walkway, one square before the block: the ball has to go all the way round for it and come back to the start. To the right of the start, a pad faces that same block, which stands three squares ahead of it, one level up: while it stands, the flight is cut to two and lands on a ledge with the key; from the ledge the ball climbs the block and rides it down onto the exit. Crossing the block from the walkway first makes it fall: the pad then flies past the ledge for good, onto a locked exit. Guard spikes keep the ball on the tops.',
 blocks:rails([[2,3,10,'N'],[2,3,9,'N'],[2,3,8,'N'],[2,3,7,'N'],[3,3,9,'J U'],[5,3,9,'NI KU'],[6,4,9,'B'],[6,1,9,'E U'],
  [2,4,6,'N'],[3,4,6,'N'],[4,4,6,'NI IU'],[5,4,6,'N'],[6,4,6,'N'],[6,4,7,'N'],[6,4,8,'NI KU'],[6,4,10,'NI CU']],{'2,4,6':'S','5,3,9':'E'})};
// ---- teaching before base 34: wait under a brittle block
L.lift={name:'Going up',w:5,d:10,h:5,start:[2,1,8],time:60,tier:'F',
 intent:'The trick base 34 demands, on its own, and with no other way. A slab ends on a brittle block, and a second slab hangs two levels above that block and back over the first. Rolled under the lower slab and stopped under the brittle block, the ball waits: the block falls away and the ball falls up onto the underside of the upper slab, where the key is. A jump from underneath reaches nothing. The exit is on top of the upper slab, at its far end. Stepping on the brittle block from above drops the ball into the void.',
 blocks:[[2,1,8,'N'],[2,1,7,'NI ID'],[2,1,6,'N'],[2,1,5,'B'],[2,3,5,'NI KD'],[2,3,6,'NI CU'],[2,3,7,'E U']]};
// ---- summit: the obvious way is the last way
L.shortway={name:'The short way',w:8,d:13,h:5,start:[2,2,8],time:60,tier:'F',
 intent:'A trap sprung in the first moves. Beside the start a brittle bridge leads straight to the exit, in full view, with a coin on its first block; the exit is locked. Crossing strands the ball: the bridge is gone and the keys are behind and under the start platform, whose sides are spiked except at its far end. The real way to the exit is the underside of the bait. A clock under the platform.',
 blocks:rails([[2,2,11,'NI KU'],[2,2,10,'N'],[2,2,9,'NI KD'],[2,2,8,'NI CD'],[2,2,7,'N'],[3,2,8,'BI IU'],[4,2,8,'B'],[5,2,8,'B'],[6,2,8,'E U']],{'2,2,11':'S'})};
L.knot={"name":"Knot","w":11,"d":11,"h":10,"start":[5,4,8],"time":150,"tier":"F","blocks":[[5,4,8,"N"],[5,4,7,"N"],[5,4,6,"NI CU"],[5,4,5,"NI CN"],[5,5,5,"N"],[5,6,5,"N"],[5,7,5,"B"],[5,7,6,"NI IE"],[5,8,6,"N"],[5,9,6,"B"],[5,9,7,"NI KE"],[5,9,8,"N"],[4,9,8,"NI KD"],[3,9,8,"N"],[2,9,8,"B"],[2,9,9,"B"],[1,9,9,"BI KU"],[1,9,8,"N"],[1,9,7,"N"],[1,9,6,"N"],[1,8,6,"NI KS"],[2,8,6,"N"],[2,8,7,"NI IE"],[2,8,8,"E E"]],"intent":"A single path of twenty-four blocks that turns along all three axes, with four keys on faces that cannot all be seen from one place and the exit on a face of the last block. Five of its ordinary blocks are brittle: each one falls behind the ball, so the path cannot be walked back and forth freely and the order of the keys has to be planned. Checked finishable by a player who does one action per brittle block."};
// ---- the two hard levels that end the brittle section (designs by the fun reviewer, criteria by the difficulty reviewer)
L.climbfall={name:'Climbing by falling',w:7,d:9,h:7,start:[2,3,6],time:120,tier:'F',
 intent:'Three slabs float two levels apart, joined by nothing: the only way up is to be under a brittle block when it gives way. The ball starts on the middle slab. Low slab: a key at its far end, a brittle block at the end under the middle slab. Middle slab: a key underneath, above that brittle block, and a brittle block with a coin at its north end, under the high slab. High slab: a key underneath, the exit on top at its far end. Route: drop onto the low slab for its key, roll under it, wait under the first brittle block and fall up under the middle slab; go along under it, wait under the second and fall up under the high slab; roll round to the exit. Bait: from the start, the brittle block with the coin looks like the last step towards the exit; walking onto it rides it into the void. Each brittle block works once, so the low key must be taken before going up.',
 blocks:[[2,1,7,'B'],[3,1,7,'N'],[4,1,7,'N'],[5,1,7,'NI KU'],
  [2,3,7,'NI KD'],[2,3,6,'N'],[2,3,5,'NI CU'],[2,3,4,'N'],[2,3,3,'BI IU'],
  [2,5,3,'NI KD'],[3,5,3,'N'],[4,5,3,'E U']]};
L.well={name:'The well',w:7,d:14,h:7,start:[3,3,7],time:150,tier:'F',
 intent:'A deck two blocks wide, a high deck floating two levels above its south end, a ground row two levels below, and one-way moves between them. South end of the deck: a brittle block; stopped under it, the ball falls up under the high deck (a key), then rolls round to its top (a second key) and drops back onto the deck. North end of the deck: a pad that throws the ball onto a lone brittle stone carrying the third key, which then rides down to the ground row; the exit is at the far end of that row, under the first brittle block, and nothing leads back up. Two baits in view from the start: the pad and its key straight ahead (taken first, they end on the ground without the other keys), and the brittle block at the south end, which from above is a lift straight down to the locked exit.',
 blocks:[...[5,6,7,8,9,10].flatMap(z=>[[2,3,z,z===5?'J U':z===10?'B':'N'],[3,3,z,z===5?'NI IU':'N']]),
  [2,5,10,'NI KD'],[3,5,10,'NI CU'],[4,5,10,'NI KU'],
  [2,3,2,'BI KU'],
  ...[2,3,4,5,6,7,8,9].map(z=>[2,1,z,z===6?'NI IU':'N']),[2,1,10,'E U']]};
// ---- the author's idea: on a lone brittle block, one step over its edge changes face before it falls
L.turnaround={lift:true,name:'Turnaround',w:10,d:15,h:8,start:[2,6,13],time:120,tier:'F',
 intent:"The author's idea, used three times. Each platform ends on a low wall whose top is spiked, with a lone brittle block one jump beyond it, over the void. The ball jumps over the wall onto the brittle block; there is time for exactly one step, over its far edge onto its side. On that face 'down' points back: when the block gives way, the ball falls back onto the far face of the wall, which cannot be reached any other way. It then rolls sideways along that face (a key on it) to the wall's other end, and down onto the next platform. North, then east, then north again, where the last wall leads down onto the exit. Standing still on a brittle block drops the ball into the void, as does anything but that one step. Guard spikes on the platforms.",
 blocks:rails([[2,6,13,'N'],[2,6,12,'N'],[2,6,11,'N'],[2,6,10,'S U'],[3,6,10,'SI KN U'],[4,6,10,'S U'],[4,5,10,'N'],[2,6,9,'B'],
  [4,4,9,'N'],[5,4,9,'NI IU'],[6,4,9,'N'],[7,4,9,'S U'],[7,4,8,'SI KE U'],[7,4,7,'S U'],[7,3,7,'N'],[8,4,9,'B'],
  [8,2,7,'N'],[8,2,6,'NI CU'],[8,2,5,'N'],[8,2,4,'S U'],[7,2,4,'S U'],[6,2,4,'S U'],[6,1,4,'N'],[8,2,3,'B'],[6,0,3,'E U']],
  {'2,6,10':'N','3,6,10':'N','4,6,10':'N','4,5,10':'N','7,4,9':'E','7,4,8':'E','7,4,7':'E','7,3,7':'E','8,2,4':'N','7,2,4':'N','6,2,4':'N','6,1,4':'N'})};
module.exports=L;
