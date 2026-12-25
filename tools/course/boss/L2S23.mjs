import { C, lite, dark, pic } from '../../art/draw.mjs'
import { things } from '../../art/things.mjs'
import { S, ALL, letters, put, card, write, wipe, born } from './kit.mjs'
const T = things.Tower.costumes
const shop = (c, t, cost, art) => pic(54, 52, (p) => { p.rect(1.5, 3, 51, 47, 10, dark(c, 0.5)).rect(1.5, 1.5, 51, 45, 10, [lite(c, 0.45), c], C.ink, 2.2); if (art) put(p, art, 27, 20, 0.66); p.text(t, 27, art ? 43 : 30, art ? 11.5 : 14, '#FFFFFF', { stroke: dark(c, 0.55), sw: 1 }); if (cost) p.text(cost, 27, 39, 12, '#FFFFFF', { stroke: dark(c, 0.55), sw: 1 }) })
const pads = [[-130, 66], [-130, 8], [-120, -52], [-5, 62], [-5, -36], [112, 30], [112, -30], [112, -92], [75, 128]]
const at = (id) => [id * 57 - 269, -155], press = (id) => ['tap', ...at(id)]
const go = [['wait', 0.4], ['key', 'space', 0.05], ['until', 'v("mode") === "build"', 3, 'Space should start the game, mode should be build.']]
const build = (kind, pad) => [press(kind), ['wait', 0.05], ['tap', ...pads[pad - 1]], ['wait', 0.1]]
const wave = (secs, extra = '') => [press(6), ['until', 'v("mode") === "wave"', 2, 'WAVE should send the next wave.'], ['until', `v("mode") !== "wave"${extra}`, secs, 'The wave should come to an end.']]
// the test player: builds by plan, then upgrades, always fast forward
const player = (secs, stop) => ['bot', `(() => { const W = window; W.f = (W.f ?? 0) + 1; const P = ${JSON.stringify(pads)}, B = ${JSON.stringify([1, 2, 3, 4, 5, 6, 7].map(at))}, plan = [[1, 1], [1, 2], [2, 4], [1, 5], [3, 3], [1, 6], [3, 7], [2, 8], [1, 9]], up = [1, 5, 2, 3, 6, 7, 4, 9, 8], price = [0, 50, 60, 80], m = (q, d) => ({ keys: [], mouse: [...q, d] }), tap = (q) => [m(q, false), m(q, true), m(q, false), []]; if (W.job) { const j = W.job.shift(); if (!W.job.length) W.job = null; return j } if (W.f % 4) return []; if (v('fast') == 1) { W.job = tap(B[6]); return [] } const T = all('Tower'), at = (id) => T.find((t) => t.v('id') == id), next = () => { if (v('mode') === 'build') W.job = tap(B[5]) }; for (const [k, id] of plan) if (at(id) && at(id).v('kind') == 0) { if (Number(v('gold')) >= price[k]) W.job = [...tap(B[k - 1]), ...tap(P[id - 1])]; else next(); return [] } for (const L of [1, 2]) for (const id of up) { const t = at(id); if (t && t.v('level') == L) { if (Number(v('gold')) >= price[t.v('kind')] * L) W.job = [...tap(P[id - 1]), ...tap(B[3])]; else next(); return [] } } next(); return [] })()`, secs, stop]
export default {
  id: 'L2S23', title: 'Tower Guard', idea: 'The numbers of every critter live in lists, so each tower can look for the best target.',
  story: 'Hungry critters march down the garden path to your berry store. Build towers, make them better and hold out for ten waves. Each wave is tougher than the last.', how: 'Click a tower kind, then a round place. Click a tower to choose it, then UP makes it better and SELL gives gold back. WAVE sends the next wave, FAST is fast forward.',
  power: [['item (i) of [foe way]', 'how far critter i has come'], ['([sqrt] of ((a) + (b)))', 'the distance from tower to critter'], ['create clone of [myself]', 'each critter has its own id']],
  backdrops: ['Garden Path 1'],
  art: { Spot: { costumes: { pad: pic(50, 50, (p) => p.oval(25, 28, 22, 19, 'rgba(20,60,40,0.35)').circ(25, 25, 20, ['#D9E6C5', '#A9BF95'], '#5C7A58', 2.5).circ(25, 25, 11, 'rgba(255,255,255,0.35)', 'rgba(92,122,88,0.7)', 2)), ...T } }, Shop: { costumes: { one: shop('#8B72FF', '50', '', T['bolt-1']), two: shop('#38BDF8', '60', '', T['frost-1']), three: shop('#FF6AC6', '80', '', T['bubble-1']), better: shop('#34D399', 'UP', ''), sell: shop('#FF8A3D', 'SELL', ''), next: shop('#FB4D5E', 'WAVE', ''), fast: shop('#64748B', 'FAST', '') } }, Range: { costumes: { range: pic(200, 200, (p) => p.circ(100, 100, 98, 'rgba(255,255,255,0.22)', 'rgba(255,255,255,0.9)', 2.5)) } }, Note: { costumes: { title: pic(330, 124, (p) => { card(p, 5, 4, 320, 108, 22); p.text('TOWER GUARD', 165, 72, 36, '#FFFFFF', { stroke: '#2A1F5C', sw: 1.5 }) }), note: pic(330, 124, (p) => card(p, 5, 4, 320, 108, 22)) } }, Painter: { costumes: { dot: pic(4, 4, (p) => p.circ(2, 2, 1, '#FFFFFF')) } }, Ink: { costumes: letters(ALL, '#FFFFFF', '#1D3B2A') } },
  vars: { mode: 'title', gold: 130, wave: 0, health: 10, alive: 0, fast: 1, pick: 1, chosen: 0, pressed: 0, best: 0, text: '', info: '', 'range x': 0, 'range y': 0, 'range size': 0 },
  lists: { 'foe x': [], 'foe y': [], 'foe way': [], 'foe life': [], 'foe slow': [], 'foe full': [], beams: [], price: [50, 60, 80], names: ['BOLT', 'FROST', 'BUBBLE'] },
  stage: { sounds: ['Win', 'Lose', 'Collect', 'Trumpet1'], code: `
when green flag clicked
set [mode] to [title]
set [text] to [SPACE: START]
set [wave] to 0
set [gold] to 130
set [health] to 10
set [chosen] to 0
broadcast [draw]

when [space] key pressed
if <<(mode) = [title]> or <<(mode) = [won]> or <(mode) = [lost]>>> then
  set [mode] to [build]
  set [gold] to 130
  set [wave] to 0
  set [health] to 10
  set [fast] to 1
  set [pick] to 1
  set [chosen] to 0
  broadcast [empty places]
  broadcast [draw]
end

when I receive [button]
if <(pressed) < 4> then
  set [pick] to (pressed)
end
if <(pressed) = 7> then
  set [fast] to (4 - (fast))
end
if <<(pressed) = 6> and <(mode) = [build]>> then
  broadcast [send a wave]
end

when I receive [send a wave]
set [mode] to [wave]
change [wave] by 1
set [alive] to (6 + (wave))
delete all of [foe x]
delete all of [foe y]
delete all of [foe way]
delete all of [foe life]
delete all of [foe slow]
delete all of [foe full]
start sound [Trumpet1]
broadcast [march]
broadcast [draw]
wait until <<(alive) = 0> or <(health) < 1>>
if <(health) < 1> then
  set [mode] to [lost]
  set [text] to [BERRIES GONE]
  start sound [Lose]
else
  change [gold] by (20 + ((wave) * 5))
  set [mode] to [build]
  start sound [Collect]
  if <(wave) = 10> then
    set [mode] to [won]
    set [text] to [GARDEN SAVED!]
    start sound [Win]
  end
end
if <(wave) > (best)> then
  set [best] to (wave)
end
broadcast [draw]` },
  sprites: [
    { name: 'Range', from: 'Range', visible: false, code: `
when I receive [draw]
hide

when I receive [show range]
go to x: (range x) y: (range y)
set size to (range size) %
show` },
    { name: 'Tower', from: 'Spot', costume: 'pad', x: -130, y: 66, vars: { id: 0, kind: 0, level: 0, load: 0, spent: 0, target: 0, i: 0, range: 0, far: 0 }, sounds: ['Pop', 'Pluck', 'Water Drop', 'Zip', 'Coin'],
      lists: { 'place x': pads.map((q) => q[0]), 'place y': pads.map((q) => q[1]), 'range of': [85, 72, 80], damage: [9, 20, 42, 3, 6, 10, 7, 14, 26], reload: [18, 26, 40], noise: ['Pluck', 'Water Drop', 'Zip'] }, code: `
when green flag clicked
set [id] to 0
set [kind] to 0
switch costume to [pad]
repeat 9
  change [id] by 1
  go to x: (item (id) of [place x]) y: (item (id) of [place y])
  show
  create clone of [myself]
end
set [id] to 0
hide

when I receive [empty places]
set [kind] to 0
switch costume to [pad]

when this sprite clicked
if <<(mode) = [build]> or <(mode) = [wave]>> then
  if <<(kind) = 0> and <not <(gold) < (item (pick) of [price])>>> then
    set [kind] to (pick)
    set [level] to 1
    set [load] to 0
    set [spent] to 0
    pay (item (kind) of [price])
  end
  set [chosen] to (id)
  tell about me
end

when I receive [button]
if <<(id) = (chosen)> and <(kind) > 0>> then
  if <<(pressed) = 4> and <(level) < 3>> then
    if <not <(gold) < ((item (kind) of [price]) * (level))>> then
      pay ((item (kind) of [price]) * (level))
      change [level] by 1
    end
  end
  if <(pressed) = 5> then
    start sound [Coin]
    change [gold] by (round ((spent) * 0.6))
    set [kind] to 0
    switch costume to [pad]
    set [chosen] to 0
  end
  tell about me
end

define pay (coins)
start sound [Pop]
change [gold] by (0 - (coins))
change [spent] by (coins)

define tell about me
if <(kind) = 0> then
  set [info] to []
  broadcast [draw]
else
  switch costume to ((((kind) - 1) * 3) + ((level) + 1))
  set [range] to ((item (kind) of [range of]) + ((level) * 8))
  set [info] to (join (item (kind) of [names]) (join [ ] (join (level) (join [  SELL ] (round ((spent) * 0.6))))))
  if <(level) < 3> then
    set [info] to (join (info) (join [  UP ] ((item (kind) of [price]) * (level))))
  end
  broadcast [draw]
  wait 0 seconds
  set [range x] to (x position)
  set [range y] to (y position)
  set [range size] to (range)
  broadcast [show range]
end

when I start as a clone
forever
  if <<(kind) > 0> and <(mode) = [wave]>> then
    change [load] by (0 - (fast))
    if <(load) < 1> then
      find the first in range
      if <(target) > 0> then
        shoot
      end
    end
  end
end

define find the first in range :: fast
set [target] to 0
set [far] to 0
set [i] to 0
repeat (length of [foe x])
  change [i] by 1
  if <<(item (i) of [foe life]) > 0> and <(item (i) of [foe way]) > (far)>> then
    if <([sqrt] of ((((item (i) of [foe x]) - (x position)) * ((item (i) of [foe x]) - (x position))) + (((item (i) of [foe y]) - (y position)) * ((item (i) of [foe y]) - (y position))))) < (range)> then
      set [far] to (item (i) of [foe way])
      set [target] to (i)
    end
  end
end

define shoot :: fast
set [load] to (item (kind) of [reload])
start sound (item (kind) of [noise])
add (x position) to [beams]
add (y position) to [beams]
add (item (target) of [foe x]) to [beams]
add (item (target) of [foe y]) to [beams]
add (kind) to [beams]
if <(kind) = 3> then
  splash
else
  hurt (target)
end
if <(kind) = 2> then
  replace item (target) of [foe slow] with (40 + ((level) * 20))
end

define splash :: fast
set [i] to 0
repeat (length of [foe x])
  change [i] by 1
  if <(([abs] of ((item (i) of [foe x]) - (item (target) of [foe x]))) + ([abs] of ((item (i) of [foe y]) - (item (target) of [foe y])))) < 50> then
    hurt (i)
  end
end

define hurt (number) :: fast
replace item (number) of [foe life] with ((item (number) of [foe life]) - (item ((((kind) - 1) * 3) + (level)) of [damage]))` },
    { name: 'Critter', from: 'Critter', costumes: ['walker-1', 'walker-2', 'runner-1', 'runner-2', 'tank-1', 'tank-2'], x: -100, y: 124, size: 72, rot: 'left-right', vars: { id: 0, part: 1, left: 0, speed: 1, kind: 'walker', step: 0 }, sounds: ['Pop', 'Bite'],
      lists: { 'way turn': [90, 180, 90, 0, 90, 180], 'way long': [172, 200, 130, 160, 120, 250] }, code: `
when green flag clicked
hide
set [id] to 0

when I receive [march]
if <(id) = 0> then
  repeat (alive)
    if <(mode) = [wave]> then
      change [id] by 1
      choose a kind
      create clone of [myself]
      wait (0.9 / (fast)) seconds
    end
  end
  set [id] to 0
end

define choose a kind :: fast
set [kind] to [walker]
set [speed] to 1.5
set [step] to (12 + (((wave) * (wave)) * 3.8))
if <<((wave) mod 3) = 0> or <((id) mod 4) = 3>> then
  set [kind] to [runner]
  set [speed] to 2.5
  set [step] to ((step) * 0.6)
end
if <<(wave) > 3> and <((id) mod 5) = 0>> then
  set [kind] to [tank]
  set [speed] to 1
  set [step] to ((step) * 2.2)
end
go to x: -242 y: 124
add (x position) to [foe x]
add (y position) to [foe y]
add 0 to [foe way]
add 0 to [foe slow]
add (step) to [foe life]
add (step) to [foe full]

when I start as a clone
set [part] to 1
set [left] to (item 1 of [way long])
point in direction 90
show
repeat until <<(part) > 6> or <<not <(item (id) of [foe life]) > 0>> or <not <(mode) = [wave]>>>>
  repeat (fast)
    walk on
  end
  switch costume to (join (kind) (join [-] ((([floor] of ((left) / 9)) mod 2) + 1)))
  wait 0 seconds
end
if <(mode) = [wave]> then
  if <(part) > 6> then
    start sound [Bite]
    replace item (id) of [foe life] with 0
    change [health] by -1
  else
    start sound [Pop]
    change [gold] by (6 + ([floor] of ((wave) / 2)))
  end
  change [alive] by -1
  broadcast [draw]
end
delete this clone

define walk on :: fast
if <(part) < 7> then
  set [step] to (speed)
  if <(item (id) of [foe slow]) > 0> then
    set [step] to ((speed) * 0.5)
    replace item (id) of [foe slow] with ((item (id) of [foe slow]) - 1)
  end
  if <(step) > (left)> then
    set [step] to (left)
  end
  move (step) steps
  change [left] by (0 - (step))
  if <(left) < 0.01> then
    change [part] by 1
    set [left] to (item (part) of [way long])
    point in direction (item (part) of [way turn])
  end
  replace item (id) of [foe x] with (x position)
  replace item (id) of [foe y] with (y position)
  replace item (id) of [foe way] with ((item (id) of [foe way]) + (step))
end` },
    { name: 'Painter', from: 'Painter', visible: false, vars: { i: 0 }, lists: { colors: ['#FFE066', '#8BE9FF', '#FF8AD4'] }, code: `
when green flag clicked
delete all of [beams]
forever
  paint
  wait 0.07 seconds
end

define paint :: fast
erase all
set [i] to 0
repeat (length of [foe x])
  change [i] by 1
  if <<(mode) = [wave]> and <(item (i) of [foe life]) > 0>> then
    line ((item (i) of [foe x]) - 12) ((item (i) of [foe y]) + 20) 24 [#5B2333]
    line ((item (i) of [foe x]) - 12) ((item (i) of [foe y]) + 20) (((item (i) of [foe life]) / (item (i) of [foe full])) * 24) [#3DF08A]
  end
end
repeat until <(length of [beams]) < 5>
  set pen color to (item (item 5 of [beams]) of [colors])
  set pen size to 4
  go to x: (item 1 of [beams]) y: (item 2 of [beams])
  pen down
  go to x: (item 3 of [beams]) y: (item 4 of [beams])
  set pen size to 16
  if <(item 5 of [beams]) = 3> then
    set pen size to 62
  end
  pen up
  pen down
  pen up
  repeat 5
    delete 1 of [beams]
  end
end

define line (x) (y) (long) (color) :: fast
set pen size to 5
set pen color to (color)
go to x: (x) y: (y)
pen down
change x by (long)
pen up` },
    { name: 'Shop', from: 'Shop', x: -212, y: -155, vars: { id: 0 }, code: `
when green flag clicked
set [id] to 0
repeat 7
  change [id] by 1
  switch costume to ((id) + 0)
  go to x: (((id) * 57) - 269) y: -155
  show
  create clone of [myself]
end
set [id] to 0
hide

when this sprite clicked
set [pressed] to (id)
broadcast [button]

when I receive [button]
light up

when I receive [draw]
light up

define light up :: fast
clear graphic effects
set size to 100 %
if <(id) < 4> then
  if <(gold) < (item (id) of [price])> then
    set [ghost] effect to 50
  end
  if <(id) = (pick)> then
    set size to 112 %
  end
end
if <<(id) = 7> and <(fast) > 1>> then
  set size to 112 %
end
if <<(id) = 6> and <not <(mode) = [build]>>> then
  set [ghost] effect to 50
end` },
    { name: 'Life', from: 'Life', x: 132, y: 163, size: 72, vars: { id: 0 }, code: `
when green flag clicked
set [id] to 0
repeat 5
  change [id] by 1
  go to x: (114 + ((id) * 22)) y: 163
  show
  create clone of [myself]
end
set [id] to 0
hide

when I receive [draw]
switch costume to [full]
if <(health) < ((id) * 2)> then
  switch costume to [half]
end
if <(health) < (((id) * 2) - 1)> then
  switch costume to [empty]
end` },
    { name: 'Note', from: 'Note', x: 0, y: 10, costume: 'title', code: 'when I receive [draw]\nswitch costume to [note]\ngo to [front] layer\nif <<(mode) = [build]> or <(mode) = [wave]>> then\n  hide\nelse\n  show\nend' },
    { name: 'Ink', from: 'Ink', visible: false, vars: { copy: 0, n: 0 }, give: S(write, wipe('draw'), born), code: `
when I receive [draw]
wait 0 seconds
if <(copy) = 0> then
  write (join [GOLD ] (gold)) at -234 163 size 52
  write (join [WAVE ] (join (wave) [/10])) at -60 163 size 52
  if <<(mode) = [build]> or <(mode) = [wave]>> then
    if <(chosen) > 0> then
      write (info) at -234 -117 size 46
    end
  else
    go to [front] layer
    write (text) at (0 - (((length of (text)) + 1) * 9)) 30 size 90
    write (join [BEST WAVE ] (best)) at -72 -12 size 52
  end
end` },
  ],
  steps: [
    { title: 'Walk the path', do: 'The path has 6 parts. way turn holds the direction of each part, way long its length. Walk until left is 0, then take the next part.' },
    { title: 'Lists for all critters', do: 'Critter number 3 writes its place into item 3 of foe x and foe y, and its way so far into item 3 of foe way. Now everybody can read it.', code: 'replace item (id) of [foe way] with ((item (id) of [foe way]) + (step))' },
    { title: 'Places and towers', do: '9 clones wait on their places. A click builds the tower from pick, if there is enough gold. The clone remembers kind, level and the gold spent.' },
    { title: 'Aim at the first', do: 'Go through all critters. Keep the one that has come farthest, is still alive and is inside the range.', code: 'if <(item (i) of [foe way]) > (far)> then\n  set [far] to (item (i) of [foe way])\n  set [target] to (i)\nend' },
    { title: 'Three ways to shoot', do: 'Bolt hits one critter hard. Frost cuts its speed in half for a while. Bubble hurts all critters near the target.' },
    { title: 'Waves by a formula', do: 'Wave w has 6 + w critters. Their life is 12 + w * w * 3.8. Every third wave is all runners, and from wave 4 on each fifth critter is a tank.', code: 'set [step] to (12 + (((wave) * (wave)) * 3.8))' },
    { title: 'Better or sold', do: 'The next level costs price times level. For a sold tower you get back 60 percent of the gold spent.' },
    { title: 'Fast forward', do: 'fast is 1 or 3. Critters take that many steps per frame, towers load that much faster. So the fight stays the same, only quicker.' },
  ],
  hints: ['A tower shoots at nothing? Skip critters whose life is not above 0.', 'Early waves: two bolt towers near the first corner. Then a frost tower to give them time.', 'Never delete items in the lists during a wave. All ids behind them would be wrong.', 'Each critter must change alive by -1 once, whether it is caught or gets through.'],
  extra: ['Add a fourth tower that gives gold at the end of each wave.', 'Let the player choose: aim at the first or at the strongest.', 'Add a second garden with a new path.'],
  goals: [
    { medal: 'bronze', step: 3, text: 'A click builds a tower and costs gold', test: [...go, ['is', 'v("gold") == 130', 'You should start with 130 gold.'], ...build(1, 1), ['is', 'v("gold") == 80 && all("Tower").find((t) => t.v("id") == 1).costume === "bolt-1"', 'A bolt tower for 50 gold should stand on place 1.'], ...build(2, 2), ...build(3, 3), ['is', 'v("gold") == 20 && all("Tower").find((t) => t.v("id") == 3).v("kind") == 0', 'Without enough gold nothing should be built.']] },
    { medal: 'bronze', step: 1, text: 'Critters walk the path and bite the berries', test: [...go, press(7), press(6), ['wait', 0.3], ['is', 'v("wave") == 1 && v("alive") == 7', 'Wave 1 should bring 7 critters.'], ['until', 'all("Critter").some((c) => Math.abs(c.x + 70) < 4 && c.y < 60 && c.y > -60)', 12, 'They should walk down the second part of the path.'], ['until', 'v("health") < 10', 25, 'A critter at the end should cost 1 health.']] },
    { medal: 'silver', step: 4, text: 'Two bolt towers stop wave 1', test: [...go, ...build(1, 1), ...build(1, 2), press(7), ...wave(60), ['is', 'v("health") >= 9 && v("mode") === "build"', 'The towers should catch the critters of wave 1.'], ['is', 'v("gold") >= 85', 'Critters and the wave should bring gold.']] },
    { medal: 'silver', step: 7, text: 'Towers get better and can be sold', test: [...go, ['set', 'gold', 400], ...build(1, 4), press(4), ['wait', 0.1], ['is', 'v("gold") == 300 && all("Tower").find((t) => t.v("id") == 4).costume === "bolt-2"', 'Level 2 should cost 50.'], press(4), ['wait', 0.1], press(4), ['wait', 0.1], ['is', 'v("gold") == 200 && all("Tower").find((t) => t.v("id") == 4).v("level") == 3', 'Level 3 should cost 100 and be the last.'], press(5), ['wait', 0.1], ['is', 'v("gold") == 320 && all("Tower").find((t) => t.v("id") == 4).costume === "pad"', 'Selling should give back 120 and empty the place.']] },
    { medal: 'gold', step: 5, text: 'Frost slows critters down', test: [...go, ['set', 'gold', 900], ...build(2, 1), ...build(2, 4), ['set', 'wave', 7], press(6), ['until', 'l("foe slow").some((q) => Number(q) > 0)', 10, 'A frost hit should set foe slow.'], ['wait', 0.4], ['is', 'l("foe life").every((q) => q > 0)', 'Frost alone should not be strong.']] },
    { medal: 'gold', step: 6, text: 'Ten waves can be won with good towers', test: [...go, player(700, '["won", "lost"].includes(v("mode"))'), ['is', 'v("mode") === "won" && v("wave") == 10', 'With 9 good towers all 10 waves should be stopped.']] },
  ],
  play: [...go, ...build(1, 1), ...build(1, 2), press(6), ['wait', 1], player(400, 'v("wave") == 7 && v("mode") === "wave"'), player(20, 'clones("Critter") > 4 && all("Critter").some((c) => c.y < 40)'), ['tap', -5, 62], ['wait', 0.2], ['shot'], player(500, '["won", "lost"].includes(v("mode"))'), ['wait', 0.4], ['is', 'v("mode") === "won"', 'all ten waves'], ['shot'], ['key', 'space', 0.05], ['wait', 0.2], ['is', 'v("gold") == 130 && all("Tower").filter((t) => t.v("kind") > 0).length === 0', 'clean'], ['set', 'health', 1], press(7), press(6), ['until', 'v("mode") === "lost"', 40, 'lost'], ['wait', 0.3], ['flag'], ['wait', 0.4], ['is', 'v("mode") === "title" && v("health") == 10', 'flag'], ['shot']],
}
