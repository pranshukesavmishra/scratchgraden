import { C, lite, dark, pic } from '../../art/draw.mjs'
import { S, letters, button, card, write, wipe, born } from './kit.mjs'
const X = (x) => x + 240, Y = (y) => 180 - y, path = (l) => l.map(([x, y], i) => (i ? 'L' : 'M') + X(x) + ' ' + Y(y)).join('')
const WIRES = [[[-182, 82], [-160, 82], [-160, 60], [-110, 60]], [[-182, 22], [-160, 22], [-160, 40], [-110, 40]], [[-110, 50], [-62, 50], [-62, 6], [-15, 6], [-15, -5]], [[-182, -60], [-62, -60], [-62, -15], [-15, -15]], [[-15, -5], [48, -5]], [[48, -5], [88, -5]]]
const wire = (l, v) => pic(480, 360, (p) => { if (v) p.path(path(l), null, 'rgba(255,220,110,0.35)', 13); p.path(path(l), null, v ? '#B36A00' : '#0A2028', 8).path(path(l), null, v ? '#FFD95E' : '#3F7F86', 4.5) })
const bulb = (v) => pic(60, 60, (p) => { if (v) p.circ(30, 26, 28, ['rgba(255,236,150,0.95)', 'rgba(255,220,90,0)', 'glow']); p.circ(30, 26, 14, v ? ['#FFFDE8', '#FFC83D', 'r'] : ['#5E7F88', '#2B4650', 'r'], C.ink, 2.6).rect(23, 38, 14, 10, 3, ['#C9D3E6', '#7E92B4'], C.ink, 2.2) }, 30, 26)
const inverter = (v) => pic(44, 36, (p) => (v ? p.poly([[6, 4], [34, 18], [6, 32]], [lite(C.orange, 0.3), C.orange], C.ink, 2.6).circ(37, 18, 4.5, '#FFFFFF', C.ink, 2.2) : p.rect(6, 6, 32, 24, 8, 'rgba(255,255,255,0.12)', '#7FD0D8', 2).text('+', 22, 25, 20, '#BFF4F8')), 22, 18)
const board = pic(480, 360, (p) => { card(p, 354, 42, 118, 236, 14, ['#123B46', '#0B2730'], '#3FA7A0'); for (let i = 0; i < 8; i++) if (i % 2) p.rect(358, 71 + i * 25, 110, 25, 5, 'rgba(255,255,255,0.05)') })
const LETTERS = '0123456789 ABCDEFGHIKLMNOPRSTUVWXYZ+=!?'
const pick = (a, b, n) => ['bot', `(() => { const W = window; W.f = (W.f ?? 0) + 1; if (v('busy') == 1 || W.f % 6) return []; const g = l('gates'), want = [${a}, ${b}, ${n}]; for (const i of [0, 1, 2]) if (want[i] && g[i] != want[i]) return [['1', '2', '3'][i]]; return [] })()`, 14, 'v("solved") == 1']
const sol = [[1, 0, 1], [3, 0, 1], [2, 1, 1], [1, 0, 2], [3, 2, 1], [1, 2, 2]]
const solve = (g, i) => [['until', `v("puzzle") == ${i + 1} && v("busy") == 0 && l("got").length > 3`, 6, `Puzzle ${i + 1} should fill its table.`], pick(...g), ['until', i < 5 ? `v("puzzle") == ${i + 2}` : 'v("mode") === "adder"', 5, `The right gates should solve puzzle ${i + 1}.`]]
const flips = '[3,4,5,6,7,8,9,10].filter((k) => l("lever")[k] != ((k < 7 ? v("want A") >> (6 - k) : v("want B") >> (10 - k)) & 1))'
export default {
  id: 'L2S3', title: 'Logic Lab', idea: 'Rules as gates: small and, or, not machines are plugged together until they can add numbers.',
  story: 'In this lab, wires carry only 0 or 1. Choose the right gates so that the lamp does what the plan says. After six puzzles you build the heart of every computer: a machine that adds.', how: 'Click a gate or press 1, 2 or 3 to change it. Click a lever to flip it. The table tries all settings by itself. In the adder, set both numbers and press Add or space.',
  power: [['define gate (kind) (a) (b)', 'one block that knows all rules'], ['(item (n) of [wire])', 'the value of one wire, 0 or 1'], ['create clone of [myself]', 'many bits from one sprite']],
  art: { Wires: { costumes: Object.fromEntries(WIRES.flatMap((l, i) => [0, 1].map((v) => [`w${i + 1}-${v}`, wire(l, v)]))) }, Bulb: { costumes: { off: bulb(0), on: bulb(1) } }, Inverter: { costumes: { plain: inverter(0), not: inverter(1) } }, Board: { costumes: { table: board } }, Ink: { costumes: letters(LETTERS) }, 'Add Button': { costumes: { add: button('Add', C.mint) } } },
  backdrops: ['Circuit Board'],
  vars: { puzzle: 1, inputs: 2, out: 0, busy: 0, solved: 0, mode: 'gates', row: 0, i: 0, carry: 0, half: 0, 'number A': 0, 'number B': 0, 'want A': 0, 'want B': 0, sum: 0, tasks: 0, note: '' },
  lists: { lever: Array(11).fill(0), wire: Array(6).fill(0), gates: [2, 3, 1], kinds: ['and', 'or', 'xor'], got: [], goals: ['0001', '0110', '00000111', '1110', '01101111', '11100000'], stories: ['BOTH KEYS OPEN THE SAFE', 'TWO SWITCHES FOR ONE STAIR LAMP', 'ALARM ON AND ANY DOOR OPEN', 'FAN ON UNLESS BOTH WINDOWS OPEN', 'ONLY ONE BUTTON OR THE MASTER', 'ALL QUIET: NO MASTER NO PAIR'], bits: [0, 0, 0, 0, 0], carries: [0, 0, 0, 0], places: [8, 4, 2, 1] },
  stage: { sounds: ['Win', 'Collect', 'Pop', 'Tap Snare'], code: `
when green flag clicked
set [mode] to [gates]
set [puzzle] to 1
repeat until <(puzzle) > (length of [goals])>
  set up the puzzle
  try all settings
  wait until <(solved) = 1>
  start sound [Collect]
  set [note] to [SOLVED!]
  broadcast [draw]
  wait 1.4 seconds
  change [puzzle] by 1
end
the adder

define set up the puzzle :: fast
set [solved] to 0
set [inputs] to 2
if <(length of (item (puzzle) of [goals])) = 8> then
  set [inputs] to 3
end
replace item 1 of [gates] with 2
replace item 2 of [gates] with 3
replace item 3 of [gates] with 1
set [note] to (item (puzzle) of [stories])
delete all of [got]
broadcast [draw]

define gate (kind) (a) (b) :: fast
set [out] to 0
if <(kind) = 1> then
  set [out] to ((a) * (b))
end
if <<(kind) = 2> and <((a) + (b)) > 0>> then
  set [out] to 1
end
if <<(kind) = 3> and <((a) + (b)) = 1>> then
  set [out] to 1
end

define run the circuit :: fast
replace item 1 of [wire] with (item 1 of [lever])
replace item 2 of [wire] with (item 2 of [lever])
replace item 4 of [wire] with (item 3 of [lever])
gate (item 1 of [gates]) (item 1 of [wire]) (item 2 of [wire])
replace item 3 of [wire] with (out)
if <(inputs) = 3> then
  gate (item 2 of [gates]) (item 3 of [wire]) (item 4 of [wire])
end
replace item 5 of [wire] with (out)
if <(item 3 of [gates]) = 2> then
  set [out] to (1 - (out))
end
replace item 6 of [wire] with (out)

define set the levers to row (r) :: fast
replace item 1 of [lever] with ((r) mod 2)
replace item 2 of [lever] with (([floor] of ((r) / 2)) mod 2)
replace item 3 of [lever] with ([floor] of ((r) / 4))
run the circuit

define try all settings
set [busy] to 1
delete all of [got]
set [row] to 0
repeat (length of (item (puzzle) of [goals]))
  set the levers to row (row)
  add (out) to [got]
  change [row] by 1
  start sound [Tap Snare]
  wait 0.12 seconds
end
set [busy] to 0
check the table

define check the table :: fast
set [solved] to 1
set [i] to 1
repeat (length of [got])
  if <not <(item (i) of [got]) = (letter (i) of (item (puzzle) of [goals]))>> then
    set [solved] to 0
  end
  change [i] by 1
end

when I receive [gate changed]
if <(mode) = [gates]> then
  try all settings
end

when I receive [lever changed]
if <(mode) = [gates]> then
  run the circuit
else
  read the numbers
  broadcast [draw]
end

define the adder
set [mode] to [adder]
set [tasks] to 0
repeat 3
  set [want A] to (pick random 1 to 15)
  set [want B] to (pick random 1 to 15)
  set [note] to (join (join (join [SET ] (want A)) [ + ]) (want B))
  all levers down
  clear the lamps
  read the numbers
  set [solved] to 0
  broadcast [draw]
  wait until <(solved) = 1>
  start sound [Collect]
  change [tasks] by 1
  wait 2 seconds
end
set [mode] to [done]
set [note] to [YOU BUILT AN ADDER!]
broadcast [draw]
start sound [Win]

define all levers down :: fast
set [i] to 4
repeat 8
  replace item (i) of [lever] with 0
  change [i] by 1
end

define clear the lamps :: fast
set [i] to 1
repeat 5
  replace item (i) of [bits] with 0
  replace item (i) of [carries] with 0
  change [i] by 1
end
set [sum] to 0

define read the numbers :: fast
set [number A] to 0
set [number B] to 0
set [i] to 1
repeat 4
  set [number A] to (((number A) * 2) + (item ((i) + 3) of [lever]))
  set [number B] to (((number B) * 2) + (item ((i) + 7) of [lever]))
  change [i] by 1
end

define full adder (a) (b) (c) :: fast
gate 3 (a) (b)
set [half] to (out)
gate 1 (a) (b)
set [carry] to (out)
gate 1 (half) (c)
gate 2 (carry) (out)
set [carry] to (out)
gate 3 (half) (c)

when I receive [add]
if <<(mode) = [adder]> and <(busy) = 0>> then
  set [busy] to 1
  clear the lamps
  set [carry] to 0
  set [row] to 4
  repeat 4
    full adder (item ((row) + 3) of [lever]) (item ((row) + 7) of [lever]) (carry)
    replace item ((row) + 1) of [bits] with (out)
    replace item (row) of [carries] with (carry)
    change [sum] by ((out) * (item (row) of [places]))
    change [row] by -1
    start sound [Tap Snare]
    broadcast [draw]
    wait 0.35 seconds
  end
  replace item 1 of [bits] with (carry)
  change [sum] by ((carry) * 16)
  set [busy] to 0
  if <<(number A) = (want A)> and <(number B) = (want B)>> then
    set [solved] to 1
  end
  broadcast [draw]
end

when [space] key pressed
broadcast [add]` },
  sprites: [
    { name: 'Board', from: 'Board', code: 'when I receive [draw]\nif <(mode) = [gates]> then\n  show\nelse\n  hide\nend' },
    { name: 'Wires', from: 'Wires', costume: 'w5-0', vars: { id: 0 }, code: `
when green flag clicked
hide
set [id] to 0
repeat 6
  change [id] by 1
  create clone of [myself]
end

when I start as a clone
forever
  switch costume to (join (join (join [w] (id)) [-]) (item (id) of [wire]))
  if <<(mode) = [gates]> and <not <<(id) = 4> and <(inputs) = 2>>>> then
    show
  else
    hide
  end
end` },
    { name: 'Lever', from: 'Lever', x: -206, y: 82, sounds: ['Tap Snare'], vars: { id: 0 }, code: `
when green flag clicked
hide
set out the levers

define set out the levers :: fast
set [id] to 0
repeat 11
  change [id] by 1
  if <(id) < 4> then
    go to x: -206 y: (item (id) of [heights])
  else
    go to x: (((((id) - 4) mod 4) * 66) - 74) y: (112 - (([floor] of (((id) - 4) / 4)) * 56))
  end
  create clone of [myself]
end

when I start as a clone
forever
  switch costume to (item ((item (id) of [lever]) + 1) of [looks])
  if <<<(mode) = [gates]> and <(id) < ((inputs) + 1)>> or <<not <(mode) = [gates]>> and <(id) > 3>>> then
    show
  else
    hide
  end
end

when this sprite clicked
if <(busy) = 0> then
  replace item (id) of [lever] with (1 - (item (id) of [lever]))
  start sound [Tap Snare]
  broadcast [lever changed]
end`, lists: { heights: [82, 22, -60], looks: ['off', 'on'] } },
    { name: 'Gates', from: 'Gate', x: -110, y: 50, costume: 'or', costumes: ['and', 'or', 'xor'], vars: { id: 0 }, sounds: ['Pop'], code: `
when green flag clicked
hide
set [id] to 1
go to x: -110 y: 50
create clone of [myself]
set [id] to 2
go to x: -15 y: -5
create clone of [myself]
set [id] to 0

when I start as a clone
forever
  switch costume to (item (item (id) of [gates]) of [kinds])
  if <<(mode) = [gates]> and <(id) < (inputs)>> then
    show
  else
    hide
  end
end

define next kind
if <<(busy) = 0> and <(mode) = [gates]>> then
  start sound [Pop]
  replace item (id) of [gates] with (((item (id) of [gates]) mod 3) + 1)
  broadcast [gate changed]
end

when this sprite clicked
next kind

when [1] key pressed
if <(id) = 1> then
  next kind
end

when [2] key pressed
if <<(id) = 2> and <(inputs) = 3>> then
  next kind
end` },
    { name: 'Inverter', from: 'Inverter', x: 48, y: -5, sounds: ['Pop'], code: `
when green flag clicked
forever
  switch costume to (item 3 of [gates])
  if <(mode) = [gates]> then
    show
  else
    hide
  end
end

define flip
if <<(busy) = 0> and <(mode) = [gates]>> then
  start sound [Pop]
  replace item 3 of [gates] with (3 - (item 3 of [gates]))
  broadcast [gate changed]
end

when this sprite clicked
flip

when [3] key pressed
flip` },
    { name: 'Bulb', from: 'Bulb', x: 88, y: -5, code: `
when green flag clicked
forever
  switch costume to ((item 6 of [wire]) + 1)
  if <(mode) = [gates]> then
    show
  else
    hide
  end
end` },
    { name: 'Bits', from: 'Bit', x: 130, y: 96, size: 42, visible: false, vars: { copy: 0, id: 0, col: 0 }, code: `
when I receive [draw]
if <(copy) = 1> then
  delete this clone
end
if <(mode) = [gates]> then
  draw the table
else
  draw the sum
end

define draw the table :: fast
set size to 42 %
set [copy] to 1
set [id] to 0
repeat (length of (item (puzzle) of [goals]))
  change [id] by 1
  set [col] to 1
  repeat 5
    go to x: (item (col) of [columns]) y: (96 - (((id) - 1) * 25))
    create clone of [myself]
    change [col] by 1
  end
end
set [copy] to 0

define draw the sum :: fast
set [copy] to 1
set [col] to 6
set [id] to 0
repeat 5
  change [id] by 1
  set size to 100 %
  go to x: (((id) * 66) - 206) y: -46
  switch costume to ((item (id) of [bits]) + 1)
  create clone of [myself]
  if <(id) < 5> then
    set size to 45 %
    go to x: (((id) * 66) - 173) y: 4
    switch costume to ((item (id) of [carries]) + 1)
    create clone of [myself]
  end
end
set [copy] to 0

when I start as a clone
show
repeat until <(col) > 5>
  if <(col) = 1> then
    switch costume to ((((id) - 1) mod 2) + 1)
  end
  if <(col) = 2> then
    switch costume to ((([floor] of (((id) - 1) / 2)) mod 2) + 1)
  end
  if <(col) = 3> then
    switch costume to (([floor] of (((id) - 1) / 4)) + 1)
  end
  if <(col) = 4> then
    switch costume to ((letter (id) of (item (puzzle) of [goals])) + 1)
  end
  if <(col) = 5> then
    switch costume to ((item (id) of [got]) + 1)
    if <(length of [got]) < (id)> then
      set [ghost] effect to 85
    else
      set [ghost] effect to 0
    end
  end
  wait 0 seconds
end`, lists: { columns: [132, 152, 172, 196, 218] } },
    { name: 'Add Button', from: 'Add Button', x: 193, y: -46, size: 80, visible: false, code: `
when I receive [draw]
if <(mode) = [adder]> then
  show
else
  hide
end

when this sprite clicked
broadcast [add]` },
    { name: 'Ink', from: 'Ink', visible: false, vars: { copy: 0, n: 0 }, give: S(write, wipe('draw'), born), code: `
when I receive [draw]
wait 0 seconds
if <(copy) = 0> then
  write the labels
end

define write the labels :: fast
write (note) at -226 -140 size 56
if <(mode) = [gates]> then
  write (join (join [PUZZLE ] (puzzle)) [ OF 6]) at -226 158 size 62
  write [A] at -226 106 size 48
  write [B] at -226 47 size 48
  if <(inputs) = 3> then
    write [C] at -226 -35 size 48
  end
  write [A B C] at 123 125 size 46
  write [? NOW] at 188 125 size 34
else
  write (join [A = ] (number A)) at -222 112 size 66
  write (join [B = ] (number B)) at -222 56 size 66
  write (join (join [TASK ] (tasks)) [ OF 3 DONE]) at -226 158 size 62
  write (join [SUM = ] (sum)) at -226 -92 size 76
end` },
  ],
  steps: [
    { title: 'One block for all rules', do: 'Make gate (kind) (a) (b). It sets out to 1 or 0: kind 1 is and, 2 is or, 3 is xor (exactly one). Test each kind with all four pairs.', code: 'if <<(kind) = 3> and <((a) + (b)) = 1>> then\n  set [out] to 1\nend' },
    { title: 'Run the circuit', do: 'Read the levers, send A and B through gate 1, then the result and C through gate 2, then through the inverter. Write every value into the list wire.' },
    { title: 'Wires that glow', do: 'Each wire is a clone with an id. It picks its costume from the list wire, so you can see the 1 travel to the lamp.' },
    { title: 'Try all settings', do: 'Three levers have 8 settings. Count row from 0 to 7 and turn it into three bits. Run the circuit each time and add out to the list got.', code: 'replace item 1 of [lever] with ((r) mod 2)\nreplace item 2 of [lever] with (([floor] of ((r) / 2)) mod 2)' },
    { title: 'Compare with the plan', do: 'The list goals holds the wanted answers as text, such as 0110. The puzzle is solved when every item of got is the same as its letter.' },
    { title: 'Change the gates', do: 'A click on a gate switches to the next kind and tries all settings again. The third place is the inverter: it can turn 1 into 0 and 0 into 1.' },
    { title: 'Six puzzles', do: 'When a puzzle is solved, celebrate, go on and set the gates back. Puzzles with 4 letters use only two levers.' },
    { title: 'Numbers from levers', do: 'Now four levers make one number. Go from left to right: double the number, then add the next lever. 1 0 1 1 is 11.', code: 'set [number A] to (((number A) * 2) + (item ((i) + 3) of [lever]))' },
    { title: 'The full adder', do: 'For each place add two bits and the carry from the place before. Use only your gate block: xor makes the sum bit, and and or make the new carry.', code: 'gate 3 (a) (b)\nset [half] to (out)\ngate 3 (half) (c)' },
  ],
  hints: ['A gate gives a wrong answer? Click your gate block with fixed numbers and look at out.', 'out is used by every gate. Copy it into another variable before you call the next gate.', 'Table is right but not solved? Lists hold numbers and the plan holds letters, but 0 = 0 is still true. Check the length instead.', 'The adder must start on the right side, with the smallest place, or the carry comes too late.'],
  extra: ['Add nand as kind 4. Can you solve all puzzles with nand only?', 'Invent puzzle 7: write its plan and its story into the lists.', 'Teach the adder to subtract.'],
  goals: [
    { medal: 'bronze', step: 4, text: 'The table tries all four settings by itself', test: [['wait', 0.3], ['until', 'l("got").length === 4 && v("busy") == 0', 4, 'got should fill with 4 answers.'], ['is', 'l("got").join("") === "0111"', 'With the gate or, the answers are 0 1 1 1.']] },
    { medal: 'bronze', step: 3, text: 'A lever sends its 1 through the wires', test: [['until', 'l("got").length === 4 && v("busy") == 0', 4, 'First the table should fill.'], ['set', 'busy', 0], ...[0, 1].map((k) => ['clickall', 'Lever', `l("lever")[${k}] == 1 ? [${k}] : []`]), ['wait', 0.2], ['is', 'l("wire")[2] == 0', 'With both levers at 0, or gives 0.'], ['clickall', 'Lever', '[0]'], ['wait', 0.2], ['is', 'l("wire")[0] == 1 && l("wire")[2] == 1 && s("Bulb").number == 2', 'Lever A at 1 should light the bulb through the or gate.']] },
    { medal: 'silver', step: 6, text: 'The right gate solves puzzle 1', test: [['until', 'l("got").length === 4 && v("busy") == 0', 4, 'First the table should fill.'], ['is', 'v("puzzle") == 1', 'The game starts with puzzle 1.'], pick(1, 0, 1), ['until', 'v("puzzle") == 2', 4, 'With and at gate 1, puzzle 1 should be solved.']] },
    { medal: 'silver', step: 7, text: 'Three levers and the inverter make 8 rows', test: [['until', 'v("busy") == 0 && l("got").length === 4', 4, 'First the table should fill.'], ...sol.slice(0, 2).flatMap((g, i) => solve(g, i)), ['until', 'l("got").length === 8 && v("busy") == 0', 5, 'Puzzle 3 has 8 settings.'], ['click', 'Inverter'], ['wait', 0.2], ['until', 'l("got").length === 8 && v("busy") == 0', 5, 'After a change the table should try everything again.'], ['is', 'l("got").join("") === "10000111"', 'With or, xor and the inverter the answers are 1 0 0 0 0 1 1 1.']] },
    { medal: 'gold', step: 7, text: 'All six puzzles lead to the adder', test: [...sol.flatMap((g, i) => solve(g, i)), ['is', 'v("mode") === "adder"', 'After puzzle 6 the adder should open.']] },
    { medal: 'gold', step: 9, text: 'The adder adds 11 and 7 with carries', test: [...sol.flatMap((g, i) => solve(g, i)), ['set', 'want A', 11], ['set', 'want B', 7], ['clickall', 'Lever', '[3, 5, 6, 8, 9, 10]'], ['wait', 0.2], ['is', 'v("number A") == 11 && v("number B") == 7', 'The levers 1011 and 0111 are 11 and 7.'], ['key', 'space', 0.1], ['until', 'v("sum") == 18 && l("bits").join("") === "10010"', 5, '11 + 7 is 18, in bits 1 0 0 1 0.'], ['until', 'v("tasks") == 1', 3, 'The right sum should finish task 1.']] },
  ],
  play: [...sol.slice(0, 4).flatMap((g, i) => solve(g, i)), ['until', 'l("got").length === 8 && v("busy") == 0', 5, 'puzzle 5'], ['clickall', 'Lever', '[1]'], ['key', '1', 0.05], ['until', 'l("got").length === 6', 3, 'filling'], ['shot'], ...sol.slice(4).flatMap((g, i) => solve(g, i + 4)), ['wait', 0.3], ...[0, 1, 2].flatMap((k) => [['clickall', 'Lever', flips], ['wait', 0.2], ['is', 'v("number A") == v("want A") && v("number B") == v("want B")', 'levers set'], ['key', 'space', 0.1], ['wait', 1.7], ['is', 'v("sum") == v("want A") + v("want B")', 'adds right'], ...(k ? [] : [['shot']]), ['until', `v("tasks") == ${k + 1}`, 3, 'task done'], ['wait', 2.3]]), ['is', 'v("mode") === "done"', 'done'], ['shot'], ['flag'], ['wait', 1], ['is', 'v("mode") === "gates" && v("puzzle") == 1 && clones("Bits") == 20', 'plays again'], ['shot']],
}
