// Batch 2b: ten levels from the fun reviewer's ideas. No guard spikes unless stated (free edges). Required drops / fall-ups are at most 2 levels (camera check).
const rails=require('./levels3.js')._rails;const L={};
const rect=(x0,x1,z0,z1,y,f)=>{const o=[];for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++)o.push([x,y,z,(f&&f(x,z))||'N']);return o;};
// A - before base 5: a gap jump taken on an underside
L.ceiling={name:'Ceiling stones',w:5,d:10,h:5,start:[2,2,8],time:60,tier:'F',
 intent:'A bar in two parts with a one-block gap. The far part is spiked on top, so the way across is underneath. The end of the near part facing the gap is spiked: the way under is round the back end (a coin on it invites) or a side, so the ball travels north underneath and jumps the gap upside down from the block marked by a coin. The key is under the far part; the exit at its end is reached by rolling up round it. A clock under the near part.',
 blocks:[[2,2,8,'NI IS'],[2,2,7,'NI CD'],[2,2,6,'SI ID N'],[2,2,4,'S U'],[2,2,3,'SI KD U'],[2,2,2,'S U'],[2,2,1,'E U']]};
// B - before base 9: two chained fall-ups, exit on an underside
L.rungs={name:'Three rungs',w:5,d:12,h:7,start:[2,1,9],time:60,tier:'F',
 intent:'Three slabs, each two levels higher and further on, like the rungs of a ladder. Roll under the first and jump from its end block (marked by a coin): the ball falls up under the second, where a key is. A second jump from that very block falls up under the third, whose exit is on the underside: the two fall-ups chain. The other key is on TOP of the middle slab, so the ball also rolls round it and back under.',
 blocks:[[2,1,10,'N'],[2,1,9,'N'],[2,1,8,'N'],[2,1,7,'NI ID'],[2,3,5,'NI KD'],[2,3,4,'NI KU'],[2,5,3,'N'],[2,5,2,'E D']]};
// C relief
L.fence={name:'Under the fence',w:6,d:8,h:5,start:[2,2,6],time:70,tier:'F',
 intent:'A floating floor four wide is cut in two by a fence of spiked tops two rows deep, too deep to jump. The key is on the far side and the exit on the near side: the way across is under the floor (or along its side faces) and back. Coins and a clock under the floor.',
 blocks:[...rect(1,4,4,6,2,(x,z)=>x===4&&z===6?'E U':x===1&&z===4?'NI IU':null),...rect(1,4,2,3,2,(x,z)=>x===2&&z===3?'SI CD U':x===3&&z===2?'SI ID U':'S U'),...rect(1,4,1,1,2,(x,z)=>x===3?'NI KU':x===1?'NI IU':null)]};
L.sprint={name:'Hurdles sprint',w:5,d:13,h:3,start:[2,1,11],time:14,tier:'S',race:true,
 intent:'Pure sprint, 14 s and no clock: a straight railed line with three spiked blocks at uneven spacing. The key is at the far end and the exit near the middle, so the ball jumps out and back. The first two presses are safe. A faster echo of Hurdles.',
 blocks:rails([[2,1,11,'N'],[2,1,10,'N'],[2,1,9,'S U'],[2,1,8,'N'],[2,1,7,'E U'],[2,1,6,'N'],[2,1,5,'S U'],[2,1,4,'N'],[2,1,3,'N'],[2,1,2,'S U'],[2,1,1,'NI KU'],[1,1,3,'NI IU']])};
L.dice={name:'Dice',w:5,d:5,h:5,start:[2,3,2],time:45,tier:'F',
 intent:'A hollow cube three blocks a side, nothing lethal. Three keys sit in the middle of three side faces like the pips of a die, coins on corners, and the exit is in the middle of the underside. Free order: the player plans which face to visit next.',
 blocks:(()=>{const o=[];for(let x=1;x<=3;x++)for(let y=1;y<=3;y++)for(let z=1;z<=3;z++){if(x===2&&y===2&&z===2)continue;let t='N';if(x===3&&y===2&&z===2)t='NI KE';else if(x===2&&y===2&&z===1)t='NI KN';else if(x===1&&y===2&&z===2)t='NI KW';else if(x===2&&y===1&&z===2)t='E D';else if(x===2&&y===2&&z===3)t='NI CS';else if(x===1&&y===3&&z===1)t='NI IU';else if(x===3&&y===3&&z===3)t='NI IU';else if(x===3&&y===1&&z===1)t='NI ID';o.push([x,y,z,t]);}return o;})()};
L.coinrush={name:'Coin rush',w:7,d:7,h:5,start:[3,2,3],time:20,tier:'F',
 intent:'Greed against the clock: a small cross with a coin on every arm, on tops, undersides and tips. No key: the exit is two steps from the start and always open, and 20 s is far more than it needs. Only a fast, planned lap collects all seven coins.',
 blocks:[[3,2,3,'N'],[3,2,2,'NI ID'],[3,2,1,'NI IN'],[3,2,4,'E U'],[3,2,5,'NI IS'],[2,2,3,'NI IU'],[1,2,3,'NI IW'],[4,2,3,'NI ID'],[5,2,3,'NI IE']]};
// C harder
L.clocktower={name:'Clock tower',w:5,d:7,h:10,start:[2,1,5],time:8,tier:'F',race:true,
 intent:'Clock first, on a wall: 8 s at the start. The key is on top of a column seven blocks tall and the exit on the floor behind it, a round trip that is too long for 8 s at a human pace. The clock is half way up, on a side face: one roll round the corner on the way up buys the time. A coin on the other side.',
 blocks:[[2,1,5,'N'],[2,1,4,'N'],[2,1,3,'N'],[2,2,3,'N'],[2,3,3,'N'],[2,4,3,'NI CE'],[2,5,3,'NI IW'],[2,6,3,'N'],[2,7,3,'N'],[2,8,3,'NI KU'],[2,1,2,'N'],[3,1,2,'E U']]};
L.dash={name:'Downhill dash',w:6,d:13,h:7,start:[2,5,6],time:25,tier:'F',race:true,
 intent:'Three bars on one pillar, each longer than the one above; start on top, exit at the far end of the bottom one, a key on each bar, 25 s. Rolling down the pillar is safe and slow; jumping off the end of a bar is fast and lands on the bar below. A clock under the middle bar is the gamble.',
 blocks:[[2,5,7,'N'],[2,5,6,'N'],[2,5,5,'NI KU'],[2,4,6,'N'],[2,3,9,'NI KU'],[2,3,8,'N'],[2,3,7,'N'],[2,3,6,'N'],[2,3,5,'NI CD'],[2,3,4,'N'],[2,3,3,'NI IU'],[2,2,6,'N'],
  [2,1,11,'NI KU'],[2,1,10,'N'],[2,1,9,'N'],[2,1,8,'N'],[2,1,7,'N'],[2,1,6,'N'],[2,1,5,'NI IU'],[2,1,4,'N'],[2,1,3,'N'],[2,1,2,'N'],[2,1,1,'E U'],[3,1,7,'N'],[3,1,6,'N'],[3,1,5,'N']]};
L.doubleband={name:'Double band',w:7,d:9,h:9,start:[3,1,7],time:75,tier:'C',
 intent:'The Wall hop wall grown to five wide and six high, with two spiked bands that each leave the right-hand column open. Key 1 is above the first band on the left; key 2 is straight above it, over the second band. After key 1 the choice is real: jump the band on the spot and land on key 2, or walk across the wall to the open column and back. A clock low on the right, coins for the jumper. Exit behind the top.',
 blocks:rails([[3,1,7,'N'],[3,1,6,'NI IU'],[3,1,5,'N'],...[1,2,3,4,5].map(x=>[x,1,4,'N']),[1,2,4,'N'],[2,2,4,'N'],[3,2,4,'N'],[4,2,4,'N'],[5,2,4,'NI CS'],
  ...[1,2,3,4].map(x=>[x,3,4,'S S']),[5,3,4,'N'],[1,4,4,'NI KS'],[2,4,4,'N'],[3,4,4,'NI IS'],[4,4,4,'N'],[5,4,4,'N'],
  ...[1,2,3,4].map(x=>[x,5,4,'S S']),[5,5,4,'N'],[1,6,4,'NI KS'],[2,6,4,'N'],[3,6,4,'NI IS'],[4,6,4,'N'],[5,6,4,'N'],...[1,2,3,4,5].map(x=>[x,7,4,'N']),
  [1,7,3,'N'],[2,7,3,'N'],[3,7,3,'E U'],[4,7,3,'N'],[5,7,3,'NI IU']],
  Object.fromEntries([[1,1],[5,1],...[1,2,3,4,5].map(x=>[x,2]),[5,3],...[1,2,3,4,5].map(x=>[x,4]),[5,5],...[1,2,3,4,5].map(x=>[x,6]),...[1,2,3,4,5].map(x=>[x,7])].map(([x,y])=>[x+','+y+',4','S'])))};
L.wallchecker={name:'Wall checkerboard',w:7,d:8,h:8,start:[3,1,6],time:70,tier:'F',
 intent:'Checkerboard stood upright: nine lone blocks in a vertical three-by-three grid, played on their south faces. Every move between them is a jump on a wall: up, down or sideways. Keys on three corners, the exit on the south face of the fourth, free order.',
 blocks:[[3,1,6,'N'],[3,1,5,'N'],[1,2,4,'E S'],[3,2,4,'N'],[5,2,4,'NI KS'],[1,4,4,'NI IS'],[3,4,4,'NI CS'],[5,4,4,'NI IS'],[1,6,4,'NI KS'],[3,6,4,'NI IS'],[5,6,4,'NI KS']]};
module.exports=L;
