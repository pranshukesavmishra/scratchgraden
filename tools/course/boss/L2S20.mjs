import { C, lite, pic, star } from '../../art/draw.mjs'
import { S, ALL, letters, card, write, wipe, born } from './kit.mjs'
const box = (p, x, y, w, h, t) => { p.rect(x, y, w, h, 14, ['rgba(90,70,190,0.55)', 'rgba(35,22,90,0.75)'], '#8B72FF', 3).rect(x + 8, y + 28, w - 16, h - 36, 8, 'rgba(12,7,34,0.6)').text(t, x + w / 2, y + 21, 16, '#CFC4FF') }
const well = pic(480, 360, (p) => {
  p.rect(0, 0, 480, 360, 0, ['#35256B', '#150D34']).circ(60, 330, 170, ['rgba(56,189,248,0.22)', 'rgba(56,189,248,0)', 'glow']).circ(430, 40, 170, ['rgba(255,106,198,0.22)', 'rgba(255,106,198,0)', 'glow'])
  p.rect(144, 6, 192, 348, 10, '#0C0722', '#8B72FF', 5)
  for (let y = 0; y < 18; y++) for (let x = 0; x < 10; x++) p.rect(150 + x * 18 + 0.5, 18 + y * 18 + 0.5, 17, 17, 3, 'rgba(255,255,255,0.045)')
  box(p, 14, 10, 116, 92, 'HOLD'); box(p, 350, 10, 116, 206, 'NEXT'); box(p, 14, 116, 116, 230, 'BOARD'); box(p, 350, 230, 116, 116, 'KEYS')
  p.text('C  HOLD', 408, 280, 13, '#FFFFFF').text('SPACE  DROP', 408, 304, 13, '#FFFFFF').text('UP  TURN', 408, 328, 13, '#FFFFFF')
})
const go = [['wait', 0.4], ['key', 'space', 0.05], ['until', 'v("mode") === "play"', 3, 'Space should start the game, mode should be play.'], ['wait', 0.1]]
// the test player: tries every turn and every column and takes the best place
const player = (secs, stop, gap = 2) => ['bot', `(() => { const W = window; W.f = (W.f ?? 0) + 1; if (v('mode') !== 'play' || W.f % ${gap}) return []; const g = l('grid').map(Number), X = l('cell x').map(Number), Y = l('cell y').map(Number), key = (c) => { const mx = Math.min(...c.map((q) => q[0])), my = Math.min(...c.map((q) => q[1])); return c.map((q) => (q[0] - mx) + ',' + (q[1] - my)).sort().join(' ') }, now = X.map((x, i) => [x, Y[i]]), free = (c, col, row) => c.every(([x, y]) => col + x >= 1 && col + x <= 10 && row + y <= 18 && (row + y < 1 || !g[(row + y - 1) * 10 + col + x - 1])); const id = v('pieces') + ' ' + v('kind'); if (W.id !== id || !W.goal) { W.id = id; W.tries = 0; let best = -1e9, c = now; for (let t = 0; t < 4; t++) { for (let col = -1; col < 13; col++) { let row = Number(v('row')); if (!free(c, col, row)) continue; while (free(c, col, row + 1)) row++; const h = g.slice(); let out = 0; for (const [x, y] of c) if (row + y < 1) out = 1; else h[(row + y - 1) * 10 + col + x - 1] = 1; let full = 0; const R = []; for (let r = 0; r < 18; r++) { const q = h.slice(r * 10, r * 10 + 10); if (q.every(Boolean)) full++; else R.push(q) } while (R.length < 18) R.unshift(Array(10).fill(0)); let hole = 0, sum = 0, bump = 0, last = null; for (let x = 0; x < 10; x++) { let top = 18; for (let r = 0; r < 18; r++) if (R[r][x]) { if (top === 18) top = r } else if (top < r) hole++; const he = 18 - top; sum += he; if (last !== null) bump += Math.abs(he - last); last = he } const sc = full * 0.76 - sum * 0.51 - hole * 0.36 * 2 - bump * 0.18 - out * 99; if (sc > best) { best = sc; W.goal = { k: key(c), left: col + Math.min(...c.map((q) => q[0])) } } } c = c.map(([x, y]) => [-y, x]) } } if (++W.tries > 30) return ['space']; if (key(now) !== W.goal.k) return ['up arrow']; const left = Number(v('col')) + Math.min(...X); return left < W.goal.left ? ['right arrow'] : left > W.goal.left ? ['left arrow'] : ['space'] })()`, secs, stop]
export default {
  id: 'L2S20', title: 'Block Drop', idea: 'The whole well is one list of 180 numbers. Every move is tested first and done only if it fits.',
  story: 'Shapes fall into the well. Turn them, push them, pack them tight. A row without gaps disappears, and four at once are worth the most.', how: 'Left and right move, up turns, down falls faster, space drops at once. C puts a shape on hold.',
  power: [['define test (right) (down) (turned) :: fast', 'one test for all moves'], ['(item (i) of [grid])', 'which color is in this cell?'], ['stamp', 'draws 180 cells with one sprite']],
  scenes: { 'Neon Well': well }, backdrops: ['Neon Well'],
  art: { Note: { costumes: { title: pic(200, 110, (p) => { card(p, 4, 4, 192, 98, 16); p.text('BLOCK', 100, 50, 32, '#FFFFFF').text('DROP', 100, 84, 32, '#FFC83D') }), note: pic(200, 110, (p) => card(p, 4, 4, 192, 98, 16)) } }, Spark: { costumes: { spark: pic(22, 22, (p) => p.poly(star(11, 11, 10), [lite(C.gold, 0.6), C.gold])) } }, Ink: { costumes: letters(ALL) } },
  vars: { mode: 'title', score: 0, best: 0, level: 1, rows: 0, pieces: 0, col: 5, row: 1, kind: 3, hold: 0, 'hold used': 0, free: 1, shadow: 0, 'flash row': 0, text: '' },
  lists: { grid: [], 'cell x': [], 'cell y': [], bag: [], next: [] },
  stage: { sounds: ['Win', 'Lose', 'Collect', 'Coin'] },
  sprites: [
    { name: 'Well', from: 'Mino', costume: 'ghost', visible: false, vars: { i: 0, c: 0, r: 0, 'full rows': 0, wait: 0, landed: 0 }, sounds: ['Low Boing', 'Pop', 'Low Whoosh', 'Lose', 'Win', 'Collect'],
      lists: { 'shape x': [-1, 0, 1, 2, 0, 1, 0, 1, -1, 0, 1, 0, -1, 0, 0, 1, -1, 0, 0, 1, -1, -1, 0, 1, 1, -1, 0, 1], 'shape y': [0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, -1, 0, 0, -1, -1, -1, -1, 0, 0, -1, 0, 0, 0, -1, 0, 0, 0], kicks: [0, 1, -1, 2, -2], points: [100, 300, 500, 800] }, code: `
when green flag clicked
hide
set [mode] to [title]
set [text] to [SPACE: START]
empty the well
draw the well
broadcast [draw]

define empty the well :: fast
delete all of [grid]
repeat 180
  add 0 to [grid]
end
delete all of [bag]
delete all of [next]
repeat 3
  one more shape
end
set [score] to 0
set [level] to 1
set [rows] to 0
set [pieces] to 0
set [hold] to 0
set [kind] to 0

define one more shape :: fast
if <(length of [bag]) = 0> then
  set [i] to 0
  repeat 7
    change [i] by 1
    insert (i) at (pick random 1 to ((length of [bag]) + 1)) of [bag]
  end
end
add (item 1 of [bag]) to [next]
delete 1 of [bag]

when [space] key pressed
if <(mode) = [play]> then
  start sound [Low Whoosh]
  drop it
else
  if <<(mode) = [title]> or <(mode) = [over]>> then
    set [mode] to [ready]
    broadcast [play]
  end
end

when I receive [play]
empty the well
next shape
set [mode] to [play]
broadcast [draw]
repeat until <not <(mode) = [play]>>
  let it fall
  if <(landed) = 1> then
    lock the shape
  end
  wait 0 seconds
end
if <(score) > (best)> then
  set [best] to (score)
end
start sound [Lose]
fill the well
set [text] to [GAME OVER]
set [mode] to [over]
broadcast [draw]

define next shape :: fast
one more shape
take shape (item 1 of [next])
delete 1 of [next]
change [pieces] by 1
set [hold used] to 0

define take shape (number) :: fast
set [kind] to (number)
delete all of [cell x]
delete all of [cell y]
set [i] to (((kind) - 1) * 4)
repeat 4
  change [i] by 1
  add (item (i) of [shape x]) to [cell x]
  add (item (i) of [shape y]) to [cell y]
end
set [col] to 5
set [row] to 1
set [wait] to 0
set [landed] to 0
test 0 0 0
if <(free) = 0> then
  set [mode] to [full]
end
draw the well

define test (right) (down) (turned) :: fast
set [free] to 1
set [i] to 0
repeat 4
  change [i] by 1
  if <(turned) = 1> then
    set [c] to (((col) + (right)) - (item (i) of [cell y]))
    set [r] to (((row) + (down)) + (item (i) of [cell x]))
  else
    set [c] to (((col) + (right)) + (item (i) of [cell x]))
    set [r] to (((row) + (down)) + (item (i) of [cell y]))
  end
  if <<(c) < 1> or <<(c) > 10> or <(r) > 18>>> then
    set [free] to 0
  else
    if <(item ((((r) - 1) * 10) + (c)) of [grid]) > 0> then
      set [free] to 0
    end
  end
end

define try to move (right) (down) :: fast
test (right) (down) 0
if <(free) = 1> then
  change [col] by (right)
  change [row] by (down)
  draw the well
end

define try to turn :: fast
set [free] to 0
repeat (length of [kicks])
  if <(free) = 0> then
    test (item 1 of [kicks]) 0 1
    if <(free) = 1> then
      change [col] by (item 1 of [kicks])
    end
  end
  add (item 1 of [kicks]) to [kicks]
  delete 1 of [kicks]
end
if <(free) = 1> then
  start sound [Pop]
  set [i] to 0
  repeat 4
    change [i] by 1
    set [c] to (item (i) of [cell x])
    replace item (i) of [cell x] with (0 - (item (i) of [cell y]))
    replace item (i) of [cell y] with (c)
  end
  draw the well
end

when [left arrow] key pressed
if <(mode) = [play]> then
  try to move -1 0
end

when [right arrow] key pressed
if <(mode) = [play]> then
  try to move 1 0
end

when [up arrow] key pressed
if <<(mode) = [play]> and <not <(kind) = 2>>> then
  try to turn
end

when [c] key pressed
if <<(mode) = [play]> and <(hold used) = 0>> then
  start sound [Low Boing]
  set [c] to (hold)
  set [hold] to (kind)
  if <(c) = 0> then
    next shape
  else
    take shape (c)
  end
  set [hold used] to 1
end

define drop it :: fast
set [free] to 1
repeat until <(free) = 0>
  test 0 1 0
  change [row] by (free)
end
set [landed] to 1

define let it fall :: fast
change [wait] by 1
if <key [down arrow] pressed?> then
  change [wait] by 8
end
if <(wait) > (24 - ((level) * 2))> then
  set [wait] to 0
  try to move 0 1
  if <(free) = 0> then
    set [landed] to 1
  end
end

define lock the shape
start sound [Low Boing]
put it in the grid
if <(full rows) > 0> then
  set [mode] to [flash]
  start sound [Collect]
  draw the well
  wait 0.15 seconds
  change [score] by ((item (full rows) of [points]) * (level))
  change [rows] by (full rows)
  set [level] to (([floor] of ((rows) / 8)) + 1)
  if <(level) > 10> then
    set [level] to 10
  end
  remove full rows
  if <(full rows) = 4> then
    start sound [Win]
  end
  set [mode] to [play]
end
next shape
broadcast [draw]

define put it in the grid :: fast
set [i] to 0
repeat 4
  change [i] by 1
  set [r] to ((row) + (item (i) of [cell y]))
  if <(r) > 0> then
    replace item ((((r) - 1) * 10) + ((col) + (item (i) of [cell x]))) of [grid] with (kind)
  end
end
set [kind] to 0
set [full rows] to 0
set [r] to 0
repeat 18
  look at row (r)
  if <(free) = 1> then
    change [full rows] by 1
    set [flash row] to (r)
    broadcast [sparks]
    set [i] to ((r) * 10)
    repeat 10
      change [i] by 1
      replace item (i) of [grid] with 8
    end
  end
  change [r] by 1
end

define look at row (line) :: fast
set [free] to 1
set [i] to ((line) * 10)
repeat 10
  change [i] by 1
  if <(item (i) of [grid]) = 0> then
    set [free] to 0
  end
end

define remove full rows :: fast
set [r] to 0
repeat 18
  if <(item (((r) * 10) + 1) of [grid]) = 8> then
    repeat 10
      delete (((r) * 10) + 10) of [grid]
      insert 0 at 1 of [grid]
    end
  end
  change [r] by 1
end

define fill the well
set [kind] to 0
set [r] to 17
repeat 18
  set [i] to ((r) * 10)
  repeat 10
    change [i] by 1
    replace item (i) of [grid] with 8
  end
  draw the well
  change [r] by -1
  wait 0.03 seconds
end

define draw the well :: fast
erase all
set [i] to 0
repeat 180
  change [i] by 1
  if <(item (i) of [grid]) > 0> then
    cell (((i) - 1) mod 10) ([floor] of (((i) - 1) / 10)) (item (i) of [grid])
  end
end
if <(kind) > 0> then
  set [shadow] to -1
  repeat until <(free) = 0>
    change [shadow] by 1
    test 0 ((shadow) + 1) 0
  end
  falling shape (shadow) 8
  falling shape 0 (kind)
  set [free] to 1
end
small shape (hold) -168 108
small shape (item 1 of [next]) 168 104
small shape (item 2 of [next]) 168 50
small shape (item 3 of [next]) 168 -3

define falling shape (down) (look) :: fast
set [i] to 0
repeat 4
  change [i] by 1
  if <(((row) + (down)) + (item (i) of [cell y])) > 0> then
    cell (((col) + (item (i) of [cell x])) - 1) (((row) + (down)) + ((item (i) of [cell y]) - 1)) (look)
  end
end

define small shape (number) (at) (up) :: fast
if <(number) > 0> then
  set [i] to (((number) - 1) * 4)
  repeat 4
    change [i] by 1
    switch costume to ((number) + 0)
    go to x: ((at) + (((item (i) of [shape x]) - 0.2) * 18)) y: ((up) - ((item (i) of [shape y]) * 18))
    stamp
  end
end

define cell (x) (y) (look) :: fast
go to x: (((x) * 18) - 81) y: (153 - ((y) * 18))
switch costume to ((look) + 0)
stamp` },
    { name: 'Spark', from: 'Spark', visible: false, vars: { copy: 0, 'move y': 0, 'move x': 0 }, give: `
when I receive [sparks]
if <(copy) = 0> then
  throw sparks
end

define throw sparks :: fast
set [copy] to 1
repeat 10
  go to x: (pick random -84 to 84) y: (153 - ((flash row) * 18))
  set [move x] to (pick random -4.0 to 4.0)
  set [move y] to (pick random 1.0 to 7.0)
  set size to (pick random 40 to 100) %
  create clone of [myself]
end
set [copy] to 0

when I start as a clone
show
repeat 18
  change x by (move x)
  change y by (move y)
  change [move y] by -0.7
  turn right 15 degrees
  change [ghost] effect by 5
end
delete this clone` },
    { name: 'Note', from: 'Note', x: 0, y: 20, costume: 'title', code: 'when I receive [draw]\nswitch costume to [note]\nif <<(mode) = [title]> or <(mode) = [over]>> then\n  show\nelse\n  hide\nend' },
    { name: 'Ink', from: 'Ink', visible: false, vars: { copy: 0, n: 0 }, give: S(write, wipe('draw'), born), code: `
when I receive [draw]
wait 0 seconds
if <(copy) = 0> then
  show number [SCORE] (score) 23
  show number [LEVEL] (level) -24
  show number [ROWS] (rows) -74
  show number [BEST] (best) -124
  if <<(mode) = [title]> or <(mode) = [over]>> then
    write (text) at (0 - (((length of (text)) + 1) * 6)) 34 size 60
    write (join [SCORE ] (score)) at (0 - ((7 + (length of (score))) * 5)) 4 size 50
  end
end

define show number (name) (number) (up) :: fast
write (name) at -218 (up) size 36
write (number) at -218 ((up) - 19) size 54` },
  ],
  steps: [
    { title: 'The well is a list', do: 'grid has 180 items, row after row. 0 means empty, 1 to 7 are colors. The cell in row r and column c is item (r - 1) * 10 + c.', code: 'replace item ((((r) - 1) * 10) + (c)) of [grid] with (kind)' },
    { title: 'Seven shapes', do: 'Each shape is 4 cells around a middle cell. Copy its 4 places from shape x and shape y into cell x and cell y.' },
    { title: 'Test before you move', do: 'test looks at all 4 cells of the place where the shape wants to go. A wall, the floor or a block sets free to 0. Only if free is still 1 the shape moves.', code: 'test (right) (down) 0\nif <(free) = 1> then\n  change [col] by (right)\nend' },
    { title: 'Turn', do: 'To turn, x becomes minus y and y becomes x. If that hits a wall, try again 1 or 2 columns to the side.' },
    { title: 'Land and lock', do: 'If the way down is not free, write the 4 cells into the grid and take the next shape. All 7 shapes come once before any of them comes again.' },
    { title: 'Full rows', do: 'A row without a 0 is full. Delete its last item and insert a 0 at the top, ten times. Everything above falls all by itself!', code: 'delete (((r) * 10) + 10) of [grid]\ninsert 0 at 1 of [grid]' },
    { title: 'Shadow and drop', do: 'Count how far the shape could still fall. Draw it there as a shadow. Space moves it down until free is 0.' },
    { title: 'Next, hold and levels', do: 'Show 3 coming shapes. C swaps the shape with the one on hold, but only once per shape. Every 8 rows the level goes up and shapes fall faster.' },
  ],
  hints: ['A shape stops one row too high? Test the row below, not the row it is in.', 'Four rows at once: 100, 300, 500 or 800 points, times your level.', 'Rows look torn after a clear? With each 0 at the top all items move one place on. So always delete the LAST item of the row.', 'The square never needs to turn.'],
  extra: ['Add a game with a goal: clear 20 rows as fast as you can.', 'Let gray rows push up from below every 30 seconds.', 'Give extra points for two clears in a row.'],
  goals: [
    { medal: 'bronze', step: 3, text: 'A shape moves but never through the wall', test: [...go, ['key', 'left arrow', 0.05], ['is', 'v("col") == 4', 'Left should move the shape one column.'], ...Array.from({ length: 8 }, () => ['key', 'left arrow', 0.05]), ['is', 'Math.min(...l("cell x").map(Number)) + Number(v("col")) === 1', 'The shape should stop at the left wall.']] },
    { medal: 'bronze', step: 5, text: 'Space drops a shape to the floor and locks it', test: [...go, ['key', 'space', 0.05], ['wait', 0.2], ['is', 'l("grid").length === 180 && l("grid").filter((q) => Number(q) > 0).length === 4', '4 cells should be in the grid now.'], ['is', 'v("pieces") == 2', 'The next shape should come.']] },
    { medal: 'silver', step: 4, text: 'Turning four times brings the shape back', test: [...go, ['is', '(window.a = l("cell x").join() + l("cell y").join(), window.k = v("kind"), window.a.length > 6)', 'cell x and cell y should hold 4 cells.'], ['key', 'up arrow', 0.05], ['is', 'window.k == 2 || l("cell x").join() + l("cell y").join() !== window.a', 'Up should turn the shape.'], ['key', 'up arrow', 0.05], ['key', 'up arrow', 0.05], ['key', 'up arrow', 0.05], ['wait', 0.05], ['is', 'l("cell x").map(Number).join() + l("cell y").map(Number).join() === window.a', 'After 4 turns the shape should look as before.']] },
    { medal: 'silver', step: 6, text: 'A full row disappears and all above falls', test: [...go, player(60, 'v("rows") > 0'), ['wait', 0.4], ['is', 'v("rows") > 0', 'A full row should count.'], ['is', 'l("grid").length === 180 && !l("grid").some((q) => q == 8)', 'The full row should be gone and the grid should still have 180 items.'], ['is', 'v("score") >= 100', 'A row should give points.'], ['is', '(() => { const n = l("grid").filter((q) => Number(q) > 0).length; return n === (v("pieces") - 1) * 4 - v("rows") * 10 })()', 'No other cell should get lost.']] },
    { medal: 'silver', step: 8, text: 'Hold keeps a shape and gives it back once', test: [...go, ['is', '(window.k = v("kind"), true) && v("hold") == 0', 'Hold should be empty at the start.'], ['key', 'c', 0.05], ['wait', 0.1], ['is', 'v("hold") == window.k', 'C should put the shape on hold.'], ['is', '(window.n = v("kind"), true) && v("pieces") == 2', 'The next shape should come.'], ['key', 'c', 0.05], ['wait', 0.1], ['is', 'v("hold") == window.k && v("kind") == window.n', 'Only one swap for each shape.'], ['key', 'space', 0.05], ['wait', 0.2], ['key', 'c', 0.05], ['wait', 0.1], ['is', 'v("kind") == window.k', 'Later C should bring the shape back.']] },
    { medal: 'gold', step: 8, text: '8 rows bring level 2', test: [...go, player(150, 'v("rows") >= 8'), ['wait', 0.4], ['is', 'v("level") == 2', 'After 8 rows it should be level 2.'], ['is', 'v("mode") === "play"', 'The game should go on.']] },
    { medal: 'gold', step: 5, text: 'A full well ends the game, space starts again', test: [...go, ['bot', '(window.f = (window.f ?? 0) + 1) % 4 < 2 ? ["space"] : []', 40, '["full", "over"].includes(v("mode"))'], ['until', 'v("mode") === "over"', 5, 'When no shape fits, the game should be over.'], ['wait', 0.2], ['key', 'space', 0.05], ['until', 'v("mode") === "play"', 3, 'Space should start again.'], ['is', 'v("score") == 0 && l("grid").every((q) => q == 0)', 'The new game needs an empty well.']] },
  ],
  play: [...go, player(200, 'v("rows") >= 5 && l("grid").filter((q) => q > 0).length > 24'), ['wait', 0.3], ['key', 'c', 0.05], ['wait', 0.2], ['shot'], player(200, 'v("mode") === "flash"'), ['wait', 0.1], ['shot'], player(400, 'v("rows") >= 24'), ['wait', 0.4], ['is', 'v("level") >= 4 && v("mode") === "play"', 'levels go up'], ['bot', '(window.f = (window.f ?? 0) + 1) % 4 < 2 ? ["space"] : []', 40, '["full", "over"].includes(v("mode"))'], ['until', 'v("mode") === "over"', 5, 'over'], ['wait', 0.2], ['shot'], ['key', 'space', 0.05], ['until', 'v("mode") === "play"', 3, 'again'], ['is', 'v("score") == 0 && v("best") > 1000', 'best stays'], ['flag'], ['wait', 0.4], ['is', 'v("mode") === "title"', 'flag'], ['shot']],
}
