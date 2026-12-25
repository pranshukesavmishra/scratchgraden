import { C, lite, pic } from '../../art/draw.mjs'
const canvas = (bg, line, side) => pic(480, 360, (p) => {
  p.rect(0, 0, 480, 360, 0, side).rect(64, 4, 352, 352, 14, bg, '#FFC83D', 4)
  for (const d of ['M240 8V352', 'M68 180H412', 'M68 8L412 352', 'M412 8L68 352']) p.path(d, null, line, 1.4)
  ;['UP', 'DOWN'].forEach((t, i) => p.rect(6, 40 + i * 62, 52, 24, 6, '#FFFFFF', C.ink, 2).text(t, 32, 57 + i * 62, 13, '#2A2459').text(i ? 'thin' : 'thick', 32, 80 + i * 62, 13, '#FFFFFF'))
  ;['1', '2', 'SPACE', 'B'].forEach((t, i) => p.rect(422, 30 + i * 74, 52, 24, 6, '#FFFFFF', C.ink, 2).text(t, 448, 47 + i * 74, 13, '#2A2459').text(['flower', 'star', 'wipe', 'paper'][i], 448, 72 + i * 74, 13, '#FFFFFF'))
})
const dot = (c) => pic(16, 16, (p) => p.circ(8, 8, 6, [lite(c, 0.5), c], '#FFFFFF', 1.6))
const x = '([x position] of [Brush])', y = '([y position] of [Brush])', minus = (v) => `(0 - ${v})`
// the eight mirrors: which number goes where, and with which sign
const PENS = [[x, y], [minus(x), y], [x, minus(y)], [minus(x), minus(y)], [y, x], [minus(y), x], [y, minus(x)], [minus(y), minus(x)]]
const SHOW = [[110, 45], [-110, 45], [110, -45], [-110, -45], [45, 110], [-45, 110], [45, -110], [-45, -110]]
const pen = ([a, b], i) => ({ name: `Pen ${i + 1}`, from: 'Pen', costume: `pen ${i + 1}`, x: SHOW[i][0], y: SHOW[i][1], code: `
when green flag clicked
pen up
forever
  set pen size to (([size] of [Brush]) / 10)
  set pen [color] to ((${x} + ${y}) / 4)
  go to x: ${a} y: ${b}
  if <([costume #] of [Brush]) > 1> then
    pen down
  else
    pen up
  end
end` })
const mouse = (pts) => pts.flatMap(([a, b], i) => [['mouse', a, b, i > 0 && i < pts.length - 1], ['wait', 0.1]])
const at = (i, a, b) => `Math.abs(s('Pen ${i}').x - ${a}) < 1.5 && Math.abs(s('Pen ${i}').y - ${b}) < 1.5`
const curve = (f, n = 26) => Array.from({ length: n + 2 }, (_, i) => f(Math.min(Math.max(i - 1, 0), n - 1) / (n - 1))).map((q) => q.map(Math.round))
export default {
  id: 'L1S15', title: 'Kaleidoscope', idea: 'Turn the sign of x or y, or swap them: one point becomes eight.',
  story: 'You draw one line, and seven mirrors draw it with you. Every scribble turns into a flower of glass. No two pictures are ever the same.', how: 'Hold the mouse button and draw. Up and down change the thickness, 1 and 2 draw by themselves, space wipes, B changes the paper.',
  power: [['pen down / pen up', 'a sprite that draws while it moves'], ['set pen [color] to ()', 'a number from 0 to 100 is a color'], ['([x position] of [Brush])', 'reads x of another sprite']],
  scenes: { 'Dark Glass': canvas(['#17123D', '#0B0824'], 'rgba(255,255,255,0.08)', ['#5B45B0', '#2F2370']), 'White Paper': canvas('#FFFDF6', 'rgba(60,40,120,0.1)', ['#F58BB5', '#B4508C']) }, backdrops: ['Dark Glass', 'White Paper'],
  art: { Pen: { costumes: Object.fromEntries(['#FB4D5E', '#FF8A3D', '#FFC83D', '#34D399', '#5DE2E7', '#38BDF8', '#8B72FF', '#FF6AC6'].map((c, i) => ['pen ' + (i + 1), dot(c)])) }, Brush: { costumes: { idle: dot('#FFFFFF'), hand: dot('#FFFFFF'), self: dot('#FFC83D') } } },
  stage: { sounds: ['Low Whoosh', 'Pop'], code: `
when green flag clicked
switch backdrop to [Dark Glass]

when [b] key pressed
next backdrop
start sound [Pop]` },
  sprites: [
    { name: 'Brush', from: 'Brush', costume: 'idle', x: 110, y: 45, size: 60, sounds: ['Low Whoosh', 'Wand'], code: `
when green flag clicked
switch costume to [idle]
set size to 60 %
erase all
hide
forever
  if <mouse down?> then
    go to [mouse-pointer]
    if <(x position) > 170> then
      set x to 170
    end
    if <(x position) < -170> then
      set x to -170
    end
    if <(y position) > 170> then
      set y to 170
    end
    if <(y position) < -170> then
      set y to -170
    end
    switch costume to [hand]
  else
    if <(costume number) = 2> then
      switch costume to [idle]
    end
  end
end

when [up arrow] key pressed
if <(size) < 160> then
  change size by 20
end

when [down arrow] key pressed
if <(size) > 30> then
  change size by -20
end

when [space] key pressed
erase all
start sound [Low Whoosh]

when [1] key pressed
start sound [Wand]
switch costume to [idle]
go to x: 30 y: 12
point in direction 70
wait 0.1 seconds
switch costume to [self]
repeat 3
  repeat 40
    move 7 steps
    turn right 9 degrees
  end
  turn left 30 degrees
  repeat 12
    move 5 steps
    turn left 5 degrees
  end
end
switch costume to [idle]

when [2] key pressed
start sound [Wand]
switch costume to [idle]
go to x: 165 y: 0
point in direction -60
wait 0.1 seconds
switch costume to [self]
repeat 6
  repeat 18
    move 4 steps
    turn left 3 degrees
  end
  turn right 144 degrees
end
switch costume to [idle]` },
    ...PENS.map(pen),
  ],
  steps: [
    { title: 'The brush', do: 'The brush is hidden. While the mouse button is down it goes to the mouse and wears costume 2. Button up: costume 1. The pens will look at this number.' },
    { title: 'Pen 1 follows', do: 'Pen 1 always goes to x and y of the brush. Is the brush costume more than 1? Pen down. If not, pen up.', code: 'go to x: ([x position] of [Brush]) y: ([y position] of [Brush])' },
    { title: 'Three mirrors', do: 'Copy pen 1 three times. Put a minus in front of x, in front of y, and in front of both. 0 - x turns the sign.', code: 'go to x: (0 - ([x position] of [Brush])) y: ([y position] of [Brush])' },
    { title: 'Swap x and y', do: 'Four more pens: x of the pen is y of the brush, and the other way round. That is the mirror on the slanted line. Then use the minus signs again.' },
    { title: 'Color by place', do: 'Add x and y of the brush and divide by 4. That is the color number. All eight pens use the same sum, so they always have the same color.' },
    { title: 'Stay on the paper', do: 'If x is more than 170, set it to 170. Do the same for the other three sides. So swapped pens never leave the square.' },
    { title: 'Keys', do: 'Up and down change the size of the hidden brush. The pens take a tenth of it as thickness. Space wipes, B changes the paper.' },
    { title: 'Two pictures by themselves', do: 'Keys 1 and 2 put the brush to a start place, take costume 3 and let it move and turn in loops. The pens do the rest.' },
  ],
  hints: ['Take the point 110, 45. Write down where all eight pens must be.', 'A long line across the picture? The pen must go to its place first and only then go down.', 'Two pens draw on top of each other? They have the same signs and the same order.', 'Slow circles near the middle make the nicest flowers.'],
  extra: ['Add key 3 with a picture of your own.', 'Let the color change with the time instead of the place.', 'Make it calm: only 4 pens when key 4 is pressed.'],
  goals: [
    { medal: 'bronze', step: 2, text: 'Pen 1 draws where the mouse draws', test: [['wait', 0.3], ...mouse([[100, 30], [100, 30], [120, 60]]).slice(0, -2), ['mouse', 120, 60, true], ['wait', 0.2], ['is', at(1, 120, 60), 'Pen 1 should be at the mouse.'], ['is', 'ink() > 20', 'There should be a line now.'], ['mouse', 120, 60, false], ['wait', 0.2], ['is', '(window.i = ink(), true)', 'The line should stay.'], ['mouse', 20, 60, false], ['wait', 0.2], ['is', 'Math.abs(ink() - window.i) < 5', 'Without the button nothing should be drawn.']] },
    { medal: 'silver', step: 3, text: 'Three mirrors with minus signs', test: [['wait', 0.3], ['mouse', 100, 70, true], ['wait', 0.3], ['is', at(2, -100, 70) + ' && ' + at(3, 100, -70) + ' && ' + at(4, -100, -70), 'For 100, 70 the pens 2, 3, 4 should be at -100, 70 and 100, -70 and -100, -70.']] },
    { medal: 'gold', step: 4, text: 'All eight pens in their places', test: [['wait', 0.3], ['mouse', 130, 40, true], ['wait', 0.3], ['is', `(() => { const p = [1, 2, 3, 4, 5, 6, 7, 8].map((i) => Math.round(s('Pen ' + i).x) + ',' + Math.round(s('Pen ' + i).y)); return new Set(p).size === 8 && ['40,130', '-40,130', '40,-130', '-40,-130'].every((q) => p.includes(q)) })()`, 'Four pens should have x and y swapped: 40, 130 and its mirrors.']] },
    { medal: 'silver', step: 7, text: 'Thicker lines, and space wipes', test: [['wait', 0.3], ...mouse([[100, 30], [100, 30], [60, 80], [20, 100], [20, 100]]), ['is', '(window.i = ink(), window.i > 50)', 'There should be a picture.'], ['key', 'space', 0.05], ['wait', 0.2], ['is', 'ink() < 5', 'Space should wipe it.'], ...Array.from({ length: 4 }, () => [['key', 'up arrow', 0.05], ['wait', 0.05]]).flat(), ...mouse([[100, 30], [100, 30], [60, 80], [20, 100], [20, 100]]), ['is', 'ink() > window.i * 1.3', 'After 4 times up the same lines should be thicker.']] },
    { medal: 'gold', step: 8, text: 'Keys 1 and 2 draw a picture alone', test: [['wait', 0.3], ['key', '1', 0.05], ['wait', 1], ['is', '(window.i = ink(), window.i > 200)', 'Key 1 should start to draw.'], ['until', 's("Brush").number === 1', 12, 'The picture should come to an end.'], ['key', 'space', 0.05], ['wait', 0.2], ['key', '2', 0.05], ['wait', 1], ['is', 'ink() > 200', 'Key 2 should draw another picture.']] },
  ],
  play: [['wait', 0.3], ['key', '1', 0.05], ['wait', 0.4], ['until', 's("Brush").number === 1', 12, 'flower'], ['key', '2', 0.05], ['wait', 0.4], ['until', 's("Brush").number === 1', 12, 'star'], ['shot'], ['key', 'space', 0.05], ['wait', 0.2], ['key', '2', 0.05], ['wait', 0.4], ['until', 's("Brush").number === 1', 12, 'star'], ['shot'], ['key', 'space', 0.05], ['key', 'up arrow', 0.05], ['wait', 0.1], ['key', 'up arrow', 0.05], ['wait', 0.1], ...mouse(curve((t) => [40 + 110 * t, 20 + 60 * Math.sin(t * 9)])), ['shot'], ['key', 'b', 0.05], ['wait', 0.2], ['shot'], ['flag'], ['wait', 0.3], ['is', 'ink() < 5 && backdrop() === "Dark Glass"', 'flag'], ['shot']],
}
