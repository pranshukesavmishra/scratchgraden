import { C, lite, dark, pic, star } from '../../art/draw.mjs'
import { S, ALL, letters, card, write, wipe, born } from './kit.mjs'
const sky = pic(480, 360, (p) => {
  p.rect(0, 0, 480, 360, 0, ['#0B1038', '#2B1457']).circ(110, 250, 190, ['rgba(236,72,153,0.28)', 'rgba(236,72,153,0)', 'glow']).circ(390, 90, 200, ['rgba(34,211,238,0.2)', 'rgba(34,211,238,0)', 'glow'])
  for (let i = 0; i < 120; i++) p.circ((i * 197 + 31) % 480, (i * 113 + 7) % 360, 0.6 + (i % 7) * 0.22, `rgba(255,255,255,${0.3 + (i % 5) * 0.14})`)
  p.circ(410, 300, 34, ['#FFB3D1', '#C2477E'], '#7A2A56', 2.5).path('M362 312Q410 330 458 286', null, '#FFE3A8', 5)
})
const mother = pic(300, 110, (p) => p.poly([[10, 48], [70, 18], [230, 18], [290, 48], [240, 82], [60, 82]], ['#7C6BD8', '#3A2A86'], C.ink, 3).rect(104, 4, 92, 34, 16, ['#A5F3FC', '#0E7FA8'], C.ink, 3).rect(50, 44, 200, 8, 4, 'rgba(255,255,255,0.25)').rect(38, 66, 224, 6, 3, '#FF6AC6').circ(60, 60, 25, '#241862', C.ink, 2.5).circ(240, 60, 25, '#241862', C.ink, 2.5).circ(150, 68, 29, '#241862', C.ink, 2.5))
const target = (a, b) => pic(48, 48, (p) => p.circ(24, 24, 20, [lite(a, 0.4), a], C.ink, 2.5).circ(24, 24, 12, '#FFFFFF').circ(24, 24, 6, b))
const gift = (c, d) => pic(34, 34, (p) => { p.circ(17, 17, 14.5, [lite(c, 0.45), c], dark(c, 0.5), 2.5); d(p) })
const go = [['wait', 0.4], ['key', 'space', 0.05], ['until', 'v("mode") === "fly"', 5, 'Space should start wave 1, mode should be fly.']]
const pilot = (secs, stop) => ['bot', `(() => { if (v('mode') !== 'fly') return []; const h = s('Ship'), foes = [...all('Invader').filter((e) => e.visible && e.y > -90), ...all('Target').filter((e) => e.visible && e.costume !== 'off' && !(e.v('id') == 3 && v('enemies') > 1))]; const k = ['space']; const near = [...all('Bomb'), ...all('Invader')].filter((b) => b.visible && b.y < -60 && b.y > -170 && Math.abs(b.x - h.x) < 34); if (near.length) { const m = near.reduce((a, b) => a + b.x, 0) / near.length; k.push(m > h.x ? 'left arrow' : 'right arrow'); return k } let t = null, d = 1e9; for (const e of foes) { const q = Math.abs(e.x - h.x) + (150 + e.y) * 0.1; if (q < d) { d = q; t = e } } if (t && Math.abs(t.x - h.x) > 8) k.push(t.x > h.x ? 'right arrow' : 'left arrow'); return k })()`, secs, stop]
export default {
  id: 'L2S21', title: 'Galaxy Formation', idea: 'Each invader has a state: in, home, dive or back. The state decides how it flies.',
  story: 'They come in loops, line up in the sky and then dive at you, one column at a time. Hold out for five waves. Then the mother ship arrives.', how: 'Left and right arrows fly, hold space to shoot. Hit quickly, one after the other, to push your combo up to 5.',
  power: [['([sin] of ((time) * 6))', 'turns a number into a curve'], ['<(state) = [dive]>', 'a state for each clone'], ['add (x position) to [bombs]', 'a list as a waiting line for shots']],
  scenes: { 'Pink Galaxy': sky }, backdrops: ['Pink Galaxy'],
  art: { Mother: { costumes: { mother } }, Target: { costumes: { shut: target('#8B72FF', '#3A2A86'), on: target(C.gold, C.red ?? '#FB4D5E'), off: pic(48, 48, (p) => p.circ(24, 24, 18, '#2A2140', '#120C24', 3).path('M14 16L24 26L20 34M30 14L26 24L36 32', null, '#FF8A3D', 2.5)) } }, Gift: { costumes: { twin: gift('#22D3EE', (p) => p.rect(10, 8, 5, 18, 2.5, '#FFFFFF').rect(19, 8, 5, 18, 2.5, '#FFFFFF')), shield: gift('#34D399', (p) => p.path('M17 7L25 10Q25 21 17 27Q9 21 9 10Z', '#FFFFFF')) } }, Note: { costumes: { title: pic(330, 124, (p) => { card(p, 5, 4, 320, 108, 22); p.text('GALAXY', 165, 54, 36, '#FFFFFF').text('FORMATION', 165, 94, 36, '#FFC83D') }), note: pic(330, 124, (p) => card(p, 5, 4, 320, 108, 22)) } }, Ring: { costumes: { ring: pic(80, 80, (p) => p.circ(40, 40, 35, 'rgba(52,211,153,0.16)', '#7CF2C5', 3)) } }, Ink: { costumes: letters(ALL) } },
  vars: { mode: 'title', wave: 1, score: 0, best: 0, lives: 3, enemies: 0, combo: 1, 'combo time': 0, sway: 0, dive: 0, twin: 0, shield: 0, clock: 0, 'bit x': 0, 'bit y': 0, text: '' },
  lists: { bombs: [], blasts: [] },
  stage: { sounds: ['Win', 'Lose', 'Collect'], code: `
when green flag clicked
set [mode] to [title]
set [text] to [SPACE: START]
set [wave] to 1
set [lives] to 3
set [score] to 0
set [combo] to 1
set [shield] to 0
broadcast [draw]

when [space] key pressed
if <not <<(mode) = [fly]> or <(mode) = [note]>>> then
  broadcast [play]
end

when I receive [play]
set [mode] to [note]
set [score] to 0
set [lives] to 3
set [wave] to 0
set [twin] to 0
set [shield] to 0
broadcast [clean up]
repeat until <<(wave) = 6> or <(lives) = 0>>
  change [wave] by 1
  fly the wave
end
if <(score) > (best)> then
  set [best] to (score)
end
if <(lives) = 0> then
  set [mode] to [lost]
  set [text] to [SHIP LOST]
  start sound [Lose]
else
  set [mode] to [won]
  set [text] to [GALAXY SAVED!]
  start sound [Win]
end
broadcast [draw]

define fly the wave
set [mode] to [note]
set [combo] to 1
set [dive] to 0
set [clock] to 0
delete all of [bombs]
set [text] to (join [WAVE ] (wave))
if <(wave) = 6> then
  set [text] to [MOTHER SHIP!]
end
broadcast [draw]
wait 1.2 seconds
if <(wave) = 6> then
  set [enemies] to 3
  broadcast [mother ship]
else
  set [enemies] to (8 * ([ceiling] of (((wave) + 1) / 2)))
  broadcast [new wave]
end
set [mode] to [fly]
broadcast [draw]
repeat until <<(enemies) = 0> or <(lives) = 0>>
  keep time
  wait 0 seconds
end
start sound [Collect]

define keep time :: fast
change [clock] by 1
set [sway] to (([sin] of ((clock) * 2)) * 32)
change [twin] by -1
change [combo time] by -1
if <<(combo time) = 0> and <(combo) > 1>> then
  set [combo] to 1
  broadcast [draw]
end
set [dive] to 0
if <<(clock) > 110> and <((clock) mod (90 - ((wave) * 9))) = 0>> then
  set [dive] to (pick random 1 to 8)
end` },
  sprites: [
    { name: 'Mother', from: 'Mother', visible: false, y: 220, code: `
when I receive [clean up]
hide

when green flag clicked
hide

when I receive [mother ship]
go to x: 0 y: 210
show
repeat until <<(enemies) = 0> or <(lives) = 0>>
  set x to ((sway) * 2.4)
  if <(y position) > 95> then
    change y by -2
  end
end
if <(enemies) = 0> then
  repeat 20
    change y by -2
    change [ghost] effect by 5
  end
end
hide
clear graphic effects` },
    { name: 'Target', from: 'Target', visible: false, vars: { id: 0, health: 0 }, sounds: ['Clang', 'Crunch'], code: `
when I receive [clean up]
if <(id) > 0> then
  delete this clone
end

when I receive [mother ship]
if <(id) = 0> then
  repeat 3
    change [id] by 1
    create clone of [myself]
  end
  set [id] to 0
end

when I start as a clone
set [health] to (item (id) of [strong])
switch costume to [on]
if <(id) = 3> then
  switch costume to [shut]
end
show
forever
  set [brightness] effect to 0
  go to x: (([x position] of [Mother]) + (item (id) of [place x])) y: (([y position] of [Mother]) - (item (id) of [place y]))
  if <<(id) = 3> and <(enemies) = 1>> then
    switch costume to [on]
  end
  if <<(health) > 0> and <(mode) = [fly]>> then
    if <((clock) mod (45 + ((id) * 14))) = 0> then
      add (x position) to [bombs]
      add (y position) to [bombs]
    end
    if <touching [Shot] ?> then
      take a hit
    end
  end
  if <<(enemies) = 0> or <(lives) = 0>> then
    delete this clone
  end
end

define take a hit :: fast
if <(costume name) = [on]> then
  change [health] by -1
  change [score] by 10
  set [brightness] effect to 60
  start sound [Clang]
  if <(health) = 0> then
    start sound [Crunch]
    change [score] by 500
    change [enemies] by -1
    add (x position) to [blasts]
    add (y position) to [blasts]
    switch costume to [off]
  end
  broadcast [draw]
end`, lists: { strong: [12, 12, 18], 'place x': [-90, 90, 0], 'place y': [5, 5, 13] } },
    { name: 'Shot', from: 'Shot', costumes: ['bolt'], size: 70, dir: 0, rot: 'all around', visible: false, vars: { copy: 0 }, sounds: ['Pew'], code: `
when green flag clicked
hide
forever
  wait until <<key [space] pressed?> and <(mode) = [fly]>>
  start sound [Pew]
  if <(twin) > 0> then
    go to x: (([x position] of [Ship]) - 11) y: -128
    create clone of [myself]
    change x by 22
  else
    go to x: ([x position] of [Ship]) y: -128
  end
  create clone of [myself]
  wait 0.22 seconds
end

when I start as a clone
show
repeat until <<touching [edge] ?> or <<touching [Invader] ?> or <touching [Target] ?>>>
  change y by 12
end
wait 0 seconds
delete this clone` },
    { name: 'Bomb', from: 'Shot', costumes: ['pink'], size: 55, visible: false, vars: { copy: 0, 'move x': 0 }, sounds: ['Laser2'], code: `
when green flag clicked
hide
forever
  if <(length of [bombs]) > 1> then
    start sound [Laser2]
    drop bombs
  end
end

define drop bombs :: fast
repeat until <(length of [bombs]) < 2>
  go to x: (item 1 of [bombs]) y: (item 2 of [bombs])
  delete 1 of [bombs]
  delete 1 of [bombs]
  set [move x] to ((([x position] of [Ship]) - (x position)) / 80)
  create clone of [myself]
end

when I start as a clone
show
repeat until <<touching [edge] ?> or <<touching [Ship] ?> or <not <(mode) = [fly]>>>>
  change x by (move x)
  change y by (-3 - ((wave) * 0.3))
end
wait 0 seconds
delete this clone` },
    { name: 'Invader', from: 'Critter', costumes: ['walker-1', 'walker-2', 'runner-1', 'runner-2', 'tank-1', 'tank-2'], x: 0, y: 130, size: 70, visible: false, rot: 'all around', vars: { id: 0, kind: 'walker', state: 'in', time: 0, 'home x': 0, 'home y': 0, side: 1, health: 1 }, lists: { kinds: ['tank', 'runner', 'walker'] }, sounds: ['Pop', 'Clang'], code: `
when I receive [clean up]
if <(id) > 0> then
  delete this clone
end

when I receive [new wave]
if <(id) = 0> then
  send them in
end

define send them in :: fast
repeat (enemies)
  change [id] by 1
  set [home x] to (((((id) - 1) mod 8) * 44) - 154)
  set [home y] to (132 - (([floor] of (((id) - 1) / 8)) * 38))
  set [kind] to (item ([ceiling] of (((id) / 8) + (3 - ((enemies) / 8)))) of [kinds])
  set [side] to ((((id) mod 2) * 2) - 1)
  set [time] to (-6 * (id))
  create clone of [myself]
end
set [id] to 0

when I start as a clone
set [state] to [in]
set [health] to 1
if <(kind) = [tank]> then
  set [health] to 2
end
repeat until <(health) < 1>
  if <(mode) = [fly]> then
    change [time] by 1
    switch costume to (join (kind) (join [-] ((([floor] of ((time) / 7)) mod 2) + 1)))
    fly my way
    if <<touching [Shot] ?> and <(time) > 5>> then
      change [health] by -1
      change [brightness] effect by 25
      start sound [Clang]
      wait 0 seconds
    end
  end
end
give points
delete this clone

define fly my way :: fast
if <(state) = [in]> then
  if <(time) > 0> then
    show
    go to x: ((side) * ((([cos] of ((time) * 6)) * 110) + (120 - ((time) * 2)))) y: ((170 - ((time) * 2.4)) + (([sin] of ((time) * 6)) * 60))
    if <(time) > 62> then
      set [state] to [back]
    end
  end
end
if <(state) = [back]> then
  change x by ((((home x) + (sway)) - (x position)) / 7)
  change y by (((home y) - (y position)) / 7)
  if <([abs] of ((home y) - (y position))) < 2> then
    set [state] to [home]
    point in direction 90
  end
end
if <(state) = [home]> then
  go to x: ((home x) + (sway)) y: ((home y) + (([sin] of (((clock) * 4) + (home x))) * 4))
  if <<(dive) > 0> and <((id) mod 8) = ((dive) mod 8)>> then
    set [state] to [dive]
    set [time] to 6
  end
end
if <(state) = [dive]> then
  change x by ((([sin] of ((time) * 7)) * 6) + ((([x position] of [Ship]) - (x position)) / 50))
  change y by (-2.6 - ((wave) * 0.35))
  turn right 8 degrees
  if <(time) = 24> then
    add (x position) to [bombs]
    add (y position) to [bombs]
  end
  if <(y position) < -170> then
    set y to 175
    set [state] to [back]
  end
end

define give points :: fast
start sound [Pop]
change [score] by (20 * (combo))
if <(combo) < 5> then
  change [combo] by 1
end
set [combo time] to 45
change [enemies] by -1
add (x position) to [blasts]
add (y position) to [blasts]
if <(pick random 1 to 7) = 1> then
  set [bit x] to (x position)
  set [bit y] to (y position)
  broadcast [gift]
end
broadcast [draw]` },
    { name: 'Gift', from: 'Gift', visible: false, vars: { copy: 0 }, sounds: ['Fairydust'], code: `
when I receive [gift]
if <(copy) = 0> then
  go to x: (bit x) y: (bit y)
  next costume
  set [copy] to 1
  create clone of [myself]
  set [copy] to 0
end

when I start as a clone
show
repeat until <<touching [Ship] ?> or <<(y position) < -160> or <not <(mode) = [fly]>>>>
  change y by -2.5
end
if <touching [Ship] ?> then
  start sound [Fairydust]
  change [score] by 50
  if <(costume name) = [twin]> then
    set [twin] to 300
  else
    set [shield] to 1
  end
  broadcast [draw]
end
delete this clone` },
    { name: 'Ship', from: 'Star Ship', costumes: ['ship'], x: 0, y: -145, size: 66, dir: 0, rot: 'all around', vars: { blink: 0 }, sounds: ['Crunch', 'Clang'], code: `
when green flag clicked
go to x: 0 y: -145
clear graphic effects
show

when I receive [play]
go to x: 0 y: -145
set [blink] to 0
forever
  if <(mode) = [fly]> then
    steer
    look for a crash
  end
end

define steer :: fast
if <<key [left arrow] pressed?> and <(x position) > -215>> then
  change x by -7
end
if <<key [right arrow] pressed?> and <(x position) < 215>> then
  change x by 7
end

define look for a crash :: fast
if <(blink) > 0> then
  change [blink] by -1
  set [ghost] effect to (((blink) mod 8) * 10)
else
  if <<touching [Bomb] ?> or <touching [Invader] ?>> then
    set [blink] to 60
    set [combo] to 1
    if <(shield) = 1> then
      set [shield] to 0
      start sound [Clang]
    else
      change [lives] by -1
      start sound [Crunch]
      add (x position) to [blasts]
      add (y position) to [blasts]
    end
    broadcast [draw]
  end
end` },
    { name: 'Ring', from: 'Ring', size: 75, visible: false, give: 'when green flag clicked\nforever\n  if <(shield) = 1> then\n    go to [Ship]\n    show\n  else\n    hide\n  end\nend' },
    { name: 'Blast', from: 'Blast', size: 55, visible: false, vars: { copy: 0 }, give: `
when green flag clicked
hide
delete all of [blasts]
forever
  if <(length of [blasts]) > 1> then
    show blasts
  end
end

define show blasts :: fast
repeat until <(length of [blasts]) < 2>
  go to x: (item 1 of [blasts]) y: (item 2 of [blasts])
  delete 1 of [blasts]
  delete 1 of [blasts]
  create clone of [myself]
end

when I start as a clone
switch costume to [blast-1]
show
repeat 5
  wait 0.05 seconds
  next costume
end
delete this clone` },
    { name: 'Life', from: 'Star Ship', costumes: ['ship'], size: 34, x: -48, y: 165, dir: 0, rot: 'all around', vars: { id: 0 }, code: `
when green flag clicked
hide
set [id] to 0
repeat 3
  change [id] by 1
  go to x: (((id) * 22) - 70) y: 165
  create clone of [myself]
end
set [id] to 0

when I receive [draw]
if <(id) > 0> then
  if <(id) > (lives)> then
    hide
  else
    show
  end
end` },
    { name: 'Note', from: 'Note', x: 0, y: 10, costume: 'title', code: 'when I receive [draw]\nswitch costume to [note]\nif <(mode) = [fly]> then\n  hide\nelse\n  show\nend' },
    { name: 'Ink', from: 'Ink', visible: false, vars: { copy: 0, n: 0 }, give: S(write, wipe('draw'), born), code: `
when I receive [draw]
wait 0 seconds
if <(copy) = 0> then
  write (join [SCORE ] (score)) at -234 165 size 50
  write (join [WAVE ] (wave)) at 150 165 size 50
  if <(combo) > 1> then
    write (join [COMBO ] (combo)) at 40 165 size 50
  end
  if <not <(mode) = [fly]>> then
    write (text) at (0 - (((length of (text)) + 1) * 9)) 30 size 90
    write (join [BEST ] (best)) at -56 -12 size 56
  end
end` },
  ],
  steps: [
    { title: 'Home places', do: 'A loop gives each clone its own id and home: 8 in a row, up to 3 rows. The column is (id - 1) mod 8.' },
    { title: 'Fly in on a curve', do: 'State in: time counts up. sin and cos of time bend the way into loops. side is 1 or -1, so two streams come from left and right.', code: 'go to x: ((side) * (([cos] of ((time) * 6)) * 110)) y: (170 - ((time) * 2.4))' },
    { title: 'Find the place', do: 'State back: each frame go one seventh of the way that is still missing. That looks soft. When it is close, the state is home.' },
    { title: 'Sway together', do: 'The stage changes sway with sin. All clones that are home add it to their own home x. So the whole formation moves as one.' },
    { title: 'Dive!', do: 'The stage picks a column from 1 to 8. All clones of this column change to dive, bend towards your ship and drop a bomb.', code: 'if <((id) mod 8) = ((dive) mod 8)> then\n  set [state] to [dive]\nend' },
    { title: 'A waiting line for bombs', do: 'Two divers can shoot in the same moment. So each one adds its x and y to the list bombs. The Bomb sprite works the list off.' },
    { title: 'Combo and gifts', do: 'Each hit raises combo and sets combo time to 45. Time over: back to 1. Now and then a hit drops a gift: twin shots or a shield.' },
    { title: 'The mother ship', do: 'After wave 5 she comes with 3 targets. The middle one stays shut until both sides are broken.' },
  ],
  hints: ['An invader never comes home? Check that state back goes on until it is less than 2 steps away.', 'mod makes groups: id 3, 11 and 19 are all in column 3.', 'The wave does not end? Every invader must change enemies by -1 exactly once.', 'If a fast pair of shots hits twice, the combo still grows only once per invader.'],
  extra: ['Let a captain carry your second ship away and win it back.', 'Add a bonus wave where nobody shoots and every hit counts.', 'Let the last three invaders dive without a break.'],
  goals: [
    { medal: 'bronze', step: 1, text: 'Eight invaders find their places in one row', test: [...go, ['wait', 0.2], ['is', 'clones("Invader") === 8 && v("enemies") == 8', 'Wave 1 should have 8 invaders.'], ['until', 'all("Invader").filter((e) => e.v("state") === "home").length >= 7', 8, 'They should reach the state home.'], ['is', 'new Set(all("Invader").map((e) => Math.round(e.v("home x")))).size === 8', 'Each one needs its own home x.']] },
    { medal: 'silver', step: 4, text: 'The formation sways as one', test: [...go, ['set', 'lives', 99], ['until', 'all("Invader").filter((e) => e.v("state") === "home").length >= 6', 8, 'They should reach the state home.'], ['is', '(window.a = Object.fromEntries(all("Invader").filter((e) => e.v("state") === "home").map((e) => [e.v("id"), e.x])), true)', 'The invaders should be in their places.'], ['wait', 0.4], ['is', '(() => { const d = all("Invader").filter((e) => e.v("state") === "home" && window.a[e.v("id")] !== undefined).map((e) => e.x - window.a[e.v("id")]); return d.length > 2 && Math.abs(d[0]) > 1 && d.every((q) => Math.abs(q - d[0]) < 1.5) })()', 'All that are home should move by the same step.']] },
    { medal: 'silver', step: 5, text: 'Invaders dive and drop bombs', test: [...go, ['set', 'lives', 99], ['until', 'all("Invader").some((e) => e.v("state") === "dive")', 12, 'After a while a column should dive.'], ['until', 'clones("Bomb") > 0', 5, 'A diver should drop a bomb.']] },
    { medal: 'silver', step: 7, text: 'Quick hits raise the combo, a pause ends it', test: [...go, ['set', 'lives', 99], pilot(30, 'v("combo") >= 3'), ['is', 'v("combo") >= 3 && v("score") >= 60', 'Hits in a row should raise the combo.'], ['until', 'v("combo") == 1', 5, 'Without a hit the combo should go back to 1.']] },
    { medal: 'gold', step: 1, text: 'Wave 2 comes with two rows', test: [...go, ['set', 'lives', 99], pilot(90, 'v("wave") > 1'), ['until', 'v("wave") == 2 && v("mode") === "fly" && v("enemies") == 16', 5, 'Wave 2 should bring 16 invaders.']] },
    { medal: 'gold', step: 8, text: 'The mother ship has 3 targets, the middle one last', test: [...go, ['set', 'wave', 5], ['set', 'lives', 99], pilot(60, 'v("wave") == 6'), ['until', 'clones("Target") === 3 && v("mode") === "fly"', 5, 'Wave 6 should bring the mother ship with 3 targets.'], ['is', 'all("Target").filter((t) => t.costume === "shut").length === 1', 'The middle target should be shut.'], pilot(90, 'v("mode") !== "fly"'), ['until', 'v("mode") === "won"', 4, 'Without targets the game should be won.']] },
    { medal: 'gold', step: 5, text: 'Without lives it is over, space starts again', test: [...go, ['set', 'lives', 1], ['until', 'v("mode") === "lost"', 60, 'A ship that never moves should lose its last life.'], ['wait', 0.2], ['key', 'space', 0.05], ['until', 'v("mode") === "fly" && v("lives") == 3 && v("score") == 0 && v("wave") == 1', 5, 'Space should start a new game.']] },
  ],
  play: [...go, ['set', 'lives', 20], ['wait', 1.6], ['shot'], pilot(120, 'v("wave") == 4'), ['until', 'v("mode") === "fly"', 4, 'wave 4'], ['wait', 4.4], ['shot'], pilot(20, 'all("Invader").some((e) => e.v("state") === "dive" && e.y < 40) && clones("Bomb") > 0'), ['shot'], pilot(200, 'v("wave") == 6'), ['until', 'v("mode") === "fly"', 4, 'mother'], pilot(12, 'v("enemies") < 3'), ['shot'], pilot(120, 'v("mode") !== "fly"'), ['until', 'v("mode") === "won"', 3, 'won'], ['is', 'v("score") > 3000', 'points'], ['wait', 0.3], ['shot'], ['key', 'space', 0.05], ['until', 'v("mode") === "fly"', 5, 'again'], ['is', 'v("score") == 0 && v("enemies") == 8', 'clean'], ['flag'], ['wait', 0.4], ['is', 'v("mode") === "title" && v("lives") == 3', 'flag'], ['shot']],
}
