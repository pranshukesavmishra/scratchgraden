// marks() counts the pixels that differ from the clean stage at the start of the test
const LOOK = `(window.pix = () => { const c = document.getElementById('c'), g = c.getContext('webgl') || c.getContext('webgl2'); g.bindFramebuffer(g.FRAMEBUFFER, null); const d = new Uint8Array(c.width * c.height * 4); g.readPixels(0, 0, c.width, c.height, g.RGBA, g.UNSIGNED_BYTE, d); return d }, window.base = pix(), window.marks = () => { const d = pix(); let n = 0; for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - base[i]) + Math.abs(d[i + 1] - base[i + 1]) + Math.abs(d[i + 2] - base[i + 2]) > 24) n++; return n }, true)`

export default {
  id: 'L2S36', title: 'Shapes with loops', concept: 'One polygon block for every regular shape',
  goals: ['I can work out the turn for any regular polygon with 360 divided by the sides.', 'I can write one block that draws any polygon.', 'I can fill a shape and build bigger pictures from small blocks.'],
  hook: 'Walk around the block and come back facing the way you started. However many corners you took, you turned one full circle: 360 degrees.',
  explain: [
    "A regular **polygon** has equal sides and equal corners. To draw one, repeat two blocks: move one side, turn at the corner. The loop runs once for each side.",
    "All the turns together make one full circle. So each turn is **360 / sides**. A square turns 90, a triangle turns 120, a hexagon turns 60. This is the outside turn, not the angle inside the shape.",
    "Put it in a block with inputs: **polygon (sides) (length)**. Now one definition draws every regular shape. With 36 short sides it even looks like a circle.",
    "To **fill** a shape, draw it many times, each time a little smaller around the same center, until nothing is left. The lines lie side by side and look like solid paint."
  ],
  why: 'Tiles, road signs, screens and 3D game models are all made from polygons, because a computer can draw them quickly.',
  blocks: ['define () with inputs', 'repeat ()', 'turn right () degrees', '() / ()', 'move () steps', 'set pen size to ()', 'repeat until <>'],
  examples: [
    { title: 'Any polygon', code: 'when green flag clicked\nerase all\npen down\npolygon 5 60\npen up\n\ndefine polygon (sides) (length)\nrepeat (sides)\n  move (length) steps\n  turn right ((360) / (sides)) degrees\nend', note: 'Change the 5 to 3 or 8 and the turn follows by itself.' },
    { title: 'Shapes inside shapes', code: 'when green flag clicked\nerase all\nset [side] to 20\npen down\nrepeat 6\n  polygon 4 (side)\n  change [side] by 20\nend\npen up\n\ndefine polygon (sides) (length)\nrepeat (sides)\n  move (length) steps\n  turn right ((360) / (sides)) degrees\nend', note: 'A loop that calls a block with a loop inside is a nested loop.' },
    { title: 'A circle, nearly', code: 'pen down\nrepeat 36\n  move 8 steps\n  turn right 10 degrees\nend\npen up', note: '36 sides are so short that you see a round shape.' }
  ],
  vocab: ['Polygon: a flat shape with straight sides.', 'Regular: all sides equal and all corners equal.', 'Exterior angle: how far you turn at a corner to follow the next side.', 'Fill: to color the inside of a shape.'],
  teach: ['Tape a triangle on the floor. A child walks it and turns at each corner. Ask who thought the turn was 60. Measure it: it is 120.', 'Write the table 3 to 120, 4 to 90, 6 to 60. Let the class find the rule before you say 360 divided by sides.', 'Turn the square script into a block with two inputs. Call it four times with different numbers.', 'Fill a square slowly with refresh on, so all can see the shrinking rings. Then switch to run without screen refresh.'],
  watch: ['The turn is the inside angle, so a triangle with 60 becomes an open zigzag. Use 360 divided by the sides.', 'The repeat number and the number under the division do not match. Use the same input in both places.', 'A filled shape has stripes. The rings are too far apart for the pen size. Shrink by less or use a thicker pen.'],
  ask: ['How far do you turn at each corner of a 10 sided shape? 36 degrees.', 'Why make a block and not copy the loop? One definition draws all shapes, and a fix is made once.', 'When does a polygon look like a circle? When it has many very short sides.'],
  support: 'Give the polygon block with a fixed turn of 90 and let the child replace 90 with 360 / sides.',
  stretch: 'Make a star block. A five pointed star turns 144 degrees at each tip. Find out why 144 works.',
  homework: 'Find four polygons in your home. Write the number of sides and the turn for each one.',
  easy: {
    title: 'Polygon Picker', story: 'Nibs the hatchling draws neon shapes in the night sky. You pick the number of sides.', how: 'Up and down arrows change the sides. Space draws the shape.',
    backdrops: ['Stars'], vars: { sides: 5, angle: 72 }, show: ['sides', 'angle'],
    sprites: [
      { name: 'Nibs', from: 'Hatchling', x: 0, y: -110, size: 80, rot: "don't rotate", sounds: ['Chirp', 'Zoop'], code: `
when green flag clicked
erase all
pen up
set [sides] to 5
set [angle] to 72
go to x: 0 y: -110
set pen color to [#ff4488]
set pen size to 7

when [up arrow] key pressed
if <(sides) < 12> then
  change [sides] by 1
  set [angle] to (round ((360) / (sides)))
  start sound [Zoop]
end

when [down arrow] key pressed
if <(sides) > 3> then
  change [sides] by -1
  set [angle] to (round ((360) / (sides)))
  start sound [Zoop]
end

when [space] key pressed
pen up
go to x: ((-270) / (sides)) y: -110
point in direction 90
change pen [color] by 13
pen down
polygon (sides) ((540) / (sides))
pen up
start sound [Chirp]

define polygon (n) (length)
repeat (n)
  move (length) steps
  turn left ((360) / (n)) degrees
end` }
    ],
    steps: [
      { title: 'Get ready', do: 'On the flag, erase all, lift the pen, set the sides to 5 and choose a pen color and size.' },
      { title: 'Define the polygon', do: 'Make a block with two inputs, n and length. It repeats n times: move, then turn 360 / n.', code: 'define polygon (n) (length)\nrepeat (n)\n  move (length) steps\n  turn left ((360) / (n)) degrees\nend' },
      { title: 'Pick the sides', do: 'Up and down arrows change sides between 3 and 12 and show the angle.' },
      { title: 'Draw on space', do: 'Go to the start with the pen up, face right, put the pen down and call polygon.' },
      { title: 'Keep every shape the same distance around', do: 'Use 540 / sides as the length, so a shape with more sides gets shorter ones.' }
    ],
    play: [['is', LOOK, 'an empty sky'], ['is', 'v("sides") === 5', 'starts with five sides'], ['key', 'space'], ['wait', 1], ['is', '(window.p1 = marks()) > 2500 && Math.abs(s("Nibs").x + 54) < 1 && Math.abs(s("Nibs").y + 110) < 1', 'the shape closes at its start'], ['key', 'down arrow'], ['key', 'down arrow'], ['key', 'down arrow'], ['is', 'v("sides") === 3 && v("angle") === 120', 'never below 3 sides'], ['key', 'space'], ['wait', 1], ['is', 'marks() > window.p1 + 1000', 'draws a triangle too'], ['key', 'up arrow'], ['key', 'space'], ['wait', 1], ['key', 'up arrow'], ['key', 'up arrow'], ['key', 'up arrow'], ['key', 'up arrow'], ['key', 'space'], ['wait', 1], ['shot'], ['flag'], ['is', 'marks() < 1500 && v("sides") === 5', 'resets']]
  },
  tough: {
    title: 'Shape City', story: 'You are the city planner. Every house, tree and sun is built from one filled polygon block, and each press of space plans a new street.', how: 'Space draws a new city. N switches between day and night. Up and down arrows change the number of houses.',
    backdrops: ['Blue Sky 2 '], vars: { houses: 4, night: 0, r: 0, n: 0, wide: 0, polygons: 0 }, lists: { paints: ['#e8604c', '#f2a541', '#4caf7a', '#5b7be0', '#b565d9'] }, show: ['houses', 'polygons'],
    sprites: [
      { name: 'Planner', from: 'Tera', x: 0, y: 0, visible: false, sounds: ['Tada', 'Pop'], code: `
when green flag clicked
hide
set [houses] to 4
set [night] to 0
draw city

when [space] key pressed
draw city
start sound [Tada]

when [n] key pressed
set [night] to ((1) - (night))
draw city

when [up arrow] key pressed
if <(houses) < 6> then
  change [houses] by 1
  draw city
end

when [down arrow] key pressed
if <(houses) > 2> then
  change [houses] by -1
  draw city
end

define draw city :: fast
erase all
set [polygons] to 0
if <(night) = 1> then
  bar 0 0 480 350 [#1d2350]
  shape 30 26 0 at 170 120 [#f4f1c9]
else
  sun 170 115
end
bar 0 -80 480 70 [#6cc067]
set [n] to 0
repeat (houses)
  set [wide] to (pick random 38 to (round ((250) / (houses))))
  house ((((n) + (0.5)) * ((400) / (houses))) - 200) (wide) (item ((((n) + (pick random 0 to 4)) mod 5) + 1) of [paints])
  tree ((((n) + (1)) * ((400) / (houses))) - 200) (pick random 14 to 20)
  change [n] by 1
end
bar 0 -146 480 66 [#5a5f70]
set [n] to 0
repeat 6
  bar (((n) * 85) - 212) -146 34 8 [#f7e27a]
  change [n] by 1
end

define shape (sides) (radius) (tilt) at (cx) (cy) (paint) :: fast
change [polygons] by 1
set pen color to (paint)
set pen size to 4
set [r] to (radius)
repeat until <(r) < 1>
  pen up
  go to x: (cx) y: (cy)
  point in direction (tilt)
  move (r) steps
  point in direction (((tilt) + 90) + ((180) / (sides)))
  pen down
  repeat (sides)
    move (((2) * (r)) * ([sin] of ((180) / (sides)))) steps
    turn right ((360) / (sides)) degrees
  end
  change [r] by -3
end
pen up

define bar (cx) (cy) (w) (h) (paint) :: fast
pen up
set pen color to (paint)
set pen size to 6
go to x: ((cx) - (((w) / 2) - 3)) y: ((cy) - (((h) / 2) - 3))
repeat until <(y position) > ((cy) + (((h) / 2) - 3))>
  pen down
  set x to ((cx) + (((w) / 2) - 3))
  pen up
  set x to ((cx) - (((w) / 2) - 3))
  change y by 2
end

define house (x) (w) (paint) :: fast
shape 4 ((w) * (0.7)) 45 at (x) ((-68) + ((w) / 2)) (paint)
shape 3 ((w) * (0.75)) 0 at (x) ((-68) + ((w) * (1.35))) [#7a4636]
bar (x) (-56) 12 26 [#4a3328]
if <(night) = 1> then
  shape 4 6 45 at (x) ((-68) + ((w) * (0.75))) [#ffe36b]
else
  shape 4 6 45 at (x) ((-68) + ((w) * (0.75))) [#dff3ff]
end

define tree (x) (s) :: fast
bar (x) -62 7 40 [#7a5230]
shape 8 (s) 0 at (x) -28 [#2f8f4e]
shape 6 ((s) * (0.7)) 0 at (x) ((-28) + ((s) * (0.9))) [#3fae62]

define sun (x) (y) :: fast
set pen color to [#ffb62e]
set pen size to 5
repeat 12
  pen up
  go to x: (x) y: (y)
  move 32 steps
  pen down
  move 14 steps
  turn right 30 degrees
end
shape 24 26 0 at (x) (y) [#ffd23f]` },
      { name: 'Car', from: 'Convertible 2', x: -180, y: -138, size: 55, sounds: ['Car Horn'], code: `
when green flag clicked
go to x: -200 y: -138
forever
  change x by 3
  if <(x position) > 225> then
    set x to -225
  end
end

when this sprite clicked
start sound [Car Horn]` }
    ],
    steps: [
      { title: 'Draw a ring', do: 'Make shape with inputs for sides, radius, tilt, center and paint. From the center go out to a corner, turn onto the first side and draw all sides.' },
      { title: 'Fill it', do: 'Repeat the ring with a radius that is 3 smaller each time, until it is under 1.', code: 'repeat until <(r) < 1>\n  change [r] by -3\nend' },
      { title: 'Paint bars', do: 'Make bar for grass, road and doors. It draws lines next to each other, from the bottom to the top.' },
      { title: 'Build a house', do: 'A house is a square with a triangle on top, a door bar and a small square window. All sizes come from the width w.' },
      { title: 'Plant and shine', do: 'A tree is a trunk with two polygons. A sun is a 24 sided shape with 12 rays.' },
      { title: 'Plan the street', do: 'Loop over the houses and share 400 steps between them. Pick a random width and a paint from the list.', code: 'repeat (houses)\n  change [n] by 1\nend' },
      { title: 'Day and night', do: 'N flips night between 0 and 1. At night draw a dark sky and a moon, and light the windows.' }
    ],
    hints: ['Square walls look like a diamond? A 4 sided shape needs a tilt of 45 to stand flat.', 'Stripes in the fill mean the step between rings is bigger than the pen size.', 'Draw from back to front: sky, grass, houses, road. Later paint covers earlier paint.'],
    play: [['is', 'v("houses") === 4 && v("night") === 0', 'four houses by day'], ['is', LOOK, 'day picture'], ['is', 'v("polygons") === 21', 'the city is drawn from polygons'], ['wait', 1.2], ['shot'], ['key', 'up arrow'], ['key', 'up arrow'], ['key', 'up arrow'], ['is', 'v("houses") === 6 && v("polygons") === 31', 'at most six houses'], ['key', 'n'], ['is', 'v("night") === 1 && marks() > 90000', 'night paints the whole sky'], ['key', 'space'], ['is', 'v("polygons") === 31', 'space plans a new city'], ['key', 'n'], ['is', 'v("night") === 0 && marks() < 60000', 'day comes back'], ['flag'], ['is', 'v("houses") === 4 && v("polygons") === 21', 'resets']]
  },
  questions: [
    { l: 1, q: 'How do you find the turn for a regular polygon?', a: ['360 divided by the sides', '180 divided by the sides', 'The sides times 90', '360 minus the sides'], why: 'All the turns together make one full circle.' },
    { l: 1, q: 'What is the turn for a square?', a: ['90 degrees', '45 degrees', '60 degrees', '120 degrees'], why: '360 divided by 4 is 90.' },
    { l: 1, q: 'What makes a polygon regular?', a: ['Equal sides and equal corners', 'It has four sides', 'It is filled with color', 'It has a flat bottom'], why: 'A regular shape is the same all the way around.' },
    { l: 1, q: 'How can you fill a shape with pen lines?', a: ['Draw it smaller and smaller', 'Draw it once more on top', 'Use pen up inside it', 'Change the backdrop'], why: 'Rings that touch each other look like solid color.' },
    { l: 2, q: 'What shape is this?', code: 'pen down\nrepeat 6\n  move 40 steps\n  turn right 60 degrees\nend', a: ['A hexagon', 'A square', 'A triangle', 'A star'], why: 'Six sides with a turn of 60 each: 6 times 60 is 360.' },
    { l: 2, q: 'The sprite starts facing 90. Which direction does it face at the end?', code: 'point in direction 90\nrepeat 5\n  move 30 steps\n  turn right 72 degrees\nend', prove: ['s("Cat").dir'], a: ['90', '72', '162', '18'], why: '5 times 72 is 360, a full circle, so it faces the way it started.' },
    { l: 2, q: 'You want a triangle but get an open zigzag. What is wrong?', code: 'pen down\nrepeat 3\n  move 80 steps\n  turn right 60 degrees\nend', a: ['The turn should be 120', 'It should repeat 6 times', 'The side is too long', 'pen up is missing'], why: '60 is the angle inside. The sprite must turn by 360 / 3, which is 120.' },
    { l: 2, q: 'How long is the whole line that this draws?', code: 'set [total] to 0\nset [sides] to 8\nrepeat (sides)\n  move 25 steps\n  change [total] by 25\n  turn right ((360) / (sides)) degrees\nend', prove: ['v("total")'], a: ['200', '25', '33', '360'], why: '8 sides of 25 make 200.' },
    { l: 2, q: 'What does the outer loop do here?', code: 'repeat 4\n  polygon 3 50\n  turn right 90 degrees\nend\n\ndefine polygon (sides) (length)\nrepeat (sides)\n  move (length) steps\n  turn right ((360) / (sides)) degrees\nend', a: ['Draws 4 triangles in a circle', 'Draws 1 square', 'Draws 3 squares in a row', 'Draws 12 triangles'], why: 'Each pass draws one triangle and turns by a quarter of a circle.' },
    { l: 3, q: 'A block fills with rings that shrink by 5. The pen size is 2. What do you see?', a: ['Stripes with gaps between them', 'A solid shape', 'Only one ring', 'A shape twice as big'], why: 'Lines 2 wide with 5 between them leave 3 empty steps each time.' },
    { l: 3, q: 'How many rings does this fill draw?', code: 'set [r] to 20\nset [rings] to 0\nrepeat until <(r) < 1>\n  change [rings] by 1\n  change [r] by -4\nend', prove: ['v("rings")'], a: ['5', '4', '20', '6'], why: 'r is 20, 16, 12, 8 and 4 at the start of a pass. At 0 the loop ends.' },
    { l: 3, q: 'How many times does the sprite move?', code: 'set [moves] to 0\nset [sides] to 3\nrepeat 3\n  repeat (sides)\n    move 10 steps\n    change [moves] by 1\n  end\n  change [sides] by 1\nend', prove: ['v("moves")'], a: ['12', '9', '6', '27'], why: 'It draws shapes with 3, 4 and 5 sides. 3 plus 4 plus 5 is 12.' },
    { l: 3, q: 'Which call draws the shape that looks most like a circle?', a: ['polygon 40 8', 'polygon 4 80', 'polygon 8 40', 'polygon 3 100'], why: 'Forty very short sides turn only 9 degrees each time, so the edge looks smooth.' },
    { l: 3, q: 'A picture has sky, grass, a house and a door. In which order should the pen draw them?', a: ['Sky, grass, house, door', 'Door, house, grass, sky', 'House, door, sky, grass', 'Any order looks the same'], why: 'Pen paint covers what was there before, so the things in front must come last.' }
  ]
}
