import { C, lite, dark, pic } from '../../art/draw.mjs'
import { button, words, lettersArt, put } from './kit5.mjs'
import { things } from '../../art/things.mjs'
import { cast } from '../../art/cast.mjs'
// 14 columns, 9 rows, cells of 30. x of a column: -225 + 30 * c, y of a row: 165 - 30 * r (c and r start at 1)
const T = things.Tile.costumes, small = (q, k = 0.75) => pic(30, 30, (p) => { p.defs += q.defs; p.raw(`<g transform="scale(${k})">${q.body}</g>`) })
const LOOK = [['.', pic(30, 30, (p) => p.rect(0, 0, 30, 30, 0, '#BFE6FF').rect(0, 0, 30, 30, 0, undefined, 'rgba(60,110,180,0.13)', 1))], ['g', small(T.grass)], ['d', small(T.dirt)], ['b', small(T.brick)], ['x', small(T.spikes)], ['j', small(T.spring)], ['o', pic(30, 30, (p) => put(p, things['Gold Coin'].costumes['coin-1'], 15, 15, 0.62))], ['p', pic(30, 30, (p) => put(p, cast['Pixel Map'].costumes['side-1'], 15, 16, 0.56))], ['f', small(T.flag)]]
const over = new Set(['x', 'j', 'o', 'p', 'f']), tileArt = Object.fromEntries(LOOK.map(([n, q]) => [n, over.has(n) ? pic(30, 30, (p) => { const a = LOOK[0][1]; p.raw(a.body); p.defs += q.defs; p.raw(q.body) }) : q]))
const LEVELS = [`..............
..............
...........o..
......o...bbb.
.....bbb......
..o........o..
.bbb......bbb.
p.....xx......f
ggggggggggggggg`, `..............
o.............
bb..........f.
....o......bbb
...bbb........
........o.....
p......bbb..o.
ggg.j.xxx.j.gg
dddggggggggggd`, `f.............
bb..o.........
....bb..o.....
.o......bb..o.
.bb..........b
.....o.....j..
....bbb...bbb.
p.x......x....
gggggggggggggg`].map((t) => t.split('\n').map((l) => l.slice(0, 14)).map((l, i, a) => (l.includes('f') || !/f$/.test(t.split('\n')[i]) ? l : l.slice(0, 13) + 'f')).join(''))
const pack = (t) => t.replace(/(.)\1*/g, (m) => m.length + m[0])
const B = [['Play', C.mint], ['Fill', C.pink], ['Save', C.violet], ['Load', C.violet], ['Level', C.orange], ['Clear', C.red]]
const desk = pic(480, 360, (p) => { p.rect(0, 0, 480, 360, 0, ['#4B3AA0', '#2A1D66']); p.rect(26, 26, 428, 278, 8, '#1E1440'); for (let y = 0; y < 9; y++) for (let x = 0; x < 14; x++) p.rect(30 + x * 30, 30 + y * 30, 30, 30, 0, '#BFE6FF', 'rgba(60,110,180,0.13)', 1); [...LEVELS[0]].forEach((c, i) => { const q = tileArt[c]; p.defs += q.defs; p.raw(`<g transform="translate(${30 + (i % 14) * 30} ${30 + Math.floor(i / 14) * 30})">${q.body}</g>`) }) })
const W = words([['Edit: choose a tile and draw', -208, 165, 62], ['', 60, 165, 62]])
const at = (c, r) => [-225 + 30 * c, 165 - 30 * r], cell = (c, r) => `l('level')[${(r - 1) * 14 + c - 1}]`, tap = (c, r) => [['tap', ...at(c, r)], ['wait', 0.1]], btn = (n) => (n === 1 ? ['click', 'Button'] : ['click', 'Button', n - 2]), brush = (ch) => { const i = LOOK.findIndex((q) => q[0] === ch); return i ? ['click', 'Palette', i - 1] : ['click', 'Palette'] }
const COUNT = (ch) => `l('level').filter((x) => x === '${ch}').length`
export default {
  id: 'L2S34', title: 'Level Maker', idea: 'A level is a row of 126 letters. If you can draw it, play it, and squeeze it into a short code, your friends can play levels that never were in your game.',
  story: 'You are not only a player any more, you make the levels. Paint ground, spikes and coins, jump in with one key, and change what is too hard. Then write down the code and swap it with a friend.', how: 'Click a tile below and paint. E takes a tile away, F fills an area. P or Play starts and stops the game: arrow keys run, up jumps. Collect all coins, then reach the flag.',
  art: { Letter: lettersArt(), Stamp: { costumes: tileArt }, Palette: { costumes: Object.fromEntries(LOOK.map(([n]) => [n, pic(40, 40, (p) => { p.rect(1.5, 1.5, 37, 37, 7, '#FFFFFF', C.ink, 2.4); p.defs += tileArt[n].defs; p.raw(`<g transform="translate(5 5)">${tileArt[n].body}</g>`) })])) }, Button: { costumes: Object.fromEntries([...B, ['Stop', C.red]].map(([n, c]) => [n, button(n, c, 66, 30, 17)])) }, Hero: { costumes: Object.fromEntries(['idle', 'run1', 'run3', 'jump', 'hurt', 'cheer'].map((n) => [n, pic(40, 46, (p) => put(p, cast.Pixel.costumes['pixel-' + n], 20, 24, 0.44))])) } },
  scenes: { 'Level Desk': desk }, backdrops: ['Level Desk'],
  vars: { mode: 'edit', tile: 2, 'fill on': 0, code: '', i: 0, n: 0, sign: '', number: '', 'cell now': 0, 'old cell': 0, coins: 0, tries: 0, time: 0, 'sample number': 1, good: 0, px: 0, py: 0, vx: 0, vy: 0, 'on ground': 0, 'coyote time': 0, hit: '' },
  lists: { level: [...LEVELS[0]], playing: [], signs: LOOK.map((q) => q[0]), samples: LEVELS.map(pack), todo: [], fresh: [], ...W.lists },
  stage: { sounds: ['Pop', 'Oops', 'Collect'], code: `
when green flag clicked
set [mode] to [edit]
set [tile] to 2
set [fill on] to 0
set [sample number] to 1
read the code (item 1 of [samples])
broadcast [draw]
forever
  if <(mode) = [edit]> then
    paint with the mouse
  end
end

define paint with the mouse :: fast
if <mouse down?> then
  set [cell now] to 0
  if <<<(mouse x) > -210> and <(mouse x) < 210>> and <<(mouse y) < 150> and <(mouse y) > -120>>> then
    set [cell now] to (((([floor] of ((150 - (mouse y)) / 30)) * 14) + ([floor] of (((mouse x) + 210) / 30))) + 1)
  end
  if <<(cell now) > 0> and <not <(cell now) = (old cell)>>> then
    if <(fill on) = 1> then
      fill from (cell now) with (item (tile) of [signs])
      set [fill on] to 0
    else
      put (item (tile) of [signs]) at (cell now)
    end
    broadcast [draw]
  end
  set [old cell] to (cell now)
else
  set [old cell] to 0
end

define put (letter) at (cell) :: fast
if <<(letter) = [p]> or <(letter) = [f]>> then
  set [n] to (item # of (letter) in [level])
  if <(n) > 0> then
    replace item (n) of [level] with [.]
  end
end
replace item (cell) of [level] with (letter)

define fill from (cell) with (letter) :: fast
set [sign] to (item (cell) of [level])
delete all of [todo]
if <not <<(sign) = (letter)> or <<(letter) = [p]> or <(letter) = [f]>>>> then
  add (cell) to [todo]
end
repeat until <(length of [todo]) = 0>
  set [n] to (item 1 of [todo])
  delete 1 of [todo]
  if <(item (n) of [level]) = (sign)> then
    replace item (n) of [level] with (letter)
    if <((n) mod 14) > 0> then
      add ((n) + 1) to [todo]
    end
    if <((n) mod 14) > 1> then
      add ((n) - 1) to [todo]
    end
    if <((n) mod 14) = 0> then
      add ((n) - 1) to [todo]
    end
    if <(n) < 113> then
      add ((n) + 14) to [todo]
    end
    if <(n) > 14> then
      add ((n) - 14) to [todo]
    end
  end
end

define write the code :: fast
set [code] to []
set [n] to 1
set [i] to 1
repeat 126
  if <<(i) < 126> and <(item (i) of [level]) = (item ((i) + 1) of [level])>> then
    change [n] by 1
  else
    set [code] to (join (code) (join (n) (item (i) of [level])))
    set [n] to 1
  end
  change [i] by 1
end

define read the code (word) :: fast
delete all of [fresh]
set [good] to 1
set [number] to []
set [i] to 1
repeat (length of (word))
  set [sign] to (letter (i) of (word))
  if <[0123456789] contains (sign) ?> then
    set [number] to (join (number) (sign))
  else
    if <<not <[signs] contains (sign) ?>> or <<(number) > 126> or <(length of (number)) = 0>>> then
      set [good] to 0
    else
      repeat (number)
        add (sign) to [fresh]
      end
    end
    set [number] to []
  end
  change [i] by 1
end
if <<(good) = 1> and <(length of [fresh]) = 126>> then
  delete all of [level]
  set [i] to 1
  repeat 126
    add (item (i) of [fresh]) to [level]
    change [i] by 1
  end
else
  set [good] to 0
end

when I receive [save]
write the code
ask (join [Write this down: ] (code)) and wait

when I receive [load]
ask [Type a level code. Leave it empty for the last one] and wait
if <(length of (answer)) = 0> then
  read the code (code)
else
  read the code (answer)
end
if <(good) = 1> then
  start sound [Collect]
  replace item 1 of [say] with [Loaded. Have fun!]
else
  start sound [Oops]
  replace item 1 of [say] with [This code is not right]
end
broadcast [draw]

when I receive [next sample]
set [sample number] to (((sample number) mod (length of [samples])) + 1)
read the code (item (sample number) of [samples])
replace item 1 of [say] with (join [Sample level ] (sample number))
broadcast [draw]

when I receive [clear]
read the code [126.]
broadcast [draw]

when [p] key pressed
broadcast [play or stop]

when [e] key pressed
set [tile] to 1

when [f] key pressed
set [fill on] to 1

when I receive [play or stop]
if <(mode) = [edit]> then
  if <<[level] contains [p] ?> and <[level] contains [f] ?>> then
    set [tries] to 1
    set [mode] to [play]
    broadcast [start level]
  else
    start sound [Oops]
    replace item 1 of [say] with [A level needs Pixel and a flag]
  end
else
  set [mode] to [edit]
  replace item 1 of [say] with [Edit: choose a tile and draw]
  replace item 2 of [say] with []
  broadcast [draw]
end` },
  sprites: [
    { name: 'Stamp', from: 'Stamp', visible: false, vars: { k: 0 }, code: `
when green flag clicked
hide

when I receive [draw]
draw the level

define draw the level :: fast
erase all
set [k] to 1
repeat 126
  go to x: (-195 + ((((k) - 1) mod 14) * 30)) y: (135 - (([floor] of (((k) - 1) / 14)) * 30))
  if <(mode) = [edit]> then
    switch costume to (item (k) of [level])
  else
    switch costume to (item (k) of [playing])
  end
  stamp
  change [k] by 1
end` },
    { name: 'Hero', from: 'Hero', visible: false, rot: 'left-right', vars: { step: 0 }, sounds: ['Jump', 'Coin', 'Boing', 'Win', 'Lose'], code: `
when green flag clicked
hide

when I receive [start level]
stop [other scripts in sprite]
get ready
broadcast [draw]
show
repeat until <not <(mode) = [play]>>
  run and jump
  touch things
  look right
  change [time] by 0.0333
  replace item 1 of [say] with (join (join [Coins left: ] (coins)) (join [   Try ] (tries)))
  replace item 2 of [say] with (join [Time ] ([floor] of (time)))
end
hide

define get ready :: fast
delete all of [playing]
set [coins] to 0
set [i] to 1
repeat 126
  add (item (i) of [level]) to [playing]
  if <(item (i) of [level]) = [o]> then
    change [coins] by 1
  end
  if <(item (i) of [level]) = [p]> then
    set [px] to (-195 + ((((i) - 1) mod 14) * 30))
    set [py] to (133 - (([floor] of (((i) - 1) / 14)) * 30))
    replace item (i) of [playing] with [.]
  end
  change [i] by 1
end
set [vx] to 0
set [vy] to 0
set [time] to 0

define tile at (x) (y) :: fast
set [hit] to [b]
if <<<(x) > -210> and <(x) < 210>> and <(y) < 150>> then
  set [n] to (((([floor] of ((150 - (y)) / 30)) * 14) + ([floor] of (((x) + 210) / 30))) + 1)
  set [hit] to (item (n) of [playing])
  if <(y) < -120> then
    set [hit] to [x]
  end
else
  if <(y) > 149> then
    set [hit] to [.]
  end
end

define is it free at (x) (y) :: fast
set [good] to 1
tile at ((x) - 8) ((y) - 11)
if <[gdbj] contains (hit) ?> then
  set [good] to 0
end
tile at ((x) + 8) ((y) - 11)
if <[gdbj] contains (hit) ?> then
  set [good] to 0
end
tile at ((x) - 8) ((y) + 9)
if <[gdbj] contains (hit) ?> then
  set [good] to 0
end
tile at ((x) + 8) ((y) + 9)
if <[gdbj] contains (hit) ?> then
  set [good] to 0
end

define run and jump :: fast
set [vx] to (((vx) * 0.7) + (1.15 * (<key [right arrow] pressed?> - <key [left arrow] pressed?>)))
is it free at ((px) + (vx)) (py)
if <(good) = 1> then
  change [px] by (vx)
else
  set [vx] to 0
end
change [vy] by -0.8
if <(vy) < -12> then
  set [vy] to -12
end
change [coyote time] by -1
if <<key [up arrow] pressed?> and <(coyote time) > 0>> then
  set [vy] to 10.4
  set [coyote time] to 0
  start sound [Jump]
end
repeat 4
  is it free at (px) ((py) + ((vy) / 4))
  if <(good) = 1> then
    change [py] by ((vy) / 4)
  else
    if <(vy) < 0> then
      set [coyote time] to 5
      tile at (px) ((py) - 15)
      if <(hit) = [j]> then
        set [vy] to 15
        set [coyote time] to 0
        start sound [Boing]
      else
        set [vy] to 0
      end
    else
      set [vy] to 0
    end
  end
end

define touch things :: fast
tile at (px) ((py) - 6)
if <(hit) = [o]> then
  replace item (n) of [playing] with [.]
  change [coins] by -1
  start sound [Coin]
  broadcast [draw]
end
if <(hit) = [x]> then
  change [tries] by 1
  start sound [Lose]
  broadcast [start level]
end
if <<(hit) = [f]> and <(coins) = 0>> then
  start sound [Win]
  set [mode] to [won]
  replace item 1 of [say] with (join (join [Done! Tries: ] (tries)) [   Press P to go on])
end

define look right :: fast
go to x: (px) y: ((py) + 6)
change [step] by 1
if <(coyote time) < 4> then
  switch costume to [jump]
else
  if <([abs] of (vx)) > 0.6> then
    switch costume to (2 + (([floor] of ((step) / 4)) mod 2))
  else
    switch costume to [idle]
  end
end
if <([abs] of (vx)) > 0.3> then
  point in direction (90 - (180 * <(vx) < 0>))
end` },
    { name: 'Palette', from: 'Palette', x: -206, y: -145, size: 72, vars: { id: 1 }, code: `
when green flag clicked
make the palette

define make the palette :: fast
set [id] to 1
repeat 8
  change [id] by 1
  switch costume to (item (id) of [signs])
  go to x: (((id) * 30) - 236) y: -145
  create clone of [myself]
end
set [id] to 1
switch costume to [.]
go to x: -206 y: -145

when green flag clicked
forever
  mark
end

when I start as a clone
forever
  mark
end

define mark :: fast
if <(id) = (tile)> then
  set size to 86 %
  set [brightness] effect to 0
else
  set size to 68 %
  set [brightness] effect to -20
end

when this sprite clicked
set [tile] to (id)` },
    { name: 'Button', from: 'Button', x: 91, y: -137, size: 78, vars: { id: 1 }, code: `
when green flag clicked
make the buttons

define make the buttons :: fast
set [id] to 1
repeat 5
  change [id] by 1
  switch costume to (id)
  go to x: (91 + ((((id) - 1) mod 3) * 54)) y: (-137 - (([floor] of (((id) - 1) / 3)) * 25))
  create clone of [myself]
end
set [id] to 1
switch costume to [Play]
go to x: 91 y: -137

when I receive [draw]
if <(id) = 1> then
  if <(mode) = [edit]> then
    switch costume to [Play]
  else
    switch costume to [Stop]
  end
end
set [brightness] effect to (<<(id) = 2> and <(fill on) = 1>> * 25)

when this sprite clicked
if <(id) = 1> then
  broadcast [play or stop]
end
if <(mode) = [edit]> then
  if <(id) = 2> then
    set [fill on] to 1
    set [brightness] effect to 25
  end
  if <(id) = 3> then
    broadcast [save]
  end
  if <(id) = 4> then
    broadcast [load]
  end
  if <(id) = 5> then
    broadcast [next sample]
  end
  if <(id) = 6> then
    broadcast [clear]
  end
end` },
    W.sprite,
  ],
  steps: [
    { title: 'Letters become tiles', do: 'level holds 126 letters, 14 for each row. The sprite Stamp walks over all cells, puts on the costume with that letter and stamps it. That is the whole drawing.' },
    { title: 'Paint', do: 'Turn mouse x and mouse y into the number of the cell. Only react when the mouse reaches a new cell. Pixel and the flag may be there only once: take the old one away first.', code: 'set [cell now] to (((([floor] of ((150 - (mouse y)) / 30)) * 14) + ([floor] of (((mouse x) + 210) / 30))) + 1)' },
    { title: 'Fill', do: 'Fill changes a whole area of the same letter. Use the list todo: take a cell, change it, add its four neighbors. Mind the left and right edge: cell 14 and cell 15 are no neighbors.' },
    { title: 'Play a copy', do: 'When the game starts, copy level into playing. Coins disappear only from the copy. So Stop brings you back to the level exactly as you drew it.' },
    { title: 'Stand on letters', do: 'Pixel has a place and a speed. Before every move look up the letters under the four corners. g, d, b and j are solid. No touching block is needed at all.' },
    { title: 'Things that happen', do: 'The letter in the middle of Pixel tells what to do: o is a coin, x starts the level again, j throws you up, f wins when no coin is left.' },
    { title: 'Is it a level?', do: 'Before the game starts check that there is one Pixel and one flag. If not, say what is missing. A good tool never lets you start nonsense.' },
    { title: 'A short code', do: 'Count how often the same letter comes in a row and write number and letter: 126 dots become 126. and three bricks 3b. Most levels fit into 60 signs.' },
    { title: 'Read it back', do: 'Collect the digits until a letter comes, then add that many letters to a new list. Only when it has exactly 126 letters and all are known, use it. Else keep the old level.', code: 'if <[0123456789] contains (sign) ?> then\n  set [number] to (join (number) (sign))\nend' },
  ],
  hints: ['The drawing is one cell off? Say cell now. Left top must be 1, right top 14.', 'Pixel falls through the ground? Move in four small steps, or a fast fall jumps over a tile.', 'The fill leaks from the right edge to the left? Look at the rule with mod 14.', 'A code does not load? Print the length of the list fresh. It must be 126.', 'A level is too hard when you need more than ten tries yourself, and you built it.'],
  extra: ['Add ladders or ice as a new letter.', 'Let the maker set a time limit that is part of the code.', 'Check with a robot if the flag can be reached at all.'],
  goals: [
    { medal: 'bronze', step: 2, text: 'You paint tiles, and Pixel and the flag exist only once', test: [['wait', 0.5], brush('b'), ...tap(5, 2), ['is', `${cell(5, 2)} === 'b' && l('level').length === 126`, 'A click should put the chosen tile into the cell.'], brush('p'), ...tap(7, 2), ...tap(8, 2), brush('f'), ...tap(10, 2), ['is', `${cell(8, 2)} === 'p' && ${COUNT('p')} === 1 && ${COUNT('f')} === 1`, 'There may be only one Pixel and one flag.'], brush('.'), ...tap(5, 2), ['is', `${cell(5, 2)} === '.'`, 'The empty tile should wipe.']] },
    { medal: 'silver', step: 3, text: 'Fill stops at other tiles and at the edges', test: [['wait', 0.5], btn(6), ['wait', 0.2], brush('b'), ...Array.from({ length: 9 }, (_, i) => tap(5, i + 1)).flat(), brush('d'), ['key', 'f', 0.1], ...tap(2, 5), ['wait', 0.2], ['is', `${COUNT('d')} === 36 && ${COUNT('b')} === 9 && ${COUNT('.')} === 81`, 'The fill should stay left of the wall: 4 columns times 9 rows.']] },
    { medal: 'silver', step: 5, text: 'Pixel runs and jumps, but not through tiles', test: [['wait', 0.5], ['key', 'p', 0.1], ['wait', 0.4], ['is', '(window.y = v("py"), window.x = v("px"), v("mode") === "play" && s("Hero").visible)', 'P should start the game.'], ['key', 'up arrow', 0.2], ['is', 'v("py") > window.y + 15', 'The up arrow should jump.'], ['wait', 1], ['is', 'Math.abs(v("py") - window.y) < 4', 'Pixel should land on the ground again.'], ['bot', '["left arrow"]', 1], ['is', 'v("px") > -206', 'The edge of the level is a wall.'], ['key', 'right arrow', 0.6], ['is', 'v("px") > window.x + 25', 'The right arrow should run.']] },
    { medal: 'silver', step: 7, text: 'A level without a flag does not start', test: [['wait', 0.5], btn(6), ['wait', 0.2], brush('p'), ...tap(3, 8), ['key', 'p', 0.1], ['wait', 0.2], ['is', 'v("mode") === "edit"', 'Without a flag the game must not start.'], brush('f'), ...tap(6, 8), brush('g'), ['key', 'f', 0.1], ['wait', 0.1], ...tap(3, 9), ['wait', 0.2], ['key', 'p', 0.1], ['wait', 0.2], ['is', 'v("mode") === "play"', 'With Pixel and a flag it should start.']] },
    { medal: 'gold', step: 9, text: 'Save and load bring the same level back', test: [['wait', 0.5], brush('b'), ...tap(7, 1), ...tap(8, 1), ['is', '(window.a = l("level").join(""), true)', 'x'], btn(3), ['wait', 0.2], ['answer', ''], ['is', 'String(v("code")).length > 20 && String(v("code")).length < 126', 'The code should be shorter than the level.'], btn(6), ['wait', 0.2], btn(4), ['wait', 0.2], ['answer', ''], ['wait', 0.2], ['is', 'l("level").join("") === window.a', 'Load should bring back every single tile.'], btn(4), ['wait', 0.2], ['answer', '50.3q'], ['wait', 0.2], ['is', 'l("level").join("") === window.a', 'A wrong code must not change the level.']] },
    { medal: 'gold', step: 6, text: 'All coins and the flag win, and the level comes back', test: [['wait', 0.5], btn(4), ['wait', 0.2], ['answer', '98.1p2.1o2.1o3.1f3.14g'], ['wait', 0.3], ['is', '(window.a = l("level").join(""), window.a.includes("p"))', 'This code should load a flat level.'], ['key', 'p', 0.1], ['bot', '["right arrow"]', 8, 'v("mode") !== "play"'], ['is', 'v("mode") === "won"', 'With all coins the flag should win.'], ['key', 'p', 0.1], ['wait', 0.2], ['is', 'v("mode") === "edit" && l("level").join("") === window.a', 'After the game the level should have all its coins again.']] },
  ],
  play: [['wait', 0.6], ['key', 'p', 0.1], ['wait', 0.2], ['key', 'right arrow', 0.5], ['keys', ['right arrow', 'up arrow'], 0.3], ['shot'], ['key', 'p', 0.1], btn(5), ['wait', 0.2], ['shot'], btn(5), ['wait', 0.2], ['key', 'p', 0.1], ['wait', 0.2], ['bot', '["right arrow"]', 1.2], ['is', 'v("tries") > 1', 'spikes start the level again'], ['shot'], ['flag'], ['wait', 0.4], ['is', 'v("mode") === "edit" && v("sample number") === 1 && clones("Palette") === 8', 'plays again cleanly']],
}
void lite; void dark
