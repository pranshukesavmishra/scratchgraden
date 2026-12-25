import { C, lite, pic, star } from '../../art/draw.mjs'
import { cast } from '../../art/cast.mjs'
import { things } from '../../art/things.mjs'
import { ALL, letters, button, put } from './kit.mjs'
// a level is made from its best program: the way of the robot becomes the path
const LEVELS = [['7F', 1, 3], ['6FR4F', 1, 1], ['6(FRFL)', 1, 0], ['4(5FR)', 2, 0], ['2(8FR2FR8FLFL)', 0, 0], ['4(3F2R3FL)', 4, 3], ['2(2(FLFR)2(FRFL))', 0, 4], ['4(3(FRFL)R)', 4, 0]]
const spread = (t) => { let p = 0; const part = () => { let o = ''; while (p < t.length && t[p] !== ')') { let n = ''; while (/\d/.test(t[p])) n += t[p++]; let u = t[p++]; if (u === '(') { u = part(); p++ } o += u.repeat(+n || 1) } return o }; return part() }
const MAPS = LEVELS.map(([t, x0, y0], k) => {
  const g = Array.from({ length: 63 }, (_, i) => 'gggfgtgrgg'[(i * 7 + k * 3 + (i % 5) * k) % 10]); let x = x0, y = y0, d = 0, n = 0; g[y * 9 + x] = 'o'; const run = spread(t)
  for (const c of run) { if (c === 'F') { x += [1, 0, -1, 0][d]; y += [0, 1, 0, -1][d]; n++; if (g[y * 9 + x] !== 'c') g[y * 9 + x] = n % 3 === 0 ? 'c' : 'o' } else d = (d + (c === 'R' ? 1 : 3)) % 4 }
  if (k === 5) for (const q of [8 + 27 - 1, 4 + 54, 1 + 27, 4]) g[q] = 'c'
  g[y * 9 + x] = 'e'; return g.join('')
})
const START = LEVELS.map(([, x, y]) => y * 9 + x + 1), PAR = LEVELS.map(([t]) => t.length)
const room = pic(480, 360, (p) => { p.rect(0, 0, 480, 360, 0, ['#12324A', '#22205C']); for (let i = 0; i < 9; i++) p.path(`M${i * 60 + 10} 0V${40 + i * 7}L${i * 60 + 40} ${80 + i * 7}V360`, null, 'rgba(93,226,231,0.1)', 3).circ(i * 60 + 40, 90 + i * 9, 4, 'rgba(93,226,231,0.2)'); p.rect(4, 4, 332, 260, 12, '#0B1D33', '#5DE2E7', 3).rect(344, 4, 132, 112, 12, 'rgba(8,16,40,0.7)', '#5DE2E7', 2).rect(4, 290, 472, 40, 12, '#0B1D33', '#FFC83D', 2.5).text('F GO      L LEFT      R RIGHT      3F THREE TIMES      2( ) REPEAT ALL INSIDE', 240, 349, 11.5, '#BFE9FF') })
const st = (on) => pic(34, 34, (p) => p.poly(star(17, 17, 15), on ? [lite(C.gold, 0.5), C.gold] : '#2B3560', on ? '#7A4A05' : '#56629C', 2))
const G = things.Ground.costumes, P = cast['Pixel Map'].costumes
const field = (map) => (p) => [...map].forEach((c, i) => { const x = (i % 9) * 36 + 18, y = Math.floor(i / 9) * 36 + 18, q = { g: 'meadow', f: 'flowers', t: 'tree', r: 'rock' }[c] ?? 'path'; if ('tr'.includes(c)) put(p, G.meadow, x, y, 0.92); put(p, G[q], x, y, 0.92); if (c === 'c') put(p, gem, x, y, 0.8); if (c === 'e') put(p, things.Tile.costumes.flag, x, y, 0.9) })
const gem = pic(30, 30, (p) => p.poly([[15, 3], [26, 12], [15, 28], [4, 12]], ['#A7F3FF', '#0EA5C6'], C.ink, 2).path('M4 12H26M11 12L15 28L19 12L15 3Z', null, 'rgba(255,255,255,0.6)', 1.4))
const B = ['CODE', 'RUN', 'STEP', 'NEXT', 'BACK'], at = (n) => [170, 44 - B.indexOf(n) * 33], tap = (n) => ['tap', ...at(n)]
const go = [['wait', 0.5], ['is', 'v("mode") === "ready" && v("level") == 1', 'After the flag level 1 should be ready.']]
const code = (t) => [tap('CODE'), ['until', 'asked()', 3, 'CODE should ask for a program.'], ['answer', t], ['wait', 0.2]]
const run = (t, s = 40) => [...code(t), tap('RUN'), ['until', 'v("mode") === "run"', 2, 'RUN should start the robot.'], ['until', 'v("mode") !== "run"', s, 'The robot should get to an end.'], ['wait', 0.2]]
export default {
  id: 'L2S27', title: 'Robot Code', idea: 'Your program reads another program, letter by letter. That is how every computer language works.',
  story: 'This robot does not know blocks. It knows only five signs: F, L, R, numbers and brackets. Lead it over the path, take all gems and use as few letters as you can.', how: 'CODE asks for a program, like 3F R 2(F L). RUN lets the robot go. STEP does one sign for each click. Only the path is safe.',
  power: [['(letter (place) of (program))', 'reads one sign'], ['delete (length of [open]) of [open]', 'the last bracket is closed first'], ['(join (code) (sign))', 'builds a clean program']],
  scenes: { 'Code Lab': room }, backdrops: ['Code Lab'],
  art: { Board: { costumes: { preview: pic(324, 252, field(MAPS[2])), g: G.meadow, f: G.flowers, t: G.tree, r: G.rock, o: G.path, c: gem, e: things.Tile.costumes.flag, now: pic(20, 34, (p) => p.rect(1.5, 1.5, 17, 31, 5, ['#FF9AD8', '#D63384'], '#FFFFFF', 1.5)), 'star-on': st(1), 'star-off': st(0), ...letters(ALL) } }, Buttons: { costumes: Object.fromEntries(B.map((b, i) => [b.toLowerCase(), button(b, ['#8B72FF', '#34D399', '#38BDF8', '#FF8A3D', '#FF8A3D'][i], 104, 32, 18)])) } },
  vars: { mode: 'ready', level: 1, program: '', place: 0, message: '', pressed: 0, stepping: 0, go: 0, gems: 0, cell: 1, face: 90, sign: '' },
  lists: { maps: MAPS, 'start cells': START, par: PAR, best: Array(8).fill(0), map: [], open: [], times: [] },
  sprites: [
    { name: 'Board', from: 'Board', x: -70, y: 46, costume: 'preview', vars: { i: 0, n: 0 }, give: `
define type (text) at (left) (up) size (big) :: fast
set size to (big) %
set [n] to 0
repeat (length of (text))
  change [n] by 1
  go to x: ((left) + (((n) * (big)) * 0.2)) y: (up)
  switch costume to (letter (n) of (text))
  stamp
end`, code: `
when I receive [draw]
draw it all

define draw it all :: fast
hide
erase all
set [i] to 0
repeat 63
  change [i] by 1
  set size to 91 %
  go to x: (((((i) - 1) mod 9) * 36) - 214) y: (154 - (([floor] of (((i) - 1) / 9)) * 36))
  switch costume to [g]
  if <[oce] contains (item (i) of [map]) ?> then
    switch costume to [o]
  end
  stamp
  switch costume to (item (i) of [map])
  if <not <[go] contains (item (i) of [map]) ?>> then
    stamp
  end
end
go to x: (((place) * 14) - 232) y: -130
if <(place) > 0> then
  switch costume to [now]
  set size to 100 %
  stamp
end
type (program) at -232 -130 size 70
type (message) at -236 -98 size 52
type (join [LEVEL ] (join (level) [/8])) at 106 160 size 56
type (join [LETTERS ] (length of (program))) at 106 138 size 44
type (join [3 STARS: ] (item (level) of [par])) at 106 120 size 44
type (join [YOUR BEST ] (item (level) of [best])) at 106 102 size 44
set [i] to 0
repeat 3
  go to x: (140 + ((i) * 30)) y: 80
  set size to 80 %
  switch costume to [star-off]
  if <(item (level) of [best]) > 0> then
    if <not <(item (level) of [best]) > (((item (level) of [par]) + 6) - ((i) * 3))>> then
      switch costume to [star-on]
    end
  end
  stamp
  change [i] by 1
end` },
    { name: 'Robot', from: 'Pixel Map', costumes: Object.keys(P), costume: 'side-1', x: -178, y: 154, size: 78, rot: 'left-right', vars: { i: 0, number: 0, count: 0, next: 0 }, sounds: ['Coin', 'Oops', 'Win', 'Zip', 'Pop'], code: `
when green flag clicked
set [level] to 1
set [program] to [3F]
delete all of [best]
repeat 8
  add 0 to [best]
end
show
set up the level

define set up the level :: fast
set [mode] to [ready]
set [place] to 0
set [stepping] to 0
set [gems] to 0
set [message] to [TAKE ALL GEMS, THEN THE FLAG]
delete all of [map]
set [i] to 0
repeat 63
  change [i] by 1
  add (letter (i) of (item (level) of [maps])) to [map]
  if <(item (i) of [map]) = [c]> then
    change [gems] by 1
  end
end
set [cell] to (item (level) of [start cells])
set [face] to 90
stand here
broadcast [draw]

define stand here :: fast
go to x: (((((cell) - 1) mod 9) * 36) - 214) y: (160 - (([floor] of (((cell) - 1) / 9)) * 36))
look the right way 1

define look the right way (foot) :: fast
point in direction 90
if <(face) = -90> then
  point in direction -90
end
switch costume to (join [side-] (foot))
if <(face) = 0> then
  switch costume to (join [up-] (foot))
end
if <(face) = 180> then
  switch costume to (join [down-] (foot))
end

when I receive [button]
if <(mode) = [run]> then
  if <(pressed) = 2> then
    if <(stepping) = 1> then
      set [stepping] to 0
      set [go] to 1
    else
      set [mode] to [stop]
    end
  end
  if <(pressed) = 3> then
    set [stepping] to 1
    set [go] to 1
  end
else
  if <(pressed) = 1> then
    ask [YOUR PROGRAM?] and wait
    set up the level
    clean the program (answer)
    broadcast [draw]
  end
  if <<(pressed) = 2> or <(pressed) = 3>> then
    set up the level
    set [stepping] to ((pressed) - 2)
    broadcast [start]
  end
  if <(pressed) = 4> then
    if <(item (level) of [best]) = 0> then
      set [message] to [SOLVE THIS LEVEL FIRST]
      broadcast [draw]
    else
      change to level (((level) mod 8) + 1)
    end
  end
  if <<(pressed) = 5> and <(level) > 1>> then
    change to level ((level) - 1)
  end
end

define change to level (number)
start sound [Zip]
set [level] to (number)
set [program] to []
set up the level

define clean the program (text) :: fast
set [program] to []
set [i] to 0
repeat (length of (text))
  change [i] by 1
  if <not <(letter (i) of (text)) = [ ]>> then
    set [number] to (item # of (letter (i) of (text)) in [signs])
    if <(number) = 0> then
      set [message] to (join [I DO NOT KNOW ] (letter (i) of (text)))
      set [program] to []
      stop [this script]
    end
    if <(length of (program)) < 32> then
      set [program] to (join (program) (item (number) of [signs]))
    end
  end
end
check the brackets

define check the brackets :: fast
set [message] to [READY. PRESS RUN]
set [count] to 0
set [i] to 0
repeat (length of (program))
  change [i] by 1
  set [sign] to (letter (i) of (program))
  if <(sign) = [(]> then
    change [count] by 1
  end
  if <(sign) = [)]> then
    change [count] by -1
    if <(count) < 0> then
      set [message] to [A ( IS MISSING]
      set [count] to 99
    end
  end
  if <<[0123456789] contains (sign) ?> and <[)] contains (letter ((i) + 1) of (program)) ?>> then
    set [message] to (join [WHAT SHALL I DO ] (join (sign) [ TIMES?]))
    set [count] to 99
  end
end
if <<(count) > 0> and <(count) < 50>> then
  set [message] to [A ) IS MISSING]
end
if <not <(count) = 0>> then
  set [program] to []
end

when I receive [start]
set [mode] to [run]
set [message] to [RUNNING]
delete all of [open]
delete all of [times]
set [number] to 0
set [place] to 0
set [go] to 1
repeat until <<not <(mode) = [run]>> or <(place) = (length of (program))>>
  change [place] by 1
  broadcast [draw]
  if <(stepping) = 1> then
    wait until <(go) = 1>
    set [go] to 0
  else
    wait 0.04 seconds
  end
  obey (letter (place) of (program))
end
if <(mode) = [run]> then
  set [message] to [END. GEMS OR FLAG ARE MISSING]
  start sound [Oops]
end
if <(mode) = [stop]> then
  set [message] to [STOPPED]
end
set [mode] to [ready]
broadcast [draw]

define obey (letter)
if <[0123456789] contains (letter) ?> then
  set [number] to (((number) * 10) + (letter))
else
  if <(number) = 0> then
    set [number] to 1
  end
  if <(letter) = [(]> then
    add (place) to [open]
    add (number) to [times]
  end
  if <(letter) = [)]> then
    close the bracket
  end
  if <[FLR] contains (letter) ?> then
    repeat (number)
      if <(mode) = [run]> then
        do one (letter)
      end
    end
  end
  set [number] to 0
end

define close the bracket :: fast
set [i] to (length of [open])
if <(item (i) of [times]) > 1> then
  replace item (i) of [times] with ((item (i) of [times]) - 1)
  set [place] to (item (i) of [open])
else
  delete (i) of [open]
  delete (i) of [times]
end

define do one (letter)
if <(letter) = [F]> then
  step forward
else
  if <(letter) = [R]> then
    turn by 90
  else
    turn by -90
  end
end

define turn by (angle)
change [face] by (angle)
if <(face) > 180> then
  change [face] by -360
end
if <(face) < -90> then
  change [face] by 360
end
look the right way 1
wait 0.08 seconds

define step forward
set [next] to ((cell) + ((round ([sin] of (face))) - ((round ([cos] of (face))) * 9)))
repeat 6
  change x by (([sin] of (face)) * 6)
  change y by (([cos] of (face)) * 6)
  look the right way (((round ((x position) + (y position))) mod 2) + 1)
end
set [cell] to (next)
set [sign] to (item (cell) of [map])
if <(sign) = [c]> then
  start sound [Coin]
  replace item (cell) of [map] with [o]
  change [gems] by -1
  broadcast [draw]
end
if <<(sign) = [e]> and <(gems) = 0>> then
  solved
end
if <not <[oce] contains (sign) ?>> then
  start sound [Oops]
  set [message] to [OFF THE PATH!]
  set [mode] to [crash]
  repeat 8
    change size by -7
  end
  wait 0.3 seconds
  set size to 78 %
end

define solved
start sound [Win]
set [mode] to [won]
set [message] to (join [SOLVED WITH ] (join (length of (program)) [ LETTERS!]))
if <<(item (level) of [best]) = 0> or <(length of (program)) < (item (level) of [best])>> then
  replace item (level) of [best] with (length of (program))
end`, lists: { signs: [...'FLR()0123456789'] } },
    { name: 'Buttons', from: 'Buttons', x: 170, y: 44, vars: { id: 0 }, sounds: ['Pop'], code: `
when green flag clicked
set [id] to 0
repeat 5
  change [id] by 1
  switch costume to ((id) + 0)
  go to x: 170 y: (77 - ((id) * 33))
  show
  create clone of [myself]
end
set [id] to 0
hide

when this sprite clicked
start sound [Pop]
set [pressed] to (id)
broadcast [button]
set size to 92 %
wait 0.1 seconds
set size to 100 %` },
  ],
  steps: [
    { title: 'Read the map', do: 'Each level is one text of 63 letters. o is path, c a gem, e the flag. Everything else is not safe. Copy it into the list map, letter by letter.' },
    { title: 'Clean the program', do: 'Take only signs you know, without spaces. An unknown sign stops with a message. Small letters become big ones.' },
    { title: 'One sign after the other', do: 'place goes from the first letter to the last. obey looks at the letter there and does its job.', code: 'change [place] by 1\nobey (letter (place) of (program))' },
    { title: 'Numbers', do: 'A digit does nothing by itself. It is kept in number, so 1 and 2 become 12. The next sign uses it and sets it back to 0.', code: 'set [number] to (((number) * 10) + (letter))' },
    { title: 'Brackets', do: '( remembers its place and how often to repeat. ) looks at the last one: times left? Jump back to it. If not, delete it. So brackets inside brackets work too.' },
    { title: 'Tell what is wrong', do: 'Check before you start: Is a bracket missing? Is there a number with nothing to do? Say it in clear words.' },
    { title: 'Step mode', do: 'In step mode the robot waits until go is 1. Each click on STEP sets it. The pink mark shows the sign it is reading.' },
    { title: 'Stars', do: 'Fewer letters are better. Keep the best number for each level and show 1, 2 or 3 stars.' },
  ],
  hints: ['A stair is F R F L, again and again. Put it into brackets.', 'Jump back to the place of ( and not behind it? The loop adds 1 before it reads the next sign.', 'The last bracket that was opened is the first one to be closed. That is why you look at the end of the list.', 'Turning does not move the robot. 2R means: look back.'],
  extra: ['Add a sign J that jumps over one field.', 'Let the player build a level with the mouse.', 'Add a sign A that calls a small program of its own.'],
  goals: [
    { medal: 'bronze', step: 3, text: 'Level 1 is solved with 7F', test: [...go, ...run('FFF'), ['is', 'v("cell") == 32 && v("mode") === "ready"', 'FFF should bring the robot 3 fields forward.'], ...run('7f'), ['is', 'l("best")[0] == 2', '7f should solve level 1 with 2 letters.']] },
    { medal: 'silver', step: 5, text: 'Brackets repeat everything inside', test: [...go, ['set', 'level', 3], ...run('6(F R F L)', 60), ['is', 'l("best")[2] == 7', '6(FRFL) should solve level 3 with 7 letters.']] },
    { medal: 'gold', step: 5, text: 'Brackets inside brackets work', test: [...go, ['set', 'level', 7], ...run('2(2(FLFR)2(FRFL))', 90), ['is', 'l("best")[6] == 17', 'The program with 3 pairs of brackets should solve level 7.'], ['set', 'level', 8], ...run('4(3(FRFL)R)', 90), ['is', 'l("best")[7] == 11', '4(3(FRFL)R) should solve level 8.']] },
    { medal: 'silver', step: 6, text: 'Mistakes get a clear message', test: [...go, ...code('3F X'), ['is', '/KNOW X/.test(v("message"))', 'X is not a sign of this language.'], ...code('2(F(R)'), ['is', '/\\) IS MISSING/.test(v("message"))', 'One ) is missing here.'], ...code('F)2F'), ['is', '/\\( IS MISSING/.test(v("message"))', 'One ( is missing here.'], ...code('F3'), ['is', '/3 TIMES/.test(v("message"))', '3 has nothing to do here.']] },
    { medal: 'silver', step: 7, text: 'STEP reads one sign for each click', test: [...go, ...code('2FRF'), tap('STEP'), ['wait', 0.8], ['is', 'v("place") == 2 && v("stepping") == 1', 'After the first click the robot should wait at the second sign.'], tap('STEP'), ['wait', 1], ['is', 'v("place") == 3 && v("cell") == 31', 'The next click should do 2F and wait at R.'], tap('STEP'), ['wait', 0.4], ['is', 'v("face") == 180', 'The next click should turn the robot.']] },
    { medal: 'gold', step: 8, text: 'Off the path ends the run, NEXT needs a solved level', test: [...go, ...run('LF'), ['is', '/PATH/.test(v("message"))', 'LF leaves the path.'], tap('NEXT'), ['wait', 0.3], ['is', 'v("level") == 1', 'NEXT should wait until the level is solved.'], ...run('7F'), tap('NEXT'), ['wait', 0.3], ['is', 'v("level") == 2 && v("cell") == 11', 'Now level 2 should come.']] },
  ],
  play: [...go, ...LEVELS.flatMap(([t], i) => [...(i === 2 ? [...code('6(F R F L)'), tap('RUN'), ['wait', 3.1], ['shot'], ['until', 'v("mode") !== "run"', 40, 'end'], ['wait', 0.2]] : i === 7 ? [...code(t), tap('RUN'), ['wait', 6], ['shot'], ['until', 'v("mode") !== "run"', 60, 'end'], ['wait', 0.2]] : run(t, 90)), ['is', `l("best")[${i}] == ${t.length}`, 'level ' + (i + 1)], ...(i === 3 ? [['shot']] : []), tap('NEXT'), ['wait', 0.3]]), ['is', 'v("level") == 1', 'after level 8 comes level 1'], ...code('2(F(R)'), ['shot'], ...code('99F'), tap('RUN'), ['wait', 0.3], tap('RUN'), ['until', 'v("mode") !== "run"', 3, 'stop'], ['flag'], ['wait', 0.4], ['is', 'v("level") == 1 && l("best").every((q) => q == 0)', 'flag'], ['shot']],
}
