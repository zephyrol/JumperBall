// Fire section (base 36 to 47), 2026-12-24.
const rails=require('./levels3.js')._rails;const L={};
// ---- the author's idea: a straight line of fire and brittle blocks where rushing burns and stopping falls
const lane=(s,z0)=>[...s].map((c,i)=>c==='.'?null:[1,1,z0-i,{N:'N',F:'F',B:'B',C:'NI CU',I:'BI IU',E:'E U'}[c]]).filter(Boolean);
L.slowburn={name:'Slow burn',w:3,d:22,h:3,start:[1,1,20],time:60,tier:'F',pause:true,
 intent:"The author's idea: one straight line over the void, FF.BBB.FF.BBB.FF, every gap a jump. Fire says hurry, brittle says do not stop, and the answer is in between: rushing bursts the ball, so it has to linger a moment on the brittle blocks to cool down. Regular rhythm and a wide window (about 450 ms per brittle block for a player who hesitates 100 ms on each fire). Flash point follows it with a tighter, irregular line.",
 blocks:lane('N.FF.BIB.FF.BIB.FF.E',20)};
L.flashpoint={name:'Flash point',w:3,d:24,h:3,start:[1,1,22],time:60,tier:'F',pause:true,
 intent:"The author's idea: one straight line over the void, FF.BB.FF.B.F.BB.FF, every gap a jump, an irregular rhythm. Fire says hurry, brittle says do not stop, and the answer is in between: rushing bursts the ball, as early as the fourth fire with a slight hesitation, so it has to linger on each brittle block to cool down, without staying the 0.6 s after which it falls. Real window per brittle block: about 270 ms for a player who hesitates 100 ms on each fire, 130 ms at 200 ms.",
 blocks:lane('N.FF.BI.FF.I.F.BI.FF.E',22)};
// ---- designs by the fun reviewer, slots by the difficulty reviewer
const row=(x,y,zs,t)=>zs.map(z=>[x,y,z,t]);
L.counttwo={name:'Count to two',w:9,d:11,h:3,start:[2,1,9],time:60,tier:'F',
 intent:'Two fire blocks in a row can be walked, three cannot. Five fire blocks lie straight ahead of the start and the exit is behind them; the key is on the other way, to the east, where the fire comes two by two with a bend between to cool down.',
 blocks:rails([...row(2,1,[9,8,2,1],'N'),...row(2,1,[7,6,5,4,3],'F'),[3,1,8,'N'],[4,1,8,'N'],[5,1,8,'N'],[5,1,7,'F'],[5,1,6,'F'],[5,1,5,'NI KU'],[6,1,5,'N'],[7,1,5,'N'],[7,1,4,'N'],[7,1,3,'F'],[7,1,2,'F'],[7,1,1,'N'],[6,1,1,'N'],[5,1,1,'E U'],[4,1,1,'N'],[3,1,1,'NI IU']],{})};
L.hotsteps={name:'Hot steps',w:7,d:10,h:10,start:[2,1,7],time:60,tier:'F',
 intent:'Fire on walls. Climb a wall of two fire blocks to a landing, already hot. Straight on, a wall of three fire blocks kills; on the right, a wall of two, but only for a ball that has cooled down on the landing first. The key is on the last face before the exit.',
 blocks:rails([...row(2,1,[8,7,6],'N'),[2,2,5,'F'],[2,3,5,'F'],[2,4,5,'NI IS'],[2,4,4,'N'],[2,5,3,'F'],[2,6,3,'F'],[2,7,3,'F'],[2,8,3,'N'],[3,5,4,'F'],[3,6,4,'F'],[3,7,4,'NI KW'],[4,7,4,'N'],[5,7,4,'E U']],{'2,4,5':'S','2,8,3':'S','3,7,4':'W'})};
L.coolside={name:'The cool side',w:5,d:16,h:4,start:[2,2,13],time:90,tier:'F',
 intent:'Eight fire blocks in a row between the start and the exit: one too many, even jumping every other block. The way is upside down: roll under the start, walk two fire blocks, and cool down on blocks hanging under the line, the second one carrying the key on its lowest face.',
 blocks:[...row(2,2,[14,13,4],'N'),...row(2,2,[12,11,10,9,8,7,6,5],'F'),[2,1,10,'N'],[2,1,7,'NI KD'],[2,2,3,'E U']]};
L.firedrill={name:'Fire drill',w:10,d:13,h:3,start:[2,1,11],time:16,tier:'F',race:true,
 intent:'A race: six pairs of fire blocks with one safe block between them. Walking every block forces long waits to cool down and misses the limit; jumping over one fire of each pair keeps the ball cool and is fast enough.',
 blocks:rails([...row(2,1,[11,10,7],'N'),...row(2,1,[9,8,6,5],'F'),[2,1,4,'NI KU'],[3,1,4,'F'],[4,1,4,'F'],[5,1,4,'N'],[6,1,4,'F'],[7,1,4,'F'],[8,1,4,'NI KU'],[8,1,5,'F'],[8,1,6,'F'],[8,1,7,'N'],[8,1,8,'F'],[8,1,9,'F'],[8,1,10,'E U']],{})};
L.runway={name:'Clear the runway',w:7,d:15,h:4,start:[2,1,13],time:120,tier:'F',
 intent:'A pad in front of the start throws the ball towards the exit, but a brittle block above the runway cuts the flight short and the ball falls into the void. The high walkway on the right leads to that brittle block: crossing it (a key behind it) makes it fall and clears the runway. Then back to the start, over the first two fire blocks, cool down before the pad (a key on it), and land on fire, still cool enough to cross what is left.',
 blocks:rails([...row(2,1,[13,12,9,2],'N'),[3,1,13,'N'],[4,1,13,'N'],[5,1,13,'N'],...row(5,2,[12,11,10,9,8,7,6,5],'N'),[4,2,5,'N'],[3,2,5,'NI IU'],...row(2,1,[11,10,5,4,3],'F'),[2,1,8,'JI KU U'],[2,2,5,'B'],[1,2,5,'NI KU'],[2,1,1,'E U']],{'5,2,12':'S'})};
module.exports=L;
