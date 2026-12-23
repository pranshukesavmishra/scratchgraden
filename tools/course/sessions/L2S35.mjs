// marks() counts the pixels that differ from the clean stage at the start of the test
const LOOK = `(window.pix = () => { const c = document.getElementById('c'), g = c.getContext('webgl') || c.getContext('webgl2'); g.bindFramebuffer(g.FRAMEBUFFER, null); const d = new Uint8Array(c.width * c.height * 4); g.readPixels(0, 0, c.width, c.height, g.RGBA, g.UNSIGNED_BYTE, d); return d }, window.base = pix(), window.marks = () => { const d = pix(); let n = 0; for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - base[i]) + Math.abs(d[i + 1] - base[i + 1]) + Math.abs(d[i + 2] - base[i + 2]) > 24) n++; return n }, true)`

export default {
  id: 'L2S35', title: 'Drawing with the pen', concept: 'The pen as a tool the player controls',
  goals: ['I can draw with pen down and move without drawing with pen up.', 'I can change the color and thickness of the pen while a program runs.', 'I can build an eraser and an undo.'],
  hook: 'Every drawing app has a secret. The line you see is only a trail of tiny straight pieces, left behind by something that moves.',
  explain: [
    "Add the **Pen** extension and any sprite can draw. After **pen down**, each move leaves a line behind the middle of the sprite. After **pen up** it moves without a mark. **erase all** cleans every pen mark on the stage.",
    "Pen marks sit on their own layer, above the backdrop and below all the sprites. A sprite cannot rub them out by standing on them, and changing the backdrop does not remove them.",
    "The pen has a color, a size and more. **set pen color to** picks one exact color. **set pen [color] to** a number from 0 to 100 walks around the rainbow, which is handy with a variable.",
    "Scratch has no eraser block. If the paper is white, an eraser is a thick white pen. Scratch has no undo block either. But if you save every point in lists, you can erase all and draw again without the last stroke."
  ],
  why: 'Maps that show your route, signature boxes and art apps all store a trail of points and draw it again when they need to.',
  blocks: ['pen down', 'pen up', 'erase all', 'set pen color to ()', 'set pen size to ()', 'stamp', 'go to [mouse-pointer]'],
  examples: [
    { title: 'Draw only while the button is down', code: 'when green flag clicked\nerase all\nforever\n  go to [mouse-pointer]\n  if <mouse down?> then\n    pen down\n  else\n    pen up\n  end\nend', note: 'The sprite always follows the mouse. The pen decides if it leaves a mark.' },
    { title: 'Rainbow line', code: 'when green flag clicked\nerase all\npen up\ngo to x: -200 y: 0\nset pen size to 12\npen down\nrepeat 50\n  change x by 8\n  change pen [color] by 2\nend', note: 'Each short piece gets the next color.' },
    { title: 'An eraser for white paper', code: 'set pen color to [#ffffff]\nset pen size to 25\npen down', note: 'It paints white over the old line. On a colored backdrop you would see the white.' }
  ],
  vocab: ['Pen layer: the sheet that holds pen marks, between the backdrop and the sprites.', 'Stroke: one line from pen down to pen up.', 'Stamp: a picture of the sprite printed on the pen layer.', 'Undo: to go back one step.'],
  teach: ['Tie a marker to a string and drag it over paper. Lift it and drag again. Name the two states: pen down and pen up.', 'Draw with the mouse. Then change the backdrop and hide the sprite. The drawing stays. Ask where it lives.', 'Draw a line, then use a thick white pen on the white paper. Do the same on a blue backdrop and discuss.', 'Show the lists growing while a line is drawn. Ask how you could draw the picture again from the lists.'],
  watch: ['A line runs across the picture to the start point. The sprite moved while the pen was still down. Lift the pen before go to.', 'After an eraser, the colors look white or pale. set pen [color] keeps the old saturation, so set saturation and brightness back to 100.', 'The drawing from the last run is still there. erase all must run on the green flag.'],
  ask: ['Where are pen marks drawn? On a layer above the backdrop and below the sprites.', 'How do you jump to a new place without a line? Pen up, move, pen down.', 'Why save the points in lists? So that the drawing can be made again without the last part.'],
  support: 'Start with one color and one size. Add one tool at a time and test it before the next.',
  stretch: 'Add a mirror tool: a second point with the opposite x is drawn at the same time.',
  homework: 'Draw your first name with the pen, using go to blocks, pen up and pen down. No mouse allowed.',
  easy: {
    title: 'Mouse Painter', story: 'A small mouse has paint on its feet. It runs where your mouse goes and paints while you hold the button.', how: 'Hold the mouse button to paint. Click a potion for a new color. Up and down arrows change the thickness. Space cleans the page.',
    backdrops: ['Blue Sky 2 '], vars: { paint: '#33aa55', thick: 8 }, show: ['thick'],
    sprites: [
      { name: 'Green', from: 'Potion', x: -80, y: -150, size: 120, costume: 'potion-a', code: `
when this sprite clicked
set [paint] to [#33aa55]
start sound [Magic Spell]` },
      { name: 'Blue', from: 'Potion', x: 0, y: -150, size: 120, costume: 'potion-b', code: `
when this sprite clicked
set [paint] to [#3388ee]
start sound [Magic Spell]` },
      { name: 'Purple', from: 'Potion', x: 80, y: -150, size: 120, costume: 'potion-c', code: `
when this sprite clicked
set [paint] to [#8844cc]
start sound [Magic Spell]` },
      { name: 'Mouse', from: 'Mouse1', x: 0, y: 0, size: 40, rot: 'left-right', sounds: ['Squeaks'], code: `
when green flag clicked
pen up
erase all
set [paint] to [#33aa55]
set [thick] to 8
forever
  go to [mouse-pointer]
  if <<mouse down?> and <(y position) > -110>> then
    set pen color to (paint)
    set pen size to (thick)
    pen down
  else
    pen up
  end
end

when [up arrow] key pressed
if <(thick) < 30> then
  change [thick] by 2
end

when [down arrow] key pressed
if <(thick) > 2> then
  change [thick] by -2
end

when [space] key pressed
erase all
start sound [Squeaks]` }
    ],
    steps: [
      { title: 'Follow', do: 'Lift the pen and erase all on the flag. Then make the mouse go to the mouse-pointer for ever.' },
      { title: 'Paint on demand', do: 'If the button is down, put the pen down. If not, lift it.', code: 'if <mouse down?> then\n  pen down\nelse\n  pen up\nend' },
      { title: 'Use variables for the pen', do: 'Set the pen color to paint and the pen size to thick before the pen goes down.' },
      { title: 'Fill the potions', do: 'Each potion sets paint to its own color when it is clicked. Keep the pen up near the potions.' },
      { title: 'Add the keys', do: 'Arrows change thick between 2 and 30. Space cleans the page.' }
    ],
    play: [['is', LOOK, 'a clean page'], ['mouse', -150, 80], ['is', 's("Mouse").x === -150 && marks() < 2500', 'follows without a mark'], ['mouse', -150, 80, true], ['mouse', -60, -20, true], ['mouse', 30, 90, true], ['mouse', 130, -10, true], ['is', '(window.i1 = marks()) > 3000', 'paints while the button is down'], ['release'], ['mouse', 150, 60], ['is', 'marks() < window.i1 + 1200', 'stops when the button is up'], ['click', 'Purple'], ['is', 'v("paint") === "#8844cc"', 'a potion changes the color'], ['set', 'thick', 22], ['mouse', -170, -60], ['mouse', -170, -60, true], ['mouse', 0, -80, true], ['mouse', 170, -50, true], ['release'], ['is', 'marks() > window.i1 + 5000', 'thicker line'], ['shot'], ['key', 'space'], ['is', 'marks() < 2500', 'space cleans the page']]
  },
  tough: {
    title: 'Etch Pad', story: 'A round drawing pad with real tools. You steer the star with the arrow keys, and every stroke is remembered so it can be undone.', how: 'Arrows move. Hold space to use the tool. 1 pen, 2 eraser, 3 star stamp. W and S change the thickness, C the color. Z undoes, X clears.',
    backdrops: ['Light'], vars: { tool: 1, ink: 0, thick: 6, drawing: 0, new: 0, row: 0 }, lists: { xs: [], ys: [], tools: [], inks: [], thicks: [], starts: [] }, show: ['thick'],
    sprites: [
      { name: 'Pen tool', from: 'Pencil', x: -205, y: 110, size: 40, code: `
when green flag clicked
forever
  if <(tool) = 1> then
    set [ghost] effect to 0
    set size to 50 %
  else
    set [ghost] effect to 60
    set size to 35 %
  end
end

when this sprite clicked
set [tool] to 1` },
      { name: 'Eraser tool', from: 'Broom', x: -205, y: 40, size: 25, dir: 45, code: `
when green flag clicked
forever
  if <(tool) = 2> then
    set [ghost] effect to 0
    set size to 27 %
  else
    set [ghost] effect to 60
    set size to 20 %
  end
end

when this sprite clicked
set [tool] to 2` },
      { name: 'Stamp tool', from: 'Star', x: -205, y: -30, size: 100, code: `
when green flag clicked
forever
  if <(tool) = 3> then
    set [ghost] effect to 0
    set size to 120 %
  else
    set [ghost] effect to 60
    set size to 80 %
  end
end

when this sprite clicked
set [tool] to 3` },
      { name: 'Undo', from: 'Arrow1', x: 205, y: 40, size: 80, costume: 'arrow1-b', sounds: ['Whiz'], code: `
when this sprite clicked
start sound [Whiz]
broadcast [undo]` },
      { name: 'Clear', from: 'Button5', x: 205, y: -40, size: 70, costume: 'button5-b', sounds: ['Rip'], code: `
when this sprite clicked
start sound [Rip]
broadcast [clear]` },
      { name: 'Tip', from: 'Star', x: 0, y: 0, size: 45, code: `
when green flag clicked
pen up
go to x: 0 y: 0
set [tool] to 1
set [ink] to 60
set [thick] to 6
set [drawing] to 0
broadcast [clear]
forever
  steer
  if <key [space] pressed?> then
    if <(drawing) = 0> then
      set [drawing] to 1
      save point 1
      draw row (length of [xs])
    else
      if <<not <(tool) = 3>> and <not <<(x position) = (item (length of [xs]) of [xs])> and <(y position) = (item (length of [ys]) of [ys])>>>> then
        save point 0
        draw row (length of [xs])
      end
    end
  else
    set [drawing] to 0
    pen up
  end
  set [color] effect to (((ink) - 17) * 2)
end

define steer
if <key [right arrow] pressed?> then
  change x by 4
end
if <key [left arrow] pressed?> then
  change x by -4
end
if <key [up arrow] pressed?> then
  change y by 4
end
if <key [down arrow] pressed?> then
  change y by -4
end
if <([sqrt] of (((x position) * (x position)) + ((y position) * (y position)))) > 124> then
  go to x: ((x position) * (0.96)) y: ((y position) * (0.96))
end

define save point (first)
add (x position) to [xs]
add (y position) to [ys]
add (tool) to [tools]
add (ink) to [inks]
add (thick) to [thicks]
add (first) to [starts]

define draw row (n) :: fast
if <(item (n) of [starts]) = 1> then
  pen up
end
go to x: (item (n) of [xs]) y: (item (n) of [ys])
if <(item (n) of [tools]) = 3> then
  set [color] effect to (((item (n) of [inks]) - 17) * 2)
  stamp
else
  set pen color to [#ff0000]
  set pen [color] to (item (n) of [inks])
  set pen size to (item (n) of [thicks])
  if <(item (n) of [tools]) = 2> then
    set pen color to [#ffffff]
    set pen size to ((item (n) of [thicks]) * 3)
  end
  pen down
end

define draw all again :: fast
pen up
erase all
set [row] to 0
repeat (length of [xs])
  change [row] by 1
  draw row (row)
end
pen up

when I receive [undo]
drop last stroke
draw all again

define drop last stroke :: fast
set [new] to 0
repeat until <<(new) = 1> or <(length of [xs]) = 0>>
  set [new] to (item (length of [starts]) of [starts])
  delete [last] of [xs]
  delete [last] of [ys]
  delete [last] of [tools]
  delete [last] of [inks]
  delete [last] of [thicks]
  delete [last] of [starts]
end

when I receive [clear]
delete all of [xs]
delete all of [ys]
delete all of [tools]
delete all of [inks]
delete all of [thicks]
delete all of [starts]
erase all

when [z] key pressed
broadcast [undo]

when [x] key pressed
broadcast [clear]

when [1] key pressed
set [tool] to 1

when [2] key pressed
set [tool] to 2

when [3] key pressed
set [tool] to 3

when [w] key pressed
if <(thick) < 20> then
  change [thick] by 2
end

when [s] key pressed
if <(thick) > 2> then
  change [thick] by -2
end

when [c] key pressed
set [ink] to (((ink) + 12) mod 100)` }
    ],
    steps: [
      { title: 'Steer the star', do: 'Make a block called steer for the four arrows. If the star is more than 124 from the center, pull it back in.' },
      { title: 'Save every point', do: 'Make save point. It adds the place, the tool, the ink and the thickness to six lists. The input first is 1 at the start of a stroke.', code: 'define save point (first)\nadd (x position) to [xs]\nadd (first) to [starts]' },
      { title: 'Draw from the lists', do: 'Make draw row. It reads row n, sets up the pen, goes there and puts the pen down. The eraser is a wide white pen.' },
      { title: 'Use the tool', do: 'When space goes down, save a first point and draw it. While it stays down, save a point each time the star moves.' },
      { title: 'Stamp', do: 'Tool 3 prints the star in the current color, once for each press.' },
      { title: 'Undo', do: 'Delete rows from the end until you have deleted one that started a stroke. Do this in a block that runs without screen refresh, then draw every row again.', code: 'repeat until <(new) = 1>\n  set [new] to (item (length of [starts]) of [starts])\n  delete [last] of [starts]\nend' },
      { title: 'Finish the tool bar', do: 'The tool pictures fade when they are not in use. Add keys for color, thickness and clear.' }
    ],
    hints: ['Lines join two strokes? The pen must go up before the star goes to a row that starts a stroke.', 'All six lists must lose a row together. If one is forgotten, the colors slide to the wrong lines.', 'To see what is stored, show the list xs while you draw.'],
    play: [['is', LOOK, 'a clean pad'], ['is', 'l("xs").length === 0 && v("tool") === 1', 'starts empty'], ['down', 'space'], ['key', 'right arrow', 0.8], ['key', 'up arrow', 0.7], ['up', 'space'], ['wait', 0.1], ['is', '(window.n1 = l("xs").length) > 20 && (window.k1 = marks()) > 900', 'a stroke is drawn and saved'], ['is', 'l("starts").filter((q) => q == 1).length === 1', 'one stroke has one start'], ['key', 'left arrow', 1.3], ['is', 'Math.abs(marks() - window.k1) < 400', 'moving with the pen up leaves no mark'], ['key', 'c'], ['key', 'c'], ['set', 'thick', 14], ['down', 'space'], ['key', 'left arrow', 0.4], ['key', 'down arrow', 1.4], ['key', 'right arrow', 1], ['up', 'space'], ['wait', 0.1], ['is', 'marks() > window.k1 + 2500', 'a second thicker stroke'], ['key', '3'], ['key', 'up arrow', 0.5], ['key', 'c'], ['key', 'space'], ['is', 'l("tools").at(-1) == 3', 'stamp is saved'], ['is', '(window.k2 = marks()) > 0', 'one star'], ['key', 'right arrow', 0.5], ['key', 'c'], ['key', 'space'], ['is', 'marks() > window.k2 + 150', 'a second star is printed'], ['shot'], ['key', 'z'], ['is', 'l("tools").filter((q) => q == 3).length === 1', 'undo removes only the last star'], ['key', 'z'], ['key', 'z'], ['key', '1'], ['is', 'l("xs").length === window.n1 && marks() < window.k2 - 2500', 'undo removes a whole stroke'], ['click', 'Clear'], ['is', 'marks() < 1500 && l("xs").length === 0', 'clear empties the pad'], ['key', 'z'], ['is', 'l("xs").length === 0', 'undo on an empty pad is safe'], ['flag'], ['is', 'v("tool") === 1 && v("thick") === 6 && l("xs").length === 0', 'resets']]
  },
  questions: [
    { l: 1, q: 'What does pen up do?', a: ['Lets the sprite move without drawing', 'Moves the sprite to the top', 'Makes the line thicker', 'Rubs out the last line'], why: 'The pen is lifted off the paper, so moves leave no mark.' },
    { l: 1, q: 'Which block cleans all pen marks?', a: ['erase all', 'clear graphic effects', 'hide', 'pen up'], why: 'Only erase all empties the pen layer.' },
    { l: 1, q: 'Where do pen marks sit?', a: ['Above the backdrop, below the sprites', 'Above all the sprites', 'Inside the costume', 'Behind the backdrop'], why: 'That is why a sprite covers a line but the backdrop does not.' },
    { l: 1, q: 'What does the stamp block do?', a: ['Prints a picture of the sprite', 'Makes a clone that can move', 'Plays a stamping sound', 'Saves the project'], why: 'A stamp is only a picture on the pen layer. It has no scripts.' },
    { l: 2, q: 'How many separate lines does this draw?', code: 'erase all\nrepeat 3\n  pen down\n  move 20 steps\n  pen up\n  move 20 steps\nend', a: ['3', '6', '1', '120'], why: 'Each pass draws one line, then leaves a gap.' },
    { l: 2, q: 'The stage is empty and the sprite is at the center. What does this leave on the stage?', code: 'pen up\nmove 100 steps\npen down\npen up', a: ['One dot at x 100', 'A line 100 long', 'A line back to the center', 'Nothing at all'], why: 'pen down makes a dot where the sprite is, even if it does not move.' },
    { l: 2, q: 'A strange line runs from the last drawing to the new start. Which block is missing?', code: 'pen down\nrepeat 4\n  move 50 steps\n  turn right 90 degrees\nend\ngo to x: 100 y: 100', a: ['pen up before go to', 'erase all after go to', 'hide before pen down', 'wait 1 seconds at the end'], why: 'The pen is still down, so go to draws a line all the way.' },
    { l: 2, q: 'How big is the pen after this runs?', code: 'set pen size to 4\nset [thick] to 4\nrepeat 3\n  change [thick] by 5\n  set pen size to (thick)\nend', prove: ['v("thick")'], a: ['19', '9', '15', '12'], why: '4 plus three times 5 is 19.' },
    { l: 2, q: 'You draw, then switch to another backdrop. What happens to the drawing?', a: ['It stays on the stage', 'It disappears', 'It moves to the old backdrop', 'It turns white'], why: 'The pen layer does not belong to a backdrop.' },
    { l: 3, q: 'Why does a white pen fail as an eraser on a blue sky?', a: ['It covers the line with white, not with sky', 'A white pen cannot draw on blue', 'Pen marks cannot cover other marks', 'It rubs out the backdrop too'], why: 'The pen only adds paint. Nothing is taken away, so you see a white patch.' },
    { l: 3, q: 'starts holds a 1 for each first point of a stroke. How many strokes were drawn?', code: 'delete all of [starts]\nadd 1 to [starts]\nadd 0 to [starts]\nadd 0 to [starts]\nadd 1 to [starts]\nadd 0 to [starts]\nset [strokes] to 0\nset [n] to 0\nrepeat (length of [starts])\n  change [n] by 1\n  change [strokes] by (item (n) of [starts])\nend', prove: ['v("strokes")'], a: ['2', '5', '3', '1'], why: 'Adding all the items counts the ones, and there are two of them.' },
    { l: 3, q: 'How many points are left after this undo?', code: 'delete all of [starts]\nadd 1 to [starts]\nadd 0 to [starts]\nadd 1 to [starts]\nadd 0 to [starts]\nadd 0 to [starts]\nset [new] to 0\nrepeat until <(new) = 1>\n  set [new] to (item (length of [starts]) of [starts])\n  delete [last] of [starts]\nend\nset [left] to (length of [starts])', prove: ['v("left")'], a: ['2', '4', '3', '0'], why: 'It deletes 0, 0 and then the 1 that began the last stroke. The first two points stay.' },
    { l: 3, q: 'After using a white eraser, set pen [color] to 60 still draws white. Why?', a: ['White has no saturation left', 'The color number is too big', 'The pen is still up', 'The eraser is a sprite'], why: 'The color number only turns the hue. Set saturation back to 100, or pick a full color first.' },
    { l: 3, q: 'Which plan gives a true undo of the last stroke?', a: ['Save all points, then draw all but the last stroke', 'Use erase all and start from the beginning', 'Draw the last stroke again in black', 'Move the sprite back with the pen down'], why: 'Pen marks cannot be removed one by one, so the picture is made again from the saved data.' }
  ]
}
