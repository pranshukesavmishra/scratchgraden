import { C, pic } from '../../art/draw.mjs'
import { things } from '../../art/things.mjs'
import { ALL, letters, button, put } from './kit.mjs'
const N = things['Number Block'].costumes
const table = pic(480, 360, (p) => {
  p.rect(0, 0, 480, 360, 0, ['#FFE9D0', '#F7B9C4']).circ(60, 40, 150, ['rgba(255,255,255,0.7)', 'rgba(255,255,255,0)', 'glow']).circ(420, 330, 170, ['rgba(139,114,255,0.3)', 'rgba(139,114,255,0)', 'glow'])
  p.rect(4, 38, 318, 318, 18, ['#6D5AA8', '#4A3A80'], C.ink, 3)
  for (let i = 0; i < 16; i++) p.rect(48 + (i % 4) * 76 - 34, 80 + Math.floor(i / 4) * 76 - 34, 68, 68, 12, 'rgba(20,12,52,0.35)')
  p.text('NUMBER MERGE', 163, 28, 25, '#4A3A80', { stroke: '#FFFFFF', sw: 1.5 }).rect(334, 38, 138, 176, 16, ['#6D5AA8', '#4A3A80'], C.ink, 3)
})
const SAMPLE = [2, 0, 0, 4, 8, 4, 0, 2, 64, 16, 8, 0, 512, 128, 32, 4]
const preview = pic(312, 312, (p) => SAMPLE.forEach((q, i) => q && put(p, N['v' + q], 42 + (i % 4) * 76, 42 + Math.floor(i / 4) * 76)))
const B = ['UNDO', 'ROBOT', 'NEW'], at = (n) => [163, -62 - B.indexOf(n) * 44], tap = (n) => ['tap', ...at(n)]
const go = [['wait', 0.5], ['is', 'v("mode") === "play" && l("grid").length === 16 && l("grid").filter((q) => q > 0).length === 2', 'Start with a grid of 16 numbers and two tiles.']]
const lay = (g) => ['is', `(l('grid').splice(0, 16, ...${JSON.stringify(g)}), true)`, 'The list grid should hold the tiles.'], row = (n) => `l('grid').slice(${n * 4 - 4}, ${n * 4}).map(Number)`
const E = [0, 0, 0, 0], slide = (k) => [['key', k + ' arrow', 0.05], ['wait', 0.5]]
const has = (list, a) => `(() => { const g = ${list}, a = ${JSON.stringify(a)}; return a.every((q, i) => q ? g[i] === q : (g[i] === 0 || g[i] === 2 || g[i] === 4)) })()`
export default {
  id: 'L2S30', title: 'Number Merge', idea: 'One block slides a line of four cells. Start and step decide if it goes left, right, up or down.',
  story: 'Two equal tiles become one that is twice as big. Slide the whole board, make room and try to reach 2048. Or let the robot show what it can do.', how: 'The arrow keys slide all tiles. UNDO takes moves back, ROBOT plays alone until you press it again, NEW starts over.',
  power: [['define squash line (start) (step)', 'one tool, used four ways'], ['(item (cell) of [grid])', 'the number in one of 16 cells'], ['glide 0.1 secs to x: (x) y: (y)', 'each tile knows its new cell']],
  scenes: { 'Merge Table': table }, backdrops: ['Merge Table'],
  art: { Tile: { costumes: { preview, ...N } }, Board: { costumes: letters(ALL) }, Buttons: { costumes: { undo: button('UNDO', '#FF8A3D', 130, 38, 20), robot: button('ROBOT', '#34D399', 130, 38, 20), stop: button('STOP', '#FB4D5E', 130, 38, 20), new: button('NEW', '#8B72FF', 130, 38, 20) } } },
  vars: { mode: 'play', score: 0, best: 0, moves: 0, big: 2, busy: 0, robot: 0, message: '', pressed: 0, moved: 0, 'new cell': 0 },
  lists: { grid: [], 'goes to': [], past: [], weights: [15, 14, 13, 12, 8, 9, 10, 11, 7, 6, 5, 4, 0, 1, 2, 3] },
  sprites: [
    { name: 'Board', from: 'Board', visible: false, vars: { n: 0, i: 0, cell: 0, free: 0, last: 0, value: 0, rate: 0, 'top rate': 0, choice: 0, 'old score': 0 }, sounds: ['Pop', 'Win', 'Lose', 'Coin', 'Zip'], give: `
define type (text) at (left) (up) size (big) :: fast
set size to (big) %
set [n] to 0
repeat (length of (text))
  change [n] by 1
  go to x: ((left) + (((n) * (big)) * 0.2)) y: (up)
  switch costume to (letter (n) of (text))
  stamp
end`, code: `
when green flag clicked
hide
set [robot] to 0
new game

define new game
delete all of [grid]
delete all of [past]
repeat 16
  add 0 to [grid]
end
set [score] to 0
set [moves] to 0
set [mode] to [play]
set [busy] to 0
set [message] to [REACH 2048]
new tile
new tile
show it

define new tile :: fast
if <[grid] contains 0 ?> then
  set [new cell] to (pick random 1 to 16)
  repeat until <(item (new cell) of [grid]) = 0>
    set [new cell] to (pick random 1 to 16)
  end
  replace item (new cell) of [grid] with 2
  if <(pick random 1 to 10) = 1> then
    replace item (new cell) of [grid] with 4
  end
end

define squash line (start) (step) :: fast
set [cell] to (start)
set [free] to (start)
set [last] to 0
repeat 4
  set [value] to (item (cell) of [grid])
  if <(value) > 0> then
    replace item (cell) of [grid] with 0
    if <(value) = (last)> then
      replace item ((free) - (step)) of [grid] with ((value) * 2)
      replace item (cell) of [goes to] with ((free) - (step))
      change [score] by ((value) * 2)
      set [last] to 0
      change [moved] by 1
    else
      replace item (free) of [grid] with (value)
      replace item (cell) of [goes to] with (free)
      set [last] to (value)
      if <not <(cell) = (free)>> then
        change [moved] by 1
      end
      change [free] by (step)
    end
  end
  change [cell] by (step)
end

define slide all (way) :: fast
set [moved] to 0
delete all of [goes to]
set [i] to 0
repeat 16
  change [i] by 1
  add (i) to [goes to]
end
set [i] to 0
repeat 4
  if <(way) = 1> then
    squash line (((i) * 4) + 1) 1
  end
  if <(way) = 2> then
    squash line (((i) * 4) + 4) -1
  end
  if <(way) = 3> then
    squash line ((i) + 1) 4
  end
  if <(way) = 4> then
    squash line ((i) + 13) -4
  end
  change [i] by 1
end

define keep the past :: fast
set [i] to 0
repeat 16
  change [i] by 1
  add (item (i) of [grid]) to [past]
end
add (score) to [past]

define bring back the past :: fast
if <(length of [past]) > 16> then
  set [score] to (item (length of [past]) of [past])
  delete (length of [past]) of [past]
  set [i] to 16
  repeat 16
    replace item (i) of [grid] with (item (length of [past]) of [past])
    delete (length of [past]) of [past]
    change [i] by -1
  end
end

define play (way)
if <<(busy) = 0> and <(mode) = [play]>> then
  set [busy] to 1
  keep the past
  slide all (way)
  if <(moved) = 0> then
    bring back the past
  else
    start sound [Pop]
    change [moves] by 1
    broadcast [slide] and wait
    new tile
    show it
    look at the board
  end
  set [busy] to 0
end

define show it :: fast
set [i] to 0
set [big] to 0
repeat 16
  change [i] by 1
  if <(item (i) of [grid]) > (big)> then
    set [big] to (item (i) of [grid])
  end
end
if <(score) > (best)> then
  set [best] to (score)
end
draw the texts
broadcast [draw]

define look at the board
if <<(big) = 2048> and <(message) = [REACH 2048]>> then
  set [message] to [2048! YOU WIN]
  start sound [Win]
  draw the texts
end
rate all ways
if <(choice) = 0> then
  set [mode] to [over]
  set [message] to [NO MOVES LEFT]
  start sound [Lose]
  draw the texts
end

define rate all ways :: fast
set [choice] to 0
set [top rate] to -1
set [value] to 0
rate way 1
rate way 2
rate way 3
rate way 4

define rate way (way) :: fast
keep the past
set [old score] to (score)
slide all (way)
if <(moved) > 0> then
  set [rate] to (((score) - (old score)) * 8)
  set [i] to 0
  repeat 16
    change [i] by 1
    change [rate] by ((item (i) of [grid]) * (item (i) of [weights]))
    if <(item (i) of [grid]) = 0> then
      change [rate] by (big)
    end
  end
  if <(rate) > (top rate)> then
    set [top rate] to (rate)
    set [choice] to (way)
  end
end
bring back the past

when [left arrow] key pressed
play 1

when [right arrow] key pressed
play 2

when [up arrow] key pressed
play 3

when [down arrow] key pressed
play 4

when I receive [button]
if <(pressed) = 1> then
  if <<(busy) = 0> and <(length of [past]) > 16>> then
    start sound [Zip]
    bring back the past
    change [moves] by -1
    set [mode] to [play]
    set [message] to [REACH 2048]
    show it
  end
end
if <(pressed) = 2> then
  set [robot] to (1 - (robot))
  if <(robot) = 1> then
    broadcast [robot plays]
  end
end
if <(pressed) = 3> then
  set [robot] to 0
  wait until <(busy) = 0>
  new game
end

when I receive [robot plays]
repeat until <<(robot) = 0> or <(mode) = [over]>>
  rate all ways
  play (choice)
end
set [robot] to 0

define draw the texts :: fast
erase all
type [SCORE] at 98 128 size 44
type (score) at 98 108 size 76
type [BEST] at 98 82 size 44
type (best) at 98 62 size 76
type (join [MOVES ] (moves)) at 98 34 size 44
type (join [BIGGEST ] (big)) at 98 14 size 44
type (message) at 98 -9 size 42` },
    { name: 'Tile', from: 'Tile', x: -77, y: -14, costume: 'preview', vars: { id: 0 }, sounds: ['Coin'], code: `
when green flag clicked
make the tiles

define make the tiles :: fast
hide
set [id] to 0
repeat 16
  change [id] by 1
  create clone of [myself]
end
set [id] to 0

define go to cell (number) in (time)
glide (time) secs to x: (((((number) - 1) mod 4) * 76) - 191) y: (100 - (([floor] of (((number) - 1) / 4)) * 76))

when I receive [slide]
if <(id) > 0> then
  if <not <(item (id) of [goes to]) = (id)>> then
    go to cell (item (id) of [goes to]) in 0.1
  end
end

when I receive [draw]
if <(id) > 0> then
  go to cell (id) in 0
  if <(item (id) of [grid]) = 0> then
    hide
  else
    switch costume to (join [v] (item (id) of [grid]))
    if <(item (id) of [grid]) > 2048> then
      switch costume to [v2048]
    end
    show
    if <(id) = (new cell)> then
      set size to 30 %
      repeat 5
        change size by 14
      end
    end
    set size to 100 %
  end
end` },
    { name: 'Buttons', from: 'Buttons', x: 163, y: -62, vars: { id: 0 }, sounds: ['Pop'], code: `
when green flag clicked
set [id] to 0
repeat 3
  change [id] by 1
  switch costume to (item (id) of [names])
  go to x: 163 y: (-18 - ((id) * 44))
  show
  create clone of [myself]
end
set [id] to 0
hide

when I start as a clone
if <(id) = 2> then
  forever
    if <(robot) = 1> then
      switch costume to [stop]
    else
      switch costume to [robot]
    end
  end
end

when this sprite clicked
start sound [Pop]
set [pressed] to (id)
broadcast [button]
set size to 92 %
wait 0.1 seconds
set size to 100 %`, lists: { names: ['undo', 'robot', 'new'] } },
  ],
  steps: [
    { title: 'Sixteen cells', do: 'grid has 16 numbers, 0 is empty. Cells 1 to 4 are the top row. One clone belongs to each cell and shows its number as a costume.' },
    { title: 'Squash one line', do: 'Go through 4 cells, from start in steps of step. free is the next free place. Each number moves there.', code: 'set [value] to (item (cell) of [grid])\nreplace item (cell) of [grid] with 0\nreplace item (free) of [grid] with (value)\nchange [free] by (step)' },
    { title: 'Merge', do: 'last is the number placed before. The same number again? Then double the tile before and set last to 0. So a new tile cannot merge twice in one move.' },
    { title: 'One tool, four ways', do: 'Left: start 1, 5, 9, 13 and step 1. Right: start 4, 8, 12, 16 and step -1. Up: start 1, 2, 3, 4 and step 4. Down: start 13 to 16 and step -4.' },
    { title: 'Show the slide', do: 'squash line also writes into goes to where each tile ends up. First all clones glide there, then they jump home and take the new numbers.' },
    { title: 'New tile and undo', do: 'After each move that changed something, put a 2 on a free cell, sometimes a 4. Before each move save all 16 numbers and the score in past.' },
    { title: 'The robot looks ahead', do: 'Try all four ways without showing them. Rate each new grid: big numbers along a snake from the top left corner and free cells are good. Then take the old grid back.', code: 'keep the past\nslide all (way)\nbring back the past' },
    { title: 'Win or stuck', do: 'The first 2048 wins, and you may go on. If none of the four ways moves a tile, there are no moves left.' },
  ],
  hints: ['2 2 2 2 to the left gives 4 4, not 8.', 'Keep your biggest tile in a corner.', 'A move that changes nothing must not bring a new tile.', 'The robot and the end of the game use the same trick: try a move, look, take it back.'],
  extra: ['Let the robot look two moves ahead.', 'Add a 5 by 5 board. Which numbers change?', 'Let a tile glow when it was just merged.'],
  goals: [
    { medal: 'bronze', step: 3, text: 'Left squashes a row the right way', test: [...go, lay([2, 2, 2, 2, 0, 4, 0, 4, 8, 4, 4, 0, 16, 2, 0, 2]), ...slide('left'), ['is', has('l("grid").map(Number)', [4, 4, 0, 0, 8, 0, 0, 0, 8, 8, 0, 0, 16, 4, 0, 0]), '2 2 2 2 should be 4 4, 4 and 4 should be 8, 8 4 4 should be 8 8.'], ['is', 'v("score") == 28', 'Each merge gives its new number as points.']] },
    { medal: 'silver', step: 4, text: 'Right, up and down work with the same tool', test: [...go, lay([2, 2, 4, 0, ...E, ...E, 8, 0, 0, 0]), ...slide('right'), ['is', has(row(1), [0, 0, 4, 4]) + ' && l("grid")[15] == 8', 'Right should give 4 4 on the right side.'], lay([2, 0, 0, 0, 2, 0, 0, 0, 4, 0, 0, 0, 4, 0, 0, 16]), ...slide('up'), ['is', 'l("grid")[0] == 4 && l("grid")[4] == 8 && l("grid")[3] == 16', 'Up should give 4 and 8 in the first column.'], lay([2, 0, 0, 0, 2, 0, 0, 0, 4, 0, 0, 0, 4, 0, 0, 0]), ...slide('down'), ['is', 'l("grid")[12] == 8 && l("grid")[8] == 4', 'Down should give 4 and 8 at the bottom.']] },
    { medal: 'silver', step: 6, text: 'A new tile comes only after a real move', test: [...go, lay([2, 4, 0, 0, ...E, ...E, ...E]), ...slide('left'), ['is', 'l("grid").filter((q) => q > 0).length === 2 && v("moves") == 0', 'Nothing moved, so no new tile should come.'], ...slide('right'), ['is', 'l("grid").filter((q) => q > 0).length === 3 && v("moves") == 1', 'After a real move there should be one more tile.']] },
    { medal: 'silver', step: 6, text: 'UNDO brings back grid and score', test: [...go, lay([2, 2, 0, 0, 8, 8, 0, 0, ...E, ...E]), ...slide('left'), ...slide('down'), tap('UNDO'), ['wait', 0.3], tap('UNDO'), ['wait', 0.3], ['is', 'l("grid").map(Number).join() === "2,2,0,0,8,8,0,0,0,0,0,0,0,0,0,0" && v("score") == 0', 'Two UNDO should bring back the first grid and score 0.']] },
    { medal: 'gold', step: 8, text: '2048 wins, a full board without pairs is the end', test: [...go, lay([1024, 1024, 0, 0, ...E, ...E, ...E]), ...slide('left'), ['is', 'l("grid")[0] == 2048 && /WIN/.test(v("message")) && v("mode") === "play"', '2048 should win, and the game may go on.'], lay([8, 16, 32, 64, 16, 32, 64, 128, 32, 64, 128, 256, 0, 64, 512, 1024]), ...slide('left'), ['wait', 0.3], ['is', 'v("mode") === "over" || l("grid").filter((q) => q == 0).length > 0 || l("grid").some((q, i, g) => (i % 4 < 3 && g[i + 1] == q) || g[i + 4] == q)', 'Without any move left the game should be over.']] },
    { medal: 'gold', step: 7, text: 'The robot gets a tile of 128 or more by itself', test: [...go, tap('ROBOT'), ['until', 'v("big") >= 128 || v("mode") === "over"', 90, 'The robot should play by itself.'], ['is', 'v("big") >= 128', 'Looking one move ahead should be enough for 128.'], ['is', 'v("moves") > 40', 'moves should count.']] },
  ],
  play: [...go, tap('ROBOT'), ['until', 'v("big") >= 128 && v("score") > 1300 || v("mode") === "over"', 200, 'robot'], ['wait', 0.25], ['shot'], tap('ROBOT'), ['wait', 0.5], ['is', 'v("robot") == 0', 'robot stops'], tap('ROBOT'), ['until', 'v("mode") === "over"', 400, 'the end'], ['wait', 0.3], ['shot'], ['is', 'v("best") > 1000', 'best'], tap('UNDO'), ['wait', 0.3], ['is', 'v("mode") === "play"', 'undo after the end'], tap('NEW'), ['wait', 0.5], ['is', 'v("score") == 0 && l("grid").filter((q) => q > 0).length === 2', 'new'], ['flag'], ['wait', 0.5], ['is', 'v("moves") == 0', 'flag'], ['shot']],
}
