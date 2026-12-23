// Second-generation levels (after the three reviews). Blocks: [x,y,z,'tokens'].
const L={};
// --- Downhill: descending square spiral, a race started with 10 s
{const ring=[];for(let x=1;x<=5;x++)ring.push([x,1]);for(let z=2;z<=5;z++)ring.push([5,z]);for(let x=4;x>=1;x--)ring.push([x,5]);for(let z=4;z>=2;z--)ring.push([1,z]);
 const t={0:null,1:'N',2:'I',3:'I',4:'NI IN',5:'F',6:'NI KU',7:'NI IU',8:'NI IS',9:null,10:'NI CS',11:'B',12:'NI KD',13:'I',14:'II IU',15:'E U'};
 const b=[];ring.forEach(([x,z],i)=>{if(t[i])b.push([x,16-i,z,t[i]]);});
 L.downhill={name:'Downhill',w:7,d:7,h:18,start:[2,15,1],time:10,race:true,blocks:b,
  intent:'A race: 10 s on the clock and a single clock on the way. A square spiral staircase going DOWN 15 levels. Ice steps slide the ball down by themselves, a fire step heats the ball twice (top, then side) so it cannot linger, a key waits right after it, a missing step must be jumped, a brittle step cuts the way back, a hidden key sits under the last corner, and a final ice slide runs into the exit. The only clock is on the outer side of a step two thirds of the way down: the first 10 s must be enough to reach it.'};}
// --- Six arms v2
{const c=5,b=[];const arm=(d,toks)=>toks.forEach((t,i)=>{if(t)b.push([c+d[0]*(i+1),c+d[1]*(i+1),c+d[2]*(i+1),t]);});
 arm([0,1,0],['N','NI IN','NI CS','N']);
 arm([0,-1,0],['N','NI IE','NI IW','E D']);
 arm([1,0,0],['N','F','F','NI KE']);
 arm([-1,0,0],['NE TUW3','I','I','NI KW']);
 arm([0,0,-1],['N','B','NI IU','NI KD']);
 arm([0,0,1],['N','S UD','S UD','NI KSCU']);
 L.sixarms={name:'Six arms',w:11,d:11,h:11,start:[5,9,5],time:240,blocks:b,
  intent:'Hub level, free order. Six arms of 4 blocks along the three axes around a hollow centre. East: two fire blocks before the key (and again on the way back, so the ball must cool at the tip). West: ice, with a thorn ball patrolling the whole top of the arm, so another face of the arm (or good timing) is needed. North: a brittle block that leaves a gap to jump back over, key hidden under the tip. South: two blocks spiked on top and bottom, so the arm must be travelled on its sides. Exit under the bottom arm.'};}
// --- Pipeline v2
L.pipeline={name:'Pipeline',w:9,d:13,h:11,start:[2,2,11],time:200,blocks:[
 [2,2,11,'N'],[2,2,10,'NI IU'],[2,2,9,'SI KD UEW'],[2,2,8,'S UEW'],[2,2,7,'NI IE'],[2,2,5,'NI CW'],[2,2,4,'N'],
 [2,3,4,'NI IN'],[2,4,4,'F'],[2,5,4,'F'],[2,6,4,'I'],[2,7,4,'II KS'],[2,8,4,'N'],
 [3,8,4,'NI IU'],[4,8,4,'S UDS'],[5,8,4,'SI KN UDS'],[6,8,4,'NI CN'],[7,8,4,'E U']],
 intent:'A pipe running north, then straight up, then east. Spiked pairs leave only the underside usable on the first section and only the north side on the last one (keys hide there), a missing block must be jumped, and the vertical section is two fire blocks followed by two ice blocks that slide the ball up to the top.'};
module.exports=L;
