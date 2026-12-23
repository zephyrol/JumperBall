# Gravity Globe — rules and map format (reference for level reviewers)

A 3D puzzle-platformer: a ball rolls on the faces of unit cubes floating in space. No gravity "down": the ball sticks to
whatever face it is on. Goal: collect every key, then reach the exit block on the exit's face, before the timer ends.
Player inputs: go forward one block, turn left, turn right (90°, in place), jump. View is third person behind the ball.

## Movement (deterministic, verified from the C++ source)
- Forward (0.25 s): if a block sits diagonally "up-front" (one ahead and one above, relative to the ball's face) the ball
  climbs onto that block's facing side; else if a block is ahead it rolls onto it; else it rolls AROUND THE EDGE onto the
  next face of the same block. So every connected surface is walkable, including walls and undersides; walking never falls.
- A block diagonally one step DOWN is also walkable (roll around the edge, then onto it). Two steps down is not.
- Turn: 0.3 s. Jump (0.54 s): flies exactly 2 blocks forward and lands on the block there (clearing a 1-block gap or a
  1-block obstacle). If nothing is there the ball keeps falling "down" relative to its current face until it hits a block,
  any distance; if it never does, it dies (out of bounds).
- Wall bounces: jumping at a block that is one level above and 2 ahead -> the ball bounces and lands only 1 ahead.
  Jumping at a block one level above and directly ahead -> it bounces back and lands 1 BEHIND.
- From a side face, "forward" may be up/down and "falling" is sideways; from an underside, falling is upward.
- Dying restarts the level. There are no lives.

## Blocks (first letter of a block token)
- N plain. E exit (property = face, e.g. `E U`); locked (red) until all keys are taken.
- S spikes on the listed faces (e.g. `S EWD`): touching that face kills. A single spiked block can be jumped over.
- J jump pad on listed faces: stepping on it auto-launches a LONG jump of 3 blocks (2 if a wall blocks it one level up, 3 ahead).
- B brittle: falls 0.6 s after the ball first touches it, forever. The ball then falls to whatever is below.
- F fire: each arrival adds 40% heat, standing on it adds 33%/s, heat cools 33%/s elsewhere; above 100% the ball bursts.
  So 2 fire blocks in a row are fine, 3 in a row kill, and lingering kills. Arriving on ICE resets heat to zero.
- I ice: the ball cannot stop or turn; after 0.2 s it slides forward by itself (also around edges), unless the player jumps.
  Sliding continues block after block while on ice. A lone ice block makes the ball orbit it forever until it jumps.
- G ghost (property = period in s): solid for `period` seconds, absent for `period`, repeating from level start.

## Things placed on block faces
- Items: `I` coin (optional, score/currency), `K` key (required), `C` clock (+30 s). Written like `KU` (key on Up face),
  `IUD` (coins on Up and Down), `KNCU` (key North, clock Up).
- Enemies (kill on touch): `T` thorn ball sliding back and forth over N blocks, 2 s period; `Z` dark ball hopping 2 blocks
  per hop back and forth; `L` laser beam (dir, colour, on/off, length) — cannot be jumped over. In the base game a laser
  always ends on a block.
- Specials: `S` switch (colour): each time the ball ARRIVES on it, toggles every laser and teleporter of that colour.
  `T` teleporter (colour): two of the same colour are linked; arriving on an active one transports the ball.

## Raw map format (`mapNUncompress.txt`)
Line 1: width depth height. Line 2: start x, start z, start y. Line 3: time limit in seconds.
Then `height` layers from bottom (y=0) to top; each layer is `depth` rows (first row = north, z=0) of `width` cells
(`.` empty, `X` block). The tokens after the cells on a row describe that row's X blocks, left to right:
block token (type letter + option letters I/E/S), then one word per option (items / enemies / specials), then the
property word for types G S J E. The ball starts on top of the start block, looking north (towards row 0).

## Conventions seen in the base levels 1-120 (the author's own design)
- A new mechanic is introduced gently and then developed over several levels before being mixed with others.
- Order of introduction: basics (1), spikes (2-4), faces/gravity (5-15), jump pads (16+), brittle (27+), fire (36+),
  ice (59+), thorn balls (74), dark balls (77), ghost (80), lasers+switches (92), teleporters (104), mixed finales (107-120).
- 86 of 120 levels contain clocks (median 3). Unless time IS the challenge, the limit is very generous versus the
  fastest route (see `timeRatio` in base120.json). A few levels are deliberate races (e.g. 64: 10 s limit and 4 clocks).
- Enemies (thorn/dark balls) appear in 17 of the 47 levels from 74 to 120 (36%), usually 1-3 per level.
- Fire appears in 42% of levels from 36 on; ice in 66% of levels from 59 on.
