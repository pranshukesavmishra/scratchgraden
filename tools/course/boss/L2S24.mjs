import { C, pic, star } from '../../art/draw.mjs'
import { things } from '../../art/things.mjs'
import { S, ALL, letters, button, put } from './kit.mjs'
const lab = pic(480, 360, (p) => {
  p.rect(0, 0, 480, 360, 0, ['#1C2B6B', '#3B1D6E']); for (let i = 0; i < 13; i++) p.path(`M${i * 40} 0V360M0 ${i * 40}H480`, null, 'rgba(255,255,255,0.05)', 1.5)
  p.circ(60, 330, 150, ['rgba(56,189,248,0.25)', 'rgba(56,189,248,0)', 'glow']).circ(430, 30, 170, ['rgba(255,106,198,0.2)', 'rgba(255,106,198,0)', 'glow']).text('SORTING RACE', 240, 33, 24, '#FFFFFF', { stroke: '#120C2E', sw: 1.5 })
})
const lane = pic(228, 206, (p) => p.rect(2, 2, 224, 202, 16, ['#181040', '#0F0A2B'], '#8B72FF', 3).rect(10, 46, 208, 146, 8, 'rgba(255,255,255,0.05)'))
const mess = [7, 14, 3, 18, 11, 1, 16, 9, 20, 5, 13, 2, 17, 10, 6, 19, 4, 15, 8, 12]
const preview = pic(464, 206, (p) => { for (const k of [0, 1]) { put(p, lane, 114 + k * 236, 103); mess.forEach((q, i) => put(p, things.Column.costumes['h' + q], 14.6 + k * 236 + i * 10.6, 191, 0.6)) } })
const table = pic(464, 212, (p) => { p.rect(2, 2, 460, 208, 16, ['#181040', '#0F0A2B'], '#8B72FF', 3); for (let i = 0; i < 3; i++) p.rect(12, 56 + i * 48, 440, 42, 8, 'rgba(255,255,255,0.06)') })
const at = { order: (i) => [i * 104 - 208, -112], act: (i) => [i * 104 - 260, -153] }
const go = [['wait', 0.5], ['is', 'v("mode") === "ready" && l("start").length === 20', 'After the flag mode should be ready and the list start should hold 20 bars.']]
const T = (q) => ['tap', ...q], race = [T(at.act(1)), ['until', 'v("mode") === "race"', 2, 'RACE should start the race.']]
export default {
  id: 'L2S24', title: 'Sorting Race', idea: 'Three ways to sort. They all end the same, but not after the same work.',
  story: 'Twenty bars stand in a mess. Two sorting robots start at the same moment. Who has the least to do? And can you beat them by hand?', how: 'Click a lane to change its robot. Choose an order, then press RACE. BY HAND: click two bars to swap them. TABLE tests every robot with every order.',
  power: [['define run (which)', 'one name, three ways to sort'], ['replace item (a) of [bars]', 'half of a swap'], ['stamp', 'draws 20 bars at once']],
  scenes: { 'Sorting Lab': lab }, backdrops: ['Sorting Lab'],
  art: { Lane: { costumes: { preview, lane, table, best: pic(92, 38, (p) => p.rect(2, 2, 88, 34, 9, ['#FFD866', '#F08C2E'], '#7A3E0E', 2)), ...things.Column.costumes, ...letters(ALL) } }, Buttons: { costumes: { random: button('RANDOM', '#38BDF8', 100, 38, 17), reversed: button('REVERSED', '#38BDF8', 100, 38, 17), nearly: button('NEARLY', '#38BDF8', 100, 38, 17), race: button('RACE', '#34D399', 100, 38, 19), hand: button('BY HAND', '#FF6AC6', 100, 38, 17), table: button('TABLE', '#8B72FF', 100, 38, 19), speed: button('SPEED', '#FF8A3D', 100, 38, 19) } }, Medal: { costumes: { first: pic(70, 70, (p) => p.poly(star(35, 35, 31, 0.62, 9), ['#FFE680', '#F59E0B'], C.ink, 2.5).text('1ST', 35, 42, 19, '#5A2A05')) } } },
  vars: { mode: 'ready', order: 1, pause: 0.03, finished: 0, picked: 0, first: 0, pressed: 0 },
  lists: { start: [], robots: ['BUBBLE', 'SELECTION', 'INSERTION'], orders: ['RANDOM', 'REVERSED', 'NEARLY'], results: [] },
  stage: { sounds: ['Win', 'Pop', 'Collect'], code: `
when green flag clicked
set [mode] to [ready]
set [order] to 1
set [pause] to 0.03
mix the bars
wait 0.1 seconds
broadcast [show lanes]

define mix the bars :: fast
delete all of [start]
repeat 20
  if <(order) = 1> then
    insert ((length of [start]) + 1) at (pick random 1 to ((length of [start]) + 1)) of [start]
  end
  if <(order) = 2> then
    insert ((length of [start]) + 1) at 1 of [start]
  end
  if <(order) = 3> then
    add ((length of [start]) + 1) to [start]
  end
end
if <(order) = 3> then
  repeat 3
    set [picked] to (pick random 2 to 17)
    insert (item (picked) of [start]) at ((picked) + 3) of [start]
    delete (picked) of [start]
  end
end

when I receive [button]
if <(mode) = [table]> then
  set [mode] to [ready]
  erase all
end
if <(pressed) = 7> then
  next speed
end
if <(mode) = [ready]> then
  if <(pressed) < 4> then
    set [order] to (pressed)
    mix the bars
    broadcast [show lanes]
  end
  if <(pressed) = 4> then
    set [mode] to [race]
  end
  if <(pressed) = 5> then
    set [mode] to [hand]
  end
  if <<(pressed) = 4> or <(pressed) = 5>> then
    set [finished] to 0
    set [first] to 0
    broadcast [race]
  end
  if <(pressed) = 6> then
    set [mode] to [table]
    broadcast [make the table]
  end
end

define next speed :: fast
if <(pause) = 0.03> then
  set [pause] to 0
else
  if <(pause) = 0> then
    set [pause] to 0.2
  else
    set [pause] to 0.03
  end
end

when I receive [mix]
mix the bars

when stage clicked
if <(mouse y) > -80> then
  if <(mode) = [ready]> then
    broadcast [next robot]
  end
  if <(mode) = [hand]> then
    set [picked] to ([floor] of (((mouse x) + 232) / 10.6))
    if <<(picked) > 0> and <(picked) < 21>> then
      broadcast [bar clicked]
    end
  end
end

when I receive [lane done]
if <(finished) = 2> then
  set [mode] to [ready]
  start sound [Win]
end` },
  sprites: [
    { name: 'Lane', from: 'Lane', y: 16, costume: 'preview', vars: { id: 0, robot: 1, a: 0, b: 0, i: 0, compares: 0, swaps: 0, 'done low': 0, 'done high': 21, changed: 0, keep: 0, quick: 0, best: 0 }, lists: { bars: [] }, sounds: ['Collect', 'Pop'], give: `
define type (text) at (left) (up) size (big) :: fast
set size to (big) %
set [keep] to 0
repeat (length of (text))
  change [keep] by 1
  go to x: ((left) + (((keep) * (big)) * 0.2)) y: (up)
  switch costume to (letter (keep) of (text))
  stamp
end`, code: `
when green flag clicked
hide
set [id] to 1
set [robot] to 1
create clone of [myself]
set [id] to 2
set [robot] to 3
create clone of [myself]
set [id] to 0

when I receive [show lanes]
if <(id) > 0> then
  fresh start
  draw the lane
end

define fresh start :: fast
delete all of [bars]
set [i] to 0
repeat 20
  change [i] by 1
  add (item (i) of [start]) to [bars]
end
set [a] to 0
set [b] to 0
set [compares] to 0
set [swaps] to 0
set [done low] to 0
set [done high] to 21

when I receive [next robot]
if <(id) > 0> then
  if <([ceiling] of (((mouse x) + 240) / 240)) = (id)> then
    set [robot] to (((robot) mod 3) + 1)
    start sound [Pop]
    draw the lane
  end
end

when I receive [race]
if <(id) > 0> then
  fresh start
  draw the lane
  if <<(mode) = [hand]> and <(id) = 1>> then
    wait until <(done low) = 20>
  else
    run (robot)
  end
  set [a] to 0
  set [b] to 0
  set [done low] to 20
  draw the lane
  change [finished] by 1
  if <(finished) = 1> then
    set [first] to (id)
    start sound [Collect]
  end
  broadcast [lane done]
end

define run (which)
if <(which) = 1> then
  bubble sort
end
if <(which) = 2> then
  selection sort
end
if <(which) = 3> then
  insertion sort
end

define bubble sort
set [changed] to 1
repeat until <<(changed) = 0> or <(done high) = 2>>
  set [changed] to 0
  set [i] to 0
  repeat ((done high) - 2)
    change [i] by 1
    look at (i) ((i) + 1)
    if <(item (a) of [bars]) > (item (b) of [bars])> then
      swap them
      set [changed] to 1
    end
  end
  change [done high] by -1
end

define selection sort
repeat 19
  set [best] to ((done low) + 1)
  set [i] to (best)
  repeat (20 - (i))
    change [i] by 1
    look at (best) (i)
    if <(item (i) of [bars]) < (item (best) of [bars])> then
      set [best] to (i)
    end
  end
  change [done low] by 1
  if <not <(best) = (done low)>> then
    set [a] to (done low)
    set [b] to (best)
    swap them
  end
end

define insertion sort
set [done low] to 1
repeat 19
  set [i] to (done low)
  set [changed] to 1
  repeat until <<(i) = 0> or <(changed) = 0>>
    look at (i) ((i) + 1)
    set [changed] to 0
    if <(item (a) of [bars]) > (item (b) of [bars])> then
      swap them
      set [changed] to 1
    end
    change [i] by -1
  end
  change [done low] by 1
end

define look at (left) (right)
set [a] to (left)
set [b] to (right)
change [compares] by 1
tick

define swap them
set [keep] to (item (a) of [bars])
replace item (a) of [bars] with (item (b) of [bars])
replace item (b) of [bars] with (keep)
change [swaps] by 1
tick

define tick
if <(quick) = 0> then
  draw the lane
  wait (pause) seconds
end

when I receive [bar clicked]
if <(id) = 1> then
  start sound [Pop]
  if <(a) = 0> then
    set [a] to (picked)
  else
    set [b] to (picked)
    if <not <(a) = (b)>> then
      swap them
    end
    set [a] to 0
    set [b] to 0
    check your bars
  end
  draw the lane
end

define check your bars :: fast
set [i] to 1
repeat until <not <(item (i) of [bars]) = (i)>>
  change [i] by 1
end
if <(i) = 21> then
  set [done low] to 20
end

when I receive [make the table]
if <(id) = 0> then
  set [quick] to 1
  delete all of [results]
  set [order] to 0
  repeat 3
    change [order] by 1
    broadcast [mix]
    wait 0.05 seconds
    set [robot] to 0
    repeat 3
      change [robot] by 1
      fresh start
      run (robot)
      add ((compares) + (swaps)) to [results]
    end
  end
  set [order] to 1
  draw the table
end

define draw the lane :: fast
clear graphic effects
set size to 100 %
go to x: (((id) * 236) - 354) y: 16
switch costume to [lane]
stamp
set size to 60 %
set [keep] to 0
repeat 20
  change [keep] by 1
  set [color] effect to 0
  if <<(keep) > (done low)> and <(keep) < (done high)>> then
    set [color] effect to 85
  end
  set [brightness] effect to 0
  if <<(keep) = (a)> or <(keep) = (b)>> then
    set [brightness] effect to 60
  end
  go to x: ((((id) * 236) - 469) + ((keep) * 10.6)) y: -72
  switch costume to (join [h] (item (keep) of [bars]))
  stamp
end
clear graphic effects
if <<(mode) = [hand]> and <(id) = 1>> then
  type [YOU] at (((id) * 236) - 464) 102 size 48
else
  type (item (robot) of [robots]) at (((id) * 236) - 464) 102 size 48
end
type (join [LOOK ] (compares)) at (((id) * 236) - 464) 82 size 36
type (join [SWAP ] (swaps)) at (((id) * 236) - 380) 82 size 36

define draw the table :: fast
erase all
go to x: 0 y: 16
set size to 100 %
switch costume to [table]
stamp
type [LOOKS + SWAPS] at -222 100 size 34
set [i] to 0
repeat 3
  change [i] by 1
  type (item (i) of [orders]) at (((i) * 108) - 196) 100 size 38
  type (item (i) of [robots]) at -222 (92 - ((i) * 48)) size 46
  set [best] to 1
  if <(item (((i) * 3) - 1) of [results]) < (item (((i) * 3) - 2) of [results])> then
    set [best] to 2
  end
  if <(item ((i) * 3) of [results]) < (item (((i) * 3) - (3 - (best))) of [results])> then
    set [best] to 3
  end
  set size to 100 %
  switch costume to [best]
  go to x: (((i) * 108) - 156) y: (92 - ((best) * 48))
  stamp
end
set [i] to 0
repeat 9
  change [i] by 1
  type (item (i) of [results]) at ((([ceiling] of ((i) / 3)) * 108) - 188) (92 - (((((i) - 1) mod 3) + 1) * 48)) size 60
end` },
    { name: 'Buttons', from: 'Buttons', x: -104, y: -112, vars: { id: 0 }, sounds: ['Pop'], code: `
when green flag clicked
set [id] to 0
repeat 7
  change [id] by 1
  switch costume to ((id) + 0)
  if <(id) < 4> then
    go to x: (((id) * 104) - 208) y: -112
  else
    go to x: (((id) * 104) - 572) y: -153
  end
  show
  create clone of [myself]
end
set [id] to 0
hide

when this sprite clicked
start sound [Pop]
set [pressed] to (id)
broadcast [button]
set size to 92 %
wait 0.1 seconds
set size to 100 %

when I receive [button]
wait 0 seconds
light up

when I receive [lane done]
wait 0 seconds
light up

define light up :: fast
clear graphic effects
if <(id) = (order)> then
  set [brightness] effect to 14
end
if <<(id) < 7> and <<(mode) = [race]> or <(mode) = [hand]>>> then
  set [ghost] effect to 55
end` },
    { name: 'Medal', from: 'Medal', visible: false, size: 70, code: `
when I receive [race]
hide

when I receive [button]
if <not <(mode) = [race]>> then
  hide
end

when I receive [lane done]
if <(finished) = 1> then
  go to x: (((first) * 236) - 262) y: 96
  set size to 20 %
  show
  repeat 10
    change size by 5
    turn right 36 degrees
  end
end` },
  ],
  steps: [
    { title: 'Make an order', do: 'start holds the numbers 1 to 20. Random: insert each at a random place. Reversed: always insert at 1. Nearly: sorted, but three bars were moved.' },
    { title: 'Draw a lane', do: 'Each lane is a clone with its own list bars. It stamps its panel, then 20 bars. The costume name is h and the number, like h12.' },
    { title: 'Look and swap', do: 'All robots use the same two tools: look at two bars, swap two bars. Both count, draw and wait for a moment.', code: 'set [keep] to (item (a) of [bars])\nreplace item (a) of [bars] with (item (b) of [bars])\nreplace item (b) of [bars] with (keep)' },
    { title: 'Bubble sort', do: 'Look at neighbors from left to right. Is the left one bigger? Swap. After each round the biggest is at the end. A round without a swap means: done!' },
    { title: 'Selection sort', do: 'Find the smallest bar in the open part. Swap it to the front of this part. Many looks, but very few swaps.' },
    { title: 'Insertion sort', do: 'The left part is always sorted. Take the next bar and let it walk to the left until its neighbor is smaller.' },
    { title: 'Race', do: 'Both lanes copy the same start list. So the race is fair. The first one gets the medal.' },
    { title: 'You and the table', do: 'By hand, two clicks swap two bars. The table lets every robot work on every order in quick mode, without drawing.' },
  ],
  hints: ['A number disappears when you swap? You need keep. Without it the second replace copies the new value.', 'Selection sort can never need more than 19 swaps.', 'Try insertion sort with the order NEARLY. Then look at the table.', 'Both robots must start with their own copy of the list.'],
  extra: ['Add a fourth robot: shake sort goes left to right, then right to left.', 'Play a sound for each look. High bars get a high pitch.', 'Let the table use the middle of 5 races for the random order.'],
  goals: [
    { medal: 'bronze', step: 1, text: 'Three orders with the numbers 1 to 20', test: [...go, ['is', 'new Set(l("start").map(Number)).size === 20 && l("start").some((q, i) => q != i + 1)', 'Random should hold each number once.'], T(at.order(2)), ['wait', 0.2], ['is', 'l("start").every((q, i) => q == 20 - i)', 'Reversed should go from 20 down to 1.'], T(at.order(3)), ['wait', 0.2], ['is', 'new Set(l("start").map(Number)).size === 20 && l("start").filter((q, i) => q != i + 1).length < 14', 'Nearly sorted should have only a few bars out of place.']] },
    { medal: 'silver', step: 4, text: 'Bubble sort needs 190 looks for a reversed row', test: [...go, T(at.order(2)), ['wait', 0.2], ['set', 'pause', 0], ...race, ['until', 'v("mode") === "ready"', 60, 'Both robots should get done.'], ['is', 'all("Lane").find((q) => q.v("id") == 1).v("compares") == 190 && all("Lane").find((q) => q.v("id") == 1).v("swaps") == 190', 'For 20 reversed bars it takes 190 looks and 190 swaps.']] },
    { medal: 'silver', step: 5, text: 'A click changes the robot, selection sort swaps little', test: [...go, T([-118, 20]), ['wait', 0.2], ['is', 'all("Lane").find((q) => q.v("id") == 1).v("robot") == 2', 'A click on the left lane should bring the next robot.'], ['set', 'pause', 0], ...race, ['until', 'v("mode") === "ready"', 60, 'Both robots should get done.'], ['is', 'all("Lane").find((q) => q.v("id") == 1).v("swaps") < 20 && all("Lane").find((q) => q.v("id") == 1).v("compares") == 190', 'Selection sort needs 190 looks and fewer than 20 swaps.']] },
    { medal: 'silver', step: 7, text: 'With NEARLY, insertion sort beats selection sort', test: [...go, T([-118, 20]), T(at.order(3)), ['wait', 0.2], ['set', 'pause', 0], ...race, ['until', 'v("mode") === "ready"', 60, 'Both robots should get done.'], ['is', 'v("first") == 2', 'Insertion sort on the right should be first.']] },
    { medal: 'gold', step: 8, text: 'You can sort by hand', test: [...go, T(at.act(2)), ['wait', 0.2], ['is', 'v("mode") === "hand"', 'BY HAND should start.'], ['is', '(window.b = l("start").map(Number), true) && window.b.length === 20', 'The list start should have 20 bars.'], ['bot', `(() => { const W = window; W.f = (W.f ?? 0) + 1; const x = (i) => i * 10.6 - 226.5; if (W.q && W.q.length) return W.q.shift(); const b = W.b, i = b.findIndex((q, k) => q !== k + 1); if (i < 0) return []; const j = b.indexOf(i + 1); [b[i], b[j]] = [b[j], b[i]]; const m = (k, d) => ({ keys: [], mouse: [x(k + 1), 0, d] }); W.q = [m(i, true), m(i, true), m(i, false), m(i, false), m(j, false), m(j, true), m(j, true), m(j, false), m(j, false)]; return m(i, false) })()`, 25, 'all("Lane").some((q) => q.v("id") == 1 && q.v("done low") == 20)'], ['wait', 0.2], ['is', 'all("Lane").find((q) => q.v("id") == 1).v("done low") == 20', 'When your bars are sorted, you should be done.'], ['is', 'all("Lane").find((q) => q.v("id") == 1).v("swaps") < 20', 'Your swaps should count.']] },
    { medal: 'gold', step: 8, text: 'The table tests all 9 pairs', test: [...go, T(at.act(3)), ['until', 'l("results").length === 9', 30, 'results should get 9 numbers.'], ['is', 'l("results")[3] == 380', 'Bubble sort with a reversed row takes 380.'], ['is', 'Number(l("results")[8]) < Number(l("results")[7])', 'For a nearly sorted row insertion sort should need less than selection sort.']] },
  ],
  play: [...go, ['wait', 0.2], ...race, ['wait', 4], ['shot'], ['until', 'v("mode") === "ready"', 90, 'the race ends'], ['wait', 0.6], ['is', 'v("first") > 0', 'a winner'], ['shot'], T(at.act(3)), ['until', 'l("results").length === 9', 30, 'table'], ['wait', 0.2], ['shot'], T(at.order(2)), ['wait', 0.3], T([118, 20]), ['wait', 0.2], T(at.act(2)), ['wait', 0.3], ['tap', -215.9, 0], ['wait', 0.2], ['tap', -14.5, 0], ['wait', 0.3], ['shot'], ['flag'], ['wait', 0.4], ['is', 'v("mode") === "ready"', 'flag'], ['shot']],
}
