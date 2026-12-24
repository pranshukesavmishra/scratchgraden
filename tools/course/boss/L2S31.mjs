import { C, lite, dark, pic, rnd } from '../../art/draw.mjs'
// Three moons. The ground is a list of 25 heights, one every 20 steps. Three pads of 80, 60 and 40 steps are cut into it.
const MOON = [
  { sky: ['#141037', '#4A3A94'], far: ['#2B2366', '#3A2F80'], ground: '#7E75AD', edge: '#DAD4F7', planet: (p) => p.circ(392, 96, 30, ['#8FD8FF', '#2C6FD0', 'r']).path('M374 86q14-12 26-2q-6 12-20 10ZM396 106q14-6 18 4q-8 10-16 4Z', '#59C878') },
  { sky: ['#0E2A4F', '#58A9C9'], far: ['#1E4D77', '#2F6C95'], ground: '#6FA9CB', edge: '#EAFBFF', planet: (p) => p.circ(92, 100, 26, ['#FFE3A8', '#D9963E', 'r']).raw('<ellipse cx="92" cy="100" rx="46" ry="10" fill="none" stroke="#F6D79A" stroke-width="5" transform="rotate(-16 92 100)"/>') },
  { sky: ['#3A1236', '#D2606A'], far: ['#5E2247', '#7E3352'], ground: '#A3543F', edge: '#FFCB96', planet: (p) => p.circ(372, 108, 44, ['#FFF3C4', '#FF9A4D', 'r']) },
]
const LABEL = ['SIDEWAYS', 'FALLING', 'TILT', 'FUEL'], GREEN = [[0.4, 0.6], [0.25, 0.5], [0.39, 0.61], [0.2, 1]]
const panel = (p) => LABEL.forEach((s, i) => { const x = 4 + i * 119; p.rect(x, 5, 115, 38, 10, 'rgba(12,6,34,0.62)', 'rgba(255,255,255,0.30)', 1.6).text(s, x + 57, 19, 13, '#FFFFFF').rect(x + 9, 26, 97, 9, 4.5, i === 3 ? '#FB4D5E' : '#FF8A5A').rect(x + 9 + 97 * GREEN[i][0], 26, 97 * (GREEN[i][1] - GREEN[i][0]), 9, i === 3 ? 4 : 1, '#34D399') })
const moon = (m, k) => pic(480, 360, (p) => { const r = rnd(k * 13 + 5); p.rect(0, 0, 480, 360, 0, m.sky); for (let i = 0; i < 90; i++) p.circ(r() * 480, 46 + r() * 210, 0.6 + r() * 1.2, `rgba(255,255,255,${(0.3 + r() * 0.6).toFixed(2)})`); m.planet(p); for (const [y, h, c, n] of [[262, 60, m.far[0], 7], [300, 50, m.far[1], 9]]) { let d = `M0 360V${y}`; for (let i = 1; i <= n; i++) d += `L${(i - 0.5) * 480 / n} ${y - h * (0.3 + r() * 0.7)}L${i * 480 / n} ${y - h * 0.25 * r()}`; p.path(d + 'V360Z', c) } panel(p) })
const pad = (w, s, c) => pic(w, 30, (p) => { p.rect(1.5, 1.5, w - 3, 10, 4, ['#F4F1FF', '#A9A2D0'], C.ink, 2.4); for (let x = 9; x < w - 5; x += (w - 18) / 3) p.circ(x, 6.5, 2.4, c); p.rect(w / 2 - 13, 12, 26, 16, 6, c, C.ink, 2).text(s, w / 2, 24.6, 14, '#FFFFFF', { stroke: dark(c, 0.5), sw: 1 }) }, w / 2, 2)
const arrow = (c) => pic(26, 20, (p) => p.path('M3 6H13V1L24 10L13 19V14H3Z', [lite(c, 0.4), c], C.ink, 2.2))
const font = (list, size, w, h) => Object.fromEntries([...list].map((c) => [c, pic(w, h, (p) => c === '_' || p.text(c, w / 2, h * 0.76, size, '#FFFFFF'))]))
const L = `s('Lander')`, SP = (n) => `v('${n}', 'Lander')`
const FLAT = `(l('ground').splice(0, 25, ...Array(25).fill(-90)), l('pad x').splice(0, 3, -150, 0, 150), l('pad y').splice(0, 3, -90, -90, -90), l('pad half').splice(0, 3, 40, 30, 20), l('pad points').splice(0, 3, 1, 2, 4), true)`
const flat = ['is', FLAT, 'Keep the lists ground, pad x, pad y, pad half and pad points.']
const calm = [['set', 'x speed', 0, 'Lander'], ['set', 'y speed', 0, 'Lander'], ['set', 'tilt', 0, 'Lander'], ['set', 'wind', 0]]

export default {
  id: 'L2S31', title: 'Moon Lander', idea: 'Speed has two parts, sideways and down. The engine changes both at once, and the tilt decides how much of each.',
  story: 'Three moons, three landing pads each, one small tank. Come down soft, straight and slow. The smaller the pad, the more points you get!', how: 'Left and right arrows tilt. Up arrow or space burns. A switches the autopilot on and off. R starts a new mission.',
  art: { Pad: { costumes: { 'pad-1': pad(80, 'x1', C.sky), 'pad-2': pad(60, 'x2', C.orange), 'pad-3': pad(40, 'x4', C.pink) } }, 'Way Arrow': { costumes: { safe: arrow(C.mint), fast: arrow(C.red) } }, Needle: { costumes: { a: pic(10, 22, (p) => p.path('M5 6V20', null, C.ink, 5).path('M5 6V20', null, '#FFFFFF', 2.4).poly([[0.8, 1], [9.2, 1], [5, 8]], '#FFFFFF', C.ink, 1.6)) } }, Target: { costumes: { a: pic(30, 34, (p) => p.path('M10 2H20V15H28L15 32L2 15H10Z', [lite(C.gold, 0.4), C.gold], C.ink, 2.6)) } }, Letters: { costumes: font('_ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789./<>', 22, 18, 24) } },
  scenes: { ...Object.fromEntries(MOON.map((m, i) => [`Moon ${i + 1}`, moon(m, i)])), Home: pic(480, 360, (p) => { const r = rnd(77); p.rect(0, 0, 480, 360, 0, ['#1B1550', '#7F5DF9']); for (let i = 0; i < 70; i++) p.circ(r() * 480, r() * 260, 0.7 + r() * 1.3, 'rgba(255,255,255,0.7)'); p.circ(240, 560, 300, ['#E9E4FF', '#A79BDD']); for (const [x, y, a] of [[90, 330, 22], [200, 305, 14], [330, 318, 26], [420, 345, 16]]) p.oval(x, y, a, a * 0.36, '#9488CC'); p.text('Mission done!', 240, 62, 46, '#FFFFFF', { stroke: C.deep, sw: 3 }); p.rect(104, 82, 272, 156, 20, 'rgba(22,10,60,0.72)', '#FFFFFF', 2.6) }) },
  backdrops: ['Moon 1', 'Moon 2', 'Moon 3', 'Home'],
  vars: { moon: 1, state: 'fly', fuel: 100, points: 0, best: 0, ships: 3, wind: 0, auto: 0, aim: 1, helped: 0, thrust: 0.075, text: '' },
  lists: { ground: Array.from({ length: 25 }, () => -90), 'pad x': [-150, 0, 150], 'pad y': [-90, -90, -90], 'pad half': [40, 30, 20], 'pad points': [1, 2, 4], gravity: [0.02, 0.026, 0.034], gauge: [0.5, 0.25, 0.5, 1], 'moon points': [0, 0, 0], 'ground color': MOON.map((m) => m.ground), 'edge color': MOON.map((m) => m.edge) },
  stage: { sounds: ['Win', 'Lose'], give: `
when green flag clicked
broadcast [new mission]

when [r] key pressed
broadcast [new mission]

when I receive [new mission]
set [moon] to 1
set [points] to 0
set [ships] to 3
set [auto] to 0
delete all of [moon points]
repeat 3
  add 0 to [moon points]
end
broadcast [new moon]

when I receive [new moon]
set [state] to [build]
switch backdrop to (join [Moon ] (moon))`, code: `
when I receive [start flight]
set [helped] to (auto)
if <(moon) = 1> then
  set [wind] to 0
end
if <(moon) = 2> then
  set [wind] to (((pick random 0 to 1) - 0.5) * (pick random 3 to 6))
end
repeat until <not <(state) = [fly]>>
  if <(moon) = 3> then
    set [wind] to (pick random -3.5 to 3.5)
  end
  wait 3 seconds
end

when [a] key pressed
if <(state) = [fly]> then
  set [auto] to (1 - (auto))
  set [helped] to 1
end

when I receive [landed]
wait 2.6 seconds
change [moon] by 1
if <(moon) > 3> then
  broadcast [mission done]
else
  broadcast [new moon]
end

when I receive [crash]
change [ships] by -1
wait 1.6 seconds
if <(ships) > 0> then
  broadcast [start flight]
else
  broadcast [mission done]
end

when I receive [mission done]
set [state] to [done]
switch backdrop to [Home]
if <(points) > (best)> then
  set [best] to (points)
end
if <(points) > 0> then
  start sound [Win]
else
  start sound [Lose]
end` },
  sprites: [
    { name: 'Artist', from: 'Spark', costumes: ['dot'], x: 0, y: 0, size: 20, visible: false, vars: { i: 0, y: 0, size: 0, first: 0, turn: 0, x: 0 }, code: `
when I receive [new moon]
make the ground
cut in the pads
draw the ground
broadcast [show pads]
broadcast [start flight]

define make the ground :: fast
delete all of [ground]
set [y] to (pick random -100 to -50)
repeat 25
  change [y] by (pick random -36 to 36)
  if <(y) > -30> then
    set [y] to -48
  end
  if <(y) < -124> then
    set [y] to -104
  end
  add (y) to [ground]
end

define cut in the pads :: fast
delete all of [pad x]
delete all of [pad y]
delete all of [pad half]
delete all of [pad points]
set [turn] to (pick random 0 to 2)
set [i] to 0
repeat 3
  set [size] to (5 - ((((i) + (turn)) mod 3) + 1))
  set [first] to ((((i) * 8) + 1) + (pick random 1 to (7 - (size))))
  set [y] to (item (first) of [ground])
  add (((((first) - 1) * 20) + ((size) * 10)) - 240) to [pad x]
  add (y) to [pad y]
  add ((size) * 10) to [pad half]
  add (item (5 - (size)) of [pad points]) to [pad points]
  repeat (size)
    change [first] by 1
    replace item (first) of [ground] with (y)
  end
  change [i] by 1
end

define draw the ground :: fast
erase all
pen up
set pen color to (item (moon) of [ground color])
set pen size to 6
set [x] to -240
repeat 121
  set [i] to (([floor] of (((x) + 240) / 20)) + 1)
  set [y] to (item (i) of [ground])
  if <(i) < 25> then
    change [y] by (((((x) + 240) mod 20) / 20) * ((item ((i) + 1) of [ground]) - (item (i) of [ground])))
  end
  go to x: (x) y: ((y) - 3)
  pen down
  set y to -180
  pen up
  change [x] by 4
end
throw in craters 14
set pen color to (item (moon) of [edge color])
set pen size to 6
go to x: -240 y: (item 1 of [ground])
pen down
set [i] to 1
repeat 25
  go to x: ((((i) - 1) * 20) - 240) y: (item (i) of [ground])
  change [i] by 1
end
pen up
set pen color to [#1A1240]
set pen size to 24
go to x: -240 y: -170
pen down
set x to 240
pen up

define throw in craters (count) :: fast
change pen [brightness] by -8
repeat (count)
  set [i] to (pick random 1 to 25)
  set pen size to (pick random 7 to 16)
  go to x: ((((i) - 1) * 20) - 240) y: ((item (i) of [ground]) - (pick random 22 to 60))
  pen down
  change x by (pick random 3 to 9)
  pen up
end`.replace("add (item (5 - (size)) of [pad points]) to [pad points]", "add ([floor] of ([10 ^] of ((4 - (size)) * 0.302))) to [pad points]"), give: `
when I receive [mission done]
erase all` },
    { name: 'Pads', from: 'Pad', x: 0, y: -90, visible: false, vars: { id: 0 }, give: `
when green flag clicked
hide
set [id] to 0
repeat 3
  change [id] by 1
  create clone of [myself]
end
set [id] to 0

when I receive [show pads]
if <(id) > 0> then
  switch costume to (join [pad-] (5 - ((item (id) of [pad half]) / 10)))
  go to x: (item (id) of [pad x]) y: ((item (id) of [pad y]) + 3)
  show
end

when I receive [mission done]
hide` },
    { name: 'Dust', from: 'Spark', costumes: ['puff'], x: 0, y: 0, size: 12, visible: false, give: `
when green flag clicked
hide
repeat 12
  create clone of [myself]
end

when I start as a clone
go to x: (pick random -235 to 235) y: (pick random -40 to 120)
set size to (pick random 10 to 22) %
set [ghost] effect to 30
forever
  if <<(state) = [fly]> and <([abs] of (wind)) > 0.3>> then
    show
    change x by ((wind) * 1.4)
    if <([abs] of (x position)) > 236> then
      go to x: ((x position) * -0.98) y: (pick random -40 to 120)
    end
  else
    hide
  end
end` },
    { name: 'Exhaust', from: 'Spark', costumes: ['puff', 'dot'], x: 0, y: 0, size: 40, visible: false, vars: { 'is clone': 0 }, give: `
when I receive [burn]
if <(is clone) = 0> then
  go to [Lander]
  point in direction ((([direction] of [Lander]) + 90) + (pick random -12 to 12))
  move 24 steps
  set [is clone] to 1
  create clone of [myself]
  set [is clone] to 0
end

when I start as a clone
set size to 30 %
show
repeat 12
  move 3 steps
  change size by 3
  change [ghost] effect by 8
end
delete this clone` },
    { name: 'Way Arrow', from: 'Way Arrow', x: 40, y: 60, size: 90, rot: 'all around', vars: { speed: 0 }, code: `
when green flag clicked
forever
  if <(state) = [fly]> then
    point along the flight
  else
    hide
  end
end

define point along the flight :: fast
set [speed] to ([sqrt] of ((([x speed] of [Lander]) * ([x speed] of [Lander])) + (([y speed] of [Lander]) * ([y speed] of [Lander]))))
if <(speed) > 0.2> then
  go to [Lander]
  if <([y speed] of [Lander]) = 0> then
    point in direction (90 * (([x speed] of [Lander]) / (speed)))
  else
    point in direction ([atan] of (([x speed] of [Lander]) / ([y speed] of [Lander])))
    if <([y speed] of [Lander]) < 0> then
      turn right 180 degrees
    end
  end
  move (32 + ((speed) * 6)) steps
  switch costume to [fast]
  if <<([abs] of ([x speed] of [Lander])) < 0.6> and <([y speed] of [Lander]) > -1>> then
    switch costume to [safe]
  end
  show
else
  hide
end` },
    { name: 'Target', from: 'Target', x: 0, y: 0, size: 80, visible: false, give: `
when green flag clicked
forever
  if <<(state) = [fly]> and <(auto) = 1>> then
    go to x: (item (aim) of [pad x]) y: (((item (aim) of [pad y]) + 26) + (4 * ([sin] of ((timer) * 360))))
    show
  else
    hide
  end
end` },
    { name: 'Lander', from: 'Lander', x: 0, y: 60, size: 65, sounds: ['Low Whoosh', 'Collect', 'Crunch'], vars: { 'x speed': 0, 'y speed': 0, tilt: 0, burn: 0, low: 0, spot: 0, k: 0, gap: 0, height: 0, 'want x': 0, 'want y': 0, kept: 0, touch: 0, 'on pad': 0, i: 0 }, give: `
when I receive [start flight]
go to x: (pick random -190 to 190) y: 100
point in direction 90
set [x speed] to ((pick random -8 to 8) / 10)
set [y speed] to 0
set [tilt] to 0
set [fuel] to 100
switch costume to [lander]
choose a pad
show
set [state] to [fly]

when I receive [mission done]
hide

define choose a pad :: fast
set [aim] to 1
set [i] to 1
repeat 3
  if <(item (i) of [pad half]) > (item (aim) of [pad half])> then
    set [aim] to (i)
  end
  change [i] by 1
end

when green flag clicked
forever
  wait until <<(state) = [fly]> and <(burn) = 1>>
  start sound [Low Whoosh]
  wait 0.35 seconds
end`, code: `
when green flag clicked
set [state] to [build]
forever
  if <(state) = [fly]> then
    fly one step
    show the gauges
    feel the ground
    if <(touch) = 1> then
      judge the landing
    end
  end
end

define fly one step :: fast
set [burn] to 0
if <(auto) = 1> then
  fly by itself
else
  read the keys
end
if <not <(fuel) > 0>> then
  set [burn] to 0
end
if <(burn) = 1> then
  change [fuel] by -0.25
  change [x speed] by (([sin] of (tilt)) * (thrust))
  change [y speed] by (([cos] of (tilt)) * (thrust))
  switch costume to [burn]
  broadcast [burn]
else
  switch costume to [lander]
end
change [y speed] by (0 - (item (moon) of [gravity]))
change [x speed] by ((wind) * 0.0015)
point in direction ((tilt) + 90)
change x by (x speed)
change y by (y speed)
if <([abs] of (x position)) > 220> then
  set x to (220 * ((x position) / ([abs] of (x position))))
  set [x speed] to ((x speed) * -0.4)
end
if <(y position) > 112> then
  set y to 112
  set [y speed] to 0
end

define read the keys :: fast
if <key [left arrow] pressed?> then
  change [tilt] by -4
end
if <key [right arrow] pressed?> then
  change [tilt] by 4
end
keep (tilt) between -90 and 90
set [tilt] to (kept)
if <<key [up arrow] pressed?> or <key [space] pressed?>> then
  set [burn] to 1
end

define keep (value) between (least) and (most) :: fast
set [kept] to (value)
if <(kept) < (least)> then
  set [kept] to (least)
end
if <(kept) > (most)> then
  set [kept] to (most)
end

define fly by itself :: fast
set [gap] to ((item (aim) of [pad x]) - (x position))
set [height] to (((y position) - 17) - (item (aim) of [pad y]))
keep ((gap) / 45) between -1.3 and 1.3
set [want x] to (kept)
keep ((((want x) - (x speed)) * 60) - ((wind) * 5)) between -28 and 28
if <(height) < 26> then
  keep (kept) between -7 and 7
end
keep (kept) between ((tilt) - 4) and ((tilt) + 4)
set [tilt] to (kept)
if <<<([abs] of (gap)) < ((item (aim) of [pad half]) * 0.4)> and <([abs] of (x speed)) < 0.4>> or <(height) < 26>> then
  set [want y] to (0 - (0.3 + ((height) / 90)))
else
  keep ((85 - (y position)) / 50) between -0.6 and 0.6
  set [want y] to (kept)
end
if <(y speed) < (want y)> then
  set [burn] to 1
end

define show the gauges :: fast
replace item 1 of [gauge] with (((x speed) + 3) / 6)
replace item 2 of [gauge] with ((1 - (y speed)) / 4)
replace item 3 of [gauge] with (((tilt) + 45) / 90)
replace item 4 of [gauge] with ((fuel) / 100)

define look at the ground under (x) :: fast
set [spot] to (((x) + 240) / 20)
set [k] to ([floor] of (spot))
set [low] to (item ((k) + 1) of [ground])
change [low] by (((spot) - (k)) * ((item ((k) + 2) of [ground]) - (low)))
if <((y position) - 17) < (low)> then
  set [touch] to 1
end

define feel the ground :: fast
set [touch] to 0
look at the ground under ((x position) - 13)
look at the ground under (x position)
look at the ground under ((x position) + 13)

define judge the landing
set [on pad] to 0
set [i] to 1
repeat 3
  if <([abs] of ((x position) - (item (i) of [pad x]))) < ((item (i) of [pad half]) - 10)> then
    set [on pad] to (i)
  end
  change [i] by 1
end
if <<<(on pad) > 0> and <([abs] of (tilt)) < 11>> and <<([abs] of (x speed)) < 0.6> and <(y speed) > -1>>> then
  touch down
else
  set [state] to [crash]
  start sound [Crunch]
  hide
  broadcast [crash]
end

define touch down
set [state] to [landed]
switch costume to [lander]
point in direction 90
set y to ((item (on pad) of [pad y]) + 20)
start sound [Collect]
if <(helped) = 0> then
  replace item (moon) of [moon points] with ((round (fuel)) + ((item (on pad) of [pad points]) * (round (200 + ((y speed) * 100)))))
  change [points] by (item (moon) of [moon points])
end
broadcast [landed]` },
    { name: 'Pixel', from: 'Pixel', costumes: ['pixel-cheer', 'pixel-idle'], x: 0, y: 0, size: 34, visible: false, give: `
when I receive [landed]
go to [Lander]
set size to 34 %
show
repeat 9
  change y by 3.6
end
if <(helped) = 1> then
  say [Good autopilot!]
else
  say (join (item (moon) of [moon points]) [ points!])
end

when I receive [new moon]
say []
hide

when I receive [mission done]
say []
go to x: 178 y: -72
set size to 85 %
show` },
    { name: 'Boom', from: 'Blast', x: 0, y: 0, size: 80, visible: false, give: `
when I receive [crash]
go to [Lander]
switch costume to [blast-1]
show
repeat 5
  wait 0.08 seconds
  next costume
end
wait 0.08 seconds
hide` },
    { name: 'Needle', from: 'Needle', x: -181, y: 150, vars: { id: 0, part: 0 }, give: `
when green flag clicked
hide
set [id] to 0
repeat 4
  change [id] by 1
  create clone of [myself]
end
set [id] to 0

when I start as a clone
forever
  if <(state) = [done]> then
    hide
  else
    show
  end
  set [part] to (item (id) of [gauge])
  if <(part) > 1> then
    set [part] to 1
  end
  if <(part) < 0> then
    set [part] to 0
  end
  go to x: (((((id) - 1) * 119) - 227) + ((part) * 97)) y: 150
end` },
    { name: 'Letters', from: 'Letters', x: 0, y: 0, visible: false, vars: { n: 0 }, give: `
when green flag clicked
hide
make 64 letters

define make (count) letters :: fast
set [n] to 1
repeat (count)
  create clone of [myself]
  change [n] by 1
end
set [n] to 0

when I start as a clone
show
forever
  switch costume to (letter (n) of (join (text) [________________________________________________________________]))
  if <(state) = [done]> then
    set size to 105 %
    go to x: (-136 + ((((n) - 1) mod 16) * 16)) y: (74 - (([floor] of (((n) - 1) / 16)) * 34))
  else
    set size to 72 %
    go to x: (((n) * 11.7) - 236) y: -170
  end
end`, code: `
when green flag clicked
forever
  if <(state) = [done]> then
    write the results
  else
    write the flight line
  end
end

define write the flight line :: fast
set [text] to (join (join [MOON_] (moon)) [/3___WIND_])
if <([abs] of (wind)) < 0.5> then
  set [text] to (join (text) [OFF])
end
repeat (round ([abs] of (wind)))
  if <(wind) > 0> then
    set [text] to (join (text) [>])
  else
    set [text] to (join (text) [<])
  end
end
repeat until <(length of (text)) = 23>
  set [text] to (join (text) [_])
end
set [text] to (join (text) (join (join [SHIPS_] (ships)) (join [___] (points))))

define write the results :: fast
set [text] to []
add row [MOON_1] (item 1 of [moon points])
add row [MOON_2] (item 2 of [moon points])
add row [MOON_3] (item 3 of [moon points])
add row [TOTAL] (points)

define add row (name) (value) :: fast
set [text] to (join (text) (name))
repeat until <(((length of (text)) + (length of (value))) mod 16) = 0>
  set [text] to (join (text) [_])
end
set [text] to (join (text) (value))` },
    { name: 'Prize', from: 'Medal', costumes: ['bronze', 'silver', 'gold'], x: -172, y: -74, size: 160, visible: false, code: `
when I receive [new mission]
hide

when I receive [mission done]
switch costume to [bronze]
if <(points) > 700> then
  switch costume to [silver]
end
if <(points) > 1400> then
  switch costume to [gold]
end
set size to 20 %
show
repeat 14
  change size by 10
end` },
    { name: 'Again', from: 'Tag', costumes: ['restart'], x: 0, y: -96, size: 110, visible: false, give: 'when I receive [new mission]\nhide\n\nwhen I receive [mission done]\nshow\n\nwhen this sprite clicked\nbroadcast [new mission]' },
  ],
  steps: [
    { title: 'Make rough ground', do: 'Fill the list ground with 25 heights. Each one is the last height plus a random step, and never too high or too low. The heights stand 20 steps apart.' },
    { title: 'Cut in three pads', do: 'Give every pad a third of the ground. Copy the first height of the pad into the next items, so it is flat. Save the middle, height, half width and points of each pad.', code: 'repeat (size)\n  change [first] by 1\n  replace item (first) of [ground] with (y)\nend' },
    { title: 'Draw it', do: 'Go from left to right in steps of 4. Between two items, take a part of each height. Draw a line down to the bottom. Then draw the bright edge on top.', code: 'change [y] by (((((x) + 240) mod 20) / 20) * ((item ((i) + 1) of [ground]) - (item (i) of [ground])))' },
    { title: 'Two parts of speed', do: 'Keep x speed and y speed. Gravity and wind change them a little in every frame. Then move by both. The arrow keys only change tilt.' },
    { title: 'Burn', do: 'The engine pushes the way the nose points. The sine of tilt goes to x speed, the cosine goes to y speed. Every frame of burning costs fuel.', code: 'change [x speed] by (([sin] of (tilt)) * (thrust))\nchange [y speed] by (([cos] of (tilt)) * (thrust))' },
    { title: 'Feel the ground', do: 'Look up the ground under the left foot, the middle and the right foot. If one of them is lower than the ground, the lander touches.' },
    { title: 'Soft or crash?', do: 'It is a landing only on a pad, with tilt under 11, x speed under 0.6 and y speed above -1. Points: pad points times softness, plus the fuel that is left.' },
    { title: 'Show the way', do: 'The arrow points where you really fly. Get its direction from both speeds with atan. It is green when a landing would be soft enough.' },
    { title: 'Three moons and wind', do: 'Moon 2 has steady wind, moon 3 changes it every 3 seconds. After a landing go to the next moon. After a crash try again, until no ship is left.' },
    { title: 'Teach the autopilot', do: 'First it picks the side speed it wants, then the tilt that brings it there. Over the pad it sinks, slower and slower. It burns only when it falls too fast.', code: 'if <(y speed) < (want y)> then\n  set [burn] to 1\nend' },
  ],
  hints: ['Tilt 0 is straight up. So the sprite must point in direction tilt + 90, but sine and cosine need the tilt alone.', 'The lander sinks into the rock? Check the feet after each move, not before it.', 'The autopilot swings left and right? Its wish for the tilt is too strong. Make the 60 smaller.', 'The autopilot crashes in wind? It must lean against the wind all the time.', 'To test landings, set all of ground to -90 and gravity to a tiny number.'],
  extra: ['Add a moon with your own gravity and colors. Where do you have to add an item?', 'Let the autopilot choose the pad with the most points that it can still reach.', 'Save the best landing as a list of places and fly it again as a ghost.'],
  goals: [
    { medal: 'bronze', step: 3, text: 'The ground on the stage looks like the list', test: [['until', 'v("state") === "fly"', 4, 'The flight should start by itself.'], ['wait', 0.2], ['is', 'l("ground").length === 25 && new Set(l("ground").map((h) => Math.round(h))).size > 8', 'The list ground needs 25 heights that go up and down.'], ['is', '[2, 6, 10, 14, 18, 22].every((i) => pen(-240 + 20 * i, Math.round(Number(l("ground")[i]) - 14)) !== "" && pen(-240 + 20 * i, Math.round(Number(l("ground")[i]) + 28)) === "")', 'The drawn ground should end at the height that the list says.']] },
    { medal: 'bronze', step: 2, text: 'Three flat pads are cut into the ground', test: [['until', 'v("state") === "fly"', 4, 'The flight should start by itself.'], ['is', 'l("pad x").length === 3 && l("pad half").reduce((a, b) => Number(a) + Number(b), 0) === 90', 'There should be three pads, 80, 60 and 40 steps wide.'], ['is', 'l("pad x").every((x, i) => l("ground").every((h, k) => Math.abs(-240 + 20 * k - x) > l("pad half")[i] || Math.abs(h - l("pad y")[i]) < 0.01))', 'All heights under a pad should be the same as pad y.'], ['is', 'new Set(l("ground").map((h) => Math.round(h))).size > 8', 'Between the pads, the ground should be rough.']] },
    { medal: 'silver', step: 5, text: 'Gravity pulls down, the engine pushes where the nose points', test: [['until', 'v("state") === "fly"', 4, 'The flight should start by itself.'], flat, ['put', 'Lander', 0, 90], ...calm, ['wait', 0.6], ['is', `${SP('y speed')} < -0.15`, 'Without the engine, y speed should become negative.'], ...calm, ['key', 'up arrow', 0.5], ['is', `${SP('y speed')} > 0.2 && Math.abs(${SP('x speed')}) < 0.05`, 'Straight up: the engine should change y speed only.'], ...calm, ['key', 'right arrow', 0.3], ['key', 'up arrow', 0.5], ['is', `${SP('x speed')} > 0.2`, 'Tilted to the right, the engine should also push to the right.'], ['is', 'v("fuel") < 100', 'Burning should cost fuel.']] },
    { medal: 'silver', step: 7, text: 'Soft on a pad is a landing, too fast is a crash', test: [['until', 'v("state") === "fly"', 4, 'The flight should start by itself.'], flat, ['put', 'Lander', 0, -58], ...calm, ['until', 'v("state") === "landed"', 3, 'A slow, straight touch in the middle of a pad should be a landing.'], ['is', 'v("points") > 200', 'The middle pad counts twice, so a soft landing should give more than 200 points.'], ['until', 'v("moon") === 2 && v("state") === "fly"', 6, 'The next moon should come.'], flat, ['put', 'Lander', 0, 20], ...calm, ['set', 'y speed', -2, 'Lander'], ['until', 'v("ships") === 2', 3, 'Falling fast onto a pad should cost a ship.'], ['until', 'v("state") === "fly" && v("moon") === 2', 4, 'After a crash the same moon should start again.']] },
    { medal: 'silver', step: 7, text: 'Beside a pad, even a soft touch is a crash', test: [['until', 'v("state") === "fly"', 4, 'The flight should start by itself.'], flat, ['put', 'Lander', 75, -58], ...calm, ['until', 'v("ships") === 2', 3, 'Rough ground is no place to land. It should cost a ship.'], ['is', 'v("points") === 0', 'There should be no points for that.']] },
    { medal: 'gold', step: 10, text: 'The autopilot lands safely on two moons', test: [['until', 'v("state") === "fly"', 4, 'The flight should start by itself.'], ['key', 'a', 0.1], ['is', 'v("auto") === 1', 'The key A should set auto to 1.'], ['until', 'v("state") === "landed" || v("ships") < 3', 30, 'The autopilot did not come down.'], ['is', 'v("ships") === 3', 'The autopilot crashed on moon 1.'], ['until', 'v("moon") === 2 && v("state") === "fly"', 6, 'Moon 2 should start.'], ['until', 'v("state") === "landed" || v("ships") < 3', 30, 'The autopilot did not come down on moon 2.'], ['is', 'v("ships") === 3', 'The wind on moon 2 made the autopilot crash.']] },
  ],
  play: [['until', 'v("state") === "fly"', 4, 'starts'], ['key', 'a', 0.1], ['bot', '[]', 30, `v("state") !== "fly" || v("height", "Lander") < 34`], ['shot'], ['until', 'v("state") !== "fly"', 20, 'comes down'], ['wait', 0.8], ['is', 'v("state") === "landed" && v("ships") === 3', 'autopilot lands on moon 1'], ['until', 'v("moon") === 2 && v("state") === "fly"', 6, 'moon 2'], ['wait', 4], ['shot'], ['until', 'v("state") !== "fly"', 30, 'comes down'], ['is', 'v("state") === "landed"', 'autopilot lands on moon 2'], ['until', 'v("moon") === 3 && v("state") === "fly"', 6, 'moon 3'], ['key', 'a', 0.1], ['wait', 1.3], flat, ['put', 'Lander', 150, -62], ...calm, ['until', 'v("state") === "landed" || v("state") === "crash"', 4, 'by hand'], ['wait', 0.6], ['shot'], ['until', 'v("state") === "done"', 6, 'mission done'], ['wait', 1], ['shot'], ['click', 'Again'], ['until', 'v("state") === "fly"', 4, 'starts again'], ...[3, 2, 1].flatMap((n) => [['until', `v("state") === "fly" && v("ships") === ${n}`, 6, `ship ${n}`], flat, ['put', 'Lander', 60, 0], ['set', 'y speed', -3, 'Lander'], ['wait', 1.1], ...(n === 3 ? [['shot']] : [])]), ['until', 'v("state") === "done"', 6, 'no ships left ends the mission'], ['is', 'v("points") === 0 && v("ships") === 0', 'no points'], ['flag'], ['until', 'v("state") === "fly"', 4, 'plays again'], ['is', 'v("ships") === 3 && v("moon") === 1 && clones("Letters") === 64 && clones("Pads") === 3 && clones("Needle") === 4', 'plays again cleanly']],
}
