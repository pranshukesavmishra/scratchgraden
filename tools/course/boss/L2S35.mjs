import { C, lite, dark, pic, star } from '../../art/draw.mjs'
import { button, words, lettersArt, brood } from './kit5.mjs'
const COLORS = ['#1B1338', '#FFFFFF', '#FB4D5E', '#FF8A3D', '#FFC83D', '#34C46A', '#22C3D6', '#3B82F6', '#8B5CF6', '#FF6AC6']
const ALL = [0.45, 0, -0.35].flatMap((k) => COLORS.map((c) => (k > 0 ? (c === '#FFFFFF' ? '#FFF6D8' : lite(c, k)) : k < 0 ? (c === '#FFFFFF' ? '#C9C4DA' : dark(c, -k)) : c)))
// paper: x from -186 to 234, y from -112 to 152. Colors: 10 columns, 3 rows, cell 26 by 17
const desk = pic(480, 360, (p) => { p.rect(0, 0, 480, 360, 0, ['#4B3AA0', '#2A1D66']); p.rect(6, 28, 42, 264, 10, 'rgba(10,5,35,0.45)').rect(52, 32, 424, 264, 6, 'rgba(10,5,35,0.45)').rect(54, 28, 420, 264, 4, '#FFFFFF', '#1E1440', 2); p.rect(8, 299, 268, 57, 8, 'rgba(10,5,35,0.45)'); ALL.forEach((c, i) => p.rect(12 + (i % 10) * 26, 302 + Math.floor(i / 10) * 17, 24, 15, 3, c, 'rgba(255,255,255,0.5)', 1)) })
const tool = (make) => pic(36, 34, (p) => { p.rect(1.5, 1.5, 33, 31, 8, ['#FFFFFF', '#DCD4F8'], C.ink, 2.2); make(p) })
const V = C.deep, TOOLS = [['brush', (p) => p.line(26, 8, 15, 19, C.orange, 5).path('M15 17Q8 19 9 27Q17 28 19 21Z', V)], ['line', (p) => p.line(9, 26, 27, 8, V, 4)], ['box', (p) => p.rect(8, 9, 20, 16, 2, undefined, V, 3.5)], ['circle', (p) => p.circ(18, 17, 9.5, undefined, V, 3.5)], ['spray', (p) => { for (const [x, y] of [[10, 10], [18, 8], [26, 11], [13, 17], [22, 17], [9, 24], [18, 25], [27, 23]]) p.circ(x, y, 2, V) }], ['star', (p) => p.poly(star(18, 18, 11), C.gold, V, 2)], ['mirror', (p) => p.line(18, 6, 18, 28, C.pink, 2.5).poly([[14, 9], [14, 25], [6, 25]], V).poly([[22, 9], [22, 25], [30, 25]], V)]]
const B = [['Undo', C.sky], ['Redo', C.sky], ['Page 1', C.orange], ['Clear', C.red], ['Demo', C.pink]]
const W = words([['Size 6', 180, -166, 66], ['Paint Studio', -228, 166, 74]])
const toolBtn = (n) => (n === 1 ? ['click', 'Tool'] : ['click', 'Tool', n - 2]), btn = (n) => (n === 1 ? ['click', 'Button'] : ['click', 'Button', n - 2])
const drag = (x1, y1, x2, y2, steps = 5) => [['mouse', x1, y1, false], ['mouse', x1, y1, true], ...Array.from({ length: steps }, (_, i) => ['mouse', x1 + (x2 - x1) * (i + 1) / steps, y1 + (y2 - y1) * (i + 1) / steps, true]), ['mouse', x2, y2, false], ['wait', 0.15]]
const color = (c, r = 2) => [['tap', -215.5 + (c - 1) * 26, 70.5 - 200 - (r - 1) * 17], ['wait', 0.1]]
export default {
  id: 'L2S35', title: 'Paint Studio', idea: 'The picture is not the pixels on the paper but the list of everything you did. Undo simply draws the list again without the last line.',
  story: 'A real paint program with your name on it: brush, line, box, circle, spray, stars and a mirror. Two sheets of paper wait on your desk. And the best tool of all is the one that takes back a mistake.', how: 'Choose a tool and a color, then draw on the paper. Up and down change the thickness. Z undoes, Y does it again, M is the mirror.',
  art: { Letter: lettersArt(), Tool: { costumes: Object.fromEntries(TOOLS.map(([n, f]) => [n, tool(f)])) }, Button: { costumes: Object.fromEntries([...B, ['Page 2', C.orange]].map(([n, c]) => [n, button(n, c, 84, 34, n.length > 4 ? 17 : 19)])) } },
  scenes: { Desk: desk }, backdrops: ['Desk'],
  vars: { tool: 1, color: 1, thick: 6, mirror: 0, page: 1, drawing: 0, 'x now': 0, 'y now': 0, 'x start': 0, 'y start': 0, i: 0, n: 0, seed: 1, luck: 0, count: 0 },
  lists: { tools: TOOLS.map((t) => t[0]), colors: ALL, 'stroke tool': [], 'stroke color': [], 'stroke size': [], 'stroke mirror': [], 'stroke page': [], 'stroke on': [], 'stroke first': [], 'stroke last': [], 'point x': [], 'point y': [], ...W.lists },
  stage: { sounds: ['Pop'], code: `
when green flag clicked
set [tool] to 1
set [color] to 1
set [thick] to 6
set [mirror] to 0
set [page] to 1
set [drawing] to 0
delete all of [stroke tool]
delete all of [stroke color]
delete all of [stroke size]
delete all of [stroke mirror]
delete all of [stroke page]
delete all of [stroke on]
delete all of [stroke first]
delete all of [stroke last]
delete all of [point x]
delete all of [point y]
broadcast [draw all]
forever
  replace item 1 of [say] with (join [Size ] (thick))
  look at the mouse
end

define look at the mouse :: fast
set [x now] to (mouse x)
set [y now] to (mouse y)
if <(drawing) = 1> then
  keep on the paper
end
if <mouse down?> then
  if <(drawing) = 0> then
    if <<<(x now) > -186> and <(x now) < 234>> and <<(y now) > -112> and <(y now) < 152>>> then
      begin a stroke
    end
    if <<(x now) < 32> and <(y now) < -121>> then
      pick a color
    end
  else
    go on with the stroke
  end
else
  if <(drawing) = 1> then
    finish the stroke
  end
end

define keep on the paper :: fast
if <(x now) < -184> then
  set [x now] to -184
end
if <(x now) > 232> then
  set [x now] to 232
end
if <(y now) < -110> then
  set [y now] to -110
end
if <(y now) > 150> then
  set [y now] to 150
end

define pick a color :: fast
set [n] to ((([floor] of ((-122 - (y now)) / 17)) * 10) + (([floor] of (((x now) + 229) / 26)) + 1))
if <<(n) > 0> and <(n) < 31>> then
  set [color] to (n)
end

define begin a stroke :: fast
forget what was undone
set [drawing] to 1
set [x start] to (x now)
set [y start] to (y now)
add (tool) to [stroke tool]
add (color) to [stroke color]
add (thick) to [stroke size]
add (mirror) to [stroke mirror]
add (page) to [stroke page]
add 1 to [stroke on]
add ((length of [point x]) + 1) to [stroke first]
add ((length of [point x]) + 1) to [stroke last]
add (x now) to [point x]
add (y now) to [point y]

define forget what was undone :: fast
set [i] to (length of [stroke tool])
repeat (length of [stroke tool])
  if <<(item (i) of [stroke on]) = 0> and <(item (i) of [stroke page]) = (page)>> then
    delete (i) of [stroke tool]
    delete (i) of [stroke color]
    delete (i) of [stroke size]
    delete (i) of [stroke mirror]
    delete (i) of [stroke page]
    delete (i) of [stroke on]
    delete (i) of [stroke first]
    delete (i) of [stroke last]
  end
  change [i] by -1
end

define go on with the stroke :: fast
set [n] to (length of [point x])
if <<<(tool) = 1> or <(tool) = 5>> or <(tool) = 6>> then
  if <(([abs] of ((x now) - (item (n) of [point x]))) + ([abs] of ((y now) - (item (n) of [point y])))) > (3 + (<(tool) = 6> * 30))> then
    add (x now) to [point x]
    add (y now) to [point y]
    replace item (length of [stroke last]) of [stroke last] with (length of [point x])
    broadcast [draw last]
  end
end

define finish the stroke :: fast
set [drawing] to 0
if <<(tool) > 1> and <(tool) < 5>> then
  add (x now) to [point x]
  add (y now) to [point y]
  replace item (length of [stroke last]) of [stroke last] with (length of [point x])
end
broadcast [draw last]
start sound [Pop]

when I receive [undo]
find the last stroke 1
if <(n) > 0> then
  replace item (n) of [stroke on] with 0
  broadcast [draw all]
end

when I receive [redo]
find the last stroke 1
set [i] to ((n) + 1)
find the next stroke that is off
if <(n) > 0> then
  replace item (n) of [stroke on] with 1
  broadcast [draw all]
end

define find the last stroke (state) :: fast
set [n] to (length of [stroke tool])
repeat until <<(n) = 0> or <<(item (n) of [stroke page]) = (page)> and <(item (n) of [stroke on]) = (state)>>>
  change [n] by -1
end

define find the next stroke that is off :: fast
set [n] to 0
repeat until <<(n) > 0> or <(i) > (length of [stroke tool])>>
  if <<(item (i) of [stroke page]) = (page)> and <(item (i) of [stroke on]) = 0>> then
    set [n] to (i)
  end
  change [i] by 1
end

when [z] key pressed
broadcast [undo]

when [y] key pressed
broadcast [redo]

when [m] key pressed
set [mirror] to (1 - (mirror))

when [up arrow] key pressed
if <(thick) < 40> then
  change [thick] by 2
end

when [down arrow] key pressed
if <(thick) > 2> then
  change [thick] by -2
end

when I receive [turn the page]
set [page] to (3 - (page))
broadcast [draw all]

when I receive [clear]
set [i] to 1
switch off the page
broadcast [draw all]

define switch off the page :: fast
repeat (length of [stroke tool])
  if <(item (i) of [stroke page]) = (page)> then
    replace item (i) of [stroke on] with 0
  end
  change [i] by 1
end` },
  sprites: [
    { name: 'Pen', from: 'Spark', costumes: ['dot'], visible: false, vars: { me: 0, k: 0, a: 0, side: 1, x1: 0, y1: 0, x2: 0, y2: 0 }, code: `
when green flag clicked
hide
pen up

when I receive [draw all]
draw every stroke

when I receive [draw last]
if <(item (length of [stroke page]) of [stroke page]) = (page)> then
  draw stroke (length of [stroke tool])
end

define draw every stroke :: fast
erase all
set [me] to 1
set [count] to 0
repeat (length of [stroke tool])
  if <<(item (me) of [stroke page]) = (page)> and <(item (me) of [stroke on]) = 1>> then
    draw stroke (me)
    change [count] by 1
  end
  change [me] by 1
end

define draw stroke (number) :: fast
pen up
set pen color to (item (item (number) of [stroke color]) of [colors])
set pen size to (item (number) of [stroke size])
set [side] to 1
repeat (1 + (item (number) of [stroke mirror]))
  set [k] to (item (number) of [stroke first])
  set [x1] to (24 + ((side) * ((item (k) of [point x]) - 24)))
  set [y1] to (item (k) of [point y])
  set [x2] to (24 + ((side) * ((item (item (number) of [stroke last]) of [point x]) - 24)))
  set [y2] to (item (item (number) of [stroke last]) of [point y])
  go to x: (x1) y: (y1)
  if <(item (number) of [stroke tool]) = 1> then
    draw a brush line (number)
  end
  if <(item (number) of [stroke tool]) = 2> then
    pen down
    go to x: (x2) y: (y2)
  end
  if <(item (number) of [stroke tool]) = 3> then
    pen down
    go to x: (x2) y: (y1)
    go to x: (x2) y: (y2)
    go to x: (x1) y: (y2)
    go to x: (x1) y: (y1)
  end
  if <(item (number) of [stroke tool]) = 4> then
    draw a circle
  end
  if <(item (number) of [stroke tool]) = 5> then
    spray (number)
  end
  if <(item (number) of [stroke tool]) = 6> then
    draw stars (number)
  end
  pen up
  set [side] to -1
end

define draw a brush line (number) :: fast
pen down
repeat ((item (number) of [stroke last]) - (item (number) of [stroke first]))
  change [k] by 1
  go to x: (24 + ((side) * ((item (k) of [point x]) - 24))) y: (item (k) of [point y])
end

define draw a circle :: fast
set [a] to 0
go to x: (x2) y: (((y1) + (y2)) / 2)
pen down
repeat 36
  change [a] by 10
  go to x: ((((x1) + (x2)) / 2) + ((((x2) - (x1)) / 2) * ([cos] of (a)))) y: ((((y1) + (y2)) / 2) + ((((y2) - (y1)) / 2) * ([sin] of (a))))
end

define random up to (top) :: fast
set [seed] to ((((seed) * 421) + 1663) mod 7875)
set [luck] to (((seed) / 7875) * (top))

define spray (number) :: fast
set [seed] to (number)
set pen size to 2
repeat (((item (number) of [stroke last]) - (k)) + 1)
  repeat 7
    random up to 360
    set [a] to (luck)
    random up to ((item (number) of [stroke size]) * 2)
    go to x: ((24 + ((side) * ((item (k) of [point x]) - 24))) + ((luck) * ([cos] of (a)))) y: ((item (k) of [point y]) + ((luck) * ([sin] of (a))))
    pen down
    pen up
  end
  change [k] by 1
end

define draw stars (number) :: fast
set pen size to (2 + ((item (number) of [stroke size]) / 5))
repeat (((item (number) of [stroke last]) - (k)) + 1)
  set [a] to 90
  go to x: (24 + ((side) * ((item (k) of [point x]) - 24))) y: ((item (k) of [point y]) + ((item (number) of [stroke size]) + 4))
  pen down
  repeat 5
    change [a] by 144
    go to x: ((24 + ((side) * ((item (k) of [point x]) - 24))) + (((item (number) of [stroke size]) + 4) * ([cos] of (a)))) y: ((item (k) of [point y]) + (((item (number) of [stroke size]) + 4) * ([sin] of (a))))
  end
  pen up
  change [k] by 1
end

when I receive [demo]
draw a demo picture
broadcast [draw all]

define draw a demo picture :: fast
demo stroke 4 5 30 150 70 200 120
demo stroke 3 13 10 -80 -90 20 -10
demo stroke 2 3 10 -92 -6 -30 46
demo stroke 2 3 10 -30 46 32 -6
demo stroke 3 28 8 -44 -88 -18 -44
demo stroke 2 6 16 -178 -100 226 -100
demo stroke 6 5 12 -140 110 -140 110
demo stroke 6 15 8 -80 120 -80 120
demo stroke 5 16 16 120 -60 121 -58
demo stroke 2 24 8 120 -92 120 -66

define demo stroke (what) (which) (size) (ax) (ay) (bx) (by) :: fast
add (what) to [stroke tool]
add (which) to [stroke color]
add (size) to [stroke size]
add 0 to [stroke mirror]
add (page) to [stroke page]
add 1 to [stroke on]
add ((length of [point x]) + 1) to [stroke first]
add (ax) to [point x]
add (ay) to [point y]
add (bx) to [point x]
add (by) to [point y]
add (length of [point x]) to [stroke last]` },
    { name: 'Preview', from: 'Spark', costumes: ['dot'], visible: false, size: 40, vars: { id: 0, part: 0 }, code: `
${brood(24)}

when I start as a clone
set [color] effect to 0
set [brightness] effect to -60
forever
  if <<(drawing) = 1> and <<(tool) > 1> and <(tool) < 5>>> then
    show my place
    show
  else
    hide
  end
end

define show my place :: fast
set [part] to ((id) / 24)
if <(tool) = 2> then
  go to x: ((x start) + (((x now) - (x start)) * (part))) y: ((y start) + (((y now) - (y start)) * (part)))
end
if <(tool) = 4> then
  go to x: ((((x start) + (x now)) / 2) + ((((x now) - (x start)) / 2) * ([cos] of ((part) * 360)))) y: ((((y start) + (y now)) / 2) + ((((y now) - (y start)) / 2) * ([sin] of ((part) * 360))))
end
if <(tool) = 3> then
  set [part] to (((id) mod 6) / 6)
  if <(id) < 13> then
    go to x: ((x start) + (((x now) - (x start)) * (part))) y: ((y start) + (((y now) - (y start)) * <(id) < 7>))
  else
    go to x: ((x start) + (((x now) - (x start)) * <(id) < 19>)) y: ((y start) + (((y now) - (y start)) * (part)))
  end
end` },
    { name: 'Tool', from: 'Tool', x: -213, y: 130, vars: { id: 1 }, code: `
when green flag clicked
make the tools

define make the tools :: fast
set [id] to 1
repeat 6
  change [id] by 1
  switch costume to (id)
  go to x: -213 y: (166 - ((id) * 36))
  create clone of [myself]
end
set [id] to 1
switch costume to [brush]
go to x: -213 y: 130

when green flag clicked
forever
  mark the tool
end

when I start as a clone
forever
  mark the tool
end

define mark the tool :: fast
if <<(id) = (tool)> or <<(id) = 7> and <(mirror) = 1>>> then
  set size to 108 %
  set [brightness] effect to 0
else
  set size to 90 %
  set [brightness] effect to -22
end

when this sprite clicked
if <(id) = 7> then
  set [mirror] to (1 - (mirror))
else
  set [tool] to (id)
end` },
    { name: 'Spot', from: 'Spark', costumes: ['ring'], x: -215, y: -146, size: 62, code: `
when green flag clicked
forever
  go to x: (-215.5 + ((((color) - 1) mod 10) * 26)) y: (-129.5 - (([floor] of (((color) - 1) / 10)) * 17))
end` },
    { name: 'Button', from: 'Button', x: 72, y: -136, size: 80, vars: { id: 1 }, code: `
when green flag clicked
make the buttons

define make the buttons :: fast
set [id] to 1
repeat 4
  change [id] by 1
  switch costume to (id)
  go to x: (item (id) of [button x]) y: (item (id) of [button y])
  create clone of [myself]
end
set [id] to 1
switch costume to [Undo]
go to x: 72 y: -136

when I receive [draw all]
if <(id) = 3> then
  switch costume to (join [Page ] (page))
end

when this sprite clicked
if <(id) = 1> then
  broadcast [undo]
end
if <(id) = 2> then
  broadcast [redo]
end
if <(id) = 3> then
  broadcast [turn the page]
end
if <(id) = 4> then
  broadcast [clear]
end
if <(id) = 5> then
  broadcast [demo]
end`, lists: { 'button x': [72, 142, 206, 72, 142], 'button y': [-136, -136, -136, -164, -164] } },
    W.sprite,
  ],
  steps: [
    { title: 'A stroke is a line in a table', do: 'For every stroke keep tool, color, size, mirror and page in lists. Its points go into point x and point y. stroke first and stroke last say which points belong to it.' },
    { title: 'The brush', do: 'While the mouse is down add a point when it moved more than 3 steps. Then draw only this last stroke. When the mouse is up, the stroke is finished.' },
    { title: 'draw stroke (number)', do: 'One block that can draw any stroke from the table. It looks up color and size, puts the pen at the first point and does what the tool says. Never draw in any other place of the program.' },
    { title: 'Line, box, circle', do: 'These tools need only two points: where you pressed and where you let go. The circle walks 36 small steps with cos and sin between the two corners.' },
    { title: 'Preview', do: 'You must see the shape before you let go. 24 small dots show it while you drag. The dots are clones, so nothing on the paper is touched.' },
    { title: 'Undo', do: 'Find the last stroke of this page that is on, and switch it off. Then erase all and draw every stroke that is on again. That is all. No tool needs an undo of its own.', code: 'erase all\nrepeat (length of [stroke tool])\n  change [i] by 1\nend' },
    { title: 'Redo', do: 'The first stroke behind it that is off comes back. As soon as you draw something new, throw away all strokes that are off, because now the story goes another way.' },
    { title: 'Spray that stays the same', do: 'Every time the picture is drawn again the spray must look the same. So do not use pick random. Make your own luck from the number of the stroke.' },
    { title: 'Mirror and stars', do: 'With the mirror each stroke is drawn a second time on the other side of the middle line at x 24. Do it in draw stroke, then all tools can do it at once.' },
    { title: 'Two pages', do: 'A stroke remembers its page. Turning the page draws only strokes of the other one. Undo on page 2 must never touch page 1.' },
  ],
  hints: ['Undo takes away too much? One stroke must be one line in the table, not one line for each point.', 'The colors come out wrong? Say n after a click. The left top color must be 1.', 'Redo brings back old mistakes after a new stroke? You did not throw away the strokes that are off.', 'Lines jump across the paper? The pen was still down when you went to the first point.', 'Use screen refresh off for draw every stroke, or you see the picture being painted each time.'],
  extra: ['Add a rubber: is it a tool, or only a white brush?', 'Write a tool that fills a box with stripes.', 'Play the picture back stroke by stroke like a film.'],
  goals: [
    { medal: 'bronze', step: 2, text: 'The brush draws where the mouse goes', test: [['wait', 0.4], ...drag(-100, 0, 0, 0), ['is', 'l("stroke tool").length === 1 && l("point x").length > 3', 'One movement should be one stroke with several points.'], ['is', 'pen(-60, 0) !== "" && pen(-20, 0) !== "" && pen(-60, 40) === ""', 'The line should be on the paper and nowhere else.']] },
    { medal: 'bronze', step: 4, text: 'Line, box and circle need only two points', test: [['wait', 0.4], toolBtn(3), ...drag(-100, 60, 0, -40), ['is', 'l("point x").length === 2 && pen(-100, 0) !== "" && pen(-50, 60) !== "" && pen(-50, 10) === ""', 'The box should have four sides and be empty inside.'], toolBtn(4), ...drag(100, 60, 200, -40), ['is', 'l("point x").length === 4 && pen(150, 60) !== "" && pen(200, 10) !== "" && pen(102, 58) === ""', 'The circle should touch the middle of all four sides.']] },
    { medal: 'silver', step: 6, text: 'Undo and redo work step by step', test: [['wait', 0.4], ...drag(-100, 60, 0, 60), ...drag(-100, 0, 0, 0), ['key', 'z', 0.1], ['wait', 0.2], ['is', 'pen(-50, 0) === "" && pen(-50, 60) !== ""', 'Z should take away only the last line.'], ['key', 'z', 0.1], ['wait', 0.2], ['is', 'ink() === 0', 'The second Z should empty the paper.'], ['key', 'y', 0.1], ['key', 'y', 0.1], ['wait', 0.2], ['is', 'pen(-50, 0) !== "" && pen(-50, 60) !== ""', 'Y twice should bring both lines back.']] },
    { medal: 'gold', step: 7, text: 'A new stroke ends the way back to the old one', test: [['wait', 0.4], ...drag(-100, 60, 0, 60), ...drag(-100, 0, 0, 0), ['key', 'z', 0.1], ...drag(-100, -60, 0, -60), ['key', 'y', 0.1], ['wait', 0.2], ['is', 'pen(-50, 0) === "" && pen(-50, -60) !== "" && pen(-50, 60) !== ""', 'After a new stroke redo must not bring back the old line.'], ['key', 'z', 0.1], ['wait', 0.2], ['is', 'pen(-50, -60) === "" && pen(-50, 60) !== ""', 'Undo should take away the new line.']] },
    { medal: 'gold', step: 8, text: 'The mirror and the spray stay the same after undo', test: [['wait', 0.4], ['key', 'm', 0.1], ...drag(-100, 60, -50, 60), ['is', 'pen(-80, 60) !== "" && pen(128, 60) !== ""', 'With the mirror the line should also be on the other side of x 24.'], ['key', 'm', 0.1], toolBtn(5), ...drag(-100, -20, 0, -20), ['is', '(window.a = ink(), window.b = [...Array(60).keys()].map((i) => pen(-110 + i * 2, -20)).join(), true)', 'x'], ...drag(150, 0, 151, 0), ['key', 'z', 0.1], ['wait', 0.2], ['is', 'Math.abs(ink() - window.a) < window.a * 0.06 + 20 && window.b.split(",").filter((c, i) => Boolean(c) !== Boolean(pen(-110 + i * 2, -20))).length < 4', 'The spray should look exactly the same when it is drawn again.']] },
    { medal: 'gold', step: 10, text: 'Two pages stay apart', test: [['wait', 0.4], ...drag(-100, 60, 0, 60), btn(3), ['wait', 0.2], ['is', 'ink() === 0 && v("page") === 2', 'Page 2 should be empty.'], ...drag(-100, 0, 0, 0), ['key', 'z', 0.1], ['key', 'z', 0.1], ['wait', 0.2], btn(3), ['wait', 0.2], ['is', 'v("page") === 1 && pen(-50, 60) !== "" && pen(-50, 0) === ""', 'Page 1 should be as you left it, even after undo on page 2.']] },
  ],
  play: [['wait', 0.4], btn(5), ['wait', 0.2], ...color(6), toolBtn(1), ...drag(-150, -80, -110, -60), ...color(3), toolBtn(6), ...drag(60, 30, 100, 60, 3), toolBtn(4), ...color(8), ['mouse', 60, 0, true], ['mouse', 180, 120, true], ['shot'], ['mouse', 180, 120, false], ['wait', 0.2], ['is', 'l("stroke tool").length === 13', 'all strokes'], btn(4), ['wait', 0.2], ['is', 'ink() === 0', 'clear'], ['key', 'm', 0.1], toolBtn(1), ...[3, 4, 5, 6, 8, 9].flatMap((c, i) => [...color(c), ...drag(24, 130 - i * 16, -150 + i * 22, 40 - i * 24, 6), ...drag(-150 + i * 22, 40 - i * 24, 24, -90 + i * 6, 5)]), toolBtn(5), ['key', 'up arrow', 0.1], ...color(10), ...drag(-40, 20, -120, -40), ['shot'], ['key', 'z', 0.1], ['is', 'l("stroke on").filter((x) => x == 0).length === 1', 'undo'], ['flag'], ['wait', 0.4], ['is', 'ink() === 0 && l("stroke tool").length === 0', 'plays again cleanly']],
}
