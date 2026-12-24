import { C, lite, dark, pic } from '../../art/draw.mjs'
// Board: 10 columns, 9 rows. Cell k is at column (k-1) mod 10 and row floor((k-1)/10).
const NEAR = `(k) => { const r = [], c = (k - 1) % 10, y = Math.floor((k - 1) / 10); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if (c + b >= 0 && c + b < 10 && y + a >= 0 && y + a < 9) r.push((y + a) * 10 + c + b + 1); return r }`
const SAFE = `l('bug').map((b, i) => [b, i]).filter(([b, i]) => b == 0 && l('open')[i] == 0).map(([, i]) => i)`
const PICK = `l('open').findIndex((x, i) => x == 1 && l('near')[i] > 0 && (${NEAR})(i + 1).some((k) => l('open')[k - 1] == 0 && l('bug')[k - 1] == 0))` // an open number with safe tiles still shut next to it
const BUGS = `l('bug').map((b, i) => [b, i]).filter(([b]) => b == 1).map(([, i]) => i)`

const flagButton = (on) => pic(64, 64, (p) => p.rect(3, 6, 58, 55, 16, dark(on ? C.gold : C.violet, 0.45)).rect(3, 3, 58, 54, 16, on ? [lite(C.gold, 0.4), C.gold] : [lite(C.violet, 0.2), '#5B35D6'], C.ink, 3).line(23, 15, 23, 46, on ? C.ink : '#FFFFFF', 5).path('M25 15L47 23L25 32Z', C.pink, C.ink, 2.6))

export default {
  id: 'L2S22', title: 'Bug Sweeper', idea: 'A board in lists: one list says where the bugs are, one counts the neighbors, one remembers what is open.',
  story: 'Somewhere under 90 tiles sleep 12 bugs. A number tells how many bugs touch a tile. Open every safe tile and wake none of them!', how: 'Click to open a tile. Press F or the flag to mark tiles. Keys 1, 2 and 3 choose 8, 12 or 18 bugs.',
  power: [['lists', 'one item for each tile of the board'], ['define … (number)', 'a block of your own with an input']],
  art: { 'Flag Button': { costumes: { off: flagButton(false), on: flagButton(true) } } },
  backdrops: ['Puzzle Board'],
  vars: { bugs: 12, 'bugs left': 12, time: 0, best: 999, state: 'ready', mode: 'open', opened: 0, i: 0, spot: 0, col: 0, row: 0, dx: 0, dy: 0, k: 0, flags: 0 }, lists: { bug: [], near: [], open: [], ring: [], todo: [], later: [] },
  show: [{ name: 'bugs left', x: 6, y: 8 }, { name: 'time', x: 6, y: 38 }, { name: 'best', x: 6, y: 68 }],
  stage: { sounds: ['Win', 'Lose', 'Pop'], give: 'when green flag clicked\nbroadcast [new game]\n\nwhen [1] key pressed\nset [bugs] to 8\nbroadcast [new game]\n\nwhen [2] key pressed\nset [bugs] to 12\nbroadcast [new game]\n\nwhen [3] key pressed\nset [bugs] to 18\nbroadcast [new game]', code: `
when I receive [new game]
set [state] to [ready]
set [mode] to [open]
set [opened] to 0
set [time] to 0
set [bugs left] to (bugs)
wait until <(state) = [play]>
reset timer
repeat until <not <(state) = [play]>>
  set [time] to (round (timer))
end

when I receive [won]
start sound [Win]
if <(time) < (best)> then
  set [best] to (time)
end

when I receive [lost]
start sound [Lose]

when [f] key pressed
if <(mode) = [open]> then
  set [mode] to [flag]
else
  set [mode] to [open]
end` },
  sprites: [
    { name: 'Tile', from: 'Cell', x: -116, y: 136, size: 97, visible: false, rot: "don't rotate", vars: { id: 0 }, sounds: ['Pop', 'Crunch', 'Tap Snare'], give: `
when I start as a clone
set x to (((((id) - 1) mod 10) * 34) - 116)
set y to (136 - (([floor] of (((id) - 1) / 10)) * 34))
switch costume to [hidden]
show`, code: `
when I receive [new game]
if <(id) > 0> then
  delete this clone
end
lay the board

define lay the board :: fast
hide
delete all of [bug]
delete all of [near]
delete all of [open]
set [i] to 1
repeat 90
  add 0 to [bug]
  add 0 to [near]
  add 0 to [open]
  set [id] to (i)
  create clone of [myself]
  change [i] by 1
end
set [id] to 0

define around (tile) :: fast
delete all of [ring]
set [col] to (((tile) - 1) mod 10)
set [row] to ([floor] of (((tile) - 1) / 10))
set [dy] to -1
repeat 3
  set [dx] to -1
  repeat 3
    if <<<((col) + (dx)) > -1> and <((col) + (dx)) < 10>> and <<((row) + (dy)) > -1> and <((row) + (dy)) < 9>>> then
      add ((((row) + (dy)) * 10) + (((col) + (dx)) + 1)) to [ring]
    end
    change [dx] by 1
  end
  change [dy] by 1
end

define hide bugs away from (tile) :: fast
around (tile)
repeat (bugs)
  set [spot] to (pick random 1 to 90)
  repeat until <<not <[ring] contains (spot) ?>> and <(item (spot) of [bug]) = 0>>
    set [spot] to (pick random 1 to 90)
  end
  replace item (spot) of [bug] with 1
end
set [i] to 1
repeat 90
  if <(item (i) of [bug]) = 1> then
    around (i)
    add one to the ring
  end
  change [i] by 1
end

define add one to the ring :: fast
set [k] to 1
repeat (length of [ring])
  set [spot] to (item (k) of [ring])
  replace item (spot) of [near] with ((item (spot) of [near]) + 1)
  change [k] by 1
end

define open from (tile) :: fast
delete all of [todo]
add (tile) to [todo]
repeat until <(length of [todo]) = 0>
  set [spot] to (item 1 of [todo])
  delete 1 of [todo]
  if <(item (spot) of [open]) = 0> then
    replace item (spot) of [open] with 1
    change [opened] by 1
    if <(item (spot) of [near]) = 0> then
      around (spot)
      set [k] to 1
      repeat (length of [ring])
        add (item (k) of [ring]) to [todo]
        change [k] by 1
      end
    end
  end
end

when this sprite clicked
if <<(state) = [won]> or <(state) = [lost]>> then
  stop [this script]
end
if <(item (id) of [open]) = 1> then
  open the rest around (id)
else
  if <<(mode) = [flag]> and <(state) = [play]>> then
    flip the flag
  else
    if <(item (id) of [open]) = 0> then
      step on (id)
    end
  end
end
broadcast [draw]

define flip the flag :: fast
if <(item (id) of [open]) = 0> then
  replace item (id) of [open] with 2
  change [bugs left] by -1
else
  if <(item (id) of [open]) = 2> then
    replace item (id) of [open] with 0
    change [bugs left] by 1
  end
end
start sound [Tap Snare]

define step on (tile) :: fast
if <(state) = [ready]> then
  hide bugs away from (tile)
  set [state] to [play]
end
if <(item (tile) of [bug]) = 1> then
  if <(state) = [play]> then
    set [state] to [lost]
    broadcast [lost]
  end
else
  start sound [Pop]
  open from (tile)
  if <(opened) = (90 - (bugs))> then
    set [state] to [won]
    broadcast [won]
  end
end

define open the rest around (tile) :: fast
around (tile)
delete all of [later]
set [flags] to 0
set [k] to 1
repeat (length of [ring])
  set [spot] to (item (k) of [ring])
  if <(item (spot) of [open]) = 2> then
    change [flags] by 1
  end
  if <(item (spot) of [open]) = 0> then
    add (spot) to [later]
  end
  change [k] by 1
end
if <(flags) = (item (tile) of [near])> then
  repeat (length of [later])
    step on (item 1 of [later])
    delete 1 of [later]
  end
end

when I receive [draw]
show my picture

define show my picture :: fast
if <(item (id) of [open]) = 0> then
  switch costume to [hidden]
end
if <(item (id) of [open]) = 2> then
  switch costume to [flag]
end
if <(item (id) of [open]) = 1> then
  if <(item (id) of [near]) = 0> then
    switch costume to [open]
  else
    switch costume to (join [n] (item (id) of [near]))
  end
end

when I receive [lost]
if <(item (id) of [bug]) = 1> then
  wait (pick random 0.1 to 0.9) seconds
  start sound [Crunch]
  switch costume to [bug]
  set size to 120 %
  repeat 5
    change size by -4.6
  end
end

when I receive [won]
if <(item (id) of [bug]) = 1> then
  switch costume to [flag]
  repeat 10
    turn right 36 degrees
  end
end` },
    { name: 'Pixel', from: 'Pixel', x: -186, y: -8, size: 92, costumes: ['pixel-idle', 'pixel-cheer', 'pixel-hurt'], rot: 'left-right', code: `
when I receive [new game]
switch costume to [pixel-idle]
say (join (join [Find the ] (bugs)) [ bugs!]) for 2 seconds

when I receive [won]
switch costume to [pixel-cheer]
say (join (join [Clean in ] (time)) [ seconds!])

when I receive [lost]
switch costume to [pixel-hurt]
say [Woke one up!]` },
    { name: 'Flag Button', from: 'Flag Button', x: -186, y: -102, size: 80, code: `
when green flag clicked
forever
  if <(mode) = [flag]> then
    switch costume to [on]
  else
    switch costume to [off]
  end
end

when this sprite clicked
if <(mode) = [open]> then
  set [mode] to [flag]
else
  set [mode] to [open]
end` },
    { name: 'Again', from: 'Tag', costumes: ['restart'], x: -186, y: -152, size: 82, give: 'when this sprite clicked\nbroadcast [new game]' },
  ],
  steps: [
    { title: 'Lay 90 tiles', do: 'Fill the lists bug, near and open with 90 zeros. In the same loop, give the sprite variable id the next number and make a clone. The clone keeps its number.', code: 'repeat 90\n  add 0 to [bug]\n  set [id] to (i)\n  create clone of [myself]\n  change [i] by 1\nend' },
    { title: 'Find the neighbors', do: 'Make the block around (tile). It turns a tile number into a column and a row, looks one step to each side, and puts the numbers that are still on the board into the list ring.', code: 'set [col] to (((tile) - 1) mod 10)\nset [row] to ([floor] of (((tile) - 1) / 10))' },
    { title: 'Hide the bugs', do: 'Wait for the first click. Then pick random tiles until enough bugs are hidden, but never on the first tile or next to it. The ring of that tile tells you where not to go.' },
    { title: 'Count for the numbers', do: 'Go through all 90 tiles. For every bug, call around and add 1 to near for each tile in the ring.' },
    { title: 'Open an area', do: 'Use the list todo as a line of people. Take the first tile, open it, and if its number is 0, add its whole ring to the end of the line. Stop when nobody is left.', code: 'repeat until <(length of [todo]) = 0>\n  set [spot] to (item 1 of [todo])\n  delete 1 of [todo]\nend' },
    { title: 'Show it', do: 'After each click, send draw. Every clone looks up its own number in the lists and picks its costume: hidden, flag, open or n1 to n8.', code: 'switch costume to (join [n] (item (id) of [near]))' },
    { title: 'Flags', do: 'In flag mode a click marks a tile and never opens it. A second click takes the flag away. Keep the counter bugs left right.' },
    { title: 'The expert click', do: 'A click on an open number counts the flags in its ring. If they match the number, open all the other tiles around it in one go. A wrong flag wakes a bug!' },
    { title: 'Win and lose', do: 'Lose when a clicked tile has a bug: show all of them. Win when the number of open tiles is 90 minus the bugs. Save the best time.' },
  ],
  hints: ['Test around alone: click the block with 1, 10, 45 and 90 and look at the list ring. A corner has 4 tiles, an edge 6, the middle 9.', 'Area opening never ends? Open the tile before you add its neighbors, and skip tiles that are already open.', 'Every clone runs the same code, but id is different. Say id for 2 seconds on a click to see who is who.', 'Numbers wrong after the second game? Empty all lists before you fill them again.', 'Turn on run without screen refresh for every block that works with the lists. Otherwise two scripts can mix up their numbers.'],
  extra: ['Print how many clicks you used. What is the smallest number you can win with?', 'Add a hint button that opens one safe tile and costs 10 seconds.', 'Make the board 12 wide. Which numbers in your code must change?'],
  goals: [
    { medal: 'bronze', step: 1, text: '90 tiles lie in 9 rows of 10', test: [['wait', 0.6], ['is', 'clones("Tile") === 90', 'There should be 90 clones of Tile.'], ['is', 'new Set(all("Tile").map((t) => Math.round(t.x) + "," + Math.round(t.y))).size === 90', 'Every tile needs its own place.'], ['is', 'l("bug").length === 90 && l("near").length === 90 && l("open").length === 90', 'The lists bug, near and open need 90 items each.']] },
    { medal: 'bronze', step: 3, text: 'The first click is always safe', test: [['wait', 0.6], ['click', 'Tile', 0], ['wait', 0.4], ['is', 'l("bug").filter((b) => b == 1).length === 12', '12 bugs should be hidden after the first click.'], ['is', `(${NEAR})(1).every((k) => l("bug")[k - 1] == 0)`, 'No bug may hide on the first tile or next to it.'], ['is', 'l("open")[0] == 1', 'The clicked tile should be open.']] },
    { medal: 'silver', step: 4, text: 'Every number counts the bugs around it', test: [['wait', 0.6], ['click', 'Tile', 44], ['wait', 0.4], ['is', `l("bug").every((b, i) => b == 1 || (${NEAR})(i + 1).filter((k) => l("bug")[k - 1] == 1).length == l("near")[i])`, 'A number in the list near is wrong.'], ['is', 'l("bug").filter((b) => b == 1).length === 12', 'There should be 12 bugs.']] },
    { medal: 'silver', step: 6, text: 'An empty tile opens its whole area', test: [['wait', 0.6], ['click', 'Tile', 44], ['wait', 0.4], ['is', 'l("open").filter((x) => x == 1).length > 8', 'The first click should open more than one tile.'], ['is', `l("open").every((x, i) => x != 1 || l("near")[i] != 0 || (${NEAR})(i + 1).every((k) => l("open")[k - 1] == 1))`, 'Next to an open empty tile, every tile should be open.']] },
    { medal: 'gold', step: 7, text: 'A flag protects a tile and can be taken off', test: [['wait', 0.6], ['click', 'Tile', 0], ['wait', 0.3], ['key', 'f', 0.1], ['clickall', 'Tile', `[${BUGS}[0]]`], ['wait', 0.2], ['is', 'v("bugs left") === 11 && l("open").filter((x) => x == 2).length === 1', 'A flag should be there and bugs left should be 11.'], ['clickall', 'Tile', `[${BUGS}[0]]`], ['wait', 0.2], ['is', 'v("bugs left") === 12 && l("open").filter((x) => x == 2).length === 0', 'The second click should take the flag away.']] },
    { medal: 'gold', step: 8, text: 'A click on a number with all its flags opens the rest around it', test: [['wait', 0.6], ['click', 'Tile', 44], ['wait', 0.3], ['key', 'f', 0.1], ['clickall', 'Tile', `(${NEAR})(${PICK} + 1).filter((k) => l('bug')[k - 1] == 1).map((k) => k - 1)`], ['set', 'k', 0], ['is', `(window.pick = ${PICK}) >= 0`, 'There should be a number with shut tiles next to it.'], ['clickall', 'Tile', '[window.pick]'], ['wait', 0.3], ['is', `v("state") !== "lost" && (${NEAR})(window.pick + 1).every((k) => l("open")[k - 1] > 0)`, 'After the click on the number, every tile around it should be open or flagged.']] },
    { medal: 'gold', step: 9, text: 'Opening all safe tiles wins, waking a bug loses', test: [['wait', 0.6], ['click', 'Tile', 0], ['wait', 0.3], ['clickall', 'Tile', SAFE, 0.04], ['wait', 0.3], ['is', 'v("state") === "won"', 'All safe tiles are open, so the state should be won.'], ['click', 'Again'], ['wait', 0.8], ['is', 'v("state") === "ready" && clones("Tile") === 90', 'Again should lay a new board of 90 tiles.'], ['click', 'Tile', 0], ['wait', 0.3], ['clickall', 'Tile', `[${BUGS}[0]]`], ['wait', 0.3], ['is', 'v("state") === "lost"', 'Waking a bug should lose the game.']] },
  ],
  play: [['wait', 0.6], ['click', 'Tile', 12], ['wait', 0.4], ['is', 'l("open").filter((x) => x == 1).length > 8', 'opens an area'], ['key', 'f', 0.1], ['clickall', 'Tile', `${BUGS}.slice(0, 5)`], ['key', 'f', 0.1], ['wait', 2], ['shot'], ['clickall', 'Tile', SAFE, 0.04], ['wait', 0.5], ['is', 'v("state") === "won" && v("best") < 999', 'wins and keeps the best time'], ['shot'], ['key', '3', 0.1], ['wait', 0.8], ['click', 'Tile', 44], ['wait', 0.3], ['is', 'l("bug").filter((b) => b == 1).length === 18', '18 bugs on key 3'], ['clickall', 'Tile', `[${BUGS}[0]]`], ['wait', 1.4], ['is', 'v("state") === "lost"', 'loses'], ['shot'], ['flag'], ['wait', 0.8], ['is', 'v("state") === "ready" && clones("Tile") === 90 && l("bug").length === 90', 'plays again cleanly']],
}
