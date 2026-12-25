import { C, lite, dark, pic, rnd } from '../../art/draw.mjs'
import { button, words, lettersArt } from './kit5.mjs'
// Every shape is turned like clay on a wheel: 6 rings from bottom to top, each with a radius and a height, 8 points on each ring.
const SHAPES = { cube: [[0, -70], [70, -70], [70, -24], [70, 24], [70, 70], [0, 70]], pyramid: [[0, -62], [92, -62], [69, -30], [46, 5], [23, 40], [0, 78]], ball: [0, 1, 2, 3, 4, 5].map((r) => [Math.round(90 * Math.cos((r * 36 - 90) / 57.2958)), Math.round(90 * Math.sin((r * 36 - 90) / 57.2958))]), ring: [0, 1, 2, 3, 4, 5].map((r) => [Math.round(74 - 36 * Math.cos(r * 72 / 57.2958)), Math.round(-36 * Math.sin(r * 72 / 57.2958))]) }
const flat = Object.values(SHAPES).flat(), W = words([['Cube', -228, 160, 96], ['', 34, 160, 72], ['Arrows turn it, space starts and stops the turning', 0, -166, 62, 'mid']])
const B = [['Cube', C.pink], ['Pyramid', C.orange], ['Ball', C.sky], ['Ring', C.mint], ['Luck', C.gold], ['Lines', C.violet], ['Near', C.violet]]
const space = pic(480, 360, (p) => { p.rect(0, 0, 480, 360, 0, ['#0E0830', '#33206E']); const r = rnd(12); for (let i = 0; i < 90; i++) p.circ(r() * 480, r() * 360, 0.5 + r() * 1.4, 'rgba(255,255,255,0.8)'); p.circ(240, 175, 190, ['rgba(127,93,249,0.45)', 'rgba(127,93,249,0)', 'glow']).oval(240, 306, 130, 15, 'rgba(8,3,28,0.5)') })
const pts = (n = '') => `l('${n}x').map((x, i) => [Number(x), Number(l('${n}y')[i]), Number(l('${n}z')[i])])`
const rest = (secs) => ['bot', '(Math.round(time() * 30) % 6 === 0 && ink(), [])', secs] // reading the pen now and then keeps slow computers in step
const shapeButton = (i) => (i === 1 ? ['click', 'Button'] : ['click', 'Button', i - 2])
export default {
  id: 'L2S38', title: 'Shape Shifter 3D', idea: 'A solid is only 48 points in three lists. Turn them with sin and cos, make near points larger, paint the far sides first, and flat pen lines become 3D.',
  story: 'You build a small 3D machine from nothing but numbers. A cube melts into a pyramid, a ball or a ring, and you can turn everything and look at it from all sides.', how: 'Click a shape or press 1 to 5. Arrow keys turn it, space starts and stops the turning. W shows only the lines, P switches the view from near on and off. Up to you: Luck makes a new shape each time.',
  art: { Letter: lettersArt(), Button: { costumes: Object.fromEntries(B.map(([n, c]) => [n, button(n, c, 88, 34, 19)])) } },
  scenes: { 'Deep Space': space }, backdrops: ['Deep Space'],
  vars: { shape: 1, turn: 25, tilt: 28, spin: 1.5, lines: 0, near: 1, i: 0, k: 0, a: 0, b: 0, c: 0, d: 0, 'far away': 0, size1: 0, 'normal x': 0, 'normal y': 0, 'normal z': 0, light: 0, rows: 0, column: 0, 'sides shown': 0, bend: 1, place: 0, 'shape time': 0 },
  lists: { names: ['Cube', 'Pyramid', 'Ball', 'Ring', 'Luck'], radius: [...flat.map((q) => q[0]), 0, 60, 30, 80, 40, 0], height: [...flat.map((q) => q[1]), -90, -80, -40, 10, 60, 80], square: [1, 1, 0, 0, 0], x: [], y: [], z: [], 'goal x': [], 'goal y': [], 'goal z': [], 'turned x': [], 'turned y': [], 'turned z': [], 'stage x': [], 'stage y': [], order: [], depth: [], ...W.lists },
  stage: { code: `
when [right arrow] key pressed
set [spin] to 0

when [left arrow] key pressed
set [spin] to 0

when [space] key pressed
set [spin] to (1.5 * <(spin) = 0>)

when [w] key pressed
broadcast [lines]

when [p] key pressed
broadcast [near]

when I receive [lines]
set [lines] to (1 - (lines))

when I receive [near]
set [near] to (1 - (near))` },
  sprites: [
    { name: 'Artist', from: 'Spark', costumes: ['dot'], visible: false, sounds: ['Magic Spell'], code: `
when green flag clicked
hide
pen up
set [turn] to 25
set [tilt] to 28
set [spin] to 1.5
set [lines] to 0
set [near] to 1
set [shape] to 1
make the goal points (shape)
start at the goal
forever
  one picture
end

define make the goal points (number) :: fast
delete all of [goal x]
delete all of [goal y]
delete all of [goal z]
set [i] to 0
repeat 6
  set [k] to 0
  repeat 8
    set [bend] to 1
    if <(item (number) of [square]) = 1> then
      if <((k) mod 2) = 0> then
        set [bend] to 1
      else
        set [bend] to 1.4142
      end
    end
    set [place] to (((((number) - 1) * 6) + (i)) + 1)
    add (((item (place) of [radius]) * (bend)) * ([cos] of ((k) * 45))) to [goal x]
    add (item (place) of [height]) to [goal y]
    add (((item (place) of [radius]) * (bend)) * ([sin] of ((k) * 45))) to [goal z]
    change [k] by 1
  end
  change [i] by 1
end

define start at the goal :: fast
delete all of [x]
delete all of [y]
delete all of [z]
set [i] to 1
repeat 48
  add (item (i) of [goal x]) to [x]
  add (item (i) of [goal y]) to [y]
  add (item (i) of [goal z]) to [z]
  change [i] by 1
end

define flow to the goal :: fast
set [i] to 1
repeat 48
  replace item (i) of [x] with ((item (i) of [x]) + (((item (i) of [goal x]) - (item (i) of [x])) / 9))
  replace item (i) of [y] with ((item (i) of [y]) + (((item (i) of [goal y]) - (item (i) of [y])) / 9))
  replace item (i) of [z] with ((item (i) of [z]) + (((item (i) of [goal z]) - (item (i) of [z])) / 9))
  change [i] by 1
end

define turn all points :: fast
delete all of [turned x]
delete all of [turned y]
delete all of [turned z]
delete all of [stage x]
delete all of [stage y]
set [i] to 1
repeat 48
  set [a] to (((item (i) of [x]) * ([cos] of (turn))) - ((item (i) of [z]) * ([sin] of (turn))))
  set [b] to (((item (i) of [x]) * ([sin] of (turn))) + ((item (i) of [z]) * ([cos] of (turn))))
  set [c] to (((item (i) of [y]) * ([cos] of (tilt))) - ((b) * ([sin] of (tilt))))
  set [d] to (((item (i) of [y]) * ([sin] of (tilt))) + ((b) * ([cos] of (tilt))))
  add (a) to [turned x]
  add (c) to [turned y]
  add (d) to [turned z]
  set [far away] to 1
  if <(near) = 1> then
    set [far away] to (330 / (330 + (d)))
  end
  add ((a) * (far away)) to [stage x]
  add (((c) * (far away)) + 6) to [stage y]
  change [i] by 1
end

define find the corners of side (number) :: fast
set [rows] to ([floor] of (((number) - 1) / 8))
set [column] to (((number) - 1) mod 8)
set [a] to ((((rows) * 8) + (column)) + 1)
set [b] to ((((rows) * 8) + (((column) + 1) mod 8)) + 1)
set [c] to ((b) + 8)
set [d] to ((a) + 8)

define look at side (number) :: fast
find the corners of side (number)
set [normal x] to ((((item (c) of [turned y]) - (item (a) of [turned y])) * ((item (d) of [turned z]) - (item (b) of [turned z]))) - (((item (c) of [turned z]) - (item (a) of [turned z])) * ((item (d) of [turned y]) - (item (b) of [turned y]))))
set [normal y] to ((((item (c) of [turned z]) - (item (a) of [turned z])) * ((item (d) of [turned x]) - (item (b) of [turned x]))) - (((item (c) of [turned x]) - (item (a) of [turned x])) * ((item (d) of [turned z]) - (item (b) of [turned z]))))
set [normal z] to ((((item (c) of [turned x]) - (item (a) of [turned x])) * ((item (d) of [turned y]) - (item (b) of [turned y]))) - (((item (c) of [turned y]) - (item (a) of [turned y])) * ((item (d) of [turned x]) - (item (b) of [turned x]))))
set [light] to (((((normal z) * 0.75) + ((normal x) * 0.3)) - ((normal y) * 0.6)) / ([sqrt] of (((((normal x) * (normal x)) + ((normal y) * (normal y))) + ((normal z) * (normal z))) + 0.01)))

define sort the sides :: fast
delete all of [order]
delete all of [depth]
set [k] to 1
repeat 40
  find the corners of side (k)
  set [far away] to ((((item (a) of [turned z]) + (item (b) of [turned z])) + (item (c) of [turned z])) + (item (d) of [turned z]))
  set [i] to 1
  repeat until <<(i) > (length of [order])> or <(item (i) of [depth]) < (far away)>>
    change [i] by 1
  end
  insert (k) at (i) of [order]
  insert (far away) at (i) of [depth]
  change [k] by 1
end

define paint the sides :: fast
set [sides shown] to 0
set [k] to 1
repeat 40
  look at side (item (k) of [order])
  if <(normal z) > 0> then
    change [sides shown] by 1
    set pen color to [#7F5DF9]
    set pen [color] to ((((shape) * 17) + 58) + ((rows) * 2))
    set pen [saturation] to (70 - ((light) * 22))
    set pen [brightness] to (56 + ((light) * 44))
    fill the side
    set pen size to 1.5
    set pen [brightness] to (36 + ((light) * 30))
    line around the side
  end
  change [k] by 1
end

define fill the side :: fast
set pen size to 5
set [size1] to ([ceiling] of (((([abs] of ((item (a) of [stage x]) - (item (d) of [stage x]))) + ([abs] of ((item (a) of [stage y]) - (item (d) of [stage y])))) + (([abs] of ((item (b) of [stage x]) - (item (c) of [stage x]))) + ([abs] of ((item (b) of [stage y]) - (item (c) of [stage y]))))) / 8))
set [i] to 0
repeat ((size1) + 1)
  set [place] to ((i) / ((size1) + 0.001))
  go to x: ((item (a) of [stage x]) + (((item (d) of [stage x]) - (item (a) of [stage x])) * (place))) y: ((item (a) of [stage y]) + (((item (d) of [stage y]) - (item (a) of [stage y])) * (place)))
  pen down
  go to x: ((item (b) of [stage x]) + (((item (c) of [stage x]) - (item (b) of [stage x])) * (place))) y: ((item (b) of [stage y]) + (((item (c) of [stage y]) - (item (b) of [stage y])) * (place)))
  pen up
  change [i] by 1
end

define line around the side :: fast
go to x: (item (a) of [stage x]) y: (item (a) of [stage y])
pen down
go to x: (item (b) of [stage x]) y: (item (b) of [stage y])
go to x: (item (c) of [stage x]) y: (item (c) of [stage y])
go to x: (item (d) of [stage x]) y: (item (d) of [stage y])
go to x: (item (a) of [stage x]) y: (item (a) of [stage y])
pen up

define draw only lines :: fast
set [k] to 1
repeat 40
  look at side (item (k) of [order])
  set pen color to [#38BDF8]
  set pen [brightness] to (45 + (55 * <(normal z) > 0>))
  set pen size to (1.5 + (1.5 * <(normal z) > 0>))
  line around the side
  change [k] by 1
end

define one picture :: fast
change [turn] by ((spin) + (4 * (<key [right arrow] pressed?> - <key [left arrow] pressed?>)))
change [tilt] by (3 * (<key [up arrow] pressed?> - <key [down arrow] pressed?>))
flow to the goal
turn all points
sort the sides
erase all
if <(lines) = 1> then
  draw only lines
else
  paint the sides
end
replace item 2 of [say] with (join (sides shown) [ of 40 sides in sight])

when I receive [change shape]
if <(shape) = 5> then
  invent a shape
end
make the goal points (shape)
replace item 1 of [say] with (item (shape) of [names])
start sound [Magic Spell]

define invent a shape :: fast
set [i] to 25
repeat 6
  replace item (i) of [radius] with ((pick random 20 to 95) * <<(i) > 25> and <(i) < 30>>)
  change [i] by 1
end
replace item 5 of [square] with (pick random 0 to 1)` },
    { name: 'Button', from: 'Button', x: -204, y: -138, size: 78, vars: { id: 1 }, code: `
when green flag clicked
make the buttons

define make the buttons :: fast
set [id] to 1
repeat 6
  change [id] by 1
  switch costume to (id)
  go to x: (((id) * 68) - 272) y: -138
  create clone of [myself]
end
set [id] to 1
switch costume to [Cube]
go to x: -204 y: -138

when this sprite clicked
if <(id) < 6> then
  choose (id)
end
if <(id) = 6> then
  broadcast [lines]
end
if <(id) = 7> then
  broadcast [near]
end

when [1] key pressed
choose only 1

when [2] key pressed
choose only 2

when [3] key pressed
choose only 3

when [4] key pressed
choose only 4

when [5] key pressed
choose only 5

define choose only (number) :: fast
if <(id) = (number)> then
  choose (id)
end

define choose (number) :: fast
set [shape] to (number)
broadcast [change shape]` },
    W.sprite,
  ],
  steps: [
    { title: 'Clay on a wheel', do: 'Each shape has six rings, given by radius and height. Put eight points on every ring with cos and sin of k times 45. That makes 48 points in goal x, goal y and goal z.', code: 'add ((item (place) of [radius]) * ([cos] of ((k) * 45))) to [goal x]' },
    { title: 'Corners', do: 'A cube is a round tin with corners. For square shapes make every second point 1.4142 times as far away. That is the diagonal of a square.' },
    { title: 'Turn', do: 'Turning changes two numbers and leaves the third. First turn x and z, then tilt y and the new depth. Never change the lists x, y, z: work out new lists in every picture, or small mistakes add up.', code: 'set [a] to (((item (i) of [x]) * ([cos] of (turn))) - ((item (i) of [z]) * ([sin] of (turn))))' },
    { title: 'Near is large', do: 'Divide by the distance: 330 / (330 + depth). A point in front gets larger, one at the back smaller. Switch it off with P and see how flat it looks.' },
    { title: 'Lines', do: 'Four points are the corners of one side: a, its neighbor b on the ring, and the two above. The last point of a ring has the first one as its neighbor, so use mod 8. Draw all 40 sides as lines.' },
    { title: 'Which side looks at you?', do: 'The normal is an arrow that sticks out of a side. Work it out from the two diagonals. Is normal z above 0? Then it looks at you. All others stay unpainted.' },
    { title: 'Far sides first', do: 'Put every side at the right place in the list order, the largest depth first. Then paint in this order, and near sides cover far ones. Painters do the same.' },
    { title: 'Fill and light', do: 'Fill a side with many lines from one edge to the other. The normal also tells how much light falls on it: bright on top, dark below.' },
    { title: 'Flow', do: 'When the shape changes, only the goal points change. In every picture each point goes one ninth of the way to its goal. All shapes have 48 points, so every point knows where to go.' },
    { title: 'Luck', do: 'Give the fifth shape six random radii. The first and last ring stay 0, so that it is closed. You get a vase, a spinning top, a rocket...' },
  ],
  hints: ['The shape falls apart while it turns? You changed the lists x, y, z themselves. Use separate lists for the turned points.', 'Holes in one place of every ring? The neighbor of point 8 is point 1.', 'You look into the shape from inside? The normal has the wrong direction: turn the < into a >.', 'Sides flicker? Two sides have nearly the same depth. Compare the sum of all four corners, not only one.', 'Too slow? Paint only the sides in sight, and use fewer lines with a thicker pen.'],
  extra: ['Add your own shape: six radii and six heights. How do you make a heart, how a bottle?', 'Let the mouse turn the shape while the button is down.', 'Make 12 points on each ring for a rounder ball. Which numbers must change?'],
  goals: [
    { medal: 'bronze', step: 1, text: 'The ball has 48 points, all as far from the middle', test: [rest(0.5), shapeButton(3), rest(0.2), ['is', `l('goal x').length === 48 && l('goal y').length === 48 && l('goal z').length === 48`, 'There should be 48 points in each of the goal lists.'], ['is', `${pts('goal ')}.every((p) => Math.abs(Math.hypot(...p) - 90) < 2)`, 'Every point of the ball should be 90 steps away from the middle.']] },
    { medal: 'bronze', step: 2, text: 'The cube has real corners and flat sides', test: [rest(0.5), shapeButton(1), rest(0.2), ['is', `${pts('goal ')}.length === 48 && ${pts('goal ')}.every((p) => Math.abs(Math.max(...p.map(Math.abs)) - 70) < 1)`, 'Every point of the cube should lie on one of its flat sides.'], ['is', `${pts('goal ')}.filter((p) => p.every((q) => Math.abs(Math.abs(q) - 70) < 1)).length >= 8`, 'The cube needs its 8 corners.']] },
    { medal: 'silver', step: 3, text: 'Turning keeps the shape', test: [rest(0.5), ['key', 'right arrow', 0.8], ['key', 'up arrow', 0.5], rest(0.3), ['is', `${pts('turned ')}.length === 48 && ${pts('turned ')}.every((p, i) => Math.abs(Math.hypot(...p) - Math.hypot(...${pts()}[i])) < 0.6)`, 'After turning every point must be as far from the middle as before.'], ['is', '(window.a = l("turned x").join(), true)', 'x'], ['key', 'left arrow', 0.3], ['is', 'window.a !== l("turned x").join()', 'The arrow keys should turn the shape.']] },
    { medal: 'silver', step: 4, text: 'Near points are larger, and P switches it off', test: [rest(0.6), ['is', `(() => { const p = ${pts('turned ')}, s = l('stage x').map(Number); const k = p.map((q, i) => [q[2], s[i] / q[0], Math.abs(q[0])]).filter((q) => q[2] > 20).sort((a, b) => a[0] - b[0]); return k.length > 5 && k[0][1] > k[k.length - 1][1] + 0.05 })()`, 'A near point should move away from the middle, a far one closer to it.'], ['key', 'p', 0.1], rest(0.2), ['is', `l('stage x').length === 48 && l('stage x').every((x, i) => Math.abs(x - l('turned x')[i]) < 0.5)`, 'With near off all points should keep their size.']] },
    { medal: 'gold', step: 7, text: 'Sides are painted from far to near', test: [rest(0.6), shapeButton(4), rest(1), ['is', `l('order').length === 40 && new Set(l('order').map(Number)).size === 40`, 'Each of the 40 sides should be in the list order once.'], ['is', `l('depth').every((d, i, a) => !i || Number(d) <= Number(a[i - 1]) + 0.001)`, 'The far sides must come first in the list.'], ['is', 'ink() > 9000', 'The sides should be filled with color.']] },
    { medal: 'gold', step: 9, text: 'One shape flows into the other', test: [rest(0.6), shapeButton(1), rest(1.5), shapeButton(3), rest(0.1), ['is', `(() => { const r = ${pts()}.map((p) => Math.hypot(...p)); return r.length === 48 && r.some((q) => Math.abs(q - 90) > 3) })()`, 'Right after the click the shape should still be on its way.'], rest(2.5), ['is', `${pts()}.every((p) => Math.abs(Math.hypot(...p) - 90) < 2)`, 'After two seconds the ball should be finished.']] },
  ],
  play: [rest(0.6), shapeButton(4), ['key', 'up arrow', 0.15], rest(1.2), ['shot'], shapeButton(1), rest(1.4), ['shot'], shapeButton(3), rest(0.25), ['shot'], rest(1), ['key', 'w', 0.1], rest(0.2), ['shot'], ['key', 'w', 0.1], ['key', '5', 0.1], rest(1.5), ['shot'], ['key', '2', 0.1], rest(1.4), ['shot'], ['is', 'v("shape") === 2 && v("sides shown") > 8', 'pyramid'], ['flag'], rest(0.4), ['is', 'v("shape") === 1 && clones("Button") === 6', 'plays again cleanly']],
}
void lite; void dark
