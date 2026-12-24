import { C, lite, dark, pic } from '../../art/draw.mjs'
import { cast } from '../../art/cast.mjs'
// Rooms of 20 by 15 cells of 24. # rock, ^ spikes, S start, F door, o crystal. A search program found the ways in WAY.
const M = (s) => s.trim().split('\n').map((l) => l.trim())
export const ROOMS = [M(`
####################
#..................#
#...F..............#
#..####..##........#
#..................#
#............##....#
#..................#
#........##.....####
#..................#
#.....##.....##....#
#..................#
#..##......###.....#
#S.##......###.....#
#########^^###^^^###
####################`), M(`
####################
#...........#......#
#...........#....F.#
#...........#...####
#....#......#......#
#....#......#......#
#....#..#...#..#...#
#....#..#......#...#
#....#..#......#...#
#....#..#......#...#
#....#..##...###...#
#.......##...###...#
#S......##...###...#
######^^###^^###^^^#
####################`), M(`
####################
#..................#
#F.................#
####.......o.......#
#..#...........#...#
#......#.......#...#
#......#.......#...#
#..^^..#...o...#...#
########.......#...#
#..............##..#
#..............#...#
#..............#...#
#S....#..o.....#..##
####^^#^^^^^####..##
####################`), M(`
####################
#........#.........#
#........#.........#
#F.......#....o....#
###....o.#.........#
#..^^^...#..^^^^...#
#..####..#..####...#
#.....#........#...#
#.....#........#...#
#^^^^^#^^^^^^^^#...#
################...#
#..................#
#S....o.......o....#
####^^^^^####^^^^###
####################`)]
export const WAY = ['aaalllaaagggiiicccccccccggghhhaaaaaacccccccccggggggkkkeeefff', 'aaajjjaaacccjjjaaacccaaaccccccccceeecccaaacccaaaiiiiiifffaaaeeeaaaaaakkkfffaaaaaacccaaaccccccaaakkkeeekkkggglllaaagggiiifff', 'aaalllaaakkkkkkiiiiiiiiiiiiiiikkkkkkccchhhaaaeeeccccccccckkkgggaaabbbaaaaaaiiiccccccaaabbbaaaaaaa', 'kkkiiicccjjjaaaiiiaaajjjaaakkkiiiiiifffaaaaaajjjaaaaaakkkaaaccccccaaaccccccccciiicccccccccccccccdddcccaaaaaaaaaaaaaaaeeekkkdddaaaaaaccccccaaacccaaadddaaaaaacccaaaaaabbb']
const spots = (ch) => ROOMS.flatMap((m, r) => m.flatMap((l, y) => [...l].flatMap((c, x) => (c === ch ? [[r + 1, -228 + 24 * x, 168 - 24 * y]] : []))))
const START = spots('S'), DOOR = spots('F'), GEM = spots('o')
/* pictures */
const LOOK = [
  { sky: ['#8FD6FF', '#E9F9FF'], rock: '#9A6A42', top: '#45B85E', glow: '#A5F093', ink: '#1F5E8C', words: [['Hold the up arrow to jump higher', 306, 60]], far: (p) => { p.circ(410, 96, 24, ['#FFF6CF', '#FFD34D', 'r']); p.path('M0 300Q80 210 170 262T330 236T480 250V360H0Z', '#A9E2C0').path('M0 330Q100 262 220 300T480 286V360H0Z', '#86D3A6') } },
  { sky: ['#FFBE8A', '#FFEBCB'], rock: '#B5583F', top: '#F2A65A', glow: '#FFDFA3', ink: '#8A3B2B', words: [['Slide down a wall.', 108, 54], ['Press up to jump off it', 186, 78]], far: (p) => p.path('M0 330V210H70L80 330ZM120 340V170H200L214 340ZM250 340V230H310L320 340ZM350 340V150H440L456 340Z', '#F7A877').rect(0, 300, 480, 60, 0, '#F29A66') },
  { sky: ['#A9DEFF', '#F4FCFF'], rock: '#5D86C9', top: '#FFFFFF', glow: '#E3F6FF', ink: '#2A5A9C', words: [['Space dashes once in the air', 260, 54]], far: (p) => p.path('M0 330L70 170L130 300L200 130L290 320L350 200L430 320L480 240V360H0Z', '#CBE9FB').path('M200 130L178 184L200 176L222 190ZM70 170L56 202L72 196L84 200Z', '#FFFFFF') },
  { sky: ['#4B369B', '#B07BE8'], rock: '#3A2A6E', top: '#B28CFF', glow: '#EBDCFF', ink: '#FFFFFF', words: [['Now use it all', 122, 52]], far: (p) => { for (const [x, h, c] of [[250, 60, '#8E6BE0'], [280, 90, '#A07BEA'], [310, 50, '#8E6BE0'], [40, 70, '#8E6BE0'], [420, 100, '#8E6BE0']]) p.poly([[x, 340], [x + 5, 340 - h], [x + 18, 330 - h], [x + 26, 340]], c); for (let i = 0; i < 24; i++) p.circ((i * 97) % 480, 30 + (i * 53) % 200, 1.4, 'rgba(255,255,255,0.55)') } },
]
const Z = 24
const room = (m, t) => pic(480, 360, (p) => {
  const on = (x, y) => (m[y]?.[x] ?? '#') === '#', each = (f) => m.forEach((l, y) => [...l].forEach((c, x) => c === '#' && f(x * Z, y * Z, x, y)))
  p.rect(0, 0, 480, 360, 0, t.sky); t.far(p); for (const [s, x, y] of t.words) p.text(s, x, y, 17, t.ink)
  each((X, Y) => p.rect(X + 4, Y + 5, Z, Z, 0, 'rgba(25,12,60,0.20)')); each((X, Y, x, y) => { p.rect(X, Y, Z + 0.6, Z + 0.6, 0, t.rock); if ((x * 7 + y * 5) % 3 === 0) p.rect(X + 5, Y + 11, 9, 4, 2, lite(t.rock, 0.14)); if ((x * 3 + y * 7) % 4 === 0) p.rect(X + 12, Y + 17, 7, 3, 1.5, dark(t.rock, 0.16)) })
  each((X, Y, x, y) => { if (!on(x - 1, y)) p.rect(X, Y, 3, Z + 0.6, 0, lite(t.rock, 0.3)); if (!on(x + 1, y)) p.rect(X + Z - 3, Y, 3, Z + 0.6, 0, dark(t.rock, 0.3)); if (!on(x, y + 1)) p.rect(X, Y + Z - 4, Z + 0.6, 4, 0, dark(t.rock, 0.38)); if (!on(x, y - 1)) p.path(`M${X} ${Y}h24.600v7q-4 5-8 1q-4 5-8 0q-4 4-8.600 0Z`, t.top).rect(X, Y, Z + 0.6, 3.4, 0, t.glow) })
  p.rect(6, 3, 468, 19, 9.5, 'rgba(15,8,40,0.55)')
})
const thorns = (m) => pic(480, 360, (p) => m.forEach((l, y) => [...l].forEach((c, x) => { if (c === '^') for (const d of [0.5, 12.5]) p.poly([[x * Z + d, y * Z + 24], [x * Z + d + 5.5, y * Z + 7], [x * Z + d + 11, y * Z + 24]], ['#FFFFFF', '#9FA6CC'], C.ink, 1.6) })))
const door = (k) => pic(34, 44, (p) => { p.path('M2 43V17Q2 2 17 2Q32 2 32 17V43Z', ['#FFE08A', '#F2A81D'], C.ink, 2.6).path('M8 43V18Q8 8 17 8Q26 8 26 18V43Z', ['#5B3FD0', C.pink]); for (let i = 0; i < 3; i++) p.circ(12 + ((i * 5 + k * 3) % 11), 36 - ((i * 9 + k * 6) % 24), 1.8, '#FFFFFF') })
const font = (list, size, w, h) => Object.fromEntries([...list].map((c) => [c, pic(w, h, (p) => c === '_' || p.text(c, w / 2, h * 0.76, size, '#FFFFFF'))]))
const looks = Object.keys(cast.Pixel.costumes)
const KEYS = `(() => { if (v('room') === 1) window.f0 ??= v('frame'); const c = (W[v('room') - 1] ?? '')[v('frame') - (v('room') === 1 ? window.f0 : 0)]; if (!c || v('state') !== 'play') return []; const n = c.charCodeAt(0) - 97, r = []; if (n >> 2 === 0) r.push('left arrow'); if (n >> 2 === 2) r.push('right arrow'); if (n & 2) r.push('up arrow'); if (n & 1) r.push('space'); return r })()`.replace('W[', JSON.stringify(WAY) + '[')
const P = `s('Pixel')`, floorY = -115

export default {
  id: 'L2S32', title: 'Wall Jumper', idea: 'Good jumps are numbers: a late press still counts, an early press is remembered, and the wall and the dash have rules of their own.',
  story: 'Four rooms, one small robot and no floor you can trust. Slide, jump off walls, dash past the spikes and race the ghost of your best run!', how: 'Left and right arrows run. Up jumps, hold it to go higher. Space dashes. R starts the run again. Keys 1 to 4 practice one room.',
  art: { 'Room Spikes': { costumes: Object.fromEntries(ROOMS.map((m, i) => [`spikes-${i + 1}`, thorns(m)])) }, 'Star Door': { costumes: { a: door(0), b: door(1), c: door(2) } }, Letters: { costumes: font('_ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789./', 22, 18, 24) } },
  scenes: { ...Object.fromEntries(ROOMS.map((m, i) => [`Room ${i + 1}`, room(m, LOOK[i])])), Finish: pic(480, 360, (p) => { p.rect(0, 0, 480, 360, 0, ['#7B4FC9', '#FFB37A']).circ(240, 330, 230, ['rgba(255,240,190,0.75)', 'rgba(255,240,190,0)', 'glow']); for (let i = 0; i < 26; i++) p.rect((i * 83) % 474, (i * 47) % 200, 7, 7, 2, [C.gold, C.pink, C.sky, C.mint][i % 4]); p.text('All four rooms!', 240, 66, 46, '#FFFFFF', { stroke: C.deep, sw: 3 }); p.rect(196, 100, 262, 150, 20, 'rgba(30,14,70,0.72)', '#FFFFFF', 2.6); p.rect(40, 268, 130, 92, 10, [C.gold, '#E59A1E'], C.ink, 3).text('1', 105, 338, 60, '#FFFFFF', { stroke: '#A8650B', sw: 2 }).rect(0, 330, 480, 30, 0, ['#6D4BC4', '#4B2FB8']) }) },
  backdrops: ['Room 1', 'Room 2', 'Room 3', 'Room 4', 'Finish'],
  vars: { room: 1, state: 'play', frame: 0, total: 0, falls: 0, practice: 0, 'best total': 0, path: '', dashes: 1, 'top speed': 4.2, 'jump power': 8.8, 'soft gravity': 0.55, 'hard gravity': 1.1, 'late frames': 5, 'early frames': 6, 'slide speed': 2, 'dash speed': 10, 'dash frames': 7 },
  lists: { map: ROOMS.flat(), 'start x': START.map((s) => s[1]), 'start y': START.map((s) => s[2] + 5.5), 'door x': DOOR.map((s) => s[1]), 'door y': DOOR.map((s) => s[2] + 9), 'gem room': GEM.map((g) => g[0]), 'gem x': GEM.map((g) => g[1]), 'gem y': GEM.map((g) => g[2]), 'best time': [0, 0, 0, 0], 'best path': ['', '', '', ''], hud: ['ROOM_1/4', 'TIME_0.0', 'FALLS_0'] },
  stage: { sounds: ['Collect', 'Win'], give: `
when green flag clicked
set [practice] to 0
new run

when [r] key pressed
set [practice] to 0
new run

define new run
set [room] to 1
set [total] to 0
set [falls] to 0
broadcast [enter room]

${[1, 2, 3, 4].map((k) => `when [${k}] key pressed\nset [practice] to 1\nset [room] to ${k}\nbroadcast [enter room]`).join('\n\n')}

when I receive [enter room]
switch backdrop to (join [Room ] (room))
set [frame] to 0
set [path] to []
set [dashes] to 1
set [state] to [play]

when green flag clicked
forever
  if <(state) = [play]> then
    replace item 1 of [hud] with (join (join [ROOM_] (room)) [/4])
    replace item 2 of [hud] with (join (join [TIME_] ([floor] of ((total) / 30))) (join [.] ([floor] of (((total) mod 30) / 3))))
  end
  replace item 3 of [hud] with (join [FALLS_] (falls))
end`, code: `
when I receive [room done]
start sound [Collect]
if <<(item (room) of [best time]) = 0> or <(frame) < (item (room) of [best time])>> then
  replace item (room) of [best time] with (frame)
  replace item (room) of [best path] with (path)
end
wait 0.8 seconds
if <(practice) = 1> then
  broadcast [enter room]
else
  change [room] by 1
  if <(room) > 4> then
    broadcast [finish]
  else
    broadcast [enter room]
  end
end

when I receive [finish]
set [state] to [end]
switch backdrop to [Finish]
start sound [Win]
if <<(best total) = 0> or <(total) < (best total)>> then
  set [best total] to (total)
end
replace item 1 of [hud] with (join (join [TIME_] ([floor] of ((total) / 30))) (join [.] ([floor] of (((total) mod 30) / 3))))
replace item 2 of [hud] with (join (join [BEST_] ([floor] of ((best total) / 30))) (join [.] ([floor] of (((best total) mod 30) / 3))))` },
  sprites: [
    { name: 'Spikes', from: 'Room Spikes', x: 0, y: 0, give: 'when I receive [enter room]\nshow\nswitch costume to (join [spikes-] (room))\n\nwhen I receive [finish]\nhide' },
    { name: 'Door', from: 'Star Door', x: DOOR[0][1], y: DOOR[0][2] + 9, size: 95, give: 'when I receive [enter room]\ngo to x: (item (room) of [door x]) y: (item (room) of [door y])\nshow\n\nwhen I receive [finish]\nhide\n\nwhen green flag clicked\nforever\n  next costume\n  wait 0.15 seconds\nend' },
    { name: 'Crystal', from: 'Jewel', costumes: ['blue'], x: 0, y: 0, size: 60, visible: false, vars: { id: 0 }, sounds: ['Fairydust'], give: `
when green flag clicked
hide
set [id] to 0
repeat (length of [gem x])
  change [id] by 1
  create clone of [myself]
end
set [id] to 0

when I start as a clone
go to x: (item (id) of [gem x]) y: (item (id) of [gem y])
set [ghost] effect to 100
forever
  if <<(item (id) of [gem room]) = (room)> and <(state) = [play]>> then
    show
    if <(ghost) > 0> then
      change [ghost] effect by -4
    end
  else
    hide
  end
end`.replace(/ {2}  if <\(ghost\) > 0> then\n {6}change \[ghost\] effect by -4\n {4}end/, '    change [ghost] effect by -4'), code: `
when I start as a clone
forever
  wait until <<touching [Pixel] ?> and <(dashes) = 0>>
  set [dashes] to 1
  start sound [Fairydust]
  repeat 60
    set [ghost] effect to 85
  end
end` },
    { name: 'Ghost', from: 'Pixel', x: 0, y: 0, size: 40, visible: false, rot: 'left-right', vars: { number: 0, k: 0 }, code: `
when I receive [enter room]
hide
set [ghost] effect to 60
set [color] effect to 80

when I receive [finish]
hide

when green flag clicked
hide
forever
  if <(state) = [play]> then
    follow the old path
  end
end

define follow the old path :: fast
set [k] to (([floor] of ((frame) / 2)) * 9)
if <(k) < (length of (item (room) of [best path]))> then
  read four letters from ((k) + 1)
  if <((number) - 1240) < (x position)> then
    point in direction -90
  end
  if <((number) - 1240) > (x position)> then
    point in direction 90
  end
  set x to ((number) - 1240)
  read four letters from ((k) + 5)
  set y to ((number) - 1180)
  switch costume to ((letter ((k) + 9) of (item (room) of [best path])) + 0)
  show
else
  hide
end

define read four letters from (first) :: fast
set [number] to []
repeat 4
  set [number] to (join (number) (letter ((first) + (length of (number))) of (item (room) of [best path])))
end` },
    { name: 'Trail', from: 'Pixel', x: 0, y: 0, size: 40, visible: false, rot: 'left-right', give: `
when I receive [dash]
repeat 6
  go to [Pixel]
  point in direction ([direction] of [Pixel])
  switch costume to ([costume #] of [Pixel])
  create clone of [myself]
end

when I start as a clone
set [color] effect to 90
set [ghost] effect to 45
show
repeat 8
  change [ghost] effect by 6
end
delete this clone`.replace('  create clone of [myself]\nend', '  create clone of [myself]\n  wait 0.03 seconds\nend') },
    { name: 'Puff', from: 'Spark', costumes: ['puff', 'star'], x: 0, y: 0, size: 60, visible: false, vars: { way: 0 }, give: `
when I receive [puff]
switch costume to [puff]
throw 4

when I receive [crash]
switch costume to [star]
throw 9

define throw (count)
go to [Pixel]
repeat (count)
  create clone of [myself]
end

when I start as a clone
set size to (pick random 25 to 60) %
point in direction (pick random -180 to 180)
if <(costume name) = [puff]> then
  change y by -14
end
show
repeat 9
  move 3 steps
  change size by -3
  change [ghost] effect by 10
end
delete this clone` },
    { name: 'Pixel', from: 'Pixel', x: START[0][1], y: START[0][2] + 5.5, size: 40, rot: 'left-right', sounds: ['Jump', 'High Whoosh', 'Bonk'], vars: { 'x speed': 0, 'y speed': 0, side: 0, face: 1, early: 0, late: 0, ground: 0, wall: 0, push: 0, grip: 0, 'dash left': 0, 'dash x': 0, 'dash y': 0, 'jump held': 1, 'dash held': 1, 'want dash': 0, blocked: 0 }, give: `
when I receive [enter room]
set size to 40 %
go to x: (item (room) of [start x]) y: (item (room) of [start y])
point in direction 90
switch costume to [pixel-idle]
set [x speed] to 0
set [y speed] to 0
set [ground] to 1
set [wall] to 0
set [face] to 1
set [early] to 0
set [late] to 0
set [push] to 0
set [dash left] to 0
set [jump held] to 1
set [dash held] to 1
show

define wall at (x) (y) :: fast
if <(letter (([floor] of (((x) + 240) / 24)) + 1) of (item ((([floor] of ((180 - (y)) / 24)) + 1) + (((room) - 1) * 15)) of [map])) = [#]> then
  set [blocked] to 1
end`, code: `
when green flag clicked
forever
  if <(state) = [play]> then
    change [frame] by 1
    change [total] by 1
    one step
    show the pose
    remember this place
    if <touching [Spikes] ?> then
      crash
    end
    if <<touching [Door] ?> and <(state) = [play]>> then
      set [state] to [done]
      switch costume to [pixel-cheer]
      broadcast [room done]
    end
  end
end

define one step :: fast
read the keys
if <<(want dash) = 1> and <<(dashes) > 0> and <(dash left) = 0>>> then
  start a dash
end
if <(dash left) > 0> then
  dash on
else
  run
  jump
  fall
end
go sideways
go up or down
feel around

define read the keys :: fast
set [side] to 0
if <key [right arrow] pressed?> then
  change [side] by 1
end
if <key [left arrow] pressed?> then
  change [side] by -1
end
if <not <(side) = 0>> then
  set [face] to (side)
end
if <key [up arrow] pressed?> then
  if <(jump held) = 0> then
    set [early] to (early frames)
  end
  set [jump held] to 1
else
  set [jump held] to 0
end
set [want dash] to 0
if <key [space] pressed?> then
  if <(dash held) = 0> then
    set [want dash] to 1
  end
  set [dash held] to 1
else
  set [dash held] to 0
end
change [early] by -1
if <(ground) = 1> then
  set [late] to (late frames)
  set [dashes] to 1
else
  change [late] by -1
end

define run :: fast
if <(push) > 0> then
  change [push] by -1
else
  set [grip] to 0.22
  if <(ground) = 1> then
    set [grip] to 0.4
  end
  change [x speed] by ((((side) * (top speed)) - (x speed)) * (grip))
end

define jump :: fast
if <(early) > 0> then
  if <(late) > 0> then
    set [y speed] to (jump power)
    set [early] to 0
    set [late] to 0
    set [ground] to 0
    start sound [Jump]
    broadcast [puff]
  else
    if <not <(wall) = 0>> then
      set [y speed] to ((jump power) * 0.95)
      set [x speed] to ((wall) * -5.6)
      set [push] to 6
      set [early] to 0
      set [face] to (0 - (wall))
      start sound [Jump]
      broadcast [puff]
    end
  end
end

define fall :: fast
if <<(ground) = 1> and <not <(y speed) > 0>>> then
  set [y speed] to 0
else
  if <<(y speed) > 0> and <(jump held) = 1>> then
    change [y speed] by (0 - (soft gravity))
  else
    change [y speed] by (0 - (hard gravity))
  end
  if <(y speed) < -11> then
    set [y speed] to -11
  end
  if <<<not <(wall) = 0>> and <(side) = (wall)>> and <(y speed) < (0 - (slide speed))>> then
    set [y speed] to (0 - (slide speed))
  end
end

define start a dash :: fast
change [dashes] by -1
set [dash left] to (dash frames)
set [push] to 0
set [dash x] to (side)
set [dash y] to (jump held)
if <key [down arrow] pressed?> then
  change [dash y] by -1
end
if <<(dash x) = 0> and <(dash y) = 0>> then
  set [dash x] to (face)
end
if <<not <(dash x) = 0>> and <not <(dash y) = 0>>> then
  set [dash x] to ((dash x) * 0.7)
  set [dash y] to ((dash y) * 0.7)
end
start sound [High Whoosh]
broadcast [dash]

define dash on :: fast
change [dash left] by -1
set [x speed] to ((dash x) * (dash speed))
set [y speed] to ((dash y) * (dash speed))
if <(dash left) = 0> then
  set [y speed] to ((y speed) * 0.4)
end

define test my box :: fast
set [blocked] to 0
wall at ((x position) - 7) ((y position) + 12)
wall at ((x position) + 7) ((y position) + 12)
wall at ((x position) - 7) ((y position) - 2)
wall at ((x position) + 7) ((y position) - 2)
wall at ((x position) - 7) ((y position) - 17)
wall at ((x position) + 7) ((y position) - 17)

define go sideways :: fast
change x by (x speed)
test my box
if <(blocked) = 1> then
  repeat until <(blocked) = 0>
    if <(x speed) > 0> then
      change x by -1
    else
      change x by 1
    end
    test my box
  end
  set [x speed] to 0
end

define go up or down :: fast
change y by (y speed)
test my box
if <(blocked) = 1> then
  repeat until <(blocked) = 0>
    if <(y speed) > 0> then
      change y by -1
    else
      change y by 1
    end
    test my box
  end
  set [y speed] to 0
end

define feel around :: fast
set [blocked] to 0
wall at ((x position) - 6) ((y position) - 18.5)
wall at ((x position) + 6) ((y position) - 18.5)
set [ground] to (blocked)
set [wall] to 0
feel a wall on side 1
feel a wall on side -1

define feel a wall on side (way) :: fast
set [blocked] to 0
wall at ((x position) + ((way) * 9)) ((y position) + 6)
if <(blocked) = 1> then
  set [blocked] to 0
  wall at ((x position) + ((way) * 9)) ((y position) - 10)
  if <(blocked) = 1> then
    set [wall] to (way)
  end
end

define show the pose :: fast
point in direction ((face) * 90)
if <(ground) = 1> then
  if <([abs] of (x speed)) > 0.7> then
    switch costume to (join [pixel-run] ((([floor] of ((frame) / 3)) mod 4) + 1))
  else
    switch costume to [pixel-idle]
  end
else
  if <<(y speed) > 0> or <(dash left) > 0>> then
    switch costume to [pixel-jump]
  else
    switch costume to [pixel-fall]
  end
end

define remember this place :: fast
if <((frame) mod 2) = 0> then
  set [path] to (join (path) (join (1240 + (round (x position))) (join (1180 + (round (y position))) (costume number))))
end

define crash
set [state] to [crash]
change [falls] by 1
start sound [Bonk]
switch costume to [pixel-hurt]
broadcast [crash]
wait 0.4 seconds
if <(state) = [crash]> then
  broadcast [enter room]
end

when I receive [finish]
go to x: -135 y: -42
set size to 90 %
point in direction 90
switch costume to [pixel-cheer]` },
    { name: 'Prize', from: 'Medal', x: 150, y: 20, size: 150, visible: false, costumes: ['bronze', 'silver', 'gold'], code: `
when I receive [enter room]
hide

when I receive [finish]
switch costume to [bronze]
if <(total) < 2700> then
  switch costume to [silver]
end
if <(total) < 1350> then
  switch costume to [gold]
end
go to x: 170 y: 4
set size to 20 %
show
repeat 13
  change size by 10
end` },
    { name: 'Letters', from: 'Letters', x: 0, y: 0, visible: false, vars: { row: 0, n: 0 }, give: `
when green flag clicked
hide
make the letters

define make the letters :: fast
set [row] to 1
repeat 3
  set [n] to 1
  repeat 10
    create clone of [myself]
    change [n] by 1
  end
  change [row] by 1
end

when I start as a clone
show
forever
  switch costume to (letter (n) of (join (item (row) of [hud]) [__________]))
  if <(state) = [end]> then
    set size to 115 %
    go to x: (((n) * 17) - 38) y: (94 - ((row) * 38))
  else
    set size to 75 %
    go to x: ((((row) * 164) - 394) + ((n) * 11.5)) y: 167
  end
end` },
    { name: 'Again', from: 'Tag', costumes: ['restart'], x: 87, y: -112, size: 110, visible: false, give: 'when I receive [enter room]\nhide\n\nwhen I receive [finish]\nshow\n\nwhen this sprite clicked\nset [practice] to 0\nset [room] to 1\nset [total] to 0\nset [falls] to 0\nbroadcast [enter room]' },
  ],
  steps: [
    { title: 'Read the keys', do: 'Make a loop that calls one step while state is play. In read the keys, set side to 1, -1 or 0. Remember if up was held one frame before, so one press counts once.', code: 'if <key [up arrow] pressed?> then\n  if <(jump held) = 0> then\n    set [early] to (early frames)\n  end\n  set [jump held] to 1\nelse\n  set [jump held] to 0\nend' },
    { title: 'Run into walls', do: 'Move by x speed, then test six points of the robot with wall at. While one is in rock, step back by 1. Speed up a bit each frame, faster on the ground than in the air.', code: 'change [x speed] by ((((side) * (top speed)) - (x speed)) * (grip))' },
    { title: 'Fall and jump', do: 'Do the same for up and down. Feel for ground just under the feet. Use the soft gravity while the robot rises and up is held, and the hard gravity at all other times.' },
    { title: 'Forgive the player', do: 'On the ground, fill late. In the air, count it down. Do the same with early after a press. Jump when both are above 0. Now a late press and an early press both work.', code: 'if <<(early) > 0> and <(late) > 0>> then\n  set [y speed] to (jump power)\nend' },
    { title: 'Walls are friends', do: 'Feel for a wall at both sides. Push against it while you fall and you slide slowly. Jump from it and you fly away from the wall. For 6 frames the arrow keys do nothing.' },
    { title: 'One dash', do: 'Space starts a dash of 7 frames without gravity. Its way comes from the arrow keys. You get a new dash on the ground or from a crystal.' },
    { title: 'Spikes and doors', do: 'Touching Spikes: count one fall, show the hurt costume and enter the room again. Touching Door: set state to done and send room done.' },
    { title: 'Four rooms, one run', do: 'After room done, go to the next room. After room 4, send finish: show the total time, save the best total and give a medal.' },
    { title: 'Write down your path', do: 'Every second frame, join x, y and the costume number to the long text path. Add 1240 to x and 1180 to y, so each number has four letters.', code: 'set [path] to (join (path) (join (1240 + (round (x position))) (join (1180 + (round (y position))) (costume number))))' },
    { title: 'Race your ghost', do: 'Is this the best time in the room? Save time and path in the lists. The Ghost reads nine letters of that path for every second frame and goes there.' },
  ],
  hints: ['Pixel shakes on the floor? Set y speed to 0 while there is ground below and it is not going up.', 'Stuck inside a wall? Move sideways and test, then move up or down and test. Never both at once.', 'Pixel climbs one wall like a ladder? After a wall jump, the arrow keys must rest for a few frames. That is what push counts.', 'Watch the numbers: show early, late, wall and dashes on the stage and walk off an edge.', 'The ghost jumps around wildly? Count the letters of path. It must grow by exactly 9 each time.'],
  extra: ['Draw a fifth room in the list map and in the backdrop.', 'Turn late frames and early frames to 1. How many more falls do you get in one run?', 'Add ice: a new letter in the map with a grip of 0.05.'],
  goals: [
    { medal: 'bronze', step: 2, text: 'Pixel runs and stops at the rock', test: [['wait', 0.3], ['down', 'right arrow'], ['wait', 1.5], ['is', `${P}.x > -184 && ${P}.x < -168`, 'Hold the right arrow: Pixel should run to the first rock and stop there.'], ['up', 'right arrow'], ['key', 'left arrow', 0.3], ['is', `${P}.x < -185`, 'The left arrow should take Pixel back.']] },
    { medal: 'bronze', step: 3, text: 'Pixel falls, lands and jumps', test: [['wait', 0.3], ['put', 'Pixel', -204, 60], ['until', `Math.abs(${P}.y - ${floorY}) < 5`, 3, 'In the air, Pixel should fall and land on the floor.'], ['wait', 0.4], ['is', `Math.abs(${P}.y - ${floorY}) < 5`, 'Pixel should rest on the floor.'], ['down', 'up arrow'], ['until', `${P}.y > ${floorY + 42}`, 1.5, 'Hold the up arrow: Pixel should jump about two rocks high.'], ['up', 'up arrow'], ['until', `Math.abs(${P}.y - ${floorY}) < 5`, 3, 'After the jump, Pixel should land again.']] },
    { medal: 'silver', step: 3, text: 'A long press jumps higher than a tap', test: [['wait', 0.5], ['is', '(window.hi = -999, true)', 'Click the green flag and test again.'], ['bot', `(window.hi = Math.max(window.hi, ${P}.y), time() < 0.78 ? ['up arrow'] : [])`, 1.6], ['is', `window.hi > ${floorY + 8}`, 'A short tap should make a small jump.'], ['is', '(window.low = window.hi, window.hi = -999, true)', 'Click the green flag and test again.'], ['wait', 0.4], ['bot', `(window.hi = Math.max(window.hi, ${P}.y), ['up arrow'])`, 1.5], ['is', 'window.hi > window.low + 12', 'Holding the up arrow should take Pixel clearly higher than a tap.']] },
    { medal: 'silver', step: 4, text: 'A press just after the edge and just before landing still jumps', test: [['wait', 0.3], ['is', '(window.k = 0, window.d = false, true)', 'Click the green flag and test again.'], ['put', 'Pixel', -140, -66], ['wait', 0.3], ['bot', `(window.k = ${P}.x > -112 ? (window.k ?? 0) + 1 : 0, window.k > 1 ? ['right arrow', 'up arrow'] : ['right arrow'])`, 2, `window.k > 1 && ${P}.y > -40`], ['is', `${P}.y > -45`, 'Pixel left the rock 2 frames ago. A jump should still work.'], ['put', 'Pixel', -204, 0], ['wait', 0.1], ['bot', `(window.d = window.d || ${P}.y < ${floorY + 28}, window.d ? ['up arrow'] : [])`, 0.6], ['until', `${P}.y > ${floorY + 30}`, 1, 'Up was pressed just before the landing. Pixel should jump as soon as it lands.']] },
    { medal: 'silver', step: 5, text: 'Pixel slides down a wall and jumps off it', test: [['wait', 0.3], ['key', '2', 0.1], ['wait', 0.3], ['put', 'Pixel', -84, 40], ['bot', `['left arrow']`, 0.5], ['is', `${P}.x < -84 && ${P}.y > -40`, 'Push against the wall in the air: Pixel should slide down slowly.'], ['is', `(window.y0 = ${P}.y, window.x0 = ${P}.x, true)`, 'Click the green flag and test again.'], ['bot', `['up arrow']`, 0.35], ['is', `${P}.y > window.y0 + 20 && ${P}.x > window.x0 + 10`, 'Up should throw Pixel up and away from the wall.']] },
    { medal: 'gold', step: 6, text: 'One dash, and a crystal gives a new one', test: [['wait', 0.3], ['key', '3', 0.1], ['wait', 0.3], ['put', 'Pixel', -36, 62], ['is', `(window.x0 = ${P}.x, true)`, 'Click the green flag and test again.'], ['bot', `['right arrow', 'space']`, 0.27], ['is', `${P}.x > window.x0 + 45`, 'Space with the right arrow should dash far to the right.'], ['is', 'v("dashes") === 0', 'After the dash, dashes should be 0 until Pixel lands.'], ['put', 'Pixel', 36, 0], ['until', 'v("dashes") === 1', 1, 'A crystal should fill dashes again.']] },
    { medal: 'gold', step: 8, text: 'Spikes send you back, doors lead on to the finish', test: [['wait', 0.3], ['put', 'Pixel', -12, -80], ['until', 'v("falls") === 1', 3, 'Falling on spikes should add one to falls.'], ['until', `Math.abs(${P}.x + 204) < 6`, 2, 'After a fall, Pixel should be back at the start of the room.'], ...[1, 2, 3, 4].flatMap((k) => [['wait', 0.3], ['until', `v("room") === ${k} && v("state") === "play"`, 3, `Room ${k} should start now.`], ['put', 'Pixel', DOOR[k - 1][1], DOOR[k - 1][2] + 8]]), ['until', 'v("state") === "end" && backdrop() === "Finish"', 4, 'After room 4 the finish should come.'], ['is', 'v("best total") > 0', 'Save the best total time.']] },
    { medal: 'gold', step: 10, text: 'The ghost shows your best run of the room', test: [['wait', 0.3], ['key', '1', 0.1], ['wait', 0.3], ['key', 'right arrow', 0.5], ['put', 'Pixel', DOOR[0][1], DOOR[0][2] + 8], ['until', 'v("best path").length === 4 && String(l("best path")[0]).length > 60', 3, 'Save the path of the best run in the list best path.'], ['until', 'v("state") === "play" && v("frame") > 24 && v("frame") < 40', 3, 'The room should start again.'], ['is', `s('Ghost').visible && s('Ghost').x > -195 && ${P}.x < -198`, 'The ghost should run as you did while Pixel stands still.']] },
  ],
  play: [['wait', 0.2], ['is', '(window.f0 = null, true)', 'Click the green flag and test again.'], ['bot', KEYS, 1.6], ['shot'], ['bot', KEYS, 60, 'v("room") > 1'], ['is', 'v("room") === 2 && v("falls") === 0', 'the way through room 1 works'], ['bot', KEYS, 2.5], ['shot'], ['bot', KEYS, 40, 'v("room") > 2'], ['bot', KEYS, 1.3], ['shot'], ['bot', KEYS, 40, 'v("room") > 3'], ['bot', KEYS, 3.6], ['shot'], ['bot', KEYS, 40, 'v("state") === "end"'], ['is', 'v("state") === "end" && v("falls") === 0', 'all four rooms can be won without a fall'], ['wait', 1.2], ['shot'], ['click', 'Again'], ['wait', 0.4], ['is', '(window.f0 = null, true)', 'Click the green flag and test again.'], ['bot', KEYS, 1.5], ['is', `s('Ghost').visible && Math.abs(s('Ghost').x - ${P}.x) < 12`, 'the ghost runs the same way'], ['put', 'Pixel', -12, -80], ['wait', 1.5], ['is', 'v("falls") === 1 && v("room") === 1 && v("state") === "play"', 'spikes'], ['flag'], ['wait', 0.4], ['is', 'v("falls") === 0 && v("total") < 30 && clones("Letters") === 30 && clones("Crystal") === 7', 'plays again cleanly']],
}
