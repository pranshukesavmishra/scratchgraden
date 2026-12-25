import { C, lite, dark, pic } from '../../art/draw.mjs'
import { button, words, lettersArt } from './kit5.mjs'
// 40 by 30 cells of 9 steps. Cell 1 is left at the top. The world is round: the right edge touches the left one.
const W = words([['Day 0', -228, 160, 84], ['Alive 0', -96, 160, 84], ['Born 3  Stay 2 3', 60, 160, 84], ['', 150, -160, 70], ['Click to draw, then press Run', -50, -160, 66, 'mid']])
const B = [['Run', C.mint], ['Step', C.sky], ['Clear', C.red], ['Glider', C.pink], ['Pulsar', C.pink], ['Ship', C.pink], ['Acorn', C.pink], ['Luck', C.gold], ['Rules', C.violet], ['Speed', C.orange]]
// patterns as rows of a text, / starts a new row, o is alive
const PATTERNS = ['.o./..o/ooo', '..ooo...ooo../............./o....o.o....o/o....o.o....o/o....o.o....o/..ooo...ooo../............./..ooo...ooo../o....o.o....o/o....o.o....o/o....o.o....o/............./..ooo...ooo..', '.oooo/o...o/....o/o..o.', '.o...../...o.../oo..ooo']
const board = pic(480, 360, (p) => { p.rect(0, 0, 480, 360, 0, ['#35256B', '#1C1240']); p.rect(8, 36, 366, 278, 8, '#120B33', '#8B72FF', 2.5); for (let x = 0; x <= 40; x += 5) p.line(11 + x * 9, 39, 11 + x * 9, 309, 'rgba(255,255,255,0.06)', 1); for (let y = 0; y <= 30; y += 5) p.line(11, 39 + y * 9, 371, 39 + y * 9, 'rgba(255,255,255,0.06)', 1); p.rect(382, 214, 92, 100, 8, 'rgba(10,5,35,0.6)', '#8B72FF', 2) })
const cellAt = (x, y) => [-229 + 4.5 + (x - 1) * 9, 141 - 4.5 - (y - 1) * 9], tap = (x, y) => [['tap', ...cellAt(x, y)], ['wait', 0.12]], btn = (n) => (n === 1 ? ['click', 'Button'] : ['click', 'Button', n - 2])
const ALIVE = `l('now alive').map((x, i) => (x == 1 ? i : -1)).filter((i) => i >= 0)`
const NEXT = `(() => { const g = window.g, n = Array(1200).fill(0); g.forEach((a, i) => { if (a) for (const dy of [-1, 0, 1]) for (const dx of [-1, 0, 1]) if (dx || dy) n[((Math.floor(i / 40) + dy + 30) % 30) * 40 + ((i % 40) + dx + 40) % 40]++ }); return g.map((a, i) => (a ? (n[i] === 2 || n[i] === 3 ? 1 : 0) : n[i] === 3 ? 1 : 0)) })()`
export default {
  id: 'L2S37', title: 'Living Cells', idea: 'Two lists, now and next: every cell counts its eight neighbors, two small rules decide, and out of it come ships that nobody has programmed.',
  story: 'In this dish live 1200 cells. A dead cell with exactly three neighbors comes to life. A living one stays with two or three. That is all, and still gliders fly, stars blink and whole towns grow. Can you invent a rule of your own?', how: 'Draw with the mouse. Run and Step let days go by. The pink buttons drop a pattern at a lucky place. Rules lets you type new rules, Speed changes the pace, space runs and stops.',
  art: { Letter: lettersArt(), Button: { costumes: Object.fromEntries(B.map(([n, c]) => [n, button(n, c, 60, 28, n.length > 5 ? 15 : 17)])) } },
  scenes: { Dish: board }, backdrops: ['Dish'],
  vars: { running: 0, day: 0, alive: 0, pace: 3, born: '3', stay: '23', i: 0, k: 0, n: 0, column: 0, row: 0, brush: 1, 'old cell': 0, place: 0, sign: '', wait: 0 },
  lists: { waits: [30, 12, 4, 0], 'now alive': Array(1200).fill(0), 'next alive': [], neighbors: [], 'old picture': [], graph: [], patterns: PATTERNS, sides: [-41, -40, -39, -1, 1, 39, 40, 41], ...W.lists },
  stage: { sounds: ['Pop', 'Oops'], code: `
when green flag clicked
set [running] to 0
set [pace] to 3
set [born] to [3]
set [stay] to [23]
clear the dish
broadcast [draw all]
forever
  if <(running) = 1> then
    change [wait] by -1
    if <(wait) < 1> then
      set [wait] to (item (pace) of [waits])
      one day
      broadcast [draw]
    end
  end
  tell the numbers
end

define clear the dish :: fast
delete all of [now alive]
delete all of [graph]
repeat 1200
  add 0 to [now alive]
end
set [day] to 0
set [alive] to 0

define one day :: fast
delete all of [neighbors]
repeat 1200
  add 0 to [neighbors]
end
set [i] to 1
repeat 1200
  if <(item (i) of [now alive]) = 1> then
    tell the eight around (i)
  end
  change [i] by 1
end
use the two rules
change [day] by 1
add (alive) to [graph]
if <(length of [graph]) > 88> then
  delete 1 of [graph]
end

define tell the eight around (cell) :: fast
set [column] to (((cell) - 1) mod 40)
set [k] to 1
repeat 8
  set [place] to ((cell) + (item (k) of [sides]))
  if <<(column) = 0> and <<<(k) = 1> or <(k) = 4>> or <(k) = 6>>> then
    change [place] by 40
  end
  if <<(column) = 39> and <<<(k) = 3> or <(k) = 5>> or <(k) = 8>>> then
    change [place] by -40
  end
  set [place] to ((((place) - 1) mod 1200) + 1)
  replace item (place) of [neighbors] with ((item (place) of [neighbors]) + 1)
  change [k] by 1
end

define use the two rules :: fast
delete all of [next alive]
set [alive] to 0
set [i] to 1
repeat 1200
  set [n] to (item (i) of [neighbors])
  if <(item (i) of [now alive]) = 1> then
    add (<(stay) contains (n) ?> + 0) to [next alive]
  else
    add (<<(n) > 0> and <(born) contains (n) ?>> + 0) to [next alive]
  end
  change [alive] by (item (i) of [next alive])
  change [i] by 1
end
set [i] to 1
repeat 1200
  replace item (i) of [now alive] with (item (i) of [next alive])
  change [i] by 1
end

define tell the numbers :: fast
replace item 1 of [say] with (join [Day ] (day))
replace item 2 of [say] with (join [Alive ] (alive))
replace item 3 of [say] with (join (join [Born ] (born)) (join [  Stay ] (stay)))
replace item 4 of [say] with (join [Speed ] (pace))

when [space] key pressed
broadcast [button 1]

when I receive [button 1]
set [running] to (1 - (running))
set [wait] to 0

when I receive [button 2]
set [running] to 0
one day
broadcast [draw]

when I receive [button 3]
set [running] to 0
clear the dish
broadcast [draw all]

when I receive [button 8]
set [i] to 1
sprinkle luck
broadcast [draw]

define sprinkle luck :: fast
set [i] to 1
repeat 1200
  replace item (i) of [now alive] with (<(pick random 1 to 100) < 28> + 0)
  change [i] by 1
end
count them

define count them :: fast
set [alive] to 0
set [i] to 1
repeat 1200
  change [alive] by (item (i) of [now alive])
  change [i] by 1
end

when I receive [button 9]
ask [With how many neighbors is a cell born? For example 3] and wait
if <<(length of (answer)) > 0> and <(answer) > 0>> then
  set [born] to (answer)
  ask [With how many does it stay alive? For example 23] and wait
  set [stay] to (join [ ] (answer))
else
  start sound [Oops]
end

when I receive [button 10]
set [pace] to (((pace) mod 4) + 1)

when I receive [drop a pattern]
drop pattern (place) at ((((pick random 3 to 12) * 40) + (pick random 4 to 22)) + 0)
count them
broadcast [draw]

define drop pattern (number) at (cell) :: fast
set [n] to 0
set [row] to 0
set [i] to 1
repeat (length of (item (number) of [patterns]))
  set [sign] to (letter (i) of (item (number) of [patterns]))
  if <(sign) = [/]> then
    change [row] by 40
    set [n] to 0
  else
    replace item (((cell) + (row)) + (n)) of [now alive] with (<(sign) = [o]> + 0)
    change [n] by 1
  end
  change [i] by 1
end` },
  sprites: [
    { name: 'Painter', from: 'Spark', costumes: ['dot'], visible: false, vars: { p: 0 }, code: `
when green flag clicked
hide
pen up

when I receive [draw all]
erase all
delete all of [old picture]
draw what is new

when I receive [draw]
draw what is new

define draw what is new :: fast
set [p] to 1
repeat 1200
  if <not <(item (p) of [now alive]) = ((item (p) of [old picture]) + 0)>> then
    draw cell (p)
  end
  change [p] by 1
end
delete all of [old picture]
set [p] to 1
repeat 1200
  add (item (p) of [now alive]) to [old picture]
  change [p] by 1
end
draw the graph

define draw cell (cell) :: fast
if <(item (cell) of [now alive]) = 1> then
  set pen color to [#5BE09A]
  set pen [color] to (40 + (((cell) / 1200) * 35))
  set pen size to 7
else
  set pen color to [#120B33]
  set pen size to 9
end
go to x: (-224.5 + ((((cell) - 1) mod 40) * 9)) y: (136.5 - (([floor] of (((cell) - 1) / 40)) * 9))
pen down
pen up

define draw the graph :: fast
set pen color to [#120B33]
set pen size to 6
set [p] to 0
repeat 17
  go to x: 147 y: (-129 + ((p) * 5.5))
  pen down
  set x to 229
  pen up
  change [p] by 1
end
set pen color to [#FFC83D]
set pen size to 2
set [p] to 1
repeat (length of [graph])
  go to x: (143 + (p)) y: (-128 + ((item (p) of [graph]) / 7))
  pen down
  change [p] by 1
end
pen up

when green flag clicked
forever
  if <mouse down?> then
    draw with the mouse
  else
    set [old cell] to 0
  end
end

define draw with the mouse :: fast
if <<<(mouse x) > -229> and <(mouse x) < 131>> and <<(mouse y) < 141> and <(mouse y) > -129>>> then
  set [p] to (((([floor] of ((141 - (mouse y)) / 9)) * 40) + ([floor] of (((mouse x) + 229) / 9))) + 1)
  if <(old cell) = 0> then
    set [brush] to (1 - (item (p) of [now alive]))
  end
  if <<not <(p) = (old cell)>> and <not <(item (p) of [now alive]) = (brush)>>> then
    replace item (p) of [now alive] with (brush)
    replace item (p) of [old picture] with (brush)
    change [alive] by (((brush) * 2) - 1)
    draw cell (p)
  end
  set [old cell] to (p)
end` },
    { name: 'Button', from: 'Button', x: 165, y: 128, size: 76, vars: { id: 1 }, code: `
when green flag clicked
make the buttons

define make the buttons :: fast
set [id] to 1
repeat 9
  change [id] by 1
  switch costume to (id)
  go to x: (165 + (48 * <((id) mod 2) = 0>)) y: (128 - (([floor] of (((id) - 1) / 2)) * 28))
  create clone of [myself]
end
set [id] to 1
switch costume to [Run]
go to x: 165 y: 128

when green flag clicked
forever
  set [brightness] effect to ((running) * 25)
end

when this sprite clicked
press button

define press button :: fast
if <<(id) > 3> and <(id) < 8>> then
  set [place] to ((id) - 3)
  broadcast [drop a pattern]
end
${[1, 2, 3, 8, 9, 10].map((n) => `if <(id) = ${n}> then\n  broadcast [button ${n}]\nend`).join('\n')}` },
    W.sprite,
  ],
  steps: [
    { title: 'A dish with 1200 cells', do: 'now alive has 1200 items, 40 in each row, 0 or 1. Turn a cell number into a place: mod 40 gives the column, floor of the number divided by 40 the row. Draw each cell as a pen dot.' },
    { title: 'Draw with the mouse', do: 'Turn the mouse place into a cell number. The first cell you touch decides if this stroke draws or wipes. Remember the old cell, so that it does not blink.', code: 'set [brush] to (1 - (item (p) of [now alive]))' },
    { title: 'Count neighbors the quick way', do: 'Do not ask all cells for their neighbors. Go to the living cells only, and let each add 1 to the eight cells around it in the list neighbors. That is much less work.' },
    { title: 'A round world', do: 'At the left edge the left neighbor is at the right end of the same row, so add 40. At the right edge take 40 away. mod 1200 joins top and bottom. Now a glider can fly for ever.', code: 'set [place] to ((((place) - 1) mod 1200) + 1)' },
    { title: 'Two rules, two lists', do: 'Write the new day into next alive, never into now alive. All cells must decide at the same moment. When all 1200 are done, copy next to now.' },
    { title: 'Only draw what changed', do: 'Compare with old picture and draw only new cells. A quiet dish then costs almost nothing, and the program runs three times as fast.' },
    { title: 'Patterns', do: 'A pattern is a text with o, dots and a slash for a new row. drop pattern writes it into the dish. Test the glider first: after 4 days it must look the same, one step further.' },
    { title: 'The graph', do: 'Keep the number of living cells of the last 88 days in a list and draw it as a line. Start with Luck and watch: first it falls quickly, then it calms down.' },
    { title: 'Rules of your own', do: 'born and stay are texts with numbers. The rule asks if the text contains the number of neighbors. Try born 36 and stay 23, or born 2 and stay nothing at all.' },
  ],
  hints: ['The glider falls apart? Some cells already use the new day. Look for a replace in now alive inside the rules.', 'Strange things happen at the left and right edge? Test one living cell in column 1 and look at the list neighbors.', 'Everything lives after one day? A text contains an empty item. Dead cells with 0 neighbors need the extra question above 0.', 'It is slow? Every block that touches 1200 items must run without screen refresh.', 'Use Step and a very small pattern. Three cells in a row must turn from flat to upright and back.'],
  extra: ['Find a pattern that lives longer than 500 days, starting with only ten cells.', 'Color cells by age: young ones bright, old ones dark.', 'Make a second kind of cell. Who wins when both want the same place?'],
  goals: [
    { medal: 'bronze', step: 2, text: 'The mouse draws cells and wipes them again', test: [['wait', 0.4], ...tap(5, 5), ...tap(6, 5), ['is', `${ALIVE}.join(',') === '164,165' && v('alive') === 2`, 'Two clicks should make cells 165 and 166 alive.'], ['is', `pen(${Math.round(cellAt(5, 5)[0])}, ${Math.round(cellAt(5, 5)[1])}) !== pen(${Math.round(cellAt(20, 20)[0])}, ${Math.round(cellAt(20, 20)[1])})`, 'A living cell should have a bright color.'], ...tap(5, 5), ['is', `${ALIVE}.join(',') === '165'`, 'A click on a living cell should wipe it.']] },
    { medal: 'silver', step: 5, text: 'Three in a row turn upright and back', test: [['wait', 0.4], ...tap(10, 10), ...tap(11, 10), ...tap(12, 10), btn(2), ['wait', 0.2], ['is', `${ALIVE}.join(',') === '330,370,410'`, 'After one day the three cells should stand upright.'], btn(2), ['wait', 0.2], ['is', `${ALIVE}.join(',') === '369,370,371' && v('day') === 2`, 'After two days they should lie flat again.']] },
    { medal: 'silver', step: 4, text: 'The edges of the world touch each other', test: [['wait', 0.4], ...tap(40, 1), ...tap(1, 1), ...tap(2, 1), btn(2), ['wait', 0.2], ['is', `${ALIVE}.join(',') === '0,40,1160'`, 'A row over the left edge should become a column over the top edge.']] },
    { medal: 'gold', step: 5, text: '1200 cells follow the rules for 20 days', test: [['wait', 0.4], btn(8), ['wait', 0.3], ['is', '(window.g = l("now alive").map(Number), window.g.reduce((a, b) => a + b, 0) > 150)', 'Luck should fill about a quarter of the dish.'], ...Array.from({ length: 20 }, (_, i) => [btn(2), ['is', `(window.g = ${NEXT}, window.g.every((x, k) => x === Number(l('now alive')[k])))`, `On day ${i + 1} a cell did not follow the rules.`]]).flat()] },
    { medal: 'gold', step: 7, text: 'A glider flies: after 4 days one step further', test: [['wait', 0.4], btn(4), ['wait', 0.3], ['is', `(window.a = ${ALIVE}, window.a.length === 5)`, 'The glider has 5 cells.'], ...Array.from({ length: 4 }, () => btn(2)), ['wait', 0.2], ['is', `${ALIVE}.join(',') === window.a.map((i) => i + 41).join(',')`, 'After 4 days the glider should be one row lower and one column to the right.'], btn(1), ['wait', 4], ['is', `${ALIVE}.length === 5 && v('day') > 20`, 'With Run it should fly on and stay in one piece.']] },
    { medal: 'gold', step: 9, text: 'You can change the rules', test: [['wait', 0.4], ...tap(10, 10), ...tap(11, 10), btn(9), ['wait', 0.2], ['answer', '2'], ['wait', 0.2], ['answer', '0'], ['wait', 0.3], btn(2), ['wait', 0.2], ['is', `v('born') == 2 && ${ALIVE}.join(',') === '329,330,409,410'`, 'With born 2, two cells side by side should make two new ones above and two below.']] },
  ],
  play: [['wait', 0.5], btn(5), ['wait', 0.2], btn(4), ['wait', 0.2], btn(6), btn(7), ['wait', 0.2], btn(1), ['wait', 3], btn(3), ['wait', 0.3], btn(8), btn(1), ['wait', 6], ['shot'], ['is', 'v("day") > 20 && v("alive") > 10 && l("graph").length > 20', 'a living dish'], btn(10), ['wait', 0.2], ['is', 'v("pace") === 4', 'speed'], ['flag'], ['wait', 0.4], ['is', 'v("alive") === 0 && v("day") === 0 && clones("Button") === 9', 'plays again cleanly']],
}
void lite; void dark
