# Level tools

Node scripts used to design, check and assemble the campaign that follows the 120 original levels
(maps 121 and up). They only need Node.js; run them from this folder.

## Regenerate the campaign

```
node make.js ./all-levels.js out   # build and check every new level (solver, soft-locks, items)
node modbase.js                    # copies of base levels 1-4 with guard spikes -> basemod/
node assemble.js                   # write maps/map121... from campaign.json, set Player::maxLevel,
                                   # generate coreClasses/gameMenu/pages/tutorials/TutorialLevels.h
node chartdata.js                  # regenerate difficulty-chart.html at the repo root
```

Run on an unchanged checkout, these commands must leave `git status` clean.

## Files

| File | Role |
|---|---|
| `campaign.json` | The campaign order, one entry per level: `{"base":N}` for a copy of an original level, `{"new":"id"}` for a new one, with an optional `tut` (hint kind) and `noExitHint`. Inserting or moving a level is one line here. |
| `levels2.js` ... `levels9.js` | Level definitions: blocks as `[x, y, z, 'tokens']` (y = layer, z = row, 0 = north), start, time, intent. `all-levels.js` merges them; a later file overrides an earlier one. |
| `jbmap.js` | Parser for the raw map format and port of the map compressor (`MapGenerator`). |
| `sim.js` | Re-implementation of the ball rules with a solver (fastest route, timed replay, clock budget for races, dead-end detection). |
| `make.js` | Validates levels and writes `out/<id>.raw.txt`, `.comp.txt`, `.json`. `node make.js ./all-levels.js out id1 id2` limits it to some levels. |
| `modbase.js` | Adds guard spikes to copies of base levels. |
| `assemble.js` | Builds the campaign from `campaign.json`. |
| `visibility.js` | Port of the in-game camera: checks that the landing block of each jump of a route is inside the view frustum for several screen ratios. `node visibility.js id1 id2`. |
| `climbs.js`, `decode.js` | Small helpers: count climbs and descents on a route; decode a compressed map. |
| `chartdata.js`, `chart.js`, `chart_template.html` | Difficulty chart. Scores are in `base_difficulty.json` (original levels), `chart_scores.json` (new levels) and `chart_basemod_scores.json` (modified copies). |
| `RULES.md` | Summary of the game rules and of the map format. |

## Limits

- The solver models the rules, not the feel: it does not know whether a level is fun or readable.
- Dark-ball timing is stricter in the solver than in the game, and very brittle levels can exceed its search limit.
- A block with a neighbour on all six sides crashes the renderer; `make.js` refuses such levels.
- After changing levels, load each new map in the real game and check the compressed file with
  `GravityGlobe <raw file> -compress`.
- Difficulty scores are estimates made from the maps, not measurements from play.
