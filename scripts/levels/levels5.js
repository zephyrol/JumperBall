// Jump practice before base 3: gaps only, no spikes on top.
const rails=require('./levels3.js')._rails;const L={};
L.firstjump={name:'Mind the gap',w:7,d:12,h:3,start:[2,1,10],time:60,tier:'S',
 intent:'First level that needs a jump, placed before base 3. Only one-block gaps, no spike on any top face. One gap straight ahead, then a choice: a gap to the east leads to the key (and a coin behind it), a gap to the north leads to the locked exit. Three or four jumps. Railed, so walking into a gap kills instead of rolling onto a side face.',
 blocks:rails([[2,1,10,'N'],[2,1,9,'N'],[2,1,8,'N'],[2,1,6,'NI IU'],[2,1,5,'N'],[4,1,5,'NI KU'],[5,1,5,'NI CU'],[2,1,3,'N'],[2,1,2,'E U']])};
L.islands={name:'Ring of islands',w:9,d:10,h:3,start:[1,1,7],time:90,tier:'S',
 intent:'Second jump practice before base 3. Eight islands of one, two or three blocks form a loop, one gap apart; the locked exit is right behind the start, so the ball goes all the way round (either way) and comes back to it. Two keys on opposite sides, coins on the corners, a clock on a single stone. The single stones show what the hint says: a jump clears one gap, so the stone in the middle is the way across. No spike on any top face. Railed.',
 blocks:rails([[1,1,8,'E U'],[1,1,7,'N'],[1,1,6,'N'],[1,1,5,'N'],[1,1,3,'N'],[1,1,1,'NI IU'],[2,1,1,'N'],[4,1,1,'N'],[5,1,1,'NI KU'],
  [7,1,1,'N'],[7,1,2,'NI IU'],[7,1,4,'NI CU'],[7,1,6,'N'],[7,1,7,'N'],[7,1,8,'NI IU'],[6,1,8,'N'],[4,1,8,'N'],[3,1,8,'NI KU']])};
module.exports=L;
