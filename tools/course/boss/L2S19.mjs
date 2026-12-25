import { C, lite, pic, star } from '../../art/draw.mjs'
import { S, ALL, letters, card, write, wipe, born } from './kit.mjs'
const bubble = pic(110, 110, (p) => p.circ(55, 55, 46, ['rgba(140,230,255,0.05)', 'rgba(56,189,248,0.45)', 'r'], '#9BE7FF', 3.5).path('M30 34Q40 20 56 20', null, 'rgba(255,255,255,0.8)', 4))
const chip = pic(18, 18, (p) => p.poly([[3, 5], [11, 2], [16, 9], [9, 16], [2, 12]], ['#D8CFF2', '#6F668F'], C.ink, 1.6)), fire = pic(20, 20, (p) => p.poly(star(10, 10, 9), [lite(C.gold, 0.4), C.orange]))
const go = [['wait', 0.4], ['key', 'space', 0.05], ['until', 'v("mode") === "fly"', 5, 'Space should start wave 1, mode should be fly.']]
const pilot = (secs, stop) => ['bot', `(() => { const W = window, h = s('Ship'); if (v('mode') !== 'fly') return []; W.f = (W.f ?? 0) + 1; const all2 = [...all('Rock').map((r) => ({ ...r, q: r.size / 100 * (r.v('kind') == 3 ? 46 : r.v('kind') == 2 ? 30 : 17) })), ...(s('Rival').visible ? [{ ...s('Rival'), q: 20, v: () => 0 }] : [])]; const gap = (a, b, m) => { let d = a - b; if (d > m) d -= 2 * m; if (d < -m) d += 2 * m; return d }; let near = null, nd = 1e9; for (const r of all2) { const d = Math.hypot(r.x - h.x, r.y - h.y) - r.q; if (d < nd) { nd = d; near = r } } const k = []; if (!near) return k; const t = Math.min(26, (nd + 20) / 9), vx = Number(near.v('move x') || 0), vy = Number(near.v('move y') || 0); const a = Math.atan2(near.x + vx * t - h.x, near.y + vy * t - h.y) * 57.3; let d = ((a - h.dir + 540) % 360) - 180; void gap; if (d > 4) k.push('right arrow'); if (d < -4) k.push('left arrow'); if (Math.abs(d) < 12 && W.f % 5 < 2) k.push('space'); if (nd < 42 || all('Rival Shot').some((x) => Math.hypot(x.x - h.x, x.y - h.y) < 50)) k.push('down arrow'); return k })()`, secs, stop]
export default {
  id: 'L2S19', title: 'Rock Breaker', idea: 'Clones that make clones: a broken rock becomes two smaller ones, each with its own way to fly.',
  story: 'Your ship drifts through a field of rocks. Every hit makes more of them, until only dust is left. Six waves, and a pink rival who knows how to aim!', how: 'Left and right turn, up gives thrust, space shoots. Hold down for the shield. J jumps away to a random place, but only when it is charged.',
  power: [['create clone of [myself]', 'a clone can do this too'], ['when I start as a clone', 'the first steps of each new rock'], ['([sin] of (direction))', 'thrust in two parts']],
  art: { Shield: { costumes: { bubble } }, Bits: { costumes: { chip, fire } }, Note: { costumes: { title: pic(330, 124, (p) => { card(p, 5, 4, 320, 108, 22); p.text('ROCK BREAKER', 165, 72, 36, '#FFFFFF', { stroke: '#2A1F5C', sw: 1.5 }) }), note: pic(330, 124, (p) => card(p, 5, 4, 320, 108, 22)) } }, Ink: { costumes: letters(ALL) } },
  backdrops: ['Moon Valley'],
  vars: { mode: 'title', wave: 1, score: 0, best: 0, lives: 3, rocks: 0, shield: 100, 'shield on': 0, charge: 100, 'bit x': 0, 'bit y': 0, 'bit look': 'chip', text: '', 'rival in': 0 },
  stage: { sounds: ['Win', 'Lose', 'Collect', 'Space Flyby'], code: `
when green flag clicked
set [mode] to [title]
set [text] to [SPACE: START]
set [wave] to 1
set [score] to 0
set [lives] to 3
set [rocks] to 0
broadcast [draw]

when [space] key pressed
if <<(mode) = [title]> or <<(mode) = [lost]> or <(mode) = [won]>>> then
  broadcast [new game]
end

when I receive [new game]
set [score] to 0
set [lives] to 3
set [wave] to 1
broadcast [clean up]
repeat until <<(wave) > 6> or <(lives) = 0>>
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
  set [wave] to 6
  set [mode] to [won]
  set [text] to [SPACE IS CLEAN!]
  start sound [Win]
end
broadcast [draw]

define fly the wave
set [mode] to [note]
set [text] to (join [WAVE ] (wave))
broadcast [draw]
wait 1.2 seconds
set [shield] to 100
set [charge] to 100
set [rocks] to 0
set [rival in] to (300 + (pick random 0 to 200))
broadcast [new rocks]
broadcast [draw]
wait 0.1 seconds
set [mode] to [fly]
broadcast [draw]
repeat until <<(rocks) = 0> or <(lives) = 0>>
  if <(wave) > 1> then
    change [rival in] by -1
    if <(rival in) = 0> then
      set [rival in] to 500
      broadcast [rival]
    end
  end
  if <(charge) < 100> then
    change [charge] by 0.5
  end
  wait 0 seconds
end
if <(lives) > 0> then
  start sound [Collect]
  change [wave] by 1
end` },
  sprites: [
    { name: 'Rock', from: 'Space Rock', x: 150, y: -90, size: 72, rot: 'all around', vars: { copy: 0, kind: 3, 'move x': 0, 'move y': 0, spin: 0, new: 0 }, sounds: ['Crunch', 'Pop'], code: `
when I receive [clean up]
if <(copy) = 1> then
  delete this clone
end

when I receive [new rocks]
if <(copy) = 0> then
  hide
  throw in rocks
end

define throw in rocks :: fast
set [copy] to 1
set [kind] to 3
switch costume to [big]
repeat ((wave) + 1)
  go to x: (pick random -235 to 235) y: 170
  if <(pick random 1 to 2) = 1> then
    go to x: 235 y: (pick random -170 to 170)
  end
  choose a way (pick random 0 to 359)
  change [rocks] by 1
  create clone of [myself]
end
set [copy] to 0

define choose a way (angle) :: fast
set [move x] to (([sin] of (angle)) * ((1.9 - ((kind) * 0.4)) + ((wave) * 0.15)))
set [move y] to (([cos] of (angle)) * ((1.9 - ((kind) * 0.4)) + ((wave) * 0.15)))
set [spin] to (pick random -4 to 4)
set [new] to 5

when I start as a clone
show
forever
  if <not <(mode) = [note]>> then
    drift
    if <<(new) < 1> and <touching [Shot] ?>> then
      break
    end
  end
end

define drift :: fast
change x by (move x)
change y by (move y)
turn right (spin) degrees
change [new] by -1
if <([abs] of (x position)) > (225 + ((kind) * 8))> then
  set x to (((-224 - ((kind) * 8)) * (x position)) / ([abs] of (x position)))
end
if <([abs] of (y position)) > (165 + ((kind) * 8))> then
  set y to (((-164 - ((kind) * 8)) * (y position)) / ([abs] of (y position)))
end

define break :: fast
start sound [Crunch]
change [score] by (item (kind) of [worth])
set [bit x] to (x position)
set [bit y] to (y position)
set [bit look] to [chip]
broadcast [bits]
broadcast [draw]
if <(kind) = 1> then
  change [rocks] by -1
  delete this clone
end
change [kind] by -1
next costume
change [rocks] by 1
choose a way (pick random 0 to 179)
create clone of [myself]
choose a way (pick random 180 to 359)`, lists: { worth: [100, 50, 20] } },
    { name: 'Shot', from: 'Shot', costumes: ['bolt'], size: 70, visible: false, rot: 'all around', vars: { copy: 0 }, sounds: ['Pew'], code: `
when green flag clicked
hide
forever
  wait until <<key [space] pressed?> and <(mode) = [fly]>>
  go to [Ship]
  point in direction ([direction] of [Ship])
  move 16 steps
  start sound [Pew]
  create clone of [myself]
  wait 0.18 seconds
end

when I start as a clone
show
repeat 26
  move 10 steps
  wrap around
  if <<touching [Rock] ?> or <touching [Rival] ?>> then
    wait 0 seconds
    delete this clone
  end
end
delete this clone

define wrap around :: fast
if <([abs] of (x position)) > 230> then
  set x to ((-229 * (x position)) / ([abs] of (x position)))
end
if <([abs] of (y position)) > 170> then
  set y to ((-169 * (y position)) / ([abs] of (y position)))
end` },
    { name: 'Rival', from: 'Star Ship', costumes: ['rival'], size: 72, visible: false, rot: 'all around', vars: { step: 2 }, sounds: ['Space Flyby', 'Crunch'], code: `
when I receive [clean up]
hide

when green flag clicked
hide

when I receive [rival]
go to x: -240 y: (pick random -120 to 120)
set [step] to 2.4
start sound [Space Flyby]
show
repeat until <<(x position) > 238> or <(rocks) = 0>>
  if <(mode) = [fly]> then
    change x by (step)
    change y by (([sin] of ((x position) * 2)) * 1.5)
    point towards [Ship]
    if <touching [Shot] ?> then
      change [score] by 200
      start sound [Crunch]
      set [bit x] to (x position)
      set [bit y] to (y position)
      set [bit look] to [fire]
      broadcast [bits]
      broadcast [draw]
      hide
      stop [this script]
    end
    if <((round ((x position) / 2.4)) mod 30) = 0> then
      broadcast [rival shoots]
    end
  end
end
hide` },
    { name: 'Rival Shot', from: 'Shot', costumes: ['pink'], size: 55, visible: false, rot: 'all around', vars: { copy: 0 }, sounds: ['Laser2'], code: `
when I receive [rival shoots]
if <(copy) = 0> then
  go to [Rival]
  point towards [Ship]
  turn right (pick random -12 to 12) degrees
  start sound [Laser2]
  set [copy] to 1
  create clone of [myself]
  set [copy] to 0
end

when I start as a clone
show
repeat until <<touching [edge] ?> or <not <(mode) = [fly]>>>
  move 5 steps
end
delete this clone` },
    { name: 'Ship', from: 'Star Ship', costumes: ['ship', 'ship-burn'], x: 0, y: -96, size: 62, rot: 'all around', vars: { 'move x': 0, 'move y': 0, blink: 0 }, sounds: ['Oops', 'Zoop', 'Crunch'], code: `
when green flag clicked
go to x: 0 y: -96
point in direction 90
switch costume to [ship]
clear graphic effects
show

when I receive [new rocks]
go to x: 0 y: 0
set [move x] to 0
set [move y] to 0
set [blink] to 60
show
wait until <(mode) = [fly]>
repeat until <not <(mode) = [fly]>>
  steer
  drift
  look for a crash
end

define steer :: fast
if <key [left arrow] pressed?> then
  turn left 7 degrees
end
if <key [right arrow] pressed?> then
  turn right 7 degrees
end
switch costume to [ship]
if <key [up arrow] pressed?> then
  switch costume to [ship-burn]
  change [move x] by (([sin] of (direction)) * 0.3)
  change [move y] by (([cos] of (direction)) * 0.3)
end
set [move x] to ((move x) * 0.985)
set [move y] to ((move y) * 0.985)
set [shield on] to 0
if <<key [down arrow] pressed?> and <(shield) > 0>> then
  set [shield on] to 1
  change [shield] by -1.2
end

define drift :: fast
change x by (move x)
change y by (move y)
if <([abs] of (x position)) > 234> then
  set x to ((-233 * (x position)) / ([abs] of (x position)))
end
if <([abs] of (y position)) > 172> then
  set y to ((-171 * (y position)) / ([abs] of (y position)))
end

define look for a crash :: fast
if <(blink) > 0> then
  change [blink] by -1
  set [ghost] effect to (((blink) mod 8) * 10)
else
  if <<<touching [Rock] ?> or <touching [Rival] ?>> or <touching [Rival Shot] ?>> then
    if <(shield on) = 0> then
      change [lives] by -1
      start sound [Crunch]
      set [bit x] to (x position)
      set [bit y] to (y position)
      set [bit look] to [fire]
      broadcast [bits]
      broadcast [draw]
      go to x: 0 y: 0
      set [move x] to 0
      set [move y] to 0
      set [blink] to 80
    end
  end
end

when [j] key pressed
if <<(mode) = [fly]> and <not <(charge) < 100>>> then
  set [charge] to 0
  set [blink] to 20
  start sound [Zoop]
  go to x: (pick random -210 to 210) y: (pick random -150 to 150)
end` },
    { name: 'Shield', from: 'Shield', size: 58, visible: false, code: `
when green flag clicked
forever
  if <<(shield on) = 1> and <(mode) = [fly]>> then
    go to [Ship]
    set [ghost] effect to ((100 - (shield)) * 0.6)
    show
  else
    hide
  end
end` },
    { name: 'Bits', from: 'Bits', visible: false, vars: { copy: 0, 'move x': 0, 'move y': 0 }, give: `
when I receive [bits]
if <(copy) = 0> then
  scatter
end

define scatter :: fast
set [copy] to 1
switch costume to (bit look)
repeat 8
  go to x: (bit x) y: (bit y)
  set [move x] to (pick random -4.0 to 4.0)
  set [move y] to (pick random -4.0 to 4.0)
  create clone of [myself]
end
set [copy] to 0

when I start as a clone
show
repeat 16
  change x by (move x)
  change y by (move y)
  turn right 12 degrees
  change [ghost] effect by 6
end
delete this clone` },
    { name: 'Life', from: 'Star Ship', costumes: ['ship'], size: 34, x: -60, y: 165, dir: 0, rot: 'all around', vars: { id: 0 }, code: `
when green flag clicked
hide
set [id] to 0
repeat 3
  change [id] by 1
  go to x: (((id) * 22) - 82) y: 165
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
    { name: 'Shield Bar', from: 'Meter', x: 60, y: 165, size: 72, costume: 'm20', code: 'when green flag clicked\nforever\n  switch costume to (join [m] ([ceiling] of (((shield) + ([abs] of (shield))) / 10)))\nend' },
    { name: 'Note', from: 'Note', x: 0, y: 30, costume: 'title', code: 'when I receive [draw]\nswitch costume to [note]\nif <(mode) = [fly]> then\n  hide\nelse\n  show\nend' },
    { name: 'Ink', from: 'Ink', visible: false, vars: { copy: 0, n: 0 }, give: S(write, wipe('draw'), born), code: `
when I receive [draw]
wait 0 seconds
if <(copy) = 0> then
  write (join [SCORE ] (score)) at -234 165 size 50
  write (join [WAVE ] (wave)) at 140 165 size 50
  if <not <(mode) = [fly]>> then
    write (text) at (0 - (((length of (text)) + 1) * 9)) 52 size 90
    write (join [BEST ] (best)) at -56 10 size 56
  end
end` },
  ],
  steps: [
    { title: 'Drift', do: 'The ship keeps two numbers, move x and move y. Thrust adds a little in the direction of the nose. Without thrust it flies on and slows down softly.', code: 'change [move x] by (([sin] of (direction)) * 0.3)\nchange [move y] by (([cos] of (direction)) * 0.3)' },
    { title: 'A world without edges', do: 'What leaves on the right comes back on the left. Use this for the ship, the rocks and your shots.' },
    { title: 'Rocks as clones', do: 'Every rock knows its kind (3 big, 2 middle, 1 small), its way and its spin. rocks counts how many are out there.' },
    { title: 'Break!', do: 'A rock that is hit makes kind smaller, takes the next costume, clones itself and chooses a new way. So one rock becomes two. A small one just disappears.', code: 'change [kind] by -1\nnext costume\ncreate clone of [myself]' },
    { title: 'New rocks are safe', do: 'The shot still touches the new rocks! Give each of them a counter new. While it is above 0, no shot can break it.' },
    { title: 'Waves', do: 'Wave 1 begins with 2 big rocks, wave 6 with 7. A wave is over when rocks is 0. Higher waves are a bit faster.' },
    { title: 'Shield and jump', do: 'The shield protects only as long as you hold the key and its power lasts. J jumps to a random place and needs time to charge again.' },
    { title: 'The rival', do: 'From wave 2 on a pink ship flies through. It points to your ship, but its shots miss by up to 12 degrees. That keeps it fair.' },
  ],
  hints: ['One shot breaks everything into dust? The new rocks need their counter new.', 'The wave never ends? rocks must go up for each new rock and down only when a small one is gone.', 'You lose all lives at once? After a crash the ship must blink and be safe.', 'The shot disappears before the rock notices it? Let the shot wait for one moment before it is deleted.'],
  extra: ['Add a power-up that shoots three ways.', 'Let big rocks bounce off each other.', 'Give the rival three lives in wave 6.'],
  goals: [
    { medal: 'bronze', step: 1, text: 'Thrust makes the ship drift', test: [...go, ['key', 'up arrow', 0.5], ['is', '(window.x = s("Ship").x, window.x > 4)', 'With the nose to the right, thrust should push the ship to the right.'], ['wait', 0.5], ['is', 's("Ship").x > window.x + 10', 'Without thrust it should drift on.']] },
    { medal: 'bronze', step: 2, text: 'Everything comes back on the other side', test: [...go, ['set', 'shield', 9999], ['put', 'Ship', 232, 100], ['down', 'down arrow'], ['key', 'up arrow', 0.9], ['wait', 0.2], ['is', 's("Ship").x < 0', 'The ship should leave on the right and come back on the left.']] },
    { medal: 'silver', step: 4, text: 'A big rock breaks into two', test: [...go, ['is', 'v("rocks") == 2 && clones("Rock") === 2', 'Wave 1 should start with 2 big rocks.'], pilot(20, 'v("rocks") == 3'), ['is', 'clones("Rock") === 3 && all("Rock").filter((r) => r.costume === "middle").length === 2', 'After the first hit there should be one big and two middle rocks.'], ['is', 'v("score") == 20', 'A big rock is worth 20.']] },
    { medal: 'silver', step: 6, text: 'Wave 1 can be cleared, then wave 2 begins', test: [...go, ['set', 'lives', 9], pilot(55, 'v("wave") > 1'), ['wait', 0.3], ['is', 'v("wave") == 2', 'When rocks is 0 the next wave should come.'], ['until', 'v("mode") === "fly"', 4, 'Wave 2 should start.'], ['is', 'v("rocks") == 3 && v("score") > 900', 'Wave 2 has 3 big rocks.']] },
    { medal: 'silver', step: 7, text: 'The shield saves you while it has power', test: [...go, ['wait', 2.4], ['down', 'down arrow'], ['wait', 0.2], ['is', 's("Shield").visible && v("shield") < 100', 'Down should show the shield and use its power.'], ['until', 'v("shield") <= 0', 5, 'The power should run out.'], ['wait', 0.2], ['is', '!s("Shield").visible', 'Without power there is no shield.'], ['up', 'down arrow']] },
    { medal: 'gold', step: 8, text: 'The rival comes and shoots', test: [...go, ['set', 'wave', 2], ['set', 'lives', 99], ['set', 'rival in', 20], ['until', 's("Rival").visible', 4, 'From wave 2 on the rival should fly in.'], ['until', 'clones("Rival Shot") > 0', 5, 'The rival should shoot.']] },
    { medal: 'gold', step: 6, text: 'Three crashes end the game, space starts again', test: [...go, ['set', 'lives', 1], ['wait', 2.2], ['key', 'up arrow', 3], ['until', 'v("mode") === "lost"', 60, 'Without lives the game should be lost.'], ['key', 'space', 0.05], ['until', 'v("mode") === "fly" && v("lives") == 3 && v("score") == 0', 5, 'Space should start a new game with 3 lives.']] },
  ],
  play: [...go, ['set', 'lives', 30], pilot(60, 'v("wave") == 2'), ['wait', 0.3], ['until', 'v("mode") === "fly"', 5, 'wave 2'], pilot(20, 'clones("Rock") > 5 && clones("Shot") > 0 && clones("Bits") > 0'), ['shot'], ['set', 'rival in', 5], pilot(6, 's("Rival").visible && s("Rival").x > -60'), ['shot'], pilot(400, 'v("mode") === "won" || v("mode") === "lost"'), ['wait', 0.3], ['is', 'v("mode") === "won" && v("score") > 5000', 'six waves can be won'], ['shot'], ['key', 'space', 0.05], ['until', 'v("mode") === "fly"', 5, 'again'], ['is', 'v("rocks") == 2 && v("score") == 0', 'clean'], ['set', 'lives', 1], ['until', 'v("mode") === "lost"', 90, 'lost'], ['wait', 0.3], ['shot'], ['flag'], ['wait', 0.4], ['is', 'v("mode") === "title" && v("lives") == 3', 'plays again'], ['shot']],
}
