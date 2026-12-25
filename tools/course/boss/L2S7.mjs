import { C, lite, pic } from '../../art/draw.mjs'
import { cast } from '../../art/cast.mjs'
import { things } from '../../art/things.mjs'
import { wallPic } from '../../art/scenes.mjs'
import { S, letters, card, put, write, wipe, born } from './kit.mjs'
// @ start of the hero, o coin, s v slime, d drone, w green walker, r red flask, a antidote, b shield, c chest, G gate
const ROOMS = [
  ['############', '#@...#..o..#', '#.##.#.##..#', '#.#o....#..#', '#.#..s..#.oG', '#....#....##', '#.o..#v.r..#', '#.......o..#', '############'],
  ['############', '#@.....#o..#', '####.#.#.#.#', '#o...#...#.#', '#.##.###.#.G', '#.#..w..b..#', '#.#.#####.##', '#o..d....o.#', '############'],
  ['############', '#@..#..o...#', '#.#.#.####.#', '#.#...#..v.#', '#.###.#.c#.G', '#o..s.#.##.#', '###.#.#..o.#', '#a..#w..d..#', '############'],
  ['############', '#@...w...o.#', '#.##.##.##.#', '#o#..d...#.#', '#.#.####.#.G', '#...s..v...#', '#.##.##.##b#', '#o...w...o.#', '############']]
const COLORS = ['#7A6BC0', '#3E8FA8', '#B0568F', '#8A5AC8']
const T = (q, k) => pic(40, 40, (p) => put(p, { ...q, cx: q.w / 2, cy: q.h / 2 }, 20, 20, k)), tile = (n) => things.Ground.costumes[n]
const shield = pic(40, 40, (p) => p.path('M20 6L33 11V20Q32 30 20 35Q8 30 7 20V11Z', [lite(C.sky, 0.4), C.sky], C.ink, 2.6).path('M20 11V30M12 18H28', null, '#FFFFFF', 3))
const small = (q, k) => pic(44, 40, (p) => { put(p, { ...q, cx: q.w / 2, cy: q.h / 2 }, 22, 20, k) })
const shop = pic(330, 210, (p) => { card(p, 5, 4, 320, 196, 24); p.text('SHOP', 165, 40, 30, '#FFE27A'); for (let i = 0; i < 3; i++) { p.rect(24, 54 + i * 42, 282, 36, 12, 'rgba(255,255,255,0.09)').circ(44, 72 + i * 42, 12, '#7F5DF9', '#FFFFFF', 2).text(String(i + 1), 44, 78 + i * 42, 18, '#FFFFFF') } for (const [i, q, s, c] of [[0, things.Life.costumes.full, 'Heal one heart', 3], [1, null, 'Shield for 2 hits', 3], [2, things.Life.costumes.empty, 'One more heart', 5]]) { if (q) put(p, { ...q, cx: 17, cy: 16 }, 76, 72 + i * 42, 0.7); else put(p, { ...shield, cx: 20, cy: 20 }, 76, 72 + i * 42, 0.62); p.text(s, 98, 78 + i * 42, 17, '#FFFFFF', { align: 'start' }).text(String(c), 268, 78 + i * 42, 18, '#FFE27A'); put(p, things['Gold Coin'].costumes['coin-1'], 288, 72 + i * 42, 0.5) } p.text('Space: go on', 165, 190, 15, '#D8CCFA') })
const note = pic(300, 120, (p) => card(p, 5, 4, 290, 104, 24))
const start = [['until', 'v("mode") === "play"', 5, 'Room 1 should start and mode be play.'], ['wait', 0.2]]
const walker = (secs, stop) => ['bot', `(() => { const W = window, h = s('Hero'); if (v('mode') === 'shop') { W.f = (W.f ?? 0) + 1; return W.f % 8 < 3 ? [v('coins') >= 3 && v('health') < v('max health') ? '1' : v('coins') >= 5 ? '3' : 'space'] : [] } if (v('mode') !== 'play') return []; const m = l('map').slice(v('room') * 9 - 9, v('room') * 9), cell = (x, y) => [Math.round((x + 220) / 40), Math.round((160 - y) / 40)], [cx, cy] = cell(h.x, h.y), foes = all('Foe'), things = all('Thing').filter((t) => 'orbac'.includes(t.v('kind'))), left = things.filter((t) => t.v('kind') === 'o'); const goals = new Set((left.length ? things.filter((t) => t.v('kind') !== 'r' || v('health') < 5) : [{ x: 220, y: 0 }]).map((t) => cell(t.x, t.y).join())); const near = (x, y, d) => foes.some((f) => Math.hypot(f.x - (x * 40 - 220), f.y - (160 - y * 40)) < d); const find = (d) => { const q = [[cx, cy, null]], seen = new Set([cx + ',' + cy]); while (q.length) { const [x, y, a] = q.shift(); if (goals.has(x + ',' + y)) return a ?? [x, y]; for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + i, Y = y + j, k = X + ',' + Y; if (seen.has(k) || !m[Y] || !m[Y][X] || m[Y][X] === '#' || near(X, Y, d)) continue; seen.add(k); q.push([X, Y, a ?? [X, Y]]) } } }; const calm = find(58) ?? find(46); W.wait = calm ? Math.max(0, (W.wait ?? 0) - 3) : (W.wait ?? 0) + 1; const go = calm ?? (W.wait > 130 ? find(0) : undefined) ?? (near(cx, cy, 60) ? [[1, 0], [-1, 0], [0, 1], [0, -1], [0, 0]].map(([i, j]) => [cx + i, cy + j]).filter(([x, y]) => m[y][x] !== '#').sort((p, q) => { const D = (c) => Math.min(...foes.map((f) => Math.hypot(f.x - (c[0] * 40 - 220), f.y - (160 - c[1] * 40)))); return D(q) - D(p) })[0] : [cx, cy]); const tx = go[0] * 40 - 220, ty = 160 - go[1] * 40, k = []; const X = Math.abs(tx - h.x) > 3, Y = Math.abs(ty - h.y) > 3, side = go[0] !== cx; if (Y && (side || !X)) k.push(ty > h.y ? 'up arrow' : 'down arrow'); else if (X) k.push(tx > h.x ? 'right arrow' : 'left arrow'); return k })()`, secs, stop]
const setOut = (make) => `define set out (marks) :: fast
set [copy] to 1
set [row] to 1
repeat 9
  set [col] to 1
  repeat 12
    set [kind] to (letter (col) of (item ((((room) - 1) * 9) + (row)) of [map]))
    if <(marks) contains (kind) ?> then
      go to x: (((col) * 40) - 260) y: (200 - ((row) * 40))
      ${make}
    end
    change [col] by 1
  end
  change [row] by 1
end
set [copy] to 0`
export default {
  id: 'L2S7', title: 'Dungeon of Hearts', idea: 'One block called hurt decides everything: shield, blink time, half hearts, poison and push back, always in the same order.',
  story: 'Four rooms lie between you and daylight. Pick up every coin and the gate opens. Slimes hit hard, drones follow you, and the green walkers are poisonous. Spend your coins well!', how: 'Arrow keys walk. Collect all coins of a room, then leave by the gate on the right. In the shop press 1, 2 or 3 to buy and space to go on.',
  power: [['define hurt (halves) (poison)', 'one block for every kind of hit'], ['create clone of [myself]', 'foes and things from the map'], ['(item (n) of [map])', 'one line of a room']],
  art: { Walls: { costumes: Object.fromEntries(ROOMS.map((m, i) => ['room' + (i + 1), wallPic(m.map((r) => r.replace(/[^#]/g, '.')), COLORS[i])])) }, Things: { costumes: { o: T(things['Gold Coin'].costumes['coin-1'], 0.62), r: T(things.Flask.costumes.red, 0.7), a: T(things.Flask.costumes.green, 0.7), b: shield, c: T(tile('chest-shut'), 0.9), G: T(tile('door-shut'), 1), open: T(tile('door-open'), 1) } }, Foes: { costumes: { s1: small(cast.Slime.costumes['slime-a'], 0.52), s2: small(cast.Slime.costumes['slime-b'], 0.52), d1: small(cast.Drone.costumes['drone-a'], 0.52), d2: small(cast.Drone.costumes['drone-b'], 0.52), w1: small(cast.Critter.costumes['walker-1'], 0.75), w2: small(cast.Critter.costumes['walker-2'], 0.75) } }, Shop: { costumes: { shop, note } }, Ink: { costumes: letters('0123456789 ABCDEFGHIKLMNOPRSTUVWXY!:') } },
  backdrops: ['Dungeon Floor'],
  vars: { mode: 'note', room: 1, health: 6, 'max health': 6, shield: 0, poison: 0, coins: 0, left: 0, hit: 0, 'hit x': 0, 'hit y': 0, blink: 0, ticks: 0, rest: 0, row: 0, col: 0, text: '' }, lists: { map: ROOMS.flat() },
  stage: { sounds: ['Win', 'Lose', 'Collect'], code: `
when green flag clicked
set [mode] to [note]
set [health] to 6
set [max health] to 6
set [shield] to 0
set [coins] to 0
set [room] to 1
repeat until <<(room) > 4> or <(mode) = [lost]>>
  play the room
end
if <(room) > 4> then
  set [mode] to [won]
  set [text] to [DAYLIGHT! YOU MADE IT!]
  start sound [Win]
  broadcast [draw]
end

define play the room
set [hit] to 0
set [blink] to 0
set [poison] to 0
set [rest] to 0
set [mode] to [note]
set [text] to (join [ROOM ] (room))
broadcast [build]
broadcast [draw]
wait 1.2 seconds
set [mode] to [play]
broadcast [draw]
wait until <not <(mode) = [play]>>
if <(mode) = [lost]> then
  set [text] to [NO HEARTS LEFT]
  start sound [Lose]
  broadcast [draw]
else
  start sound [Collect]
  change [room] by 1
  if <(room) < 5> then
    set [mode] to [shop]
    broadcast [draw]
    wait until <not <(mode) = [shop]>>
  end
end

when [space] key pressed
if <(mode) = [shop]> then
  set [mode] to [note]
end

when [1] key pressed
if <<(mode) = [shop]> and <(health) < (max health)>> then
  pay 3
  if <(row) = 1> then
    heal 2
  end
end

when [2] key pressed
if <(mode) = [shop]> then
  pay 3
  change [shield] by ((row) * 2)
  broadcast [draw]
end

when [3] key pressed
if <<(mode) = [shop]> and <(max health) < 12>> then
  pay 5
  change [max health] by ((row) * 2)
  change [health] by ((row) * 2)
  broadcast [draw]
end

define pay (price) :: fast
set [row] to 0
if <(coins) > ((price) - 1)> then
  change [coins] by (0 - (price))
  set [row] to 1
  start sound [Collect]
end

define heal (halves) :: fast
change [health] by (halves)
if <(health) > (max health)> then
  set [health] to (max health)
end
broadcast [draw]` },
  sprites: [
    { name: 'Walls', from: 'Walls', give: 'when I receive [build]\nswitch costume to (join [room] (room))' },
    { name: 'Thing', from: 'Things', x: 220, y: 0, costume: 'G', rot: "don't rotate", vars: { copy: 0, kind: '' }, sounds: ['Coin', 'Magic Spell', 'Collect', 'Door Closing'], give: setOut('create clone of [myself]'), code: `
when I receive [build]
if <(copy) = 1> then
  delete this clone
end
hide
set [left] to 0
set out [orabcG]

when I start as a clone
switch costume to (kind)
if <(kind) = [o]> then
  change [left] by 1
end
show
forever
  if <<(kind) = [G]> and <(left) = 0>> then
    switch costume to [open]
  end
  if <<touching [Hero] ?> and <(mode) = [play]>> then
    be used
  end
end

define be used
if <(kind) = [G]> then
  if <(left) = 0> then
    set [mode] to [done]
    start sound [Door Closing]
  end
  stop [this script]
end
if <(kind) = [o]> then
  change [coins] by 1
  change [left] by -1
  start sound [Coin]
end
if <(kind) = [r]> then
  change [health] by 2
  if <(health) > (max health)> then
    set [health] to (max health)
  end
  start sound [Magic Spell]
end
if <(kind) = [a]> then
  set [poison] to 0
  start sound [Magic Spell]
end
if <(kind) = [b]> then
  change [shield] by 2
  start sound [Collect]
end
if <(kind) = [c]> then
  change [max health] by 2
  set [health] to (max health)
  start sound [Magic Spell]
end
broadcast [draw]
delete this clone` },
    { name: 'Foe', from: 'Foes', visible: false, rot: "don't rotate", vars: { copy: 0, kind: '', pace: 2 }, give: setOut('create clone of [myself]'), code: `
when I receive [build]
if <(copy) = 1> then
  delete this clone
end
hide
set out [svdw]

when I start as a clone
set [pace] to 1.8
if <(kind) = [v]> then
  point in direction 0
  set [kind] to [s]
end
if <(kind) = [w]> then
  point in direction 180
  set [pace] to 1.3
end
show
forever
  if <(mode) = [play]> then
    if <(kind) = [d]> then
      follow the hero
    else
      walk between walls
    end
    switch costume to (join (kind) ((([floor] of ((ticks) / 8)) mod 2) + 1))
    if <touching [Hero] ?> then
      set [hit x] to (x position)
      set [hit y] to (y position)
      set [hit] to (kind)
    end
  end
end

define follow the hero :: fast
if <(distance to [Hero]) < 190> then
  point towards [Hero]
  move 0.9 steps
end

define walk between walls :: fast
move (pace) steps
if <touching [Walls] ?> then
  move (0 - (pace)) steps
  if <(kind) = [w]> then
    turn right ((pick random 1 to 3) * 90) degrees
  else
    turn right 180 degrees
  end
end` },
    { name: 'Hero', from: 'Pixel Map', x: -180, y: 120, size: 58, costume: 'down-1', rot: 'left-right', vars: { 'push x': 0, 'push y': 0, look: 'down' }, sounds: ['Oops', 'Clang'], code: `
when I receive [build]
set [push x] to 0
set [push y] to 0
go to x: -180 y: 120
forever
  if <(mode) = [play]> then
    one moment
  end
end

define one moment :: fast
change [ticks] by 1
if <not <(hit) = 0>> then
  if <(hit) = [s]> then
    hurt 2 0
  end
  if <(hit) = [d]> then
    hurt 1 0
  end
  if <(hit) = [w]> then
    hurt 1 3
  end
  set [hit] to 0
end
let time work
walk
set [ghost] effect to (((blink) mod 6) * 14)

define hurt (halves) (sick) :: fast
if <(blink) = 0> then
  set [blink] to 45
  set [rest] to 0
  push away
  if <(shield) > 0> then
    change [shield] by -1
    start sound [Clang]
  else
    lose (halves)
    if <(sick) > 0> then
      set [poison] to (sick)
    end
  end
  broadcast [draw]
end

define lose (halves) :: fast
change [health] by (0 - (halves))
start sound [Oops]
if <(health) < 1> then
  set [health] to 0
  set [mode] to [lost]
end
broadcast [draw]

define push away :: fast
set [push x] to (((x position) - (hit x)) / 3)
set [push y] to (((y position) - (hit y)) / 3)

define let time work :: fast
if <(blink) > 0> then
  change [blink] by -1
end
change [rest] by 1
if <(poison) > 0> then
  if <((rest) mod 60) = 0> then
    change [poison] by -1
    lose 1
  end
else
  if <<((rest) mod 240) = 0> and <(health) < (max health)>> then
    change [health] by 1
    broadcast [draw]
  end
end

define walk :: fast
step (push x) (push y)
set [push x] to ((push x) * 0.8)
set [push y] to ((push y) * 0.8)
if <key [right arrow] pressed?> then
  point in direction 90
  set [look] to [side]
  step 3.4 0
end
if <key [left arrow] pressed?> then
  point in direction -90
  set [look] to [side]
  step -3.4 0
end
if <key [up arrow] pressed?> then
  set [look] to [up]
  step 0 3.4
end
if <key [down arrow] pressed?> then
  set [look] to [down]
  step 0 -3.4
end
switch costume to (join (join (look) [-]) ((([floor] of ((ticks) / 6)) mod 2) + 1))

define step (dx) (dy) :: fast
change x by (dx)
if <touching [Walls] ?> then
  change x by (0 - (dx))
end
change y by (dy)
if <touching [Walls] ?> then
  change y by (0 - (dy))
end` },
    { name: 'Hearts', from: 'Life', x: -222, y: 161, size: 66, visible: true, costume: 'full', vars: { id: 0 }, code: `
when green flag clicked
hide
hang up hearts

define hang up hearts :: fast
set [id] to 0
repeat 6
  change [id] by 1
  go to x: (((id) * 25) - 246) y: 161
  create clone of [myself]
end
set [id] to 0

when I receive [draw]
if <(id) > 0> then
  switch costume to [empty]
  if <(health) > (((id) * 2) - 2)> then
    switch costume to [half]
  end
  if <(health) > (((id) * 2) - 1)> then
    switch costume to [full]
  end
  if <((id) * 2) > (max health)> then
    hide
  else
    show
  end
end` },
    { name: 'Shop', from: 'Shop', x: 0, y: 0, visible: false, code: `
when I receive [draw]
if <(mode) = [play]> then
  hide
else
  switch costume to [note]
  if <(mode) = [shop]> then
    switch costume to [shop]
  end
  show
end` },
    { name: 'Ink', from: 'Ink', visible: false, vars: { copy: 0, n: 0 }, give: S(write, wipe('draw'), born), code: `
when I receive [draw]
wait 0 seconds
if <(copy) = 0> then
  write the numbers
end

define write the numbers :: fast
write (join [COINS ] (coins)) at -60 160 size 56
write (join [SHIELD ] (shield)) at 40 160 size 56
if <(poison) > 0> then
  write [POISON!] at 142 160 size 56
end
if <<not <(mode) = [play]>> and <not <(mode) = [shop]>>> then
  write (text) at (0 - (((length of (text)) + 1) * 5.8)) 6 size 58
end` },
  ],
  steps: [
    { title: 'Rooms from a map', do: 'The list map holds four rooms with nine lines each. The block set out goes through all letters and makes a clone at the place of each letter it looks for.' },
    { title: 'Walk and stop', do: 'The block step moves in x, asks for walls and goes back if needed. Then it does the same in y. So the hero slides along a wall.' },
    { title: 'Three kinds of foe', do: 'Slimes walk straight and turn at walls. Walkers take a random turn. Drones fly to the hero when it is near. A foe that touches writes its letter into hit.' },
    { title: 'The block hurt', do: 'It gets the halves to lose and the poison. First ask blink: still safe? Then nothing happens. Else set blink, push the hero away and look at the shield.', code: 'if <(shield) > 0> then\n  change [shield] by -1\nelse\n  lose (halves)\nend' },
    { title: 'Half hearts', do: 'health counts halves. Heart number id is full from id times 2 on, half one below, and else empty. All six hearts use the same script.', code: 'if <(health) > (((id) * 2) - 1)> then\n  switch costume to [full]\nend' },
    { title: 'Poison and rest', do: 'Every 60 moments poison takes a half, three times. Without poison, 240 quiet moments bring a half back. Poison goes past the shield.' },
    { title: 'Things that help', do: 'Red flasks heal, green ones stop poison, shields hold two hits, and the chest gives one more heart. When no coin is left, the gate opens.' },
    { title: 'The shop', do: 'Between the rooms, keys 1 to 3 buy something. The block pay takes the coins only if there are enough and tells the caller by a 1 or a 0.' },
  ],
  hints: ['All hearts gone in one touch? blink must be set in the same moment as the hit.', 'The hero is stuck in a wall after a push? Use step for the push too, it asks for walls.', 'A slime runs through walls? Move back first, then turn.', 'Hearts wrong after the shop? Send draw after every change of health or max health.'],
  extra: ['Add a fourth foe that steals coins and runs away.', 'Draw a fifth room: nine more lines in map and a wall picture.', 'Let the shield break with a small effect.'],
  goals: [
    { medal: 'bronze', step: 2, text: 'The hero walks, and walls hold it', test: [...start, ['key', 'down arrow', 0.8], ['is', 's("Hero").y < 80 && Math.abs(s("Hero").x + 180) < 6', 'The down arrow should walk down the hall.'], ['key', 'left arrow', 1], ['is', 's("Hero").x > -205', 'The wall on the left should hold the hero.']] },
    { medal: 'bronze', step: 1, text: 'Coins, foes and the gate come from the map', test: [['wait', 0.6], ['is', 'all("Thing").filter((t) => t.v("kind") === "o").length === 5 && clones("Foe") === 2', 'Room 1 has 5 coins and 2 slimes.']] },
    { medal: 'silver', step: 4, text: 'A hit costs 2 halves, then you are safe for a moment', test: [...start, ['set', 'hit x', -200], ['set', 'hit y', 120], ['set', 'hit', 's'], ['wait', 0.1], ['is', 'v("health") == 4 && v("blink") > 20', 'A slime should take 2 of 6 halves and set blink.'], ['set', 'hit', 's'], ['wait', 0.2], ['is', 'v("health") == 4', 'While blink is above 0 nothing may happen.'], ['is', 's("Hero").x > -178', 'The hero should be pushed away from the foe.']] },
    { medal: 'silver', step: 4, text: 'The shield takes the hit', test: [...start, ['set', 'shield', 2], ['set', 'hit', 's'], ['wait', 0.2], ['is', 'v("health") == 6 && v("shield") == 1', 'The hit should cost one shield and no heart.']] },
    { medal: 'silver', step: 6, text: 'Poison works three times and then ends', test: [...start, ['set', 'hit', 'w'], ['wait', 0.2], ['is', 'v("health") == 5 && v("poison") == 3', 'A walker takes one half and poisons.'], ['until', 'v("poison") == 0', 9, 'Poison should end after three times.'], ['is', 'v("health") == 2', 'Poison should have taken three more halves.'], ['until', 'v("health") == 3', 10, 'After a quiet time one half should come back.']] },
    { medal: 'gold', step: 5, text: 'The hearts show halves', test: [...start, ['is', 'all("Hearts").filter((h) => h.visible).length === 3', 'Three hearts at the start.'], ['set', 'hit', 'd'], ['wait', 0.2], ['is', 'all("Hearts").map((h) => h.costume).slice(0, 3).join() === "full,full,half"', 'With 5 halves the third heart should be half.']] },
    { medal: 'gold', step: 8, text: 'Room 1 can be cleared, and the shop sells', test: [...start, ['set', 'health', 6], walker(60, 'v("mode") === "shop" || v("mode") === "lost"'), ['is', 'v("mode") === "shop" && v("coins") == 5', 'With all coins the gate should lead to the shop.'], ['key', '3', 0.1], ['wait', 0.2], ['is', 'v("max health") == 8 && v("coins") == 0', 'Key 3 should sell one more heart for 5 coins.'], ['key', '2', 0.1], ['wait', 0.2], ['is', 'v("shield") == 0 && v("coins") == 0', 'Without coins nothing may be sold.'], ['key', 'space', 0.1], ['until', 'v("room") == 2 && v("mode") === "play"', 5, 'Space should lead to room 2.']] },
  ],
  play: [...start, walker(80, 'v("mode") === "shop" || v("mode") === "lost"'), ['is', 'v("mode") === "shop"', 'room 1 cleared'], ['wait', 0.2], walker(90, 'v("room") == 2 && v("mode") === "play" && v("coins") > 1'), ['shot'], ...[3, 4].flatMap((r) => [walker(90, `v("room") == ${r} && v("mode") === "play" || v("mode") === "lost"`), ['is', `v("room") == ${r}`, 'next room']]), ['wait', 0.5], ['shot'], walker(120, 'v("mode") === "won" || v("mode") === "lost"'), ['is', 'v("mode") === "won"', 'all four rooms'], ['wait', 0.3], ['shot'], ['flag'], ...start, ['set', 'health', 1], ['set', 'hit', 'w'], ['wait', 1], ['is', 'v("mode") === "lost"', 'loses'], ['shot'], ['flag'], ...start, ['is', 'v("health") == 6 && v("room") == 1 && v("coins") == 0', 'plays again']],
}
