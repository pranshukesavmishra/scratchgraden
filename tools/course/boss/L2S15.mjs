import { C, lite, dark, pic } from '../../art/draw.mjs'
import { wallPic } from '../../art/scenes.mjs'
import { S, ALL, letters, write, wipe, born } from './kit.mjs'
const I = C.ink, COL = [C.pink, C.sky, C.mint, C.gold], BOT = ['#7F5DF9', '#FF8A3D', '#2FAE74']
// # wall, a to d shelves, e to h docks (e belongs to a, f to b …), = the bridge
const MAP = ['############', '#a...##...f#', '#....##....#', '#b...##...h#', '#....==....#', '#c...##...e#', '#....##....#', '#d...##...g#', '############']
const at = (ch) => { for (let r = 0; r < 9; r++) { const c = MAP[r].indexOf(ch); if (c >= 0) return r * 12 + c + 1 } }
const crate = (p, x, y, c, k = 1) => p.rect(x - 9 * k, y - 9 * k, 18 * k, 18 * k, 3, [lite(c, 0.35), c], I, 2).path(`M${x - 6 * k} ${y - 6 * k}L${x + 6 * k} ${y + 6 * k}M${x + 6 * k} ${y - 6 * k}L${x - 6 * k} ${y + 6 * k}`, null, dark(c, 0.35), 2)
const hall = pic(480, 360, (p) => { const w = wallPic(MAP.map((r) => r.replace(/[^#]/g, '.')), '#6D5FB0', { style: 'rock' }); p.defs += w.defs; p.raw(w.body); for (let r = 0; r < 9; r++) for (let c = 0; c < 12; c++) { const ch = MAP[r][c], X = c * 40, Y = r * 40; if (ch === '=') { p.rect(X, Y, 40, 40, 0, '#4B4478'); for (let i = 0; i < 4; i++) p.path(`M${X + i * 10} ${Y}h5l-5 6h-5ZM${X + i * 10} ${Y + 34}h5l-5 6h-5Z`, C.gold) } if ('abcd'.includes(ch)) { p.rect(X + 1, Y + 1, 38, 38, 5, ['#8A5A34', '#5E3A1E'], I, 2.4); for (const [a, b] of [[12, 12], [28, 12], [12, 28], [28, 28]]) crate(p, X + a, Y + b, COL['abcd'.indexOf(ch)], 0.72) } if ('efgh'.includes(ch)) p.rect(X + 2, Y + 2, 36, 36, 7, dark(COL['efgh'.indexOf(ch)], 0.15), I, 2.4).path(`M${X + 11} ${Y + 14}H${X + 29}M${X + 20} ${Y + 10}V${Y + 27}M${X + 12} ${Y + 20}L${X + 20} ${Y + 28}L${X + 28} ${Y + 20}`, null, '#FFFFFF', 3.4) } })
const bot = (i, load) => pic(44, 40, (p) => { p.rect(6, 2, 22, 7, 3, I).rect(6, 31, 22, 7, 3, I).rect(3, 6, 34, 28, 9, [lite(BOT[i], 0.35), BOT[i]], I, 2.6).rect(29, 12, 9, 16, 4, '#BFE9FF', I, 1.8); if (load) crate(p, 17, 20, COL[load - 1]); else p.circ(16, 20, 6, 'rgba(255,255,255,0.45)') }, 20, 20)
const lamp = (on) => pic(40, 40, (p) => p.circ(20, 20, 15, on ? 'rgba(52,211,153,0.4)' : 'rgba(251,77,94,0.4)').circ(20, 20, 8, on ? ['#CFFFE8', C.mint, 'r'] : ['#FFD0D5', C.red, 'r'], I, 2))
const onBridge = `all('Robot').filter((r) => Math.abs(r.x) < 39).length`, run = [['wait', 0.4]]
const watch = (secs, stop) => ['bot', `(() => { const W = window, r = all('Robot'); W.both = Math.max(W.both ?? 0, ${onBridge}); for (let i = 0; i < r.length; i++) for (let j = 0; j < i; j++) W.near = Math.min(W.near ?? 999, Math.hypot(r[i].x - r[j].x, r[i].y - r[j].y)); return [] })()`, secs, stop]
const fresh = ['is', '(window.both = 0, window.near = 999, true)', 'The warehouse should run.'], safe = ['is', 'window.near > 26', 'Two robots came too close: a robot must reserve the next square before it moves.']
export default {
  id: 'L2S15', title: 'Robot Warehouse', idea: 'Sharing: a square belongs to one robot, the bridge has a lock, and whoever comes first in the waiting line goes first.',
  story: 'Three robots carry crates from the shelves to the trucks. There is only one narrow bridge, and two robots can not pass each other there. Bring order into the hall!', how: 'Click a shelf to order a crate. Keys 1, 2 and 3 set the speed. L takes the lock away: will they get stuck?',
  power: [['add (id) to [line]', 'the waiting line for the bridge'], ['define find a step to (goal)', 'looks for a way around walls and robots'], ['create clone of [myself]', 'three robots with the same script']],
  art: { Hall: { costumes: { hall } }, Robot: { costumes: Object.fromEntries([0, 1, 2].flatMap((i) => [0, 1, 2, 3, 4].map((l) => [`r${i + 1}-${l}`, bot(i, l)]))) }, Lamp: { costumes: { free: lamp(1), taken: lamp(0) } }, Shelf: { costumes: { spot: pic(40, 40, (p) => p.rect(1, 1, 38, 38, 6, 'rgba(255,255,255,0.35)')) } }, Ink: { costumes: letters(ALL) } },
  backdrops: ['Warehouse Floor'],
  vars: { state: 'work', owner: 0, 'use lock': 1, pace: 2, delivered: 0, 'goal count': 12, seconds: 0, quiet: 0, jam: 0, next: 0, found: 0, k: 0, spot: 0, near: 0, best: 0 },
  lists: { map: MAP, floor: [], taken: [], shelf: [...'abcd'].map((c) => at(c) + 1), dock: [...'efgh'].map((c) => at(c) - 1), 'wait west': [29, 77, 52], 'wait east': [32, 80, 57], orders: [], line: [], todo: [], far: [], ways: [1, -1, 12, -12] },
  stage: { sounds: ['Win', 'Oops', 'Pop'], give: `
when [1] key pressed
set [pace] to 1

when [2] key pressed
set [pace] to 2

when [3] key pressed
set [pace] to 4

when [l] key pressed
set [use lock] to (1 - (use lock))
broadcast [draw]

define read the map :: fast
delete all of [floor]
delete all of [taken]
set [k] to 0
repeat 108
  if <[.=] contains (letter (((k) mod 12) + 1) of (item (([floor] of ((k) / 12)) + 1) of [map])) ?> then
    add 0 to [floor]
  else
    add 1 to [floor]
  end
  add 0 to [taken]
  change [k] by 1
end`, code: `
when green flag clicked
read the map
start the shift
broadcast [robots in]
broadcast [draw]
forever
  wait 1 seconds
  if <(state) = [work]> then
    change [seconds] by 1
    change [quiet] by 1
    if <(quiet) > 7> then
      set [jam] to 1
    end
    if <(delivered) = (goal count)> then
      set [state] to [done]
      start sound [Win]
      if <<(best) = 0> or <(seconds) < (best)>> then
        set [best] to (seconds)
      end
    end
    broadcast [draw]
  end
end

define start the shift :: fast
set [state] to [work]
set [goal count] to 12
set [owner] to 0
set [use lock] to 1
set [delivered] to 0
set [seconds] to 0
set [quiet] to 0
set [jam] to 0
delete all of [orders]
delete all of [line]
repeat (goal count)
  add (pick random 1 to 4) to [orders]
end` },
  sprites: [
    { name: 'Hall', from: 'Hall' },
    { name: 'Lamp', from: 'Lamp', x: 0, y: 48, costume: 'free', code: `
when green flag clicked
forever
  if <(owner) = 0> then
    switch costume to [free]
  else
    switch costume to [taken]
  end
end` },
    { name: 'Shelf', from: 'Shelf', x: -180, y: 120, visible: false, vars: { id: 0 }, sounds: ['Pop'], code: `
when green flag clicked
hide
set [id] to 0
repeat 4
  change [id] by 1
  go to x: -180 y: (200 - ((id) * 80))
  create clone of [myself]
end
set [id] to 0

when I start as a clone
set [ghost] effect to 100
show
forever
  if <touching [mouse-pointer] ?> then
    set [ghost] effect to 40
  else
    set [ghost] effect to 100
  end
end

when this sprite clicked
if <(state) = [work]> then
  add (id) to [orders]
  change [goal count] by 1
  start sound [Pop]
  broadcast [draw]
end` },
    { name: 'Robot', from: 'Robot', x: -60, y: 80, costume: 'r1-0', rot: 'all around', vars: { id: 0, here: 0, order: 0, load: 0, moving: 0 }, sounds: ['Pop', 'Collect'], code: `
when I receive [robots in]
if <(id) > 0> then
  delete this clone
end
hide
repeat 3
  change [id] by 1
  set [here] to (item (id) of [wait west])
  replace item (here) of [taken] with (id)
  go to x: (((((here) - 1) mod 12) * 40) - 220) y: (160 - (([floor] of (((here) - 1) / 12)) * 40))
  create clone of [myself]
end
set [id] to 0

when I start as a clone
show
forever
  take the next order
  drive to (item (order) of [shelf])
  start sound [Pop]
  set [load] to (order)
  dress up
  wait (0.4 / (pace)) seconds
  cross the bridge to 56
  drive to (item (order) of [dock])
  start sound [Collect]
  set [load] to 0
  dress up
  change [delivered] by 1
  wait (0.4 / (pace)) seconds
  cross the bridge to 53
end

define dress up :: fast
switch costume to (join (join [r] (id)) (join [-] (load)))

define take the next order
drive to (item (id) of [wait west])
wait until <(length of [orders]) > 0>
pick up the order

define pick up the order :: fast
set [order] to (item 1 of [orders])
delete 1 of [orders]

define cross the bridge to (far end)
if <(far end) = 56> then
  drive to (item (id) of [wait west])
else
  drive to (item (id) of [wait east])
end
if <(use lock) = 1> then
  add (id) to [line]
  wait until <<(item 1 of [line]) = (id)> and <(owner) = 0>>
  set [owner] to (id)
  delete 1 of [line]
  drive to (far end)
  if <(far end) = 56> then
    drive to (item (id) of [wait east])
  else
    drive to (item (id) of [wait west])
  end
  set [owner] to 0
else
  drive to (far end)
end

define drive to (goal)
repeat until <(here) = (goal)>
  find a step to (goal)
  if <(next) > 0> then
    make the step
  else
    wait 0.1 seconds
  end
end

define make the step
set [moving] to (here)
set [here] to (next)
set [quiet] to 0
turn to my way
repeat (round (8 / (pace)))
  move (40 / (round (8 / (pace)))) steps
end
go to x: (((((here) - 1) mod 12) * 40) - 220) y: (160 - (([floor] of (((here) - 1) / 12)) * 40))
replace item (moving) of [taken] with 0

define turn to my way :: fast
replace item (here) of [taken] with (id)
if <((here) - (moving)) = 1> then
  point in direction 90
end
if <((here) - (moving)) = -1> then
  point in direction -90
end
if <((here) - (moving)) = 12> then
  point in direction 180
end
if <((here) - (moving)) = -12> then
  point in direction 0
end

define find a step to (goal) :: fast
delete all of [far]
repeat 108
  add 0 to [far]
end
delete all of [todo]
add (goal) to [todo]
replace item (goal) of [far] with 1
set [next] to 0
repeat until <<(length of [todo]) = 0> or <(next) > 0>>
  set [spot] to (item 1 of [todo])
  delete 1 of [todo]
  set [k] to 1
  repeat 4
    set [near] to ((spot) + (item (k) of [ways]))
    if <<(near) = (here)> and <(item (spot) of [taken]) = 0>> then
      set [next] to (spot)
    end
    if <<(item (near) of [floor]) = 0> and <<(item (near) of [far]) = 0> and <(item (near) of [taken]) = 0>>> then
      replace item (near) of [far] with 1
      add (near) to [todo]
    end
    change [k] by 1
  end
end` },
    { name: 'Ink', from: 'Ink', visible: false, vars: { copy: 0, n: 0 }, give: S(write, wipe('draw'), born), code: `
when I receive [draw]
wait 0 seconds
if <(copy) = 0> then
  write the walls
end

define write the walls :: fast
write (join (join (join [DONE ] (delivered)) [ OF ]) (goal count)) at -232 161 size 56
write (join [TIME ] (seconds)) at -20 161 size 56
write (join [WAITING ] (length of [line])) at 104 161 size 56
if <(state) = [done]> then
  write (join [SHIFT DONE! BEST TIME: ] (best)) at -150 -160 size 60
else
  if <(jam) = 1> then
    write [JAM! NOBODY CAN MOVE. BRING THE LOCK BACK!] at -226 -160 size 52
  else
    if <(use lock) = 1> then
      write [LOCK ON] at -46 -160 size 56
    else
      write [NO LOCK] at -46 -160 size 56
    end
  end
end` },
  ],
  steps: [
    { title: 'The floor as a list', do: 'The hall has 12 times 9 squares, numbered 1 to 108. floor says 1 for a wall. taken holds the number of the robot that owns a square, or 0.' },
    { title: 'Find a step', do: 'Start at the goal and spread out to free squares, using the list todo as a waiting line. When you reach the robot, the square you came from is its next step.', code: 'if <<(near) = (here)> and <(item (spot) of [taken]) = 0>> then\n  set [next] to (spot)\nend' },
    { title: 'Reserve, then move', do: 'Write the id into taken for the new square before the robot moves. Give the old square back only after it has left. So two robots never want the same place.' },
    { title: 'A robot at work', do: 'Take an order, drive to the shelf, load, cross, drive to the truck, unload, cross back. Every robot runs the same loop with its own variables.' },
    { title: 'The lock', do: 'The variable owner holds the robot that may use the bridge, or 0. Wait until it is 0, write your id into it, cross, and set it back to 0.' },
    { title: 'A fair line', do: 'Without a line the same robot could win every time. Add your id to line and wait until you are the first one and the bridge is free.', code: 'wait until <<(item 1 of [line]) = (id)> and <(owner) = 0>>' },
    { title: 'Leave room', do: 'Give the lock back only when you have left the exit. Robots wait beside the bridge, never in front of it. Otherwise they block each other for ever.' },
    { title: 'Orders and speed', do: 'Orders come from a list, and a click on a shelf adds one. pace changes the steps of a move, but always the whole square of 40 must come out.' },
    { title: 'Prove it', do: 'Let L switch the lock off. If nobody has moved for 8 seconds, show a jam. That is what the lock protects you from.' },
  ],
  hints: ['Two robots melt together? The square must be taken in the same fast block that starts the move.', 'All robots stand still? Print owner and line. Somebody forgot to give the lock back.', 'A robot takes a crate that another one took? Read and delete the order in one fast block.', 'Robots drift off the squares? Put them on the exact place after each move.'],
  extra: ['Add a fourth robot. How much faster is the shift?', 'Give one color priority: it may go to the front of the line.', 'Let robots go to a charger after every fifth crate.'],
  goals: [
    { medal: 'bronze', step: 1, text: 'The floor list knows walls and free squares', test: [...run, ['is', 'l("floor").length === 108 && l("floor").filter((x) => x == 0).length > 40', 'floor should have 108 items.'], ['is', 'clones("Robot") === 3', 'Three robots should be in the hall.']] },
    { medal: 'bronze', step: 4, text: 'The first crate reaches its truck', test: [...run, ['until', 'v("delivered") > 0', 40, 'A robot should bring a crate over the bridge.'], ['is', 'l("orders").length < 12', 'Orders should be taken from the list.']] },
    { medal: 'silver', step: 3, text: 'Robots never bump into each other', test: [...run, fresh, watch(45, 'v("delivered") > 5'), ['is', 'v("delivered") > 3', 'The robots should deliver crates.'], safe] },
    { medal: 'silver', step: 5, text: 'Only one robot is on the bridge', test: [...run, fresh, watch(50, 'v("delivered") > 6'), ['is', 'v("delivered") > 3', 'The robots should deliver crates.'], ['is', 'window.both === 1', 'There must never be two robots on the bridge.']] },
    { medal: 'gold', step: 7, text: 'The whole shift ends without a jam', test: [...run, ['key', '3', 0.1], ['until', 'v("state") === "done"', 60, 'All 12 crates should be delivered.'], ['is', 'v("jam") == 0 && v("delivered") >= v("goal count")', 'Nobody should have been stuck.']] },
    { medal: 'gold', step: 8, text: 'A click on a shelf adds an order', test: [...run, ['is', '(window.o = l("orders").length + v("delivered"), window.g = v("goal count"), true)', 'The warehouse should run.'], ['clickall', 'Shelf', '[2]'], ['wait', 0.1], ['is', 'v("goal count") == window.g + 1 && l("orders").slice(-1)[0] == 3', 'The third shelf should add order 3 at the end.']] },
    { medal: 'gold', step: 9, text: 'L takes the lock away, and a jam is noticed', test: [...run, ['key', '3', 0.1], ['key', 'l', 0.1], ['is', 'v("use lock") == 0', 'L should switch the lock off.'], ['until', `v("owner") == 0 && ${onBridge} > 0`, 30, 'Without the lock the robots should cross without asking.'], ['bot', '(l("taken").forEach((x, i, a) => { if (l("floor")[i] == 0 && x == 0) a[i] = 9 }), [])', 14, 'v("jam") == 1'], ['is', 'v("jam") == 1', 'When all squares are taken and nobody moves for 8 seconds, jam should be 1.']] },
  ],
  play: [...run, fresh, watch(30, 'v("delivered") > 1 && v("owner") > 0 && l("line").length > 0'), ['shot'], ['key', '3', 0.1], watch(70, 'v("state") === "done"'), ['is', 'v("state") === "done" && window.both === 1', 'shift done'], safe, ['wait', 0.2], ['shot'], ['flag'], ...run, ['is', 'v("delivered") == 0 && v("state") === "work" && clones("Robot") === 3', 'plays again'], ['key', 'l', 0.1], ['key', '3', 0.1], ['until', 'v("state") === "done" || v("jam") == 1', 90, 'without the lock it is luck']],
}
