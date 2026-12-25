import { C, lite, dark, pic } from '../../art/draw.mjs'
import { button, card, words, lettersArt, brood } from './kit5.mjs'
const W = words([['', -226, 160, 78], ['', 0, 160, 78, 'mid'], ['', 122, 160, 78], ['', 0, -168, 70, 'mid'], ['', 0, 16, 80, 'mid'], ['', 0, -10, 80, 'mid']])
const cover = card(456, 332, (p) => { p.text('Maze Maker', 228, 74, 62, ['#FFE98A', '#FF9F3D'], { stroke: '#3B1F8F', sw: 5 }).text('A new maze every time', 228, 108, 22, '#E9E2FF'); p.path('M48 142h70v32h-40v46h100v-78h60v52h60v-52h60v78h50v-50h-26', null, C.violet, 24).path('M48 142h70v32h-40v46h100v-78h60v52h60v-52h60v78h50v-50h-26', null, '#F4EEFF', 15) })
const page = (t, lines) => card(456, 332, (p) => { p.text(t, 228, 58, 42, '#FFE27A'); lines.forEach((l, i) => p.text(l, 34, 100 + i * 30, 21, '#FFFFFF', { align: 'start' })) })
const BUTTONS = [['play', C.mint], ['small', C.sky], ['medium', C.sky], ['large', C.sky], ['number', C.orange], ['help', C.violet], ['credits', C.violet], ['sound', C.slate]], cap = (s) => s[0].toUpperCase() + s.slice(1)
const N = `(v('columns') * v('lines'))`
// tests: every cell must be reached, and a maze without a circle has exactly cells - 1 ways
const REACH = `(() => { const w = v('columns'), n = ${N}, seen = new Set([1]), todo = [1]; for (const c of todo) for (const [d, ok] of [[1, l('right open')[c - 1] == 1], [w, l('down open')[c - 1] == 1], [-1, (c - 1) % w && l('right open')[c - 2] == 1], [-w, c > w && l('down open')[c - 1 - w] == 1]]) if (ok && !seen.has(c + d)) { seen.add(c + d); todo.push(c + d) } return seen.size })()`
const WAYS = `l('right open').concat(l('down open')).filter((x) => x == 1).length`
const NAV = ['is', `Boolean(window.go = (v, l, goal) => { const w = v('columns'), here = v('me'), far = { [goal]: 0 }, todo = [goal], near = (c) => [[c + 1, l('right open')[c - 1] == 1, 'left arrow', 'right arrow'], [c + w, l('down open')[c - 1] == 1, 'up arrow', 'down arrow'], [c - 1, (c - 1) % w > 0 && l('right open')[c - 2] == 1, 'right arrow', 'left arrow'], [c - w, c > w && l('down open')[c - 1 - w] == 1, 'down arrow', 'up arrow']]; for (const c of todo) for (const [d, ok] of near(c)) if (ok && !(d in far)) { far[d] = far[c] + 1; todo.push(d) } const next = near(here).find(([d, ok]) => ok && far[d] === far[here] - 1); return next ? [next[3]] : [] })`, 'the test robot is ready']
const KEYS = `window.go(v, l, l('key cell').find((c) => c > 0) ?? v('exit cell'))`
const start = [['wait', 0.4], ['click', 'Button'], ['until', "v('mode') === 'run'", 12, 'After a click on Play a maze should grow and the run should start.']]
export default {
  id: 'L2S45', title: 'Maze Maker', idea: 'A walker digs the maze and steps back when it is stuck, a wave of numbers finds the shortest way, and one number makes the same maze again.',
  story: 'This game never runs out of levels, because it builds them itself. Find three keys in the fog, open the door, and beat your best time. Send the maze number to a friend and race in the same maze!', how: 'Click the buttons. Arrow keys walk. H shows the shortest way and costs 10 seconds. F switches the fog, M the sound, space goes on.',
  art: { Letter: lettersArt(), Page: { costumes: { cover, help: page('How to play', ['Arrow keys walk through the maze.', 'Three keys open the door.', 'H shows the way, but costs 10 seconds.', 'F switches the fog on and off.', 'Number: type 1 to 7874 for a maze.', 'Same number, same size, same maze!']), credits: page('Credits', ['Idea, maze and code: you!', 'Pictures: GradeNext', 'Way to dig: walk and step back', 'Way to search: a wave of numbers']), won: card(300, 176, (p) => p.text('You are out!', 150, 48, 34, '#FFE27A').text('Space: next maze', 150, 152, 17, '#CFC2FF')) } }, Button: { costumes: Object.fromEntries([...BUTTONS.map(([n, c]) => [n, button(cap(n), c, 104, 38, 21)]), ['back', button('Back', C.sky, 104, 38, 21)]]) },
    Fog: { costumes: { fog: pic(1000, 760, (p) => { p.defs += '<radialGradient id="fo" gradientUnits="userSpaceOnUse" cx="500" cy="380" r="300"><stop offset="0.2" stop-color="#150D34" stop-opacity="0"/><stop offset="0.5" stop-color="#150D34" stop-opacity="0.96"/></radialGradient>'; p.rect(0, 0, 1000, 760, 0, 'url(#fo)') }) } } },
  backdrops: ['Puzzle Board'],
  vars: { mode: 'cover', 'maze size': 1, columns: 10, lines: 6, step: 44, number: 1, seed: 1, r: 0, here: 0, next: 0, i: 0, me: 1, 'exit cell': 60, keys: 0, time: 0, steps: 0, 'best way': 0, fog: 1, sound: 1, 'cell x': 0, 'cell y': 0 },
  lists: { 'right open': [], 'down open': [], seen: [], stack: [], around: [], far: [], todo: [], 'key cell': [0, 0, 0], best: [999, 999, 999], 'size columns': [10, 15, 22], 'size lines': [6, 9, 13], 'size step': [44, 29, 20], ...W.lists },
  stage: { sounds: ['Pop', 'Oops'], give: `
when [m] key pressed
flip the sound

when I receive [flip the sound]
flip the sound

define flip the sound :: fast
set [sound] to (1 - (sound))`, code: `
when I receive [ask]
ask [Which maze? Type a number from 1 to 7874.] and wait
if <<<(answer) > 0> and <(answer) < 7875>> and <(answer) = (round (answer))>> then
  set [number] to (answer)
  set [mode] to [grow]
  broadcast [new maze]
else
  start sound [Oops]
  replace item 4 of [say] with [Only whole numbers from 1 to 7874.]
end` },
  sprites: [
    { name: 'Digger', from: 'Spark', costumes: ['glow', 'dot'], visible: false, size: 60, sounds: ['Pop'], code: `
when green flag clicked
hide
erase all
pen up
set [mode] to [cover]

when I receive [new maze]
prepare the maze
erase all
pen up
switch costume to [glow]
show
repeat until <(length of [stack]) = 0>
  repeat (maze size)
    dig one step
  end
end
hide
spread from (exit cell)
hide the keys
draw the maze
set [mode] to [run]
broadcast [go]

define prepare the maze :: fast
set [columns] to (item (maze size) of [size columns])
set [lines] to (item (maze size) of [size lines])
set [step] to (item (maze size) of [size step])
set [exit cell] to ((columns) * (lines))
delete all of [right open]
delete all of [down open]
delete all of [seen]
delete all of [stack]
repeat (exit cell)
  add 0 to [right open]
  add 0 to [down open]
  add 0 to [seen]
end
set [seed] to (number)
repeat 3
  random up to 1
end
set [here] to 1
replace item 1 of [seen] with 1
add 1 to [stack]

define random up to (top) :: fast
set [seed] to ((((seed) * 421) + 1663) mod 7875)
set [r] to (([floor] of (((seed) / 7875) * (top))) + 1)

define look for free (cell) if <there> :: fast
if <there> then
  if <(item (cell) of [seen]) = 0> then
    add (cell) to [around]
  end
end

define dig one step :: fast
if <(length of [stack]) > 0> then
  set [here] to (item 1 of [stack])
  delete all of [around]
  look for free ((here) + 1) if <((here) mod (columns)) > 0>
  look for free ((here) - 1) if <(((here) - 1) mod (columns)) > 0>
  look for free ((here) + (columns)) if <((here) + (columns)) < ((exit cell) + 1)>
  look for free ((here) - (columns)) if <(here) > (columns)>
  if <(length of [around]) = 0> then
    delete 1 of [stack]
  else
    random up to (length of [around])
    set [next] to (item (r) of [around])
    open the wall
    line from (here) to (next)
    replace item (next) of [seen] with 1
    insert (next) at 1 of [stack]
  end
end

define open the wall :: fast
if <([abs] of ((next) - (here))) = 1> then
  replace item (((next) + ((here) - 1)) / 2) of [right open] with 1
else
  replace item (((next) + ((here) - (columns))) / 2) of [down open] with 1
end

define place of (cell) :: fast
set [cell x] to (((((cell) - 1) mod (columns)) - (((columns) - 1) / 2)) * (step))
set [cell y] to (((((lines) - 1) / 2) - ([floor] of (((cell) - 1) / (columns)))) * (step))
change [cell y] by -4

define line from (one) to (two) :: fast
set pen size to ((step) * 0.72)
set pen color to [#F4EEFF]
place of (one)
go to x: (cell x) y: (cell y)
pen down
place of (two)
go to x: (cell x) y: (cell y)
pen up

define draw all in (wide) :: fast
set pen size to ((step) * (wide))
set [i] to 1
repeat (exit cell)
  place of (i)
  go to x: (cell x) y: (cell y)
  pen down
  if <(item (i) of [right open]) = 1> then
    change x by (step)
    change x by (0 - (step))
  end
  if <(item (i) of [down open]) = 1> then
    change y by (0 - (step))
  end
  pen up
  change [i] by 1
end

define draw the maze :: fast
erase all
set pen color to [#7F5DF9]
draw all in 0.92
set pen color to [#F4EEFF]
draw all in 0.72

define number for (cell) if <open> :: fast
if <open> then
  if <(item (cell) of [far]) = -1> then
    replace item (cell) of [far] with ((item (here) of [far]) + 1)
    add (cell) to [todo]
  end
end

define spread from (goal) :: fast
delete all of [far]
delete all of [todo]
repeat (exit cell)
  add -1 to [far]
end
replace item (goal) of [far] with 0
add (goal) to [todo]
set [i] to 1
repeat until <(i) > (length of [todo])>
  set [here] to (item (i) of [todo])
  number for ((here) + 1) if <(item (here) of [right open]) = 1>
  number for ((here) + (columns)) if <(item (here) of [down open]) = 1>
  number for ((here) - 1) if <<(((here) - 1) mod (columns)) > 0> and <(item ((here) - 1) of [right open]) = 1>>
  number for ((here) - (columns)) if <<(here) > (columns)> and <(item ((here) - (columns)) of [down open]) = 1>>
  change [i] by 1
end

define hide the keys :: fast
set [best way] to (item 1 of [far])
delete all of [key cell]
repeat until <(length of [key cell]) = 3>
  random up to ((exit cell) - 2)
  if <<not <[key cell] contains ((r) + 1) ?>> and <((r) mod 3) = (length of [key cell])>> then
    add ((r) + 1) to [key cell]
  end
end

when I receive [show the way]
spread from (exit cell)
draw the way
wait 2 seconds
draw the maze

define draw the way :: fast
set [here] to (me)
set pen color to [#FFB020]
set pen size to ((step) * 0.22)
place of (here)
go to x: (cell x) y: (cell y)
pen down
repeat (item (me) of [far])
  set [next] to 0
  way back ((here) + 1) if <(item (here) of [right open]) = 1>
  way back ((here) + (columns)) if <(item (here) of [down open]) = 1>
  way back ((here) - 1) if <<(((here) - 1) mod (columns)) > 0> and <(item ((here) - 1) of [right open]) = 1>>
  way back ((here) - (columns)) if <<(here) > (columns)> and <(item ((here) - (columns)) of [down open]) = 1>>
  set [here] to (next)
  place of (here)
  go to x: (cell x) y: (cell y)
end
pen up

define way back (cell) if <open> :: fast
if <<open> and <(item (cell) of [far]) = ((item (here) of [far]) - 1)>> then
  set [next] to (cell)
end` },
    { name: 'Door', from: 'Tile', costumes: ['gate-shut', 'gate-open'], visible: false, sounds: ['Door Closing'], code: `
when green flag clicked
hide

when I receive [new maze]
hide

when I receive [go]
switch costume to [gate-shut]
set size to ((step) * 1.7) %
go to x: ((((columns) - 1) / 2) * (step)) y: (((((lines) - 1) / -2) * (step)) - 4)
show
wait until <(keys) = 3>
switch costume to [gate-open]
start sound [Door Closing]` },
    { name: 'Key', from: 'Room Key', visible: false, vars: { id: 0 }, sounds: ['Collect'], code: `
${brood(3)}

when I receive [new maze]
hide

when I receive [go]
if <(id) > 0> then
  switch costume to (id)
  set size to ((step) * 1.4) %
  go to x: (((((item (id) of [key cell]) - 1) mod (columns)) - (((columns) - 1) / 2)) * (step)) y: ((((((lines) - 1) / 2) - ([floor] of (((item (id) of [key cell]) - 1) / (columns)))) * (step)) - 4)
  show
  wait until <<(me) = (item (id) of [key cell])> or <not <(mode) = [run]>>>
  if <(mode) = [run]> then
    change [keys] by 1
    replace item (id) of [key cell] with 0
    if <(sound) = 1> then
      start sound [Collect]
    end
    repeat 6
      change size by 6
      change [ghost] effect by 16
    end
  end
  hide
  clear graphic effects
end` },
    { name: 'Walker', from: 'Pixel Map', visible: false, rot: 'left-right', vars: { mx: 0, my: 0, going: 0, dir: 0 }, sounds: ['Win', 'Low Whoosh'], code: `
when green flag clicked
hide

when I receive [new maze]
hide

when I receive [go]
set [me] to 1
set [keys] to 0
set [steps] to 0
set [time] to 0
set [going] to 0
set size to ((step) * 1.55) %
place me
go to x: (mx) y: (my)
switch costume to [down-1]
show
repeat until <not <(mode) = [run]>>
  if <(going) = 0> then
    read the keys
  end
  if <(going) > 0> then
    change [going] by -1
    go to x: ((x position) + (((mx) - (x position)) / ((going) + 1))) y: ((y position) + (((my) - (y position)) / ((going) + 1)))
  end
  change [time] by 0.0333
  tell the numbers
  if <<(me) = (exit cell)> and <<(keys) = 3> and <(going) = 0>>> then
    win
  end
  go to x: (x position) y: (y position)
end

define place me :: fast
set [mx] to (((((me) - 1) mod (columns)) - (((columns) - 1) / 2)) * (step))
set [my] to ((((((lines) - 1) / 2) - ([floor] of (((me) - 1) / (columns)))) * (step)) - 4)

define read the keys :: fast
if <key [right arrow] pressed?> then
  try 1 if <(item (me) of [right open]) = 1> look [side-]
  point in direction 90
end
if <key [left arrow] pressed?> then
  try -1 if <<(((me) - 1) mod (columns)) > 0> and <(item ((me) - 1) of [right open]) = 1>> look [side-]
  point in direction -90
end
if <key [down arrow] pressed?> then
  try (columns) if <(item (me) of [down open]) = 1> look [down-]
end
if <key [up arrow] pressed?> then
  try (0 - (columns)) if <<(me) > (columns)> and <(item ((me) - (columns)) of [down open]) = 1>> look [up-]
end

define try (way) if <open> look (side) :: fast
switch costume to (join (side) (((steps) mod 2) + 1))
if <<open> and <(going) = 0>> then
  change [me] by (way)
  change [steps] by 1
  set [going] to ([ceiling] of ((step) / 6))
  place me
end

define tell the numbers :: fast
replace item 1 of [say] with (join [Maze ] (join (number) (join [ size ] (maze size))))
replace item 2 of [say] with (join [Keys ] (join (keys) [ of 3]))
replace item 3 of [say] with (join [Time ] ([floor] of (time)))

define win :: fast
set [mode] to [won]
if <(sound) = 1> then
  start sound [Win]
end
if <(time) < (item (maze size) of [best])> then
  replace item (maze size) of [best] with (round (time))
end

when [h] key pressed
if <<(mode) = [run]> and <(going) = 0>> then
  change [time] by 10
  broadcast [show the way]
end

when [f] key pressed
set [fog] to (1 - (fog))` },
    { name: 'Fog', from: 'Fog', visible: false, code: `
when green flag clicked
hide
forever
  if <<(mode) = [run]> and <(fog) = 1>> then
    go to [Walker]
    show
  else
    hide
  end
end` },
    { name: 'Page', from: 'Page', x: 0, y: 4, code: `
when green flag clicked
forever
  if <<(mode) = [grow]> or <(mode) = [run]>> then
    hide
  else
    switch costume to (mode)
    show
  end
end

when green flag clicked
forever
  if <(mode) = [won]> then
    replace item 5 of [say] with (join (join [Time ] (round (time))) (join [ seconds, best ] (item (maze size) of [best])))
    replace item 6 of [say] with (join (steps) [ steps])
  else
    replace item 5 of [say] with []
    replace item 6 of [say] with []
    if <(mode) = [cover]> then
      replace item 1 of [say] with []
      replace item 2 of [say] with []
      if <(item (maze size) of [best]) = 999> then
        replace item 4 of [say] with [No best time in this size yet]
      else
        replace item 4 of [say] with (join [Best time in this size: ] (item (maze size) of [best]))
      end
      replace item 3 of [say] with []
    end
    if <(mode) = [grow]> then
      replace item 2 of [say] with [Digging a new maze]
      replace item 4 of [say] with [H: show the way   F: fog   M: sound]
    end
  end
  wait 0.1 seconds
end

when [space] key pressed
if <<(mode) = [won]> or <(mode) = [cover]>> then
  start a new maze
end

when I receive [play]
start a new maze

define start a new maze :: fast
set [number] to (pick random 1 to 7874)
set [mode] to [grow]
broadcast [new maze]` },
    { name: 'Button', from: 'Button', costume: 'play', x: 0, y: -116, vars: { id: 1 }, code: `
when green flag clicked
set [id] to 1
make the buttons
forever
  look right
end

define make the buttons :: fast
repeat 7
  change [id] by 1
  create clone of [myself]
end
set [id] to 1

when I start as a clone
forever
  look right
end

define look right :: fast
switch costume to (id)
if <<(mode) = [cover]> or <<(id) = 6> and <[help credits won] contains (mode) ?>>> then
  show
else
  hide
end
go to x: (((((id) - 1) mod 4) * 109) - 164) y: (-96 - (38 * <(id) > 4>))
if <not <(mode) = [cover]>> then
  switch costume to [back]
  go to x: 0 y: (-134 + (10 * <(mode) = [won]>))
end
set [brightness] effect to (<(maze size) = ((id) - 1)> * 12)
if <<(id) = 8> and <(sound) = 0>> then
  set [ghost] effect to 60
else
  set [ghost] effect to 0
end

when this sprite clicked
if <not <(mode) = [cover]>> then
  set [mode] to [cover]
  stop [this script]
end
if <(id) = 1> then
  broadcast [play]
end
if <<(id) > 1> and <(id) < 5>> then
  set [maze size] to ((id) - 1)
end
if <(id) = 5> then
  broadcast [ask]
end
if <<(id) = 6> or <(id) = 7>> then
  set [mode] to (costume name)
end
if <(id) = 8> then
  broadcast [flip the sound]
end` },
    W.sprite,
  ],
  steps: [
    { title: 'A board of cells', do: 'The cells have numbers from 1 on. For each cell, right open says if you can go right and down open if you can go down. Left and up are asked at the neighbor. Fill the lists with 0: all walls are shut.' },
    { title: 'Luck you can repeat', do: 'pick random never gives the same maze again. Make your own luck: random up to (top) turns seed into the next number. Start with the maze number, and the same number gives the same maze.', code: 'set [seed] to ((((seed) * 421) + 1663) mod 7875)' },
    { title: 'Dig', do: 'Put cell 1 on the stack. Look at the top cell: is there a neighbor nobody has seen? Go to a random one, open the wall and put it on top. No neighbor left? Take the top cell away. That is stepping back.' },
    { title: 'Draw with one line', do: 'A corridor is a fat pen line from cell to cell. Draw while you dig, so the player sees the maze grow. At the end draw everything twice: wide in violet, then smaller in white.' },
    { title: 'Walk', do: 'me is the cell of the Walker. An arrow key asks the lists if the way is open. Then change me and glide to the middle of the new cell. No touching blocks are needed.' },
    { title: 'Keys and door', do: 'Hide three keys in different cells, also with your own luck. A key waits until me is its cell. With three keys the door opens, and only then you can win.' },
    { title: 'The shortest way', do: 'Let numbers spread from the exit: the exit is 0, its open neighbors 1, and so on, with the list todo as a line. From any cell the way out is always the neighbor with the number one smaller.' },
    { title: 'Help that costs', do: 'H draws that way with a gold pen for two seconds, then draws the maze again. It costs 10 seconds. Fog follows the Walker and hides the rest. F takes it away for small children.' },
    { title: 'Cover, help, credits', do: 'mode decides what is on the stage. Page puts on the costume with the name of the mode. Eight buttons are eight clones, each one asks for its number when it is clicked.' },
    { title: 'Check what people type', do: 'A maze number must be whole and between 1 and 7874. Everything else gets a friendly answer and no maze. Try 0, 2.5, a word and an empty line.' },
  ],
  hints: ['The digging never ends? A cell must be marked as seen before it goes on the stack.', 'You can walk through a wall at the left edge? Cell 11 and cell 10 are neighbors by number, but not on the board. That is what mod is for.', 'Same number, other maze? Somewhere you still use pick random. Look at the keys too.', 'The way is wrong after H? Spread the numbers again before you draw, all old numbers must be -1.', 'A maze of 60 cells must have 59 open walls. Count them to test your digger.'],
  extra: ['Print stars: three for the direct way without help.', 'Open five more walls by luck, so that there is more than one way out.', 'Add a slime that follows the numbers to you.'],
  goals: [
    { medal: 'bronze', step: 3, text: 'The digger reaches every cell and never makes a circle', test: [...start, ['is', `${REACH} === ${N} && ${N} === 60`, 'Every cell must be reached from cell 1.'], ['is', `${WAYS} === ${N} - 1`, 'The number of open walls must be the number of cells minus 1.']] },
    { medal: 'bronze', step: 4, text: 'You see the maze as drawn lines', test: [...start, ['wait', 0.3], ['is', 'ink() > 30000', 'The corridors should be drawn with a wide pen.'], ['is', 's("Walker").visible && s("Door").visible', 'Walker and Door should stand in the maze.']] },
    { medal: 'silver', step: 5, text: 'The Walker follows the corridors and never goes through a wall', test: [...start, NAV, ['is', '(window.bad = 0, window.old = v("me"), true)', 'x'], ['bot', `(() => { const m = v('me'), o = window.old, w = v('columns'); if (m !== o) { const a = Math.min(m, o), d = Math.abs(m - o); if (!(d === 1 && l('right open')[a - 1] == 1) && !(d === w && l('down open')[a - 1] == 1)) window.bad++; window.old = m } return [['right arrow'], ['down arrow'], ['left arrow'], ['up arrow']][Math.floor(time() * 2.3) % 4] })()`, 18], ['is', 'v("steps") > 5', 'The arrow keys should move the Walker.'], ['is', 'window.bad === 0', 'The Walker went through a shut wall.']] },
    { medal: 'silver', step: 7, text: 'The numbers show the shortest way to the exit', test: [...start, ['key', 'h', 0.1], ['wait', 0.2], ['is', `l('far').length === 60 && l('far')[59] == 0 && l('far').every((n) => n >= 0)`, 'The exit is 0 and every cell needs a number.'], ['is', `l('far').every((n, i) => n == 0 || [[1, l('right open')[i] == 1], [10, l('down open')[i] == 1], [-1, i % 10 && l('right open')[i - 1] == 1], [-10, i > 9 && l('down open')[i - 10] == 1]].some(([d, ok]) => ok && l('far')[i + d] == n - 1))`, 'Each number needs an open neighbor that is one smaller.'], ['is', 'v("time") > 10', 'Help should cost 10 seconds.']] },
    { medal: 'gold', step: 6, text: 'Three keys open the door, then the exit wins', test: [...start, NAV, ['bot', KEYS, 55, "v('mode') !== 'run'"], ['is', 'v("mode") === "won" && v("keys") === 3', 'With three keys the exit should end the run.'], ['is', 'l("best")[0] < 999', 'The time should be saved as best time for this size.']] },
    { medal: 'gold', step: 10, text: 'The same number gives the same maze, wrong input gives none', test: [['wait', 0.4], ['click', 'Button', 3], ['wait', 0.2], ['answer', '2.5'], ['wait', 0.4], ['is', 'v("mode") === "cover"', '2.5 is not a maze number.'], ['click', 'Button', 3], ['wait', 0.2], ['answer', '1234'], ['until', 'v("mode") === "run"', 12, 'The number 1234 should make a maze.'], ['is', '(window.a = l("right open").join("") + l("key cell").join(","), true)', 'x'], ['flag'], ['wait', 0.4], ['click', 'Button', 3], ['wait', 0.2], ['answer', '1234'], ['until', 'v("mode") === "run"', 12, 'The second maze did not start.'], ['is', 'window.a === l("right open").join("") + l("key cell").join(",")', 'The same number should give the same walls and the same keys.']] },
    { medal: 'gold', step: 9, text: 'Large mazes work, and the buttons lead everywhere', test: [['wait', 0.4], ['click', 'Button', 4], ['wait', 0.2], ['is', 'v("mode") === "help" && s("Page").costume === "help"', 'Help should show the help page.'], ['click', 'Button', 4], ['wait', 0.2], ['is', 'v("mode") === "cover"', 'Back should lead to the cover.'], ['click', 'Button', 2], ['click', 'Button'], ['until', "v('mode') === 'run'", 20, 'A large maze should grow.'], ['is', `${N} === 286 && ${REACH} === 286`, 'The large maze has 22 times 13 cells, and all must be reached.']] },
  ],
  play: [['wait', 0.6], ['click', 'Button', 1], ['wait', 0.2], ['click', 'Button'], ['until', "v('mode') === 'run'", 20, 'grows'], NAV, ['key', 'f', 0.1], ['bot', KEYS, 60, 'v("keys") === 2'], ['key', 'h', 0.1], ['wait', 0.3], ['shot'], ['flag'], ['wait', 0.6], ['shot'], ['click', 'Button', 2], ['click', 'Button'], ['wait', 1.2], ['shot'], ['until', "v('mode') === 'run'", 20, 'grows large'], ['key', 'f', 0.1], ['bot', KEYS, 5], ['shot'], ['flag'], ['wait', 0.4], ['click', 'Button', 0], ['key', 'space', 0.1], ['until', "v('mode') === 'run'", 20, 'space starts'], ['bot', KEYS, 60, "v('mode') === 'won'"], ['wait', 0.5], ['is', 'v("mode") === "won"', 'wins'], ['shot'], ['key', 'space', 0.1], ['until', "v('mode') === 'run' && v('steps') === 0", 20, 'next maze'], ['flag'], ['wait', 0.5], ['is', 'v("mode") === "cover" && ink() === 0', 'plays again cleanly']],
}
