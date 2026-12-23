// Lateral-face jumps (author's request): parts that cannot be reached by rolling only.
const rails=require('./levels3.js')._rails;const L={};
const sk=(cells)=>Object.fromEntries(cells.map(c=>[c,'S']));
L.wallhop={name:'Wall hop',w:6,d:9,h:7,start:[2,1,7],time:90,tier:'C',
 intent:'First jump taken ON a wall. A wall four wide and four high has a spiked band across its whole width; rolling up into it kills. From the row below, a jump straight up the wall clears the band. One key is above the band on the left; the other is below the band on the far right, cut off from the arrival column by a spiked cell, so it is reached by jumping DOWN over the band and left by jumping back up. A clock low on the left. Exit behind the top.',
 blocks:rails([[2,1,7,'N'],[2,1,6,'NI IU'],[2,1,5,'N'],[1,1,4,'N'],[2,1,4,'N'],[3,1,4,'N'],[4,1,4,'N'],[1,2,4,'NI CS'],[2,2,4,'N'],[3,2,4,'S S'],[4,2,4,'NI KS'],
  [1,3,4,'S S'],[2,3,4,'S S'],[3,3,4,'S S'],[4,3,4,'S S'],[1,4,4,'NI KS'],[2,4,4,'N'],[3,4,4,'NI IS'],[4,4,4,'N'],[1,5,4,'N'],[2,5,4,'N'],[3,5,4,'N'],[4,5,4,'N'],
  [1,5,3,'N'],[2,5,3,'E U'],[3,5,3,'N'],[4,5,3,'NI IU']],
  sk(['1,1,4','4,1,4','1,2,4','2,2,4','4,2,4','1,4,4','2,4,4','3,4,4','4,4,4','1,5,4','2,5,4','3,5,4','4,5,4']))};
L.wallgap={name:'Across the gap',w:7,d:9,h:6,start:[1,1,7],time:90,tier:'C',
 intent:'Three wall panels stand side by side with a one-block gap between them; the floor only reaches the first, whose top is spiked. On a wall, a sideways jump crosses a gap: one jump to the middle panel (the tall one, with a clock on it and the exit behind its top), one more to the third panel for the second key and a coin at its foot, and back.',
 blocks:rails([[1,1,7,'N'],[1,1,6,'NI IU'],[1,1,5,'N'],[1,1,4,'N'],[1,2,4,'N'],[1,3,4,'N'],[1,4,4,'S US'],
  [3,1,4,'N'],[3,2,4,'NI KS'],[3,3,4,'NI CS'],[3,4,4,'N'],[3,5,4,'N'],[3,5,3,'E U'],
  [5,1,4,'NI IS'],[5,2,4,'N'],[5,3,4,'NI KS'],[5,4,4,'S US']],
  sk(['1,1,4','1,2,4','1,3,4','3,1,4','3,2,4','3,3,4','3,4,4','3,5,4','5,1,4','5,2,4','5,3,4']))};
module.exports=L;
