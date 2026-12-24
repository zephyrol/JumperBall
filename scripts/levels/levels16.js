// Ice section (base 59 to 73) and one level of the pad zone, 2026-12-24.
const L={};
L.iceA={name:"Last call",w:8,d:8,h:4,start:[1,2,6],time:75,tier:'I',zone:'ice',
 intent:"Two slides that end over nothing. The last ice block is the only one from which a jump reaches the far side: one block too early and the ball drops on the stone below, too late and it is carried round the end and back underneath. Both cost only time. The stone below the first slide is the exit, so once the key is taken the early jump is the right one.",
 blocks:[[5,0,1,'NI CU'],[1,0,2,'E U'],[1,2,1,'SI ID N'],[2,2,1,'I'],[3,2,1,'II IU'],[4,2,1,'I'],[6,2,1,'NI KUIS'],[1,2,3,'I'],[1,2,4,'II IU'],[1,2,5,'I'],[1,2,6,'N']]};
L.iceB={name:"Round the corner",w:6,d:7,h:4,start:[2,1,4],time:70,tier:'I',zone:'ice',
 intent:"The key hangs on the far side of the ice block in front of the start, and a slide round that block takes it whichever way it goes. The ball then has to leave the ice by a jump, and the jump follows the direction of the slide: over the top or round the side do not lead to the same place.",
 blocks:[[1,0,1,'NI ID'],[2,0,1,'I'],[4,0,3,'NI IU'],[2,1,3,'II KN'],[2,1,4,'NI ID'],[4,1,5,'NI CW'],[3,2,1,'E N'],[2,2,2,'II IU'],[4,2,5,'I']]};
L.iceC={name:"Thin ice",w:7,d:7,h:5,start:[3,3,5],time:130,tier:'I',zone:'ice',
 intent:"The slide in front of the start cannot be stopped: it ends on the far side of a brittle block, which has to be left at once by a jump that falls back towards the start. A second brittle block is needed later, to get back from the first key, and is easily spent too early. The exit is below the start and the two keys are on opposite sides of it.",
 blocks:[[5,0,1,'II IE'],[1,0,2,'NI KUID'],[5,0,2,'II KD'],[3,0,3,'EI IU W'],[3,0,4,'N'],[3,1,4,'B'],[5,1,4,'NI CS'],[3,2,1,'B'],[4,2,4,'II IE'],[2,3,1,'I'],[3,3,1,'I'],[3,3,3,'I'],[3,3,5,'NI ID']]};
L.dry={name:"Eight stones",w:7,d:7,h:5,start:[4,2,4],time:80,tier:'I',zone:'pads',
 intent:"Eight plain stones, nothing else, and only one pair that can be walked across. The ball falls towards the stone it stands on, so stepping onto another face changes where down is. Two coins mark the stones from which there is no way back.",
 blocks:[[2,0,1,'E N'],[4,0,2,'NI ID'],[5,0,4,'NI KNIU'],[1,1,4,'NI IU'],[4,2,4,'N'],[2,3,1,'NI IU'],[4,3,1,'NI KD'],[4,3,5,'NI CU']]};
L.rails={name:"Off the rail",w:7,d:7,h:4,start:[2,2,4],time:120,tier:'I',zone:'ice',
 intent:"A rail of ice leads away from the start and brings the ball back underneath, whatever is done too late. A jump from the middle of the rail lands on its end, and the end rolls the ball onto a side from which it can fall to the first pad. The pads then throw the ball in the direction it arrives from, so each one must be reached from the right side.",
 blocks:[[2,0,1,'JI KEIS U'],[5,0,2,'J E'],[1,0,5,'EI IU D'],[2,2,1,'I'],[5,2,1,'II IE'],[2,2,2,'I'],[4,2,2,'JI CU S'],[2,2,3,'I'],[2,2,4,'N'],[3,2,4,'II KDIS']]};
L.cool={name:"Hot and cold",w:5,d:7,h:4,start:[3,2,4],time:95,tier:'I',zone:'ice',
 intent:"The key is on the side of an ice block, between burning ones. The way in crosses two fires and the way out two more, with one touch of ice between them that puts the heat out at once but does not let the ball stop.",
 blocks:[[1,0,1,'F'],[2,0,3,'F'],[2,0,4,'II KSIU'],[2,1,3,'II IU'],[1,1,4,'E D'],[3,1,5,'F'],[1,2,1,'NI IN'],[3,2,1,'NI ID'],[3,2,2,'I'],[3,2,4,'NI CD']]};
L.lie={name:"The long way round",w:7,d:5,h:4,start:[2,2,3],time:110,tier:'I',zone:'ice',
 intent:"What is left of a frame, with the exit low down beside the start. A jump forward falls onto a lone block of ice and only turns round it. The way is by the side of the start and uses all six faces, and the two keys hang under and behind the frame, where they cannot be seen from the top.",
 blocks:[[2,0,1,'I'],[3,0,2,'I'],[5,0,2,'II IE'],[1,0,3,'E W'],[4,0,3,'S D'],[5,1,1,'II KD'],[1,2,1,'II IU'],[3,2,1,'II KN'],[4,2,1,'II IU'],[5,2,1,'S N'],[3,2,2,'S D'],[5,2,2,'S S'],[2,2,3,'NI ID'],[5,2,3,'SI CU W']]};
L.iceE={"name":"Two planks","w":7,"d":13,"h":4,"start":[3,2,9],"time":130,"tier":"I","zone":"ice",
 "intent":"A rail of ice and two brittle planks lead to an island with a key. Letting the ball slide over both planks reaches the key, and leaves it there: the planks are gone. Jumping over the first leaves one for the way back. With the planks gone, the same slide goes round the bare end of the rail, and the side of the rail it is ridden on decides which way the jump from the end goes: east to the second key, west to the last key and the exit, from where there is no return.",
 "blocks":[[1,1,10,"E U"],[3,2,2,"SI KUID N"],[3,2,3,"F"],[3,2,4,"B"],[3,2,5,"B"],[3,2,6,"I"],[3,2,7,"II ID"],[5,2,7,"NI KUIDCS"],[1,2,8,"SI KD W"],[3,2,8,"I"],[3,2,9,"SI ID S"]]};
module.exports=L;
