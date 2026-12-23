// marks() counts the pixels that differ from the clean stage at the start of the test
const LOOK = `(window.pix = () => { const c = document.getElementById('c'), g = c.getContext('webgl') || c.getContext('webgl2'); g.bindFramebuffer(g.FRAMEBUFFER, null); const d = new Uint8Array(c.width * c.height * 4); g.readPixels(0, 0, c.width, c.height, g.RGBA, g.UNSIGNED_BYTE, d); return d }, window.base = pix(), window.marks = () => { const d = pix(); let n = 0; for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - base[i]) + Math.abs(d[i + 1] - base[i + 1]) + Math.abs(d[i + 2] - base[i + 2]) > 24) n++; return n }, true)`

export default {
  id: 'L2S37', title: 'Geometric art', concept: 'Patterns from turning and repeating one motif',
  goals: ['I can turn one shape around a point to make a rose pattern.', 'I can cover the stage with tiles by using two nested loops.', 'I can choose colors with a rule that uses mod.'],
  hook: 'Look at a tiled floor in an old palace. It seems wildly complicated. Then you find the one small tile that was copied hundreds of times.',
  explain: [
    "A **motif** is one small shape. Draw it, turn a little, draw it again. If you make n copies, turn **360 / n** each time and the pattern closes into a **rose**.",
    "Color can follow the same idea. The pen color goes from 0 to 100, so add 100 / n for each copy. The colors then run exactly once around the rainbow.",
    "A **tiling** needs a grid. The outer loop goes through the rows, the inner loop through the columns, and the motif is drawn once per pass of the inner loop. Eight columns and seven rows make 56 tiles from one motif.",
    "A color rule gives each tile a number. Try **(column + row) mod 3**. It gives 0, 1, 2, 0, 1, 2 along each row and shifts by one in the next, so diagonal stripes appear by themselves."
  ],
  why: 'Fabric printers, floor designers and game artists build huge patterns this way, from one tile and one rule.',
  blocks: ['repeat ()', 'turn right () degrees', '() mod ()', 'change pen color by ()', 'define () with inputs', 'item () of []', '() / ()'],
  examples: [
    { title: 'A rose of squares', code: 'when green flag clicked\nerase all\npen down\nrepeat 12\n  repeat 4\n    move 80 steps\n    turn right 90 degrees\n  end\n  turn right 30 degrees\n  change pen [color] by 8\nend\npen up', note: '12 copies and 360 / 12 = 30 degrees between them.' },
    { title: 'A grid of dots', code: 'when green flag clicked\nerase all\nset pen size to 20\nset [row] to 0\nrepeat 5\n  set [column] to 0\n  repeat 8\n    pen up\n    go to x: (((column) * 50) - 175) y: (((row) * 50) - 100)\n    pen down\n    change [column] by 1\n  end\n  change [row] by 1\nend\npen up', note: 'column starts again at 0 for every new row.' },
    { title: 'Two colors like a game board', code: 'if <(((column) + (row)) mod 2) = 0> then\n  set pen color to [#222244]\nelse\n  set pen color to [#ffcc55]\nend', note: 'Neighbors always differ by 1, so they never share a color.' }
  ],
  vocab: ['Motif: the small shape that is repeated.', 'Rotation: turning a shape around one point.', 'Tiling: covering an area with copies and no gaps.', 'Color rule: a sum that decides the color from the place.'],
  teach: ['Cut a paper square and trace it, turn it, trace it again around one pin. Count the copies until it closes.', 'Change 12 copies to 10 but leave the turn at 30. The rose does not close. Let the class fix it with 360 divided by copies.', 'Write row and column numbers on a grid on the board. Fill in the sums, then mod 3. Color them and find the diagonals.', 'Swap only the motif block in the tiling. The loops stay the same and a new floor appears.'],
  watch: ['column is set to 0 once before both loops, so only the first row is drawn. It must be reset inside the outer loop.', 'The motif leaves the sprite turned, so each tile starts crooked. Point in direction 90 at the start of every tile.', 'The color rule uses item 0 of a list, which is empty. Add 1 after mod, because lists start at 1.'],
  ask: ['How far do you turn between 9 copies? 40 degrees.', 'What does (column + row) mod 2 give? 0 and 1 in turn, like a checkerboard.', 'What must change to get a new floor? Only the motif block, not the loops.'],
  support: 'Draw one single tile until it is right. Only then put it inside the two loops.',
  stretch: 'Turn every second tile by 90 degrees and see how a simple curve becomes a long winding path.',
  homework: 'Take a photo or make a sketch of a pattern at home and circle the smallest part that repeats.',
  easy: {
    title: 'Rose Window', story: 'A plain brick wall needs a round stained glass window. A wand draws one square again and again, turning a little each time.', how: 'Up and down arrows choose how many copies. Space draws the window.',
    backdrops: ['Wall 1'], vars: { copies: 12, turn: 30 }, show: ['copies', 'turn'],
    sprites: [
      { name: 'Wand', from: 'Wand', x: 0, y: 20, size: 70, rot: "don't rotate", sounds: ['Fairydust'], code: `
when green flag clicked
set [copies] to 12
set [turn] to 30
draw window

when [space] key pressed
draw window

when [up arrow] key pressed
if <(copies) < 24> then
  change [copies] by 2
  set [turn] to ((360) / (copies))
end

when [down arrow] key pressed
if <(copies) > 4> then
  change [copies] by -2
  set [turn] to ((360) / (copies))
end

define draw window
erase all
pen up
go to x: 0 y: 20
set pen color to [#171a3a]
set pen size to 280
pen down
pen up
set pen color to [#ff5566]
set pen size to 3
point in direction 0
start sound [Fairydust]
pen down
repeat (copies)
  petal 90
  turn right (turn) degrees
  change pen [color] by ((100) / (copies))
end
pen up

define petal (side)
repeat 4
  move (side) steps
  turn right 90 degrees
end` }
    ],
    steps: [
      { title: 'Draw one petal', do: 'Make a block called petal with the input side. It draws one square and ends where it began.' },
      { title: 'Paint the glass', do: 'Set the pen very thick and make one dot. That is the dark round window.', code: 'set pen size to 280\npen down\npen up' },
      { title: 'Turn and repeat', do: 'Repeat for the number of copies: draw a petal, then turn right by turn.' },
      { title: 'Run through the rainbow', do: 'After each petal, change the pen color by 100 divided by copies.' },
      { title: 'Choose the copies', do: 'Up and down arrows change copies by 2. Work out turn again each time.', code: 'set [turn] to ((360) / (copies))' }
    ],
    play: [['wait', 3], ['is', LOOK, 'the first window is ready'], ['is', 's("Wand").dir === 0 || Math.abs(s("Wand").dir) < 0.01', 'the rose closes: 12 turns of 30 are a full circle'], ['key', 'up arrow'], ['is', 'v("copies") === 14', 'arrow adds copies'], ['key', 'up arrow'], ['is', 'v("copies") === 16 && v("turn") === 22.5', 'the turn follows the copies'], ['key', 'space'], ['wait', 3.5], ['is', 'marks() > 1500', 'a new pattern is drawn'], ['shot'], ['set', 'copies', 4], ['key', 'down arrow'], ['is', 'v("copies") === 4', 'never below 4'], ['flag'], ['is', 'v("copies") === 12', 'resets']]
  },
  tough: {
    title: 'Tile Studio', story: 'Monet designs floors. Pick one of three tiles, then change the color rule and watch the whole floor turn into something new.', how: 'Keys 1, 2 and 3 choose the tile. Up and down arrows change the number in the color rule. T turns every second tile. Space picks new colors.',
    backdrops: ['Room 2'], vars: { design: 1, rule: 2, twist: 0, tiles: 0, row: 0, column: 0, shift: 0, k: 0 }, lists: { paints: ['#e4572e', '#17bebb', '#ffc914', '#2e4057', '#76b041', '#a23b72'] }, show: ['design', 'rule', 'tiles'],
    sprites: [
      { name: 'Tiler', from: 'Ball', x: 0, y: 0, size: 20, visible: false, code: `
when green flag clicked
hide
set [design] to 1
set [rule] to 2
set [twist] to 0
set [shift] to 0
lay floor

when [1] key pressed
set [design] to 1
lay floor

when [2] key pressed
set [design] to 2
lay floor

when [3] key pressed
set [design] to 3
lay floor

when [up arrow] key pressed
if <(rule) < 6> then
  change [rule] by 1
  lay floor
end

when [down arrow] key pressed
if <(rule) > 1> then
  change [rule] by -1
  lay floor
end

when [t] key pressed
set [twist] to ((1) - (twist))
lay floor

when [space] key pressed
set [shift] to (((shift) + 1) mod 6)
lay floor

define lay floor :: fast
erase all
set [tiles] to 0
set [row] to 0
repeat 7
  set [column] to 0
  repeat 8
    ground (((column) * 46) - 207) (((row) * 46) - 138)
    point in direction 90
    if <<(twist) = 1> and <(((column) + (row)) mod 2) = 1>> then
      turn right 90 degrees
    end
    if <(design) = 1> then
      fan
    end
    if <(design) = 2> then
      diamonds
    end
    if <(design) = 3> then
      pinwheel
    end
    change [tiles] by 1
    change [column] by 1
  end
  change [row] by 1
end
pen up
broadcast [floor ready]

define ground (cx) (cy) :: fast
pen up
set pen color to (item ((((((column) + (row)) mod (rule)) + (shift)) mod 6) + 1) of [paints])
set pen size to 8
go to x: ((cx) - 19) y: ((cy) - 19)
set [k] to 0
repeat 7
  pen down
  change x by 38
  pen up
  change x by -38
  change y by 6.3
end
go to x: (cx) y: (cy)
set pen color to [#fff8e7]
set pen size to 3

define fan :: fast
move -21 steps
turn left 90 degrees
move -21 steps
set [k] to 0
repeat 7
  pen down
  move 40 steps
  pen up
  move -40 steps
  turn right 15 degrees
end

define diamonds :: fast
set [k] to 28
repeat 3
  pen up
  move (k) steps
  pen down
  turn left 135 degrees
  repeat 4
    move ((k) * (1.414)) steps
    turn left 90 degrees
  end
  turn right 135 degrees
  pen up
  move ((0) - (k)) steps
  change [k] by -9
end

define pinwheel :: fast
repeat 4
  pen down
  move 21 steps
  turn right 90 degrees
  move 21 steps
  turn right 135 degrees
  move 29.7 steps
  turn right 135 degrees
  turn right 90 degrees
end
pen up` },
      { name: 'Monet', from: 'Monet', x: 195, y: -75, size: 75, sounds: ['Pop'], code: `
when green flag clicked
go to x: 195 y: -75

when I receive [floor ready]
start sound [Pop]
next costume
if <(rule) = 1> then
  say [One color only]
else
  say (join (rule) [ colors take turns])
end

when this sprite clicked
say [Sum of row and column, then mod!]` }
    ],
    steps: [
      { title: 'Two loops, one grid', do: 'Make lay floor. The outer loop runs 7 rows, the inner loop 8 columns. Count the tiles as you go.', code: 'repeat 7\n  set [column] to 0\n  repeat 8\n    change [column] by 1\n  end\n  change [row] by 1\nend' },
      { title: 'Paint the ground', do: 'Make ground with the center of the tile as inputs. It paints a square and goes back to the center.' },
      { title: 'Write the color rule', do: 'Add column and row, take mod rule, and use the answer plus 1 to pick a paint from the list.' },
      { title: 'Design the fan', do: 'Go to a corner and draw 7 rays with 15 degrees between them.' },
      { title: 'Design the diamonds and the pinwheel', do: 'Diamonds are three squares, each 9 smaller, around the center. The pinwheel is four triangles that turn 90 degrees.' },
      { title: 'Choose by keys', do: 'Keys 1, 2 and 3 set design and lay the floor again. The arrows change rule between 1 and 6.' },
      { title: 'Twist', do: 'When twist is on, turn right 90 before the motif on every second tile.' }
    ],
    hints: ['Every motif must start from the center and face the same way. Point in direction 90 before each tile.', 'If one paint never shows, look at your sum. mod 3 gives 0, 1 and 2, so add 1 for the list.', 'Test one tile first: change both repeat numbers to 1.'],
    play: [['is', 'v("tiles") === 56 && v("design") === 1 && v("rule") === 2', '56 tiles are laid'], ['is', LOOK, 'first floor'], ['wait', 0.2], ['key', '2'], ['is', 'v("design") === 2 && marks() > 9000', 'key 2 lays another tile'], ['key', '3'], ['key', 'up arrow'], ['key', 'up arrow'], ['is', 'v("rule") === 4 && s("Monet").saying.startsWith("4 colors")', 'the rule changes'], ['key', '2'], ['shot'], ['set', 'rule', 6], ['key', 'up arrow'], ['is', 'v("rule") === 6', 'at most six colors'], ['set', 'rule', 1], ['key', 'down arrow'], ['is', 'v("rule") === 1', 'never mod 0'], ['key', '1'], ['is', LOOK, 'fans'], ['key', 't'], ['is', 'v("twist") === 1 && marks() > 3000', 'twist turns every second tile'], ['key', 'space'], ['is', 'v("shift") === 1 && marks() > 60000', 'space changes the paints'], ['flag'], ['is', 'v("rule") === 2 && v("twist") === 0 && v("tiles") === 56', 'resets']]
  },
  questions: [
    { l: 1, q: 'What is a motif?', a: ['The small shape that is repeated', 'The color of the background', 'The number of rows', 'A sound for each tile'], why: 'A whole pattern can grow from one motif.' },
    { l: 1, q: 'How do you find the turn between n copies in a rose?', a: ['360 / n', 'n / 360', '90 * n', '180 - n'], why: 'All the turns together must make one full circle.' },
    { l: 1, q: 'Which loops lay a grid of tiles?', a: ['A loop inside another loop', 'One forever loop', 'Two loops one after the other', 'A repeat until with no body'], why: 'The inner loop makes one row, and the outer loop repeats rows.' },
    { l: 1, q: 'What does tiling mean?', a: ['Covering an area with no gaps', 'Turning a shape around a point', 'Making a shape bigger', 'Drawing a single line'], why: 'Tiles sit side by side like a floor.' },
    { l: 2, q: 'How many squares does this draw?', code: 'set [squares] to 0\nrepeat 5\n  repeat 3\n    change [squares] by 1\n  end\nend', prove: ['v("squares")'], a: ['15', '8', '5', '3'], why: 'The inner loop makes 3 on each of 5 passes.' },
    { l: 2, q: 'How far should each copy turn so that 8 petals close up?', code: 'repeat 8\n  petal 60\n  turn right (turn) degrees\nend\n\ndefine petal (side)\nmove (side) steps\nmove ((0) - (side)) steps', a: ['45 degrees', '60 degrees', '8 degrees', '90 degrees'], why: '360 divided by 8 is 45.' },
    { l: 2, q: 'The tile is in column 5, row 3. Which paint number does it use?', code: 'set [column] to 5\nset [row] to 3\nset [paint] to ((((column) + (row)) mod 3) + 1)', prove: ['v("paint")'], a: ['3', '2', '8', '0'], why: '5 plus 3 is 8, 8 mod 3 is 2, and plus 1 gives 3.' },
    { l: 2, q: 'What does the floor look like with this color rule?', code: 'set [paint] to (((column) mod 2) + 1)', a: ['Stripes from top to bottom', 'A checkerboard', 'Stripes from left to right', 'Only one color'], why: 'The row is not in the sum, so every tile in a column has the same color.' },
    { l: 2, q: 'The rainbow should run once around 20 copies. How much must the pen color change each time?', a: ['5', '20', '100', '18'], why: 'The pen color scale is 100 long, and 100 / 20 is 5.' },
    { l: 3, q: 'Only one row of tiles appears. What is wrong?', code: 'set [row] to 0\nset [column] to 0\nrepeat 4\n  repeat 6\n    go to x: ((column) * 40) y: ((row) * 40)\n    stamp\n    change [column] by 1\n  end\n  change [row] by 1\nend', a: ['column is not reset for each row', 'row is changed in the wrong loop', 'The stamp block is in the wrong loop', 'There are too few columns'], why: 'column keeps growing, so later rows are drawn far off to the right.' },
    { l: 3, q: 'How many tiles get paint 1 in this row of 7?', code: 'set [ones] to 0\nset [column] to 0\nrepeat 7\n  if <((column) mod 3) = 0> then\n    change [ones] by 1\n  end\n  change [column] by 1\nend', prove: ['v("ones")'], a: ['3', '2', '7', '4'], why: 'Columns 0, 3 and 6 give 0 when you take mod 3.' },
    { l: 3, q: 'The colors come from a list, but some tiles have no color. What is the best fix?', code: 'set pen color to (item (((column) + (row)) mod 4) of [paints])', a: ['Add 1 after the mod', 'Use mod 5 in place of mod 4', 'Start the column at 1', 'Delete one paint from the list'], why: 'mod 4 gives 0 to 3, and a list has no item 0.' },
    { l: 3, q: 'Each tile is a bit more crooked than the one before. What should you add?', a: ['Point in direction 90 before each tile', 'A longer wait after each tile', 'erase all inside the inner loop', 'A bigger pen size for each tile'], why: 'The motif leaves the sprite turned, so set the direction before you draw the next one.' },
    { l: 3, q: 'What does the sprite say?', code: 'set [line] to []\nset [column] to 0\nrepeat 6\n  set [line] to (join (line) (((column) + 1) mod 3))\n  change [column] by 1\nend\nsay (line)', prove: ['s("Cat").saying'], a: ['120120', '012012', '123123', '111222'], why: 'The sums are 1 to 6. Taking mod 3 gives 1, 2, 0, 1, 2, 0.' }
  ]
}
