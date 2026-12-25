import { C, lite, dark, pic, rnd } from '../../art/draw.mjs'
import { S, ALL, letters, card, write, wipe, born } from './kit.mjs'
const I = C.ink, cells = (l) => l.flatMap(([c, r, w = 1, h = 1]) => Array.from({ length: w * h }, (_, i) => (r + Math.floor(i / w)) * 20 + c + (i % w) + 1))
const RIM = [[0, 0, 20, 1], [0, 13, 20, 1], [0, 1, 1, 12], [19, 1, 1, 12]]
const ROCKS = [[], cells([...RIM, [5, 4, 1, 6], [14, 4, 1, 6]]), cells([[4, 3, 3, 1], [4, 4, 1, 2], [13, 3, 3, 1], [15, 4, 1, 2], [4, 10, 3, 1], [4, 8, 1, 2], [13, 10, 3, 1], [15, 8, 1, 2], [9, 6, 2, 2]])]
const garden = (k) => pic(480, 360, (p) => { const [a, b, d, e] = [['#8EDB86', '#84D27C', '#5BB667', 0], ['#F2D79A', '#EACB88', '#C9A25A', 0], ['#A5D8C9', '#99CEBE', '#5FA593', 0]][k]; p.rect(0, 0, 480, 360, 0, a); void e; for (let r = 0; r < 14; r++) for (let c = 0; c < 20; c++) if ((r + c) % 2) p.rect(c * 24, 24 + r * 24, 24, 24, 0, b); const q = rnd(k + 5); for (let i = 0; i < 24; i++) { const x = q() * 480, y = 30 + q() * 320; p.path(`M${x} ${y}l2-6l2 6M${x + 5} ${y}l2-5l2 5`, null, d, 1.8) } for (const n of ROCKS[k]) { const x = ((n - 1) % 20) * 24, y = 24 + Math.floor((n - 1) / 20) * 24; if (k === 1) p.rect(x + 1, y + 3, 22, 20, 5, dark('#C97B4A', 0.35)).rect(x + 1, y + 1, 22, 19, 5, ['#E9A36B', '#C97B4A'], I, 1.8); else p.circ(x + 12, y + 13, 11, '#1F6B45').circ(x + 12, y + 11, 11, ['#6BDC84', '#2F9E58'], I, 1.8).circ(x + 8, y + 7, 3, 'rgba(255,255,255,0.4)') } p.rect(0, 0, 480, 24, 0, ['#3A2C72', '#241A4E']) })
const head = (o) => pic(40, 40, (p) => { p.circ(20, 20, 13.5, [lite(C.violet, 0.35), '#6440E6'], I, 2.4); if (o) p.path('M20 5l3-4M20 5l-3-4', null, C.red, 2.4); for (const x of [13, 27]) p.circ(x, 13, 5, '#FFFFFF', I, 1.8).circ(x, 11.5, 2.2, I); p.path('M15 25Q20 29 25 25', null, I, 2) })
const fruit = (c, leaf) => pic(26, 26, (p) => p.circ(13, 15, 9, [lite(c, 0.45), c, 'r'], I, 2).path('M13 7Q14 2 19 2', null, leaf, 2.8).circ(10, 12, 2, 'rgba(255,255,255,0.8)'))
const mark = pic(26, 26, (p) => p.poly([[13, 1], [16, 9], [25, 9], [18, 15], [21, 24], [13, 18], [5, 24], [8, 15], [1, 9], [10, 9]], ['#FFFBE0', '#FFB92E'], I, 1.8))
const play = [['wait', 0.5], ['key', 'space', 0.05], ['until', 'v("state") === "play"', 3, 'Space should start the snake, state should be play.']]
const eat = (secs, stop) => ['bot', `(() => { const W = window, bx = l('body x').map(Number), by = l('body y').map(Number); if (v('state') !== 'play' || !bx.length) return []; const id = bx[0] + ',' + by[0] + ',' + bx.length; if (W.id === id) return W.f++ > 1 ? [] : W.k; W.id = id; W.f = 0; const wrap = v('garden') != 2, rock = new Set(l('rocks').map(Number)), body = new Set(bx.slice(0, -1).map((x, i) => x + ',' + by[i])); const go = [[1, 0, 'right arrow'], [-1, 0, 'left arrow'], [0, 1, 'down arrow'], [0, -1, 'up arrow']], ok = (x, y) => x >= 0 && x < 20 && y >= 0 && y < 14 && !rock.has(y * 20 + x + 1) && !body.has(x + ',' + y), step = (x, y, d) => [(x + d[0] + 20) % 20, (y + d[1] + 14) % 14]; const T = [Number(v('food x')), Number(v('food y'))]; const q = [[bx[0], by[0], null]], seen = new Set([bx[0] + ',' + by[0]]); let first = null, room = null, best = -1; while (q.length && !first) { const [x, y, a] = q.shift(); for (const d of go) { const [X, Y] = step(x, y, d), k = X + ',' + Y; if (seen.has(k) || !ok(X, Y)) continue; seen.add(k); if (X === T[0] && Y === T[1]) { first = a ?? d[2]; break } q.push([X, Y, a ?? d[2]]) } } if (!first) for (const d of go) { const [X, Y] = step(bx[0], by[0], d); if (!ok(X, Y)) continue; const s2 = new Set([X + ',' + Y]), q2 = [[X, Y]]; while (q2.length && s2.size < 90) { const [x, y] = q2.shift(); for (const e of go) { const [A, B] = step(x, y, e), k = A + ',' + B; if (!s2.has(k) && ok(A, B)) { s2.add(k); q2.push([A, B]) } } } if (s2.size > best) { best = s2.size; room = d[2] } } W.k = [first ?? room].filter(Boolean); void wrap; return W.k })()`, secs, stop]
export default {
  id: 'L2S18', title: 'Snake Garden', idea: 'The body is only two lists: a new head goes to the front, the last item leaves at the end.',
  story: 'Your snake loves plums. Each one makes it longer, and the garden smaller. In garden 2 the walls are hard, in 1 and 3 you leave on one side and come back on the other.', how: 'Arrow keys steer. Space starts and starts again. Keys 1, 2 and 3 choose the garden. Golden food disappears after six seconds.',
  power: [['insert (x) at 1 of [body x]', 'puts a new head in front'], ['define is (x) (y) free', 'one test for body and rocks'], ['pen down', 'the pen draws the smooth body']],
  art: { Head: { costumes: { shut: head(0), open: head(1) } }, Food: { costumes: { plum: fruit('#E2457F', '#2F9E58'), gold: mark } }, Note: { costumes: { note: pic(310, 124, (p) => card(p, 5, 4, 300, 108, 22)) } }, Ink: { costumes: letters(ALL) } },
  scenes: { 'Garden 1': garden(0), 'Garden 2': garden(1), 'Garden 3': garden(2) }, backdrops: ['Garden 1', 'Garden 2', 'Garden 3'],
  vars: { garden: 1, state: 'ready', 'food x': 0, 'food y': 0, 'gold x': -9, 'gold y': 0, 'gold until': 0, way: 'right', 'next x': 0, 'next y': 0, free: 1, eaten: 0, points: 0, pause: 0.16, part: 0, i: 0, grow: 0, 'last x': 0, 'last y': 0, began: 0 },
  lists: { 'body x': [], 'body y': [], turns: [], rocks: [], 'all rocks': ROCKS.map((r) => ' ' + r.join(' ') + ' '), best: [0, 0, 0] },
  stage: { sounds: ['Chomp', 'Lose', 'Collect', 'Pop'], give: `
when [1] key pressed
set [garden] to 1
broadcast [new garden]

when [2] key pressed
set [garden] to 2
broadcast [new garden]

when [3] key pressed
set [garden] to 3
broadcast [new garden]`, code: `
when green flag clicked
set [garden] to 1
broadcast [new garden]

when I receive [new garden]
switch backdrop to (garden)
get ready
broadcast [draw]

define get ready :: fast
set [state] to [ready]
set [points] to 0
set [eaten] to 0
set [grow] to 0
set [pause] to 0.16
set [way] to [right]
delete all of [turns]
delete all of [body x]
delete all of [body y]
set [i] to 9
repeat 3
  add (i) to [body x]
  add 11 to [body y]
  change [i] by -1
end
set [last x] to 6
set [last y] to 11
set [part] to 1
read the rocks
find a place for food
set [gold x] to -9

define read the rocks :: fast
delete all of [rocks]
set [i] to 1
repeat 280
  if <(item (garden) of [all rocks]) contains (join [ ] (join (i) [ ])) ?> then
    add (i) to [rocks]
  end
  change [i] by 1
end

define is (x) (y) free :: fast
set [free] to 1
if <[rocks] contains ((((y) * 20) + (x)) + 1) ?> then
  set [free] to 0
end
set [i] to 1
repeat (length of [body x])
  if <<(item (i) of [body x]) = (x)> and <(item (i) of [body y]) = (y)>> then
    set [free] to 0
  end
  change [i] by 1
end

define find a place for food :: fast
set [free] to 0
repeat until <(free) = 1>
  set [food x] to (pick random 0 to 19)
  set [food y] to (pick random 0 to 13)
  is (food x) (food y) free
end

when [space] key pressed
if <not <(state) = [play]>> then
  if <(state) = [over]> then
    get ready
  end
  set [state] to [play]
  broadcast [draw]
  broadcast [go]
end

when [up arrow] key pressed
turn to [up]

when [down arrow] key pressed
turn to [down]

when [left arrow] key pressed
turn to [left]

when [right arrow] key pressed
turn to [right]

define turn to (side) :: fast
if <(length of [turns]) < 2> then
  add (side) to [turns]
end

when I receive [go]
repeat until <not <(state) = [play]>>
  one step
  set [began] to (timer)
  repeat until <<((timer) - (began)) > (pause)> or <not <(state) = [play]>>>
    set [part] to (((timer) - (began)) / (pause))
    wait 0 seconds
  end
  set [part] to 1
end

define one step :: fast
take the next turn
set [next x] to (item 1 of [body x])
set [next y] to (item 1 of [body y])
if <(way) = [right]> then
  change [next x] by 1
end
if <(way) = [left]> then
  change [next x] by -1
end
if <(way) = [down]> then
  change [next y] by 1
end
if <(way) = [up]> then
  change [next y] by -1
end
set [next x] to ((next x) mod 20)
set [next y] to ((next y) mod 14)
set [last x] to (item (length of [body x]) of [body x])
set [last y] to (item (length of [body y]) of [body y])
if <(grow) > 0> then
  change [grow] by -1
else
  delete (length of [body x]) of [body x]
  delete (length of [body y]) of [body y]
end
is (next x) (next y) free
if <(free) = 0> then
  set [state] to [over]
  start sound [Lose]
  if <(points) > (item (garden) of [best])> then
    replace item (garden) of [best] with (points)
  end
  broadcast [draw]
end
insert (next x) at 1 of [body x]
insert (next y) at 1 of [body y]
look for food

define take the next turn :: fast
if <(length of [turns]) > 0> then
  set [i] to (item 1 of [turns])
  delete 1 of [turns]
  if <not <(join (way) (i)) = [rightleft]>> then
    if <not <(join (way) (i)) = [leftright]>> then
      if <not <<(join (way) (i)) = [updown]> or <(join (way) (i)) = [downup]>>> then
        set [way] to (i)
      end
    end
  end
end

define look for food :: fast
if <<(next x) = (food x)> and <(next y) = (food y)>> then
  change [eaten] by 1
  change [points] by 1
  change [grow] by 1
  start sound [Chomp]
  if <<((eaten) mod 4) = 0> and <(pause) > 0.08>> then
    change [pause] by -0.01
  end
  if <((eaten) mod 5) = 0> then
    lay golden food
  end
  find a place for food
  broadcast [draw]
end
if <<(next x) = (gold x)> and <(next y) = (gold y)>> then
  change [points] by 5
  change [grow] by 2
  set [gold x] to -9
  start sound [Collect]
  broadcast [draw]
end
if <<(gold x) > -1> and <(timer) > (gold until)>> then
  set [gold x] to -9
end

define lay golden food :: fast
find a place for food
set [gold x] to (food x)
set [gold y] to (food y)
set [gold until] to ((timer) + 6)` },
  sprites: [
    { name: 'Body', from: 'Spark', costumes: ['dot'], visible: false, vars: { k: 0, x: 0, y: 0 }, code: `
when green flag clicked
hide
forever
  draw the snake
  wait 0 seconds
end

define draw the snake :: fast
erase all
draw the line 21 [#3b2790]
draw the line 16 [#9c86ff]
draw the line 5 [#d8ccff]

define draw the line (thick) (paint) :: fast
pen up
set pen size to (thick)
set pen color to (paint)
set [k] to (length of [body x])
go to x: ((((last x) + (((item (k) of [body x]) - (last x)) * (part))) * 24) - 228) y: (144 - (((last y) + (((item (k) of [body y]) - (last y)) * (part))) * 24))
if <(([abs] of ((item (k) of [body x]) - (last x))) + ([abs] of ((item (k) of [body y]) - (last y)))) > 1> then
  go to x: (((item (k) of [body x]) * 24) - 228) y: (144 - ((item (k) of [body y]) * 24))
end
pen down
repeat until <(k) < 2>
  draw to item (k)
  change [k] by -1
end
draw to the head
pen up

define draw to item (n) :: fast
set [x] to (((item (n) of [body x]) * 24) - 228)
set [y] to (144 - ((item (n) of [body y]) * 24))
if <(([abs] of ((x) - (x position))) + ([abs] of ((y) - (y position)))) > 30> then
  pen up
end
go to x: (x) y: (y)
pen down

define draw to the head :: fast
set [x] to (((item 1 of [body x]) * 24) - 228)
set [y] to (144 - ((item 1 of [body y]) * 24))
if <(([abs] of ((x) - (x position))) + ([abs] of ((y) - (y position)))) > 30> then
  pen up
  go to x: (x) y: (y)
  pen down
else
  go to x: ((x position) + (((x) - (x position)) * (part))) y: ((y position) + (((y) - (y position)) * (part)))
end` },
    { name: 'Food', from: 'Food', x: 84, y: -72, costume: 'plum', code: `
when green flag clicked
forever
  go to x: (((food x) * 24) - 228) y: (144 - ((food y) * 24))
  set size to (100 + (([sin] of ((timer) * 300)) * 8)) %
end` },
    { name: 'Gold', from: 'Food', visible: false, costume: 'gold', code: `
when green flag clicked
forever
  if <(gold x) < 0> then
    hide
  else
    go to x: (((gold x) * 24) - 228) y: (144 - ((gold y) * 24))
    set [ghost] effect to ((6 - ((gold until) - (timer))) * 14)
    show
    turn right 5 degrees
  end
end` },
    { name: 'Head', from: 'Head', x: -12, y: -120, costume: 'shut', rot: 'all around', dir: 90, code: `
when green flag clicked
forever
  go to [Body]
  look the right way
  if <(([abs] of ((item 1 of [body x]) - (food x))) + ([abs] of ((item 1 of [body y]) - (food y)))) < 3> then
    switch costume to [open]
  else
    switch costume to [shut]
  end
end

define look the right way :: fast
if <(way) = [right]> then
  point in direction 180
end
if <(way) = [left]> then
  point in direction 0
end
if <(way) = [up]> then
  point in direction 90
end
if <(way) = [down]> then
  point in direction -90
end` },
    { name: 'Note', from: 'Note', x: 0, y: 30, code: 'when I receive [draw]\nif <(state) = [play]> then\n  hide\nelse\n  show\nend' },
    { name: 'Ink', from: 'Ink', visible: false, vars: { copy: 0, n: 0 }, give: S(write, wipe('draw'), born), code: `
when I receive [draw]
wait 0 seconds
if <(copy) = 0> then
  write the bar
end

define write the bar :: fast
write (join [GARDEN ] (garden)) at -232 168 size 52
write (join [POINTS ] (points)) at -50 168 size 52
write (join [BEST ] (item (garden) of [best])) at 120 168 size 52
if <(state) = [ready]> then
  write (join [GARDEN ] (garden)) at -74 54 size 80
  write [SPACE: GO   1 2 3: GARDEN] at -130 16 size 50
end
if <(state) = [over]> then
  write (join [POINTS ] (points)) at -74 54 size 80
  write [SPACE: AGAIN   1 2 3: GARDEN] at -138 16 size 48
end` },
  ],
  steps: [
    { title: 'Two lists, one snake', do: 'The garden has 20 columns and 14 rows. body x and body y hold the squares of the snake, the head is item 1. Start with three squares.' },
    { title: 'Step', do: 'Work out the square in front of the head. Insert it at 1 of both lists and delete the last item. The snake moves without moving a single body part!', code: 'insert (next x) at 1 of [body x]\ndelete (length of [body x]) of [body x]' },
    { title: 'Steer safely', do: 'Put the arrow keys into the list turns, at most two. Take one out for each step. Never turn right around, that would mean biting yourself.' },
    { title: 'Is it free?', do: 'The block is (x) (y) free goes through body and rocks. Use it for the next square and for a new place of the food.' },
    { title: 'Eat and grow', do: 'On the food square set grow up by 1. While grow is above 0, do not delete the last item. That is all it takes to get longer.' },
    { title: 'Draw it softly', do: 'part runs from 0 to 1 during a step. Let the pen draw a thick line through all squares. Only the head and the end of the tail are somewhere on their way.' },
    { title: 'Out and in again', do: 'mod 20 and mod 14 bring the head back on the other side. The pen must go up there, or a line crosses the whole garden.', code: 'set [next x] to ((next x) mod 20)' },
    { title: 'Three gardens', do: 'Every garden has its own rocks and its own best. Golden food counts five, but only for six seconds. Every fourth plum makes the snake faster.' },
  ],
  hints: ['Two quick keys and the snake bites itself? Check the turn against the way it really moves, once per step.', 'Food under the snake? Look for a new place until free is 1.', 'The snake dies when it follows its own tail? Delete the last item before you test.', 'The second game starts long? Empty both lists before you add three squares.'],
  extra: ['Add a second snake for a friend with W, A, S and D.', 'Draw your own garden: a new list of rock numbers.', 'Let the snake lose its tail for an extra life.'],
  goals: [
    { medal: 'bronze', step: 2, text: 'The snake moves and keeps its length', test: [...play, ['is', 'l("body x").length === 3', 'The snake should have three squares.'], ['wait', 0.8], ['is', 'l("body x")[0] > 9 && l("body x").length === 3 && l("body y").length === 3', 'After a moment the head should be further right, and there are still three squares.']] },
    { medal: 'bronze', step: 3, text: 'It never turns into itself', test: [...play, ['key', 'left arrow', 0.05], ['wait', 0.5], ['is', 'v("state") === "play" && v("way") === "right"', 'Right around is not allowed.'], ['key', 'up arrow', 0.04], ['key', 'left arrow', 0.04], ['wait', 0.6], ['is', 'v("way") === "left" && v("state") === "play"', 'Up and left pressed quickly should both work.']] },
    { medal: 'silver', step: 5, text: 'A plum makes it one longer', test: [...play, eat(20, 'v("eaten") == 1'), ['is', 'v("eaten") == 1 && v("points") == 1', 'The snake should eat the first plum.'], ['wait', 0.4], ['is', 'l("body x").length === 4', 'Then it should have four squares.']] },
    { medal: 'silver', step: 4, text: 'Food never lies on the body or on rocks', test: [['wait', 0.4], ['key', '3', 0.05], ['wait', 0.3], ['key', 'space', 0.05], ['wait', 0.2], ...Array(6).fill(0).flatMap((_, i) => [eat(25, `v("eaten") == ${i + 1}`), ['is', `v("eaten") == ${i + 1}`, 'The snake should be able to eat.'], ['is', `!l("rocks").map(Number).includes(v("food y") * 20 + v("food x") + 1) && !l("body x").some((x, i) => x == v("food x") && l("body y")[i] == v("food y"))`, 'The new plum lies on a rock or on the snake.']])] },
    { medal: 'gold', step: 7, text: 'Garden 1 has no end, garden 2 has hard walls', test: [...play, ['wait', 2.6], ['is', 'v("state") === "play" && l("body x")[0] < 9', 'In garden 1 the snake should come back on the left side.'], ['key', '2', 0.05], ['wait', 0.3], ['key', 'space', 0.05], ['until', 'v("state") === "over"', 5, 'In garden 2 the wall should end the game.']] },
    { medal: 'gold', step: 8, text: 'Golden food counts five and does not wait for ever', test: [...play, ['set', 'eaten', 4], eat(20, 'v("eaten") == 5'), ['is', 'v("gold x") >= 0', 'After every fifth plum golden food should lie there.'], ['is', '(window.p = v("points"), true)', 'The snake should run.'], ['until', 'v("gold x") < 0', 8, 'After six seconds it should be gone.']] },
    { medal: 'gold', step: 8, text: 'Biting itself ends the game, space starts a clean one', test: [...play, ['is', '(l("body x").splice(0, 9, 9, 9, 10, 11, 11, 11, 10), l("body y").splice(0, 9, 5, 4, 4, 4, 5, 6, 6), true)', 'body x and body y hold the snake.'], ['until', 'v("state") === "over" || l("body x")[0] > 11', 3, 'The snake should reach its own body.'], ['is', 'v("state") === "over"', 'Running into the body should end the game.'], ['key', 'space', 0.05], ['wait', 0.1], ['is', 'v("state") === "play" && l("body x").length === 3 && v("points") == 0', 'Space should start with three squares and 0 points.']] },
  ],
  play: [...play, eat(80, 'v("eaten") == 15'), ['is', 'v("eaten") == 15 && l("body x").length > 14', 'grows'], ['wait', 0.07], ['shot'], ...[3, 2].flatMap((g) => [['key', String(g), 0.05], ['wait', 0.4], ...(g === 2 ? [['shot']] : []), ['key', 'space', 0.05], eat(70, 'v("eaten") == 11'), ['is', 'v("eaten") > 7', `garden ${g} can be played`], ['wait', 0.05], ['shot']]), ['until', 'v("state") === "over"', 30, 'ends'], ['wait', 0.3], ['shot'], ['is', 'l("best")[1] > 7', 'best is kept'], ['key', 'space', 0.05], ['wait', 0.3], ['is', 'v("state") === "play" && l("body x").length === 3', 'again'], ['flag'], ['wait', 0.3], ['is', 'v("state") === "ready" && v("garden") == 1 && l("best")[1] > 7', 'plays again']],
}
