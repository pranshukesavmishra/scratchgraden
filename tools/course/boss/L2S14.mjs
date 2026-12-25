import { C, lite, pic } from '../../art/draw.mjs'
import { things } from '../../art/things.mjs'
import { S, letters, button, card, put, write, wipe, born } from './kit.mjs'
const I = C.ink
const PLACE = [[-205, 100], [-135, 100], [-60, 100], [10, 40], [70, 105], [70, -30], [140, 105], [205, 105], [140, -30], [205, 25], [-5, -70], [205, -78]]
const ICON = {
  ball: (p) => p.path('M12 22L44 40', null, I, 7).path('M12 22L44 40', null, '#E2AE6D', 3.5).circ(22, 18, 8, [lite(C.pink, 0.4), C.pink, 'r'], I, 2.2),
  domino: (p) => { for (const [x, a] of [[16, 0], [28, 14], [40, 30]]) p.group(`rotate(${a} ${x} 42)`, () => p.rect(x - 4, 18, 8, 24, 2, ['#FFFFFF', '#CFC2FF'], I, 2)) },
  'switch-a': (p) => p.path('M14 40L30 28L44 14', null, I, 8).path('M14 40L30 28L44 14', null, C.gold, 4).path('M34 12L46 12L45 24', null, C.gold, 4).text('A', 40, 46, 17, '#FFFFFF'),
  'switch-b': (p) => p.path('M14 16L30 28L44 42', null, I, 8).path('M14 16L30 28L44 42', null, C.sky, 4).path('M34 44L46 44L45 32', null, C.sky, 4).text('B', 40, 22, 17, '#FFFFFF'),
  fork: (p) => p.path('M10 28H26L42 14M26 28L42 42', null, I, 8).path('M10 28H26L42 14M26 28L42 42', null, C.mint, 4).circ(26, 28, 5, '#FFFFFF', I, 2),
  fan: (p) => { for (const a of [0, 120, 240]) p.group(`rotate(${a} 28 28)`, () => p.oval(28, 17, 6, 10, [lite(C.sky, 0.4), C.sky], I, 2)); p.circ(28, 28, 4.5, '#FFFFFF', I, 2) },
  spring: (p) => put(p, things.Tile.costumes.spring, 28, 28, 0.95), bell: (p) => p.path('M14 40Q18 36 18 26Q18 14 28 14Q38 14 38 26Q38 36 42 40Z', [lite(C.gold, 0.4), C.gold], I, 2.4).circ(28, 43, 4, C.orange, I, 2).circ(28, 12, 3, C.gold, I, 1.8),
  join: (p) => p.path('M12 14L28 28M12 42L28 28H44', null, I, 8).path('M12 14L28 28M12 42L28 28H44', null, C.pink, 4).circ(28, 28, 8, '#FFFFFF', I, 2.2).text('2', 28, 34, 15, C.deep),
  bucket: (p) => p.path('M14 20L18 44H38L42 20Z', ['#B7AFD6', '#6E6A92'], I, 2.4).oval(28, 20, 14, 4.5, '#3B355E', I, 2.2), rocket: (p) => { put(p, things['Rocket Part'].costumes.capsule, 28, 22, 0.42); p.path('M22 32H34L38 44H18Z', C.pink, I, 2.2) } }
const LOOK = ['ball', 'domino', 'switch-a', 'fork', 'fan', 'spring', 'switch-a', 'bell', 'switch-a', 'join', 'bucket', 'rocket']
const NAMES = Object.keys(ICON), plate = (f, on) => pic(56, 56, (p) => { if (on) p.rect(0, 0, 56, 56, 18, 'rgba(255,226,122,0.55)'); p.rect(4, 6, 48, 47, 13, 'rgba(10,4,30,0.5)').rect(4, 4, 48, 46, 13, on ? ['#FFF6CF', '#FFC83D'] : ['#8E7BE0', '#4F3BA6'], I, 2.6); f(p) })
// where a machine sends its signal, three boards of 12: first way and second way (0 = none)
const A = [[2, 3, 4, 5, 7, 9, 11, 10, 10, 12, 0, 0], [2, 3, 11, 5, 7, 9, 8, 10, 11, 12, 0, 0], [2, 3, 11, 5, 8, 9, 11, 7, 10, 12, 0, 0]], B = [[0, 0, 11, 6, 0, 0, 8, 0, 11, 0, 0, 0], [0, 0, 4, 6, 0, 0, 11, 0, 10, 0, 0, 0], [0, 0, 4, 6, 0, 0, 10, 0, 11, 0, 0, 0]]
const GOOD = ['010', '101', '110'], sw = (b, from = '000') => [...b].flatMap((c, i) => (c === from[i] ? [] : [['key', String(i + 1), 0.1], ['wait', 0.1]]))
const ready = [['until', 'v("state") === "build"', 4, 'The board should be ready: state is build.'], ['wait', 0.2]]
const row = pic(300, 46, (p) => card(p, 4, 3, 292, 36, 13))
export default {
  id: 'L2S14', title: 'Chain Reaction', idea: 'Machines that wake each other: one signal splits into two, and the last machine waits until both have arrived.',
  story: 'A ball rolls, dominoes fall, a fan blows, and in the end the rocket should fly. But three switches decide where the signals go. One wrong way ends in the bucket!', how: 'Click a switch or press 1, 2 or 3. Space starts the chain. R runs it again in slow motion. P shows the plan of all eight settings.',
  power: [['add (n) to [waiting]', 'a list of machines that shall wake up'], ['define try setting (a) (b) (c)', 'follows the wires without moving anything'], ['create clone of [myself]', '12 machines and many sparks']],
  art: { Machine: { costumes: Object.fromEntries(NAMES.flatMap((n) => [[n, plate(ICON[n], false)], [n + '-on', plate(ICON[n], true)]]).concat([['all', pic(480, 360, (p) => LOOK.forEach((n, i) => put(p, plate(ICON[n], false), 240 + PLACE[i][0], 180 - PLACE[i][1])))]])) }, Row: { costumes: { row } }, Buttons: { costumes: { run: button('Run', C.mint, 84, 34, 19), slow: button('Slow', C.sky, 84, 34, 19), plan: button('Plan', C.violet, 84, 34, 19) } }, Ink: { costumes: letters('0123456789 ABCDEFGHIKLMNOPRSTUVW!:') } },
  backdrops: ['Puzzle Board'],
  vars: { board: 1, state: 'build', tempo: 1, arrived: 0, traps: 0, note: '', works: 0, i: 0, n: 0, count: 0, planned: 0, 'way to go': 0, sparks: 0 },
  lists: { 'place x': PLACE.map((p) => p[0]), 'place y': PLACE.map((p) => p[1]), looks: LOOK, 'way A': A.flat(), 'way B': B.flat(), switches: [0, 0, 0], 'switch of': [0, 0, 1, 0, 0, 0, 2, 0, 3, 0, 0, 0], waiting: [], from: [], to: [], plan: [], todo: [], log: [] },
  stage: { sounds: ['Win', 'Oops', 'Pop', 'Triumph'], give: `
when [1] key pressed
broadcast [flip 1]

when [2] key pressed
broadcast [flip 2]

when [3] key pressed
broadcast [flip 3]

when [space] key pressed
broadcast [run]

when [r] key pressed
broadcast [slow]

when [p] key pressed
broadcast [plan]`, code: `
when green flag clicked
set [board] to 1
broadcast [new board]

when I receive [new board]
set up the board
broadcast [draw]

define set up the board :: fast
set [state] to [build]
set [planned] to 0
set [tempo] to 1
delete all of [plan]
replace item 1 of [switches] with 0
replace item 2 of [switches] with 0
replace item 3 of [switches] with 0
set [note] to (join (join [BOARD ] (board)) [: SEND THE ROCKET UP!])
clear the signals

define clear the signals :: fast
set [arrived] to 0
set [traps] to 0
set [sparks] to 0
delete all of [waiting]
delete all of [from]
delete all of [to]
delete all of [log]

define flip switch (number) :: fast
if <(state) = [build]> then
  replace item (number) of [switches] with (1 - (item (number) of [switches]))
  start sound [Pop]
  broadcast [draw]
end

when I receive [flip 1]
flip switch 1

when I receive [flip 2]
flip switch 2

when I receive [flip 3]
flip switch 3

when I receive [slow]
if <(state) = [build]> then
  set [tempo] to 3
  let it run
end

when I receive [run]
if <(state) = [build]> then
  set [tempo] to 1
  let it run
end

define let it run
clear the signals
set [state] to [run]
set [note] to [RUNNING]
broadcast [draw]
add 1 to [waiting]
broadcast [wake up]
wait until <<(state) = [won]> or <(state) = [stuck]>>
if <(state) = [won]> then
  set [note] to [THE ROCKET FLIES!]
  start sound [Win]
  broadcast [draw]
  wait 2 seconds
  if <(board) < 3> then
    change [board] by 1
    broadcast [new board]
  else
    set [note] to [ALL THREE BOARDS DONE!]
    set [state] to [done]
    start sound [Triumph]
    broadcast [draw]
  end
else
  set [note] to [A SIGNAL GOT LOST. TRY AGAIN!]
  start sound [Oops]
  set [state] to [build]
  broadcast [draw]
end

define find the way of (machine) :: fast
set [n] to ((((board) - 1) * 12) + (machine))
set [way to go] to (item (n) of [way A])
if <(item (machine) of [switch of]) > 0> then
  if <(item (item (machine) of [switch of]) of [switches]) = 1> then
    set [way to go] to (item (n) of [way B])
  end
end

when I receive [plan]
if <(state) = [build]> then
  make the plan
  broadcast [draw]
end

define make the plan :: fast
delete all of [todo]
add (item 1 of [switches]) to [todo]
add (item 2 of [switches]) to [todo]
add (item 3 of [switches]) to [todo]
delete all of [plan]
set [count] to 0
repeat 8
  try setting ([floor] of ((count) / 4)) (([floor] of ((count) / 2)) mod 2) ((count) mod 2)
  add (works) to [plan]
  change [count] by 1
end
replace item 1 of [switches] with (item 1 of [todo])
replace item 2 of [switches] with (item 2 of [todo])
replace item 3 of [switches] with (item 3 of [todo])
set [planned] to 1

define try setting (a) (b) (c) :: fast
replace item 1 of [switches] with (a)
replace item 2 of [switches] with (b)
replace item 3 of [switches] with (c)
set [works] to 0
set [arrived] to 0
delete all of [waiting]
add 1 to [waiting]
repeat until <(length of [waiting]) = 0>
  set [i] to (item 1 of [waiting])
  delete 1 of [waiting]
  if <(i) = 12> then
    set [works] to 1
  end
  if <(i) = 10> then
    change [arrived] by 1
  end
  if <not <<(i) = 10> and <(arrived) < 2>>> then
    find the way of (i)
    if <(way to go) > 0> then
      add (way to go) to [waiting]
    end
    if <(i) = 4> then
      add (item (n) of [way B]) to [waiting]
    end
  end
end
set [arrived] to 0` },
  sprites: [
    { name: 'Wires', from: 'Spark', costumes: ['dot'], visible: false, code: `
when I receive [draw]
draw the wires

define draw the wires :: fast
erase all
set [k] to 1
repeat 12
  if <(item ((((board) - 1) * 12) + (k)) of [way B]) > 0> then
    draw a wire from (k) to (item ((((board) - 1) * 12) + (k)) of [way B]) lit <<(k) = 4> or <(item (item (k) of [switch of]) of [switches]) = 1>>
  end
  if <(item ((((board) - 1) * 12) + (k)) of [way A]) > 0> then
    draw a wire from (k) to (item ((((board) - 1) * 12) + (k)) of [way A]) lit <<(item (k) of [switch of]) = 0> or <(item (item (k) of [switch of]) of [switches]) = 0>>
  end
  change [k] by 1
end

define draw a wire from (one) to (two) lit <lit> :: fast
pen up
go to x: (item (one) of [place x]) y: (item (one) of [place y])
if <lit> then
  set pen color to [#ffd95e]
  set pen size to 6
else
  set pen color to [#6b5fb0]
  set pen size to 3
end
pen down
go to x: (item (two) of [place x]) y: (item (two) of [place y])
pen up`, vars: { k: 0 } },
    { name: 'Spark', from: 'Spark', costumes: ['glow'], size: 60, visible: false, vars: { goal: 0, copy: 0 }, code: `
when I receive [send]
if <(copy) = 0> then
  send all sparks
end

define send all sparks :: fast
set [copy] to 1
repeat until <(length of [to]) = 0>
  go to x: (item (item 1 of [from]) of [place x]) y: (item (item 1 of [from]) of [place y])
  set [goal] to (item 1 of [to])
  delete 1 of [from]
  delete 1 of [to]
  create clone of [myself]
end
set [copy] to 0

when I start as a clone
show
glide (0.5 * (tempo)) secs to x: (item (goal) of [place x]) y: (item (goal) of [place y])
add (goal) to [waiting]
change [sparks] by -1
broadcast [wake up]
delete this clone` },
    { name: 'Machine', from: 'Machine', x: 0, y: 0, costume: 'all', rot: 'all around', vars: { id: 0, job: 0 }, sounds: ['Tap Snare', 'Bell Cymbal', 'Splash', 'Space Flyby'], code: `
when green flag clicked
hide
put up the machines

define put up the machines :: fast
set [id] to 0
repeat 12
  change [id] by 1
  go to x: (item (id) of [place x]) y: (item (id) of [place y])
  create clone of [myself]
end
set [id] to 0

when I start as a clone
show
look up my picture
forever
  if <(job) = 1> then
    set [job] to 0
    do my work
  end
end

define look up my picture :: fast
switch costume to (item (id) of [looks])
if <(item (id) of [switch of]) > 0> then
  if <(item (item (id) of [switch of]) of [switches]) = 1> then
    switch costume to [switch-b]
  end
end

when I receive [draw]
if <(id) > 0> then
  look up my picture
  if <not <(state) = [won]>> then
    set y to (item (id) of [place y])
  end
end

when I receive [wake up]
if <[waiting] contains (id) ?> then
  delete (item # of (id) in [waiting]) of [waiting]
  if <(id) = 10> then
    change [arrived] by 1
    if <(arrived) = 2> then
      set [job] to 1
    end
  else
    set [job] to 1
  end
end

define do my work
add (id) to [log]
switch costume to (join (costume name) [-on])
start sound [Tap Snare]
repeat 6
  change size by 3
  turn right 3 degrees
  wait (0.03 * (tempo)) seconds
end
repeat 6
  change size by -3
  turn left 3 degrees
  wait (0.03 * (tempo)) seconds
end
if <(id) = 12> then
  start sound [Space Flyby]
  set [state] to [won]
  repeat 20
    change y by 8
  end
else
  if <(id) = 11> then
    start sound [Splash]
    change [traps] by 1
    wait 1 seconds
    set [state] to [stuck]
  else
    pass it on
  end
end

define pass it on :: fast
find my way
add (id) to [from]
add (way to go) to [to]
change [sparks] by 1
if <(id) = 4> then
  add 4 to [from]
  add (item ((((board) - 1) * 12) + 4) of [way B]) to [to]
  change [sparks] by 1
end
broadcast [send]

define find my way :: fast
set [n] to ((((board) - 1) * 12) + (id))
set [way to go] to (item (n) of [way A])
if <(item (id) of [switch of]) > 0> then
  if <(item (item (id) of [switch of]) of [switches]) = 1> then
    set [way to go] to (item (n) of [way B])
  end
end

when this sprite clicked
if <(id) = 3> then
  broadcast [flip 1]
end
if <(id) = 7> then
  broadcast [flip 2]
end
if <(id) = 9> then
  broadcast [flip 3]
end` },
    { name: 'Row', from: 'Row', x: -84, y: -146 },
    { name: 'Plan', from: 'Bit', x: -200, y: -140, size: 42, visible: false, vars: { copy: 0, id: 0 }, code: `
when I receive [draw]
if <(copy) = 1> then
  delete this clone
end
if <(planned) = 1> then
  show the plan
end

define show the plan :: fast
set [copy] to 1
set [id] to 0
repeat 8
  change [id] by 1
  go to x: (((id) * 35) - 242) y: -152
  switch costume to ((item (id) of [plan]) + 1)
  create clone of [myself]
end
set [copy] to 0

when I start as a clone
show` },
    { name: 'Buttons', from: 'Buttons', x: 112, y: -148, costume: 'run', vars: { id: 0 }, code: `
when green flag clicked
hide
set [id] to 0
repeat 3
  change [id] by 1
  switch costume to (id)
  go to x: (item (id) of [button x]) y: (item (id) of [button y])
  create clone of [myself]
end

when I start as a clone
show

when this sprite clicked
if <(id) = 1> then
  broadcast [run]
end
if <(id) = 2> then
  broadcast [slow]
end
if <(id) = 3> then
  broadcast [plan]
end`, lists: { 'button x': [112, 196, 112], 'button y': [-130, -130, -164] } },
    { name: 'Ink', from: 'Ink', visible: false, vars: { copy: 0, n: 0 }, give: S(write, wipe('draw'), born), code: `
when I receive [draw]
wait 0 seconds
if <(copy) = 0> then
  write (note) at (0 - (((length of (note)) + 1) * 6)) 160 size 60
  if <(planned) = 1> then
    write [AAA AAB ABA ABB BAA BAB BBA BBB] at -230 -132 size 43
  else
    write [PLAN: PRESS P] at -170 -144 size 60
  end
end` },
  ],
  steps: [
    { title: 'Twelve machines', do: 'Each machine is a clone with an id. Its place, its picture and its next machines stand in lists, so three boards need only other numbers.' },
    { title: 'Wake up', do: 'Put the number of a machine into the list waiting and send wake up. Every machine looks if its id is there, takes it out and sets job to 1.', code: 'if <[waiting] contains (id) ?> then\n  delete (item # of (id) in [waiting]) of [waiting]\n  set [job] to 1\nend' },
    { title: 'Work, then pass it on', do: 'A machine lights up, moves a little and then sends a spark to the next one. The spark flies along the wire and wakes that machine when it arrives.' },
    { title: 'Three switches', do: 'A switch has two ways, A and B. Look into the list switches when the signal is there. Draw the open way bright and the other one dark.' },
    { title: 'Split in two', do: 'Machine 4 sends two sparks. From now on two chains run at the same time, and nobody knows which one is faster.' },
    { title: 'Wait for both', do: 'Machine 10 counts who arrives. Only the second signal starts it. This is called a join.', code: 'change [arrived] by 1\nif <(arrived) = 2> then\n  set [job] to 1\nend' },
    { title: 'The end', do: 'The rocket means won, the bucket means stuck. After a miss everything is cleared, so old signals can not count in the next run.' },
    { title: 'The planner', do: 'Three switches have 8 settings. Follow the wires for each one in the head of the computer: a list, a counter for machine 10, no sparks. Show a 1 when the rocket is reached.' },
    { title: 'Slow motion', do: 'Multiply every waiting and gliding time by tempo. With 3 you can watch what overtakes what.' },
  ],
  hints: ['A machine stops in the middle of its work? Do not work in the script that hears wake up. Set job there and work in the forever loop.', 'The rocket flies with one signal only? Set arrived back to 0 before every run.', 'Two sparks, but one is missing? Both ways of machine 4 must be added before you send.', 'The planner never ends? Take the first item out of the list before you add new ones.'],
  extra: ['Build a fourth board: 12 more numbers in way A and way B.', 'Add a machine that waits for three signals.', 'Let the planner set the switches by itself.'],
  goals: [
    { medal: 'bronze', step: 1, text: 'Twelve machines stand on their places', test: [...ready, ['is', 'clones("Machine") === 12 && new Set(all("Machine").map((m) => m.x + "," + m.y)).size === 12', 'There should be 12 machines on 12 places.'], ['key', '1', 0.1], ['wait', 0.2], ['is', 'l("switches")[0] == 1 && all("Machine")[2].costume === "switch-b"', 'Key 1 should turn switch 1 to B.']] },
    { medal: 'bronze', step: 3, text: 'The machines start one after the other', test: [...ready, ['key', 'space', 0.1], ['until', 'l("log").length > 3', 8, 'Ball, dominoes, switch and fork should work.'], ['is', 'l("log").slice(0, 4).map(Number).join() === "1,2,3,4"', 'The order should be 1, 2, 3, 4.']] },
    { medal: 'silver', step: 5, text: 'The signal splits and both chains run', test: [...ready, ['key', 'space', 0.1], ['until', 'l("log").map(Number).includes(5) && l("log").map(Number).includes(6)', 9, 'After machine 4 both 5 and 6 should run.']] },
    { medal: 'silver', step: 7, text: 'A wrong switch ends in the bucket', test: [...ready, ['key', '1', 0.1], ['wait', 0.1], ['key', 'space', 0.1], ['until', 'l("log").map(Number).includes(11)', 9, 'With switch 1 on B the signal should fall into the bucket.'], ['until', 'v("state") === "build"', 5, 'Then you should be able to try again.'], ['is', 'v("board") == 1', 'You should stay on board 1.']] },
    { medal: 'gold', step: 6, text: 'The rocket waits for both signals', test: [...ready, ...sw('010'), ['key', 'space', 0.1], ['until', 'v("arrived") == 1', 14, 'The first signal should reach machine 10.'], ['is', '!l("log").map(Number).includes(10)', 'One signal must not start machine 10.'], ['until', 'v("state") === "won"', 9, 'The second one should start it, and the rocket should fly.'], ['is', 'l("log").map(Number).filter((x) => x === 10).length === 1', 'Machine 10 should work only once.'], ['until', 'v("board") == 2 && v("state") === "build"', 6, 'Then board 2 should come.']] },
    { medal: 'gold', step: 8, text: 'The planner knows the only right setting', test: [...ready, ...GOOD.map((g, i) => [['set', 'board', i + 1], ['key', 'p', 0.1], ['wait', 0.2], ['is', `l("plan").map(Number).join("") === "${[...'00000000'].map((c, k) => (k === parseInt(g, 2) ? 1 : 0)).join('')}"`, `On board ${i + 1} exactly one of eight settings works.`]]).flat(), ['is', 'l("switches").map(Number).join("") === "000"', 'The planner must leave the switches as they were.']] },
    { medal: 'gold', step: 9, text: 'All three boards can be solved, also slowly', test: [...ready, ...GOOD.flatMap((g, i) => [['until', `v("board") == ${i + 1} && v("state") === "build"`, 50, `Board ${i + 1} should be ready.`], ['wait', 0.2], ...sw(g), ['key', i === 1 ? 'r' : 'space', 0.1], ['wait', 1]]), ['until', 'v("state") === "done"', 20, 'After board 3 the game should be done.']] },
  ],
  play: [...ready, ...sw('010'), ['key', 'p', 0.1], ['wait', 0.2], ['key', 'space', 0.1], ['until', 'clones("Spark") == 2 && l("log").length > 6', 12, 'two signals'], ['wait', 0.2], ['shot'], ['until', 'v("state") === "won"', 12, 'won'], ['wait', 0.4], ['shot'], ['until', 'v("board") == 2', 5, 'board 2'], ...ready, ['key', 'space', 0.1], ['until', 'l("log").map(Number).includes(11)', 9, 'bucket'], ['wait', 0.5], ['shot'], ...ready, ...sw('101'), ['key', 'r', 0.1], ['until', 'v("board") == 3', 40, 'slow run wins'], ...ready, ...sw('110'), ['key', 'space', 0.1], ['until', 'v("state") === "done"', 20, 'all done'], ['wait', 0.3], ['shot'], ['flag'], ...ready, ['is', 'v("board") == 1 && clones("Machine") == 12 && l("log").length === 0', 'plays again']],
}
